import { withPulse } from './pulse.js';
import catalog from '../../assets/catalog.js';
import { progressDates, summarizeProgress } from './family-progress.mjs';

/* EDgames accounts API and paid game delivery. Guest and free games are
   public static files and can play with this Worker switched off.

     POST   /auth/signup   { email, password, plan, accept, lang }
     POST   /auth/login    { email, password }
     POST   /auth/logout
     POST   /auth/forgot   { email, lang }
     POST   /auth/reset    { token, password }
     GET    /me
     POST   /me/plan       { plan }
     DELETE /me            { password }
     GET    /me/profiles
     POST   /me/profiles   { nickname, avatar, ageBand }
     POST   /me/profiles/rename { id, nickname }
     DELETE /me/profiles   { id }
     GET    /me/progress?profileId=<id>
     POST   /me/progress   { entries: [{ profileId, gameId, level, stars, score, minutesPlayed, wordsMet, wordsMastered }] }
     GET    /family/progress
     GET    /health
     GET    /games/<id>.js             -> JavaScript for an eligible session
     POST   /chatty/handoff            -> { url }   a one-time link into Chatty (paid plans)
     POST   /chatty/redeem  { code }   -> { token, user }   called by Chatty's server

   Answers are { ok: true, ... } or { ok: false, error: '<code>' }; the codes are
   translated in assets/i18n.js, under auth.error.<code>. */

/* Must match the ids in assets/tiers.js. 'guest' is not a plan: it is having no account. */
const PLANS = ['free', 'basic', 'pro'];
/* Keep in sync with the ready basic/pro entries in assets/catalog.js. */
const PAID_GAME_TIERS = new Map([
  ['pizza-shop', 'basic'],
  ['robot-code', 'basic'],
  ['color-lab', 'basic'],
  ['english-words', 'pro'],
  ['make-ten', 'pro'],
  ['what-next', 'pro'],
  ['spell-it', 'pro'],
  ['sentence-train', 'pro'],
  ['number-line', 'pro'],
  ['balance-scale', 'pro'],
  ['mini-sudoku', 'pro'],
  ['cookie-share', 'pro'],
  ['number-rods', 'pro'],
  ['ladybug-spots', 'pro'],
]);
/* Chatty (English lessons, its own site) comes with the paid plans only. */
const CHATTY_PLANS = ['basic', 'pro'];
const HANDOFF_SECONDS = 120;
const TERMS_VERSION = '2026-10-30';

const PASSWORD_MIN = 8;
const PASSWORD_MAX = 200;
/* Workers' WebCrypto refuses more than 100,000. The count is stored with each
   hash, so raising it later only affects new passwords. */
const PBKDF2_ITERATIONS = 100000;
const SESSION_DAYS = 90;
const RESET_MINUTES = 60;
const MAX_BODY = 10000;

const MINUTE = 60;
const HOUR = 3600;

class Refused extends Error {
  constructor(code, status = 400) { super(code); this.code = code; this.status = status; }
}

const now = () => new Date().toISOString();
const later = (ms) => new Date(Date.now() + ms).toISOString();
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => Uint8Array.from(s.match(/../g), (h) => parseInt(h, 16));
const randomHex = (bytes) => hex(crypto.getRandomValues(new Uint8Array(bytes)));
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

/* ---- Passwords ---- */

async function derive(password, saltHex, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unhex(saltHex), iterations }, key, 256));
}

async function hashPassword(password) {
  const salt = randomHex(16);
  return ['pbkdf2-sha256', PBKDF2_ITERATIONS, salt, await derive(password, salt, PBKDF2_ITERATIONS)].join('$');
}

async function verifyPassword(password, stored) {
  const [scheme, iterations, salt, want] = String(stored).split('$');
  if (scheme !== 'pbkdf2-sha256' || !want) return false;
  const got = await derive(password, salt, Number(iterations));
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i += 1) diff |= got.charCodeAt(i) ^ want.charCodeAt(i);
  return diff === 0;
}

/* Spent on an email with no account, so a wrong email takes as long as a wrong password. */
const DUMMY_SALT = '00'.repeat(16);

function checkPassword(password) {
  if (typeof password !== 'string' || password.length < PASSWORD_MIN) throw new Refused('weak_password');
  if (password.length > PASSWORD_MAX) throw new Refused('weak_password');
}

function checkEmail(raw) {
  const email = String(raw || '').trim().toLowerCase();
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Refused('bad_email');
  return email;
}

const checkLang = (lang) => (lang === 'en' ? 'en' : 'he');

/* ---- Rate limits ---- */

async function hits(env, key, windowSec) {
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM rate_hits WHERE key = ? AND at > ?')
    .bind(await sha256(key), Math.floor(Date.now() / 1000) - windowSec).first();
  return row.n;
}

async function hit(env, key) {
  const nowSec = Math.floor(Date.now() / 1000);
  await env.DB.prepare('INSERT INTO rate_hits (key, at) VALUES (?, ?)').bind(await sha256(key), nowSec).run();
  /* Nothing here looks back further than a day, and a cron would be overkill for a table this small. */
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM rate_hits WHERE at < ?').bind(nowSec - 86400).run();
}

async function limit(env, key, windowSec, max) {
  if (await hits(env, key, windowSec) >= max) throw new Refused('too_many', 429);
  await hit(env, key);
}

const clientIp = (request) => request.headers.get('CF-Connecting-IP') || 'unknown';

/* ---- The audit log ---- */

function logEvent(env, userId, type, detail) {
  return env.DB.prepare('INSERT INTO events (user_id, type, detail, at) VALUES (?, ?, ?, ?)')
    .bind(userId, type, detail ? JSON.stringify(detail) : null, now()).run();
}

/* ---- Plans ----

   A plan past its end date counts as free. That date is what a payment provider
   will move; nothing else in the app needs to know a provider exists. */

function effectivePlan(user) {
  if (user.plan_expires_at && user.plan_expires_at < now()) return 'free';
  return user.plan;
}

function publicUser(user) {
  return {
    email: user.email,
    plan: effectivePlan(user),
    chatty: CHATTY_PLANS.includes(effectivePlan(user)),
    planStatus: user.plan_status,
    planSince: user.plan_since,
    lang: user.lang,
    createdAt: user.created_at,
  };
}

async function applyPlan(env, userId, plan, status, source) {
  await env.DB.prepare('UPDATE users SET plan = ?, plan_status = ?, plan_since = ?, plan_expires_at = NULL WHERE id = ?')
    .bind(plan, status, now(), userId).run();
  await logEvent(env, userId, 'plan_change', { plan, status, source });
}

/* THE SEAM FOR PAYMENTS. There is no provider yet, so asking for a paid plan
   grants it, marked `early_access`, and nothing is charged. With a provider this
   returns its checkout URL for the paid plans, and that provider's webhook is
   what calls applyPlan(..., 'active', ...). See docs/ACCOUNTS.md. */
async function requestPlan(env, userId, plan, source) {
  await applyPlan(env, userId, plan, plan === 'free' ? 'active' : 'early_access', source);
}

/* ---- Sessions ---- */

async function openSession(env, userId) {
  const token = randomHex(32);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now()),
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
      .bind(await sha256(token), userId, now(), later(SESSION_DAYS * 86400000)),
  ]);
  return token;
}

const bearer = (request) => (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');

async function currentUser(env, request) {
  const token = bearer(request);
  if (!token) throw new Refused('signed_out', 401);
  const user = await env.DB.prepare(`
    SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?`)
    .bind(await sha256(token), now()).first();
  if (!user) throw new Refused('signed_out', 401);
  return user;
}

async function paidGame(env, request, id) {
  const tier = PAID_GAME_TIERS.get(id);
  if (!tier) throw new Refused('not_found', 404);
  if (!/^Bearer [0-9a-f]{64}$/i.test(request.headers.get('Authorization') || '')) {
    throw new Refused('signed_out', 401);
  }
  const user = await currentUser(env, request);
  if (PLANS.indexOf(effectivePlan(user)) < PLANS.indexOf(tier)) {
    throw new Refused('needs_plan', 403);
  }

  const asset = await env.PAID_GAMES.fetch(new Request(new URL(`/${id}.js`, request.url)));
  if (!asset.ok) throw new Error(`Missing paid game asset: ${id}`);
  return new Response(asset.body, {
    headers: {
      'Content-Type': 'text/javascript; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      ...corsHeaders(env, request),
    },
  });
}

/* ---- Reset mail ----

   Sent through Tally's mail relay, a small Apps Script that mails from the
   owner's Google account. Fails quietly on purpose: /auth/forgot answers the same
   whether or not an email has an account, so its result is only logged. */

function resetMail(lang, link) {
  if (lang === 'en') {
    return {
      subject: 'Reset your EDgames password',
      body: `We received a request to reset the password of your EDgames account.\n\nTo choose a new password, open this link (it works for one hour):\n${link}\n\nIf this was not you, ignore this email and your password stays the same.`,
    };
  }
  return {
    subject: 'איפוס סיסמה — הגנון של עלמון',
    body: `קיבלנו בקשה לאיפוס הסיסמה של החשבון שלכם בהגנון של עלמון.\n\nלבחירת סיסמה חדשה, פתחו את הקישור הזה (הוא עובד במשך שעה):\n${link}\n\nאם זה לא הייתם אתם, אפשר להתעלם מהמייל והסיסמה תישאר כפי שהיא.`,
  };
}

async function sendResetMail(env, user, token) {
  if (!env.MAIL_RELAY_URL) { console.error('reset mail: MAIL_RELAY_URL is not set'); return false; }
  const link = `${env.APP_URL}?view=reset&token=${token}`;
  const mail = resetMail(user.lang, link);
  try {
    const res = await fetch(env.MAIL_RELAY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret: env.MAIL_RELAY_SECRET, to: user.email, name: user.lang === 'en' ? 'EDgames' : 'הגנון של עלמון', ...mail }),
    });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error || 'relay refused');
    return true;
  } catch (err) {
    console.error(`reset mail failed: ${err.message}`);
    return false;
  }
}

/* ---- Routes ---- */

async function signup(env, request, body) {
  const email = checkEmail(body.email);
  checkPassword(body.password);
  if (!PLANS.includes(body.plan)) throw new Refused('bad_plan');
  if (body.accept !== true) throw new Refused('must_accept');
  await limit(env, `signup|${clientIp(request)}`, HOUR, 10);

  const exists = await env.DB.prepare('SELECT 1 FROM users WHERE email = ?').bind(email).first();
  if (exists) throw new Refused('email_taken', 409);

  const id = crypto.randomUUID();
  const at = now();
  try {
    await env.DB.prepare(`
      INSERT INTO users (id, email, password_hash, plan_since, lang, terms_version, terms_accepted_at, created_at, last_login_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(id, email, await hashPassword(body.password), at, checkLang(body.lang), TERMS_VERSION, at, at, at).run();
  } catch (err) {
    /* Two sign-ups racing on one email. */
    if (/UNIQUE/i.test(err.message)) throw new Refused('email_taken', 409);
    throw err;
  }
  await logEvent(env, id, 'signup', { plan: body.plan });
  await requestPlan(env, id, body.plan, 'signup');

  const user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first();
  return { token: await openSession(env, id), user: publicUser(user) };
}

async function login(env, request, body) {
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '').slice(0, PASSWORD_MAX);
  const ipKey = `login-ip|${clientIp(request)}`;
  const emailKey = `login-email|${email}`;
  /* Only failures count, so a family signing in all day is never locked out. */
  if (await hits(env, emailKey, 15 * MINUTE) >= 8 || await hits(env, ipKey, 15 * MINUTE) >= 40) throw new Refused('too_many', 429);

  const user = email ? await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first() : null;
  const good = user ? await verifyPassword(password, user.password_hash) : (await derive(password, DUMMY_SALT, PBKDF2_ITERATIONS), false);
  if (!good) {
    await hit(env, emailKey);
    await hit(env, ipKey);
    if (user) await logEvent(env, user.id, 'login_failed');
    throw new Refused('bad_login', 401);
  }

  await env.DB.prepare('UPDATE users SET last_login_at = ? WHERE id = ?').bind(now(), user.id).run();
  await logEvent(env, user.id, 'login');
  return { token: await openSession(env, user.id), user: publicUser(user) };
}

async function logout(env, request) {
  const token = bearer(request);
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
  return {};
}

/* Answers the same for every email, known or not, including when limited. */
async function forgot(env, request, body) {
  let email;
  try { email = checkEmail(body.email); } catch { return {}; }
  await limit(env, `forgot-ip|${clientIp(request)}`, HOUR, 10);
  if (await hits(env, `forgot-email|${email}`, HOUR) >= 3) return {};
  await hit(env, `forgot-email|${email}`);

  const user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
  if (!user) return {};
  const token = randomHex(32);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM reset_tokens WHERE user_id = ?').bind(user.id),
    env.DB.prepare('INSERT INTO reset_tokens (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
      .bind(await sha256(token), user.id, later(RESET_MINUTES * 60000)),
  ]);
  const sent = await sendResetMail(env, { ...user, lang: body.lang ? checkLang(body.lang) : user.lang }, token);
  await logEvent(env, user.id, 'reset_requested', { sent });
  return {};
}

async function reset(env, request, body) {
  checkPassword(body.password);
  await limit(env, `reset-ip|${clientIp(request)}`, HOUR, 10);
  const hash = await sha256(String(body.token || ''));
  const entry = await env.DB.prepare('SELECT * FROM reset_tokens WHERE token_hash = ? AND expires_at > ?').bind(hash, now()).first();
  if (!entry) throw new Refused('bad_token');
  /* Every device is signed out: if the password was stolen, so may a session have been. */
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(await hashPassword(body.password), entry.user_id),
    env.DB.prepare('DELETE FROM reset_tokens WHERE user_id = ?').bind(entry.user_id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(entry.user_id),
  ]);
  await logEvent(env, entry.user_id, 'password_reset');
  return {};
}

async function me(env, request) {
  return { user: publicUser(await currentUser(env, request)) };
}

async function changePlan(env, request, body) {
  const user = await currentUser(env, request);
  if (!PLANS.includes(body.plan)) throw new Refused('bad_plan');
  if (body.plan !== effectivePlan(user)) await requestPlan(env, user.id, body.plan, 'account_page');
  const fresh = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first();
  return { user: publicUser(fresh) };
}

async function deleteAccount(env, request, body) {
  const user = await currentUser(env, request);
  if (!(await verifyPassword(String(body.password || ''), user.password_hash))) throw new Refused('bad_password', 403);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
    env.DB.prepare('DELETE FROM reset_tokens WHERE user_id = ?').bind(user.id),
    env.DB.prepare('UPDATE events SET user_id = NULL WHERE user_id = ?').bind(user.id),
    env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id),
    env.DB.prepare("INSERT INTO events (user_id, type, at) VALUES (NULL, 'account_deleted', ?)").bind(now()),
  ]);
  return {};
}

/* ---- Child profiles ---- */

const PROFILE_LIMIT = 5;
const PROFILE_AVATARS = ['fox', 'owl', 'frog', 'cat', 'bear', 'rabbit'];
const PROFILE_AGES = ['3-5', '6-8', '9-11'];
const PROFILE_FIELDS = 'id, nickname, avatar, age_band AS ageBand';

function profileNickname(value) {
  const nickname = typeof value === 'string' ? value.trim().normalize('NFC') : '';
  if (!/^\p{L}[\p{L}\p{M}\p{Nd} '’׳־-]{0,23}$/u.test(nickname)) throw new Refused('bad_nickname');
  return nickname;
}

function profileId(value) {
  if (typeof value !== 'string' || !/^[0-9a-f-]{36}$/.test(value)) throw new Refused('profile_missing', 404);
  return value;
}

async function listProfiles(env, request) {
  const user = await currentUser(env, request);
  const { results } = await env.DB.prepare(`
    SELECT ${PROFILE_FIELDS} FROM child_profiles WHERE user_id = ? ORDER BY rowid`).bind(user.id).all();
  return { profiles: results };
}

async function addProfile(env, request, body) {
  const user = await currentUser(env, request);
  const nickname = profileNickname(body.nickname);
  if (!PROFILE_AVATARS.includes(body.avatar) || !PROFILE_AGES.includes(body.ageBand)) {
    throw new Refused('bad_profile');
  }
  /* Count and insert in one write so simultaneous requests share the same cap. */
  const profile = await env.DB.prepare(`
    INSERT INTO child_profiles (id, user_id, nickname, avatar, age_band)
    SELECT ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM child_profiles WHERE user_id = ?) < ?
    RETURNING ${PROFILE_FIELDS}`)
    .bind(crypto.randomUUID(), user.id, nickname, body.avatar, body.ageBand, user.id, PROFILE_LIMIT).first();
  if (!profile) throw new Refused('profile_limit', 409);
  return { profile };
}

async function renameProfile(env, request, body) {
  const user = await currentUser(env, request);
  const profile = await env.DB.prepare(`
    UPDATE child_profiles SET nickname = ? WHERE id = ? AND user_id = ? RETURNING ${PROFILE_FIELDS}`)
    .bind(profileNickname(body.nickname), profileId(body.id), user.id).first();
  if (!profile) throw new Refused('profile_missing', 404);
  return { profile };
}

async function removeProfile(env, request, body) {
  const user = await currentUser(env, request);
  const { meta } = await env.DB.prepare('DELETE FROM child_profiles WHERE id = ? AND user_id = ?')
    .bind(profileId(body.id), user.id).run();
  if (!meta.changes) throw new Refused('profile_missing', 404);
  return {};
}

/* ---- Progress ----

   One row per profile and game: the last level reached, stars or score, total
   minutes played and (for English games) the words met and mastered. A batch
   lands here from the offline queue in assets/progress.js, which can carry
   several games and, after time away, several sessions of the same game — so
   minutes accumulate and word lists merge rather than overwrite. Level, stars
   and score are the most recent report, not the best one. A profile the
   signed-in account does not own is skipped rather than failing the batch, so
   one stale entry from a removed profile does not lose the rest. */

const PROGRESS_BATCH_LIMIT = 20;
const PROGRESS_WORDS_LIMIT = 300;
const PROGRESS_MINUTES_LIMIT = 180;
const GAME_SUBJECTS = new Map(catalog.GAMES.map(({ id, subject }) => [id, subject]));

function progressGameId(value) {
  if (typeof value !== 'string' || !/^[a-z0-9-]{1,40}$/.test(value)) throw new Refused('bad_progress');
  return value;
}

function progressLevel(value) {
  if (typeof value !== 'string') return null;
  return value.slice(0, 40) || null;
}

function progressCount(value, max) {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
}

function progressMinutes(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.min(n, PROGRESS_MINUTES_LIMIT) : 0;
}

function progressWords(value) {
  if (!Array.isArray(value)) return [];
  const words = value
    .filter((w) => typeof w === 'string' && w.trim())
    .map((w) => w.trim().normalize('NFC').slice(0, 40));
  return [...new Set(words)].slice(0, PROGRESS_WORDS_LIMIT);
}

function mergedWords(column) {
  return `(SELECT json_group_array(value) FROM (
    SELECT value FROM (
      SELECT value, key AS pos FROM json_each(progress.${column})
      UNION ALL
      SELECT value, key + ${PROGRESS_WORDS_LIMIT} AS pos FROM json_each(excluded.${column})
    ) GROUP BY value ORDER BY MIN(pos) LIMIT ${PROGRESS_WORDS_LIMIT}
  ))`;
}

async function saveProgress(env, request, body) {
  const user = await currentUser(env, request);
  const entries = Array.isArray(body.entries) ? body.entries.slice(0, PROGRESS_BATCH_LIMIT) : [];
  if (!entries.length || entries.some((entry) => !entry || typeof entry !== 'object')) throw new Refused('bad_progress');

  const ids = entries.map((entry) => profileId(entry.profileId));
  const { results: profiles } = await env.DB.prepare('SELECT id FROM child_profiles WHERE user_id = ?').bind(user.id).all();
  const ownedIds = new Set(profiles.map(({ id }) => id));
  const owns = 'EXISTS (SELECT 1 FROM child_profiles WHERE id = ? AND user_id = ?)';
  const at = now();
  const statements = [];
  for (const [index, raw] of entries.entries()) {
    const pid = ids[index];
    if (!ownedIds.has(pid)) continue;
    const gameId = progressGameId(raw.gameId);
    const level = progressLevel(raw.level);
    const stars = progressCount(raw.stars, 3);
    const score = progressCount(raw.score, 1000000);
    const minutes = progressMinutes(raw.minutesPlayed);
    const wordsMet = progressWords(raw.wordsMet);
    const wordsMastered = progressWords(raw.wordsMastered);

    const modern = raw.eventId !== undefined;
    let playedAt = at;
    if (modern) {
      const { eventId, outcome = null } = raw;
      const stamp = typeof raw.playedAt === 'string' && Date.parse(raw.playedAt);
      if (typeof eventId !== 'string' || !/^[a-f0-9-]{36}$/.test(eventId) ||
          !Number.isFinite(stamp) || new Date(stamp).toISOString() !== raw.playedAt ||
          ![null, 'retry', 'pass'].includes(outcome) ||
          (outcome && raw.level != null && (typeof raw.level !== 'string' || !/^[a-z0-9-]{1,40}$/.test(raw.level))) ||
          (!outcome && !minutes)) throw new Refused('bad_progress');
      /* Reports from an older catalog can still drain from the offline queue. */
      playedAt = raw.playedAt;
      const activityAt = outcome ? playedAt : playedAt.slice(0, 10) + 'T00:00:00.000Z';
      statements.push(env.DB.prepare(`
        INSERT INTO family_activity (profile_id, event_id, game_id, played_at, minutes, level, outcome)
        SELECT ?, ?, ?, ?, ?, ?, ? WHERE ${owns}
        ON CONFLICT (profile_id, event_id) DO NOTHING`)
        .bind(pid, eventId, gameId, activityAt, minutes, outcome ? level : null, outcome, pid, user.id));
      if (outcome === 'retry' && !minutes) continue;
    }

    // The preceding insert gates modern updates, so a lost response can be retried.
    statements.push(env.DB.prepare(`
      INSERT INTO progress (profile_id, game_id, level, stars, score, minutes_played, words_met, words_mastered, last_played_at, updated_at)
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      WHERE ${modern ? 'changes() > 0' : owns}
      ON CONFLICT (profile_id, game_id) DO UPDATE SET
        level = COALESCE(excluded.level, progress.level),
        stars = COALESCE(excluded.stars, progress.stars),
        score = COALESCE(excluded.score, progress.score),
        minutes_played = progress.minutes_played + excluded.minutes_played,
        words_met = ${mergedWords('words_met')},
        words_mastered = ${mergedWords('words_mastered')},
        last_played_at = MAX(COALESCE(progress.last_played_at, ''), excluded.last_played_at),
        updated_at = excluded.updated_at`)
      .bind(pid, gameId, level, stars, score, minutes, JSON.stringify(wordsMet), JSON.stringify(wordsMastered),
        playedAt, at, ...(modern ? [] : [pid, user.id])));
  }
  if (statements.length) await env.DB.batch(statements);
  return {};
}

async function getProgress(env, request) {
  const user = await currentUser(env, request);
  const pid = profileId(new URL(request.url).searchParams.get('profileId'));
  const owns = await env.DB.prepare('SELECT 1 FROM child_profiles WHERE id = ? AND user_id = ?').bind(pid, user.id).first();
  if (!owns) throw new Refused('profile_missing', 404);
  const { results } = await env.DB.prepare(`
    SELECT game_id AS gameId, level, stars, score, minutes_played AS minutesPlayed,
           words_met AS wordsMet, words_mastered AS wordsMastered, last_played_at AS lastPlayedAt
    FROM progress WHERE profile_id = ? ORDER BY updated_at DESC`).bind(pid).all();
  return {
    progress: results.map((r) => ({
      ...r,
      wordsMet: r.wordsMet ? JSON.parse(r.wordsMet) : [],
      wordsMastered: r.wordsMastered ? JSON.parse(r.wordsMastered) : [],
    })),
  };
}

async function familyProgress(env, request) {
  const user = await currentUser(env, request);
  const dates = progressDates(now());
  const ownProfiles = 'SELECT id FROM child_profiles WHERE user_id = ?';
  const [profiles, daily, games, levels] = await env.DB.batch([
    env.DB.prepare(`SELECT ${PROFILE_FIELDS} FROM child_profiles WHERE user_id = ? ORDER BY rowid`).bind(user.id),
    env.DB.prepare(`
      SELECT profile_id AS profileId, game_id AS gameId, substr(played_at, 1, 10) AS day, SUM(minutes) AS minutesPlayed
      FROM family_activity
      WHERE profile_id IN (${ownProfiles}) AND played_at >= ? AND played_at <= ? AND (minutes > 0 OR outcome = 'pass')
      GROUP BY profile_id, game_id, day`).bind(user.id, dates.days[0], dates.days.at(-1) + 'T23:59:59.999Z'),
    env.DB.prepare(`SELECT profile_id AS profileId, game_id AS gameId FROM progress
      WHERE profile_id IN (${ownProfiles})`).bind(user.id),
    env.DB.prepare(`
      WITH outcomes AS (
        SELECT profile_id, game_id, level, played_at, outcome,
          MAX(CASE WHEN outcome = 'pass' THEN played_at END) OVER (PARTITION BY profile_id, game_id, level) AS passedAt
        FROM family_activity WHERE profile_id IN (${ownProfiles}) AND outcome IS NOT NULL
      )
      SELECT profile_id AS profileId, game_id AS gameId, level, passedAt,
        SUM(CASE WHEN outcome = 'retry' AND (passedAt IS NULL OR played_at > passedAt) THEN 1 ELSE 0 END) AS retries
      FROM outcomes GROUP BY profile_id, game_id, level, passedAt ORDER BY game_id, level`).bind(user.id),
  ]);
  return {
    weekStartsOn: dates.weekStart,
    profiles: profiles.results.map((profile) => {
      const rows = (result) => result.results.filter(({ profileId }) => profileId === profile.id);
      return { ...profile, ...summarizeProgress(dates, rows(daily), rows(games), rows(levels), GAME_SUBJECTS) };
    }),
  };
}

/* ---- Chatty ----

   Chatty lives on its own site, so its localStorage cannot see this site's
   session. EDgames asks for a one-time code here and opens Chatty with it;
   Chatty's server trades the code for a session of its own (redeem), kept in a
   cookie, and checks the plan with /me before it serves a lesson video or sheet. */

async function chattyHandoff(env, request) {
  const user = await currentUser(env, request);
  if (!CHATTY_PLANS.includes(effectivePlan(user))) throw new Refused('needs_plan', 403);
  const code = randomHex(24);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM handoffs WHERE expires_at < ?').bind(now()),
    env.DB.prepare('INSERT INTO handoffs (code_hash, user_id, expires_at) VALUES (?, ?, ?)')
      .bind(await sha256(code), user.id, later(HANDOFF_SECONDS * 1000)),
  ]);
  return { url: `${env.CHATTY_URL || 'https://chatty-b6b.pages.dev'}/?edg=${code}` };
}

async function chattyRedeem(env, request, body) {
  await limit(env, `redeem-ip|${clientIp(request)}`, 15 * MINUTE, 30);
  const hash = await sha256(String(body.code || ''));
  const entry = await env.DB.prepare('SELECT * FROM handoffs WHERE code_hash = ? AND expires_at > ?').bind(hash, now()).first();
  if (!entry) throw new Refused('bad_token');
  await env.DB.prepare('DELETE FROM handoffs WHERE code_hash = ?').bind(hash).run();
  const user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(entry.user_id).first();
  if (!user) throw new Refused('bad_token');
  await logEvent(env, user.id, 'chatty_open');
  return { token: await openSession(env, user.id), user: publicUser(user) };
}

const ROUTES = {
  'POST /auth/signup': signup,
  'POST /auth/login': login,
  'POST /auth/logout': logout,
  'POST /auth/forgot': forgot,
  'POST /auth/reset': reset,
  'GET /me': me,
  'POST /me/plan': changePlan,
  'DELETE /me': deleteAccount,
  'GET /me/profiles': listProfiles,
  'POST /me/profiles': addProfile,
  'POST /me/profiles/rename': renameProfile,
  'DELETE /me/profiles': removeProfile,
  'GET /me/progress': getProgress,
  'POST /me/progress': saveProgress,
  'GET /family/progress': familyProgress,
  'GET /health': async () => ({}),
  'POST /chatty/handoff': chattyHandoff,
  'POST /chatty/redeem': chattyRedeem,
};

/* ---- The door ---- */

function corsHeaders(env, request) {
  const origin = request.headers.get('Origin');
  const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim());
  if (!origin || !allowed.includes(origin)) return { Vary: 'Origin' };
  return {
    Vary: 'Origin',
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Max-Age': '86400',
  };
}

function json(env, request, status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...corsHeaders(env, request) },
  });
}

async function readBody(request) {
  if (request.method === 'GET') return {};
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Refused('bad_request', 413);
  if (!text) return {};
  try {
    const body = JSON.parse(text);
    return body && typeof body === 'object' ? body : {};
  } catch {
    throw new Refused('bad_request');
  }
}

async function handleFetch(request, env) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(env, request) });
  const pathname = new URL(request.url).pathname;
  try {
    const game = request.method === 'GET' && /^\/games\/([a-z0-9-]+)\.js$/.exec(pathname);
    if (game) return await paidGame(env, request, game[1]);
    const route = ROUTES[`${request.method} ${pathname}`];
    if (!route) return json(env, request, 404, { ok: false, error: 'not_found' });
    const out = await route(env, request, await readBody(request));
    return json(env, request, 200, { ok: true, ...out });
  } catch (err) {
    if (err instanceof Refused) return json(env, request, err.status, { ok: false, error: err.code });
    console.error(err.stack || err.message);
    return json(env, request, 500, { ok: false, error: 'server' });
  }
}

export default { fetch: withPulse(handleFetch) };
