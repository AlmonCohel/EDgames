/* End-to-end tests of the accounts API: a real local Worker and a real local
   D1 (a throwaway folder each run), with a stand-in for the mail relay so the
   reset link in the actual email can be followed.

     cd worker && node --test test/api.test.mjs */

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { progressDates, summarizeProgress } from '../src/family-progress.mjs';

/* Probes an OS-assigned free port rather than a fixed number, so the suite
   does not fail with "address already in use" next to another local run. */
function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.on('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

const workerDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = await freePort();
const RELAY_PORT = await freePort();
const API = `http://127.0.0.1:${PORT}`;
const ORIGIN = 'https://almoncohel.github.io';
const persist = mkdtempSync(join(tmpdir(), 'edgames-d1-'));
const windows = process.platform === 'win32';
const npx = windows ? process.execPath : 'npx';
const npxArgs = windows ? [join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js')] : [];
const wrangler = [...npxArgs, '--yes', 'wrangler@4'];
const cli = { cwd: workerDir, env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } };
const expiredPlanToken = 'a'.repeat(64);
const expiredSessionToken = 'b'.repeat(64);
const expiredProfileId = '00000000-0000-4000-8000-000000000001';
const unknownProfileId = '00000000-0000-4000-8000-000000000002';
const PROFILES = '/me/profiles';
const PROGRESS = '/me/progress';
const FAMILY_PROGRESS = '/family/progress';
const cub = { nickname: 'Moon Cub', avatar: 'bear', ageBand: '6-8' };
let dev, relay;
const mail = [];

async function call(method, path, body, token, ip) {
  const res = await fetch(API + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Origin: ORIGIN,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(ip ? { 'CF-Connecting-IP': ip } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, headers: res.headers, ...(await res.json()) };
}

const PW = 'correct horse battery';
const signup = (email, plan = 'free', ip = '10.0.0.1') => call('POST', '/auth/signup', { email, password: PW, plan, accept: true, lang: 'en' }, null, ip);

before(async () => {
  relay = createServer((req, res) => {
    let data = '';
    req.on('data', (c) => { data += c; });
    req.on('end', () => {
      mail.push(JSON.parse(data));
      res.setHeader('Content-Type', 'application/json');
      res.end('{"ok":true}');
    });
  }).listen(RELAY_PORT);
  execFileSync(npx, [...wrangler, 'd1', 'migrations', 'apply', 'edgames', '--local', '--persist-to', persist], cli);
  const hash = (token) => createHash('sha256').update(token).digest('hex');
  const expiryFixtures = join(persist, 'expiries.sql');
  writeFileSync(expiryFixtures, `
    INSERT INTO users (id, email, password_hash, plan, plan_since, plan_expires_at,
                      terms_version, terms_accepted_at, created_at)
    VALUES ('expired-plan', 'expired-plan@example.test', 'unused', 'pro',
            '2000-01-01', '2000-01-02', 'test', '2000-01-01', '2000-01-01'),
           ('expired-session', 'expired-session@example.test', 'unused', 'pro',
            '2000-01-01', NULL, 'test', '2000-01-01', '2000-01-01');
    INSERT INTO sessions (token_hash, user_id, created_at, expires_at)
    VALUES ('${hash(expiredPlanToken)}', 'expired-plan', '2000-01-01', '9999-01-01'),
           ('${hash(expiredSessionToken)}', 'expired-session', '2000-01-01', '2000-01-02');
    INSERT INTO child_profiles (id, user_id, nickname, avatar, age_band)
    VALUES ('${expiredProfileId}', 'expired-session', 'Moon Cub', 'bear', '6-8');
  `);
  execFileSync(npx, [...wrangler, 'd1', 'execute', 'edgames', '--local', '--persist-to', persist, '--file', expiryFixtures], cli);
  dev = spawn(npx, [...wrangler, 'dev', '--local', '--port', String(PORT), '--persist-to', persist, '--ip', '127.0.0.1',
    '--var', `MAIL_RELAY_URL:http://127.0.0.1:${RELAY_PORT}/`, '--var', 'MAIL_RELAY_SECRET:test',
    '--var', 'APP_URL:http://x/account.html', '--var', 'PULSE_PROJECT_ID:disabled'],
    { ...cli, stdio: 'inherit', detached: !windows });
  for (let i = 0; i < 120; i += 1) {
    if (dev.exitCode !== null) throw new Error(`wrangler dev exited with code ${dev.exitCode}`);
    try { if ((await fetch(`${API}/health`)).ok) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('wrangler dev did not start');
});

after(() => {
  if (dev?.pid) {
    try {
      if (windows) execFileSync('taskkill', ['/pid', String(dev.pid), '/t', '/f']);
      else process.kill(-dev.pid);
    } catch { /* gone */ }
  }
  relay.close();
  rmSync(persist, { recursive: true, force: true, maxRetries: 5 });
});

// Run before the first signup, which purges expired sessions from D1.
test('profile and progress routes require a current account session', async () => {
  for (const token of [undefined, 'f'.repeat(64), expiredSessionToken]) {
    for (const [method, path, body] of [
      ['GET', PROFILES, undefined], ['POST', PROFILES, cub],
      ['POST', `${PROFILES}/rename`, { id: expiredProfileId, nickname: 'Sun Cub' }],
      ['DELETE', PROFILES, { id: expiredProfileId }],
      ['GET', `${PROGRESS}?profileId=${expiredProfileId}`, undefined],
      ['POST', PROGRESS, { entries: [{ profileId: expiredProfileId, gameId: 'first-letter', stars: 3 }] }],
      ['GET', FAMILY_PROGRESS, undefined],
    ]) {
      const { status, error } = await call(method, path, body, token);
      assert.deepEqual([status, error], [401, 'signed_out'], `${method} ${path}`);
    }
  }
});

test('paid game delivery follows the catalog, the session and the current plan', async () => {
  const root = join(workerDir, '..');
  const catalog = readFileSync(join(root, 'assets', 'catalog.js'), 'utf8');
  const paid = [...catalog.matchAll(/^    id: '([^']+)',\r?\n    tier: '(basic|pro)',(?:(?!^  \},)[\s\S])*?^    status: 'ready'/gm)];
  assert.ok(paid.length);
  assert.deepEqual(readdirSync(join(workerDir, 'paid-games')).sort(), paid.map(([, id]) => `${id}.js`).sort());
  const sample = '/games/pizza-shop.js';
  for (const token of [undefined, 'f'.repeat(64), expiredSessionToken]) {
    assert.equal((await call('GET', sample, undefined, token)).status, 401);
  }
  const expired = await call('GET', sample, undefined, expiredPlanToken);
  assert.equal(expired.status, 403);
  assert.equal(expired.error, 'needs_plan');

  const free = await signup('game-free@example.test', 'free', '10.0.10.1');
  const basic = await signup('game-basic@example.test', 'basic', '10.0.10.1');
  const pro = await signup('game-pro@example.test', 'pro', '10.0.10.1');

  const preflight = await fetch(API + sample, {
    method: 'OPTIONS',
    headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'GET', 'Access-Control-Request-Headers': 'authorization' },
  });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), ORIGIN);
  assert.match(preflight.headers.get('access-control-allow-headers'), /Authorization/);

  for (const [, id, tier] of paid) {
    const file = `${id}.js`;
    assert.equal(existsSync(join(root, 'games', file)), false);
    const locked = await call('GET', `/games/${file}`, undefined, free.token);
    assert.deepEqual([locked.status, locked.error], [403, 'needs_plan'], id);
    const source = readFileSync(join(workerDir, 'paid-games', file), 'utf8');
    for (const [session, plan] of [[basic.token, 'basic'], [pro.token, 'pro']]) {
      const result = await fetch(`${API}/games/${file}`, { headers: { Authorization: `Bearer ${session}`, Origin: ORIGIN } });
      if (tier === 'pro' && plan === 'basic') {
        assert.equal(result.status, 403, id);
        assert.equal((await result.json()).error, 'needs_plan');
      } else {
        assert.equal(result.status, 200, id);
        assert.match(result.headers.get('content-type'), /^text\/javascript/);
        assert.equal(result.headers.get('cache-control'), 'private, no-store');
        assert.equal(result.headers.get('access-control-allow-origin'), ORIGIN);
        assert.equal(await result.text(), source);
      }
    }
    assert.equal((await call('GET', `/${file}`, undefined, pro.token)).status, 404, id);
  }

  for (const path of ['/games/color-pop.js', '/games/unknown.js', '/paid-games/pizza-shop.js']) {
    assert.equal((await call('GET', path, undefined, pro.token)).status, 404);
  }
  assert.equal((await fetch(API + '/pizza-shop.js', { method: 'HEAD' })).status, 404);
  assert.equal((await call('POST', sample, {}, pro.token)).status, 404);
  assert.equal((await fetch(API + sample, { headers: { Authorization: pro.token } })).status, 401);

  await call('POST', '/me/plan', { plan: 'free' }, basic.token);
  assert.equal((await call('GET', sample, undefined, basic.token)).status, 403);
  await call('POST', '/auth/logout', {}, pro.token);
  assert.equal((await call('GET', sample, undefined, pro.token)).status, 401);
});

test('sign up on each plan: free is active, paid is early access with nothing charged', async () => {
  const free = await signup('Free@Example.com', 'free');
  assert.equal(free.status, 200);
  assert.equal(free.user.email, 'free@example.com');
  assert.equal(free.user.plan, 'free');
  assert.equal(free.user.planStatus, 'active');
  const pro = await signup('pro@example.com', 'pro');
  assert.equal(pro.user.plan, 'pro');
  assert.equal(pro.user.planStatus, 'early_access');
  assert.equal((await call('GET', '/me', undefined, pro.token)).user.plan, 'pro');
});

test('sign-up refuses bad input, a repeated email, and not accepting the terms', async () => {
  const base = { email: 'new@example.com', password: PW, plan: 'free', accept: true };
  assert.equal((await call('POST', '/auth/signup', { ...base, email: 'nope' })).error, 'bad_email');
  assert.equal((await call('POST', '/auth/signup', { ...base, password: 'short' })).error, 'weak_password');
  assert.equal((await call('POST', '/auth/signup', { ...base, plan: 'platinum' })).error, 'bad_plan');
  assert.equal((await call('POST', '/auth/signup', { ...base, plan: 'guest' })).error, 'bad_plan');
  assert.equal((await call('POST', '/auth/signup', { ...base, accept: false })).error, 'must_accept');
  const again = await call('POST', '/auth/signup', { ...base, email: 'FREE@example.com' });
  assert.equal(again.status, 409);
  assert.equal(again.error, 'email_taken');
});

test('what the site is told about a user has no password hash or billing details in it', async () => {
  const s = await signup('fields@example.com', 'basic');
  assert.deepEqual(Object.keys(s.user).sort(), ['chatty', 'createdAt', 'email', 'lang', 'plan', 'planSince', 'planStatus']);
});

test('log in, log out, and a wrong password says nothing about the email', async () => {
  await signup('login@example.com');
  const ok = await call('POST', '/auth/login', { email: ' LOGIN@example.com ', password: PW });
  assert.equal(ok.status, 200);
  const wrongPw = await call('POST', '/auth/login', { email: 'login@example.com', password: 'wrong wrong' });
  const noUser = await call('POST', '/auth/login', { email: 'ghost@example.com', password: 'wrong wrong' });
  assert.equal(wrongPw.status, 401);
  assert.deepEqual([wrongPw.error, noUser.error], ['bad_login', 'bad_login']);
  assert.equal((await call('POST', '/auth/logout', {}, ok.token)).status, 200);
  assert.equal((await call('GET', '/me', undefined, ok.token)).status, 401);
});

test('/me refuses no token and a made-up token', async () => {
  assert.equal((await call('GET', '/me')).status, 401);
  assert.equal((await call('GET', '/me', undefined, 'f'.repeat(64))).status, 401);
});

test('a grown-up can list, add, rename and remove only their own profiles', async () => {
  const { token } = await signup('family-a@example.test', 'free', '10.0.20.1');
  const other = await signup('family-b@example.test', 'basic', '10.0.20.2');
  assert.deepEqual((await call('GET', PROFILES, undefined, expiredPlanToken)).profiles, []);
  assert.deepEqual((await call('GET', PROFILES, undefined, token)).profiles, []);
  const add = await call('POST', PROFILES, { ...cub, nickname: '  Moon Cub  ' }, token);
  assert.equal(add.status, 200);
  assert.match(add.profile.id, /^[a-f0-9-]{36}$/);
  const { id } = add.profile;
  assert.deepEqual(add.profile, { id, ...cub });
  const list = await call('GET', PROFILES, undefined, token);
  assert.deepEqual(list.profiles, [add.profile]);
  assert.equal(list.headers.get('cache-control'), 'no-store');
  assert.deepEqual((await call('GET', PROFILES, undefined, other.token)).profiles, []);
  for (const target of [id, unknownProfileId]) {
    const rename = await call('POST', `${PROFILES}/rename`, { id: target, nickname: 'Sun Cub' }, other.token);
    const remove = await call('DELETE', PROFILES, { id: target }, other.token);
    assert.deepEqual([rename.status, rename.error], [404, 'profile_missing']);
    assert.deepEqual([remove.status, remove.error], [404, 'profile_missing']);
  }
  assert.deepEqual((await call('GET', PROFILES, undefined, token)).profiles, [add.profile]);
  assert.equal((await call('DELETE', PROFILES, { id: 'invalid' }, token)).status, 404);
  const renamed = await call('POST', `${PROFILES}/rename`, { id, nickname: 'גור ירח' }, token);
  assert.deepEqual(renamed.profile, { ...add.profile, nickname: 'גור ירח' });
  assert.deepEqual((await call('GET', PROFILES, undefined, token)).profiles, [renamed.profile]);
  assert.equal((await call('DELETE', PROFILES, { id }, token)).status, 200);
  assert.equal((await call('DELETE', PROFILES, { id }, token)).status, 404);
  assert.equal((await call('POST', `${PROFILES}/rename`, { id, nickname: 'Sun Cub' }, token)).status, 404);
  assert.deepEqual((await call('GET', PROFILES, undefined, token)).profiles, []);
});

test('profiles validate nicknames, avatars and age bands and enforce a five-profile cap under concurrent adds', async () => {
  const { token } = await signup('family-limit@example.test', 'free', '10.0.20.3');
  for (const nickname of [undefined, ' ', 'x'.repeat(25), 'owl@example.test', '2020-01-01', '<b>Owl</b>']) {
    assert.equal((await call('POST', PROFILES, { ...cub, nickname }, token)).error, 'bad_nickname');
  }
  for (const fields of [{ avatar: 'photo' }, { ageBand: '2019' }, { ageBand: 7 }]) {
    assert.equal((await call('POST', PROFILES, { ...cub, ...fields }, token)).error, 'bad_profile');
  }
  const results = await Promise.all(Array.from({ length: 8 }, (_, i) =>
    call('POST', PROFILES, { ...cub, nickname: `Moon Cub ${i}` }, token)));
  assert.equal(results.filter(({ status }) => status === 200).length, 5);
  assert.equal(results.filter(({ status, error }) => status === 409 && error === 'profile_limit').length, 3);
  const { profiles } = await call('GET', PROFILES, undefined, token);
  assert.equal(profiles.length, 5);
  const { id } = profiles[0];
  assert.equal((await call('POST', `${PROFILES}/rename`, { id, nickname: '' }, token)).error, 'bad_nickname');
  assert.equal((await call('DELETE', PROFILES, { id }, token)).status, 200);
  const replacement = await call('POST', PROFILES, cub, token);
  assert.equal(replacement.status, 200);
  assert.notEqual(replacement.profile.id, id);
  const refilled = await call('POST', PROFILES, cub, token);
  assert.deepEqual([refilled.status, refilled.error], [409, 'profile_limit']);
});

test('profile nicknames accept a curly apostrophe, Hebrew geresh and maqaf', async () => {
  const { token } = await signup('family-geresh@example.test', 'free', '10.0.20.9');
  for (const nickname of ['O’Connor', 'ג׳וני', 'בר-מצוה־י']) {
    const added = await call('POST', PROFILES, { ...cub, nickname }, token);
    assert.equal(added.status, 200);
    assert.equal(added.profile.nickname, nickname);
    assert.equal((await call('DELETE', PROFILES, { id: added.profile.id }, token)).status, 200);
  }
});

test('progress calendar uses Monday UTC and includes 14 days across a year boundary', () => {
  const dates = progressDates('2026-01-05T07:00:00.000Z');
  assert.equal(dates.weekStart, '2026-01-05');
  assert.equal(dates.days.length, 14);
  assert.equal(dates.days[0], '2025-12-23');
  assert.equal(dates.days.at(-1), '2026-01-05');
  assert.equal(progressDates('2026-01-04T23:59:59.999Z').weekStart, '2025-12-29');
  const summary = summarizeProgress(dates, [
    { day: '2025-12-22', gameId: 'too-old', minutesPlayed: 10 },
    { day: '2026-01-04', gameId: 'yesterday', minutesPlayed: 2 },
    { day: '2026-01-05', gameId: 'today', minutesPlayed: 1.125 },
    { day: '2026-01-05', gameId: 'another', minutesPlayed: 2.002 },
    { day: '2026-01-04', gameId: 'today', minutesPlayed: 0 },
    { day: '2026-01-05', gameId: 'today', minutesPlayed: 0 },
    { day: '2026-01-06', gameId: 'future', minutesPlayed: 10 },
  ], [], [], new Map());
  assert.deepEqual(summary.gamesPlayedThisWeek, ['another', 'today']);
  assert.deepEqual(summary.minutesPerDay.slice(-2), [
    { date: '2026-01-04', minutes: 2 },
    { date: '2026-01-05', minutes: 3.13 },
  ]);
  assert.equal(summary.minutesPerDay[0].minutes, 0);
  assert.deepEqual(summary.gamesPerDay, [
    ...dates.days.slice(0, -2).map(date => ({ date, gameIds: [] })),
    { date: '2026-01-04', gameIds: ['today', 'yesterday'] },
    { date: '2026-01-05', gameIds: ['another', 'today'] },
  ]);
});

test('a batch lands per profile and game: level/stars/score are the latest report, minutes and words accumulate', async () => {
  const { token } = await signup('progress-a@example.test', 'free', '10.0.30.1');
  const { profile } = await call('POST', PROFILES, cub, token);

  const first = await call('POST', PROGRESS, {
    entries: [
      { profileId: profile.id, gameId: 'first-letter', level: 'three', stars: 3, score: 5, minutesPlayed: 2, wordsMet: ['Cat', 'Dog'], wordsMastered: ['Cat'] },
      { profileId: profile.id, gameId: 'plus-minus', level: 'easy', stars: 2, score: 4, minutesPlayed: 1.5 },
    ],
  }, token);
  assert.equal(first.status, 200);

  let got = await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token);
  assert.equal(got.status, 200);
  const byGame = Object.fromEntries(got.progress.map((p) => [p.gameId, p]));
  assert.deepEqual(byGame['first-letter'].wordsMet.sort(), ['Cat', 'Dog']);
  assert.deepEqual(byGame['first-letter'].wordsMastered, ['Cat']);
  assert.equal(byGame['first-letter'].minutesPlayed, 2);
  assert.equal(byGame['plus-minus'].score, 4);

  /* A second, later report for the same game: minutes add up, word lists
     merge, and the level/stars/score shown are the newest, not the biggest. */
  const second = await call('POST', PROGRESS, {
    entries: [
      { profileId: profile.id, gameId: 'first-letter', level: 'four', stars: 2, score: 3, minutesPlayed: 1, wordsMet: ['cat', 'Ball'], wordsMastered: ['Ball'] },
    ],
  }, token);
  assert.equal(second.status, 200);
  got = await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token);
  const fl = got.progress.find((p) => p.gameId === 'first-letter');
  assert.equal(fl.level, 'four');
  assert.equal(fl.stars, 2);
  assert.equal(fl.score, 3);
  assert.equal(fl.minutesPlayed, 3);
  assert.deepEqual(fl.wordsMet.sort(), ['Ball', 'Cat', 'Dog', 'cat']);
  assert.deepEqual(fl.wordsMastered.sort(), ['Ball', 'Cat']);
});

test('progress isolates families and drops reports for guessed or deleted profile IDs', async () => {
  const { token } = await signup('progress-b@example.test', 'free', '10.0.30.2');
  const other = await signup('progress-c@example.test', 'free', '10.0.30.3');
  const { profile } = await call('POST', PROFILES, cub, other.token);
  const own = (await call('POST', PROFILES, cub, token)).profile;
  const report = { profileId: profile.id, gameId: 'first-letter', stars: 3, minutesPlayed: 1 };
  const get = (id, session = token) => call('GET', `${PROGRESS}?profileId=${id}`, undefined, session);
  const save = (entries, session = token) => call('POST', PROGRESS, { entries }, session);

  assert.equal((await save([report], other.token)).status, 200);
  const original = (await get(profile.id, other.token)).progress;
  assert.equal(original.length, 1);
  assert.equal((await save([
    { ...report, profileId: own.id },
    { ...report, stars: 1 },
    { ...report, profileId: unknownProfileId },
  ])).status, 200);
  assert.equal((await get(own.id)).progress[0].minutesPlayed, 1);
  assert.deepEqual((await get(profile.id, other.token)).progress, original);
  for (const id of [profile.id, unknownProfileId, 'invalid']) {
    const { status, error } = await get(id);
    assert.deepEqual([status, error], [404, 'profile_missing']);
  }

  assert.equal((await call('DELETE', PROFILES, { id: own.id }, token)).status, 200);
  const replacement = (await call('POST', PROFILES, cub, token)).profile;
  assert.notEqual(replacement.id, own.id);
  assert.equal((await save([{ ...report, profileId: own.id }])).status, 200);
  assert.equal((await get(own.id)).status, 404);
  assert.deepEqual((await get(replacement.id)).progress, []);
});

test('progress refuses an empty batch but skips malformed reports within a batch', async () => {
  const { token } = await signup('progress-d@example.test', 'free', '10.0.30.4');
  const { profile } = await call('POST', PROFILES, cub, token);
  for (const body of [{ entries: [] }, {}, { entries: {} }]) {
    const refused = await call('POST', PROGRESS, body, token);
    assert.equal(refused.status, 400);
    assert.equal(refused.error, 'bad_progress');
  }
  const report = { profileId: profile.id, gameId: 'first-letter', minutesPlayed: 1 };
  const malformed = await fetch(API + PROGRESS, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: '{"entries": [',
  });
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error, 'bad_request');
  assert.equal((await call('POST', PROGRESS, {
    entries: [
      { ...report, stars: 3, score: 5 }, null, [], 'invalid',
      { ...report, gameId: 'Not Valid!' },
      { ...report, profileId: 'invalid' },
      { ...report, eventId: 'invalid', playedAt: new Date().toISOString() },
      { ...report, minutesPlayed: 2, stars: null, score: ' ' },
      { ...report, minutesPlayed: 0, stars: false, score: true },
    ],
  }, token)).status, 200);
  const { progress } = await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token);
  assert.deepEqual(progress.map(({ gameId, minutesPlayed, stars, score }) =>
    [gameId, minutesPlayed, stars, score]), [['first-letter', 3, 3, 5]]);
  assert.equal((await call('POST', PROGRESS, { entries: [{ ...report, stars: 0, score: 0 }] }, token)).status, 200);
  const [zero] = (await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token)).progress;
  assert.deepEqual([zero.stars, zero.score], [0, 0]);
});

test('oversized progress batches are refused in full and can be retried in smaller batches', async () => {
  const { token } = await signup('progress-batches@example.test', 'free', '10.0.30.7');
  const { profile } = await call('POST', PROFILES, cub, token);
  const entries = Array.from({ length: 25 }, () => ({
    profileId: profile.id, gameId: 'first-letter', minutesPlayed: 1,
  }));
  const save = (batch) => call('POST', PROGRESS, { entries: batch }, token);
  const read = async () => (await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token)).progress;
  const tooLarge = await save([entries[0], { ...entries[0], wordsMet: ['x'.repeat(10000)] }]);
  assert.deepEqual([tooLarge.status, tooLarge.error], [413, 'bad_request']);
  const tooMany = await save(entries);
  assert.deepEqual([tooMany.status, tooMany.error], [413, 'bad_progress']);
  assert.deepEqual(await read(), []);
  assert.equal((await save(entries.slice(0, 20))).status, 200);
  assert.equal((await read())[0].minutesPlayed, 20);
  assert.equal((await save(entries.slice(20))).status, 200);
  assert.equal((await read())[0].minutesPlayed, 25);
});

test('family progress summarizes each owned profile and replays dated reports safely', async () => {
  const { token } = await signup('family-progress@example.test', 'free', '10.0.30.5');
  const other = await signup('family-progress-other@example.test', 'free', '10.0.30.6');
  const empty = await call('GET', FAMILY_PROGRESS, undefined, token);
  assert.deepEqual(empty.profiles, []);
  assert.equal(empty.headers.get('cache-control'), 'no-store');
  const { profile } = await call('POST', PROFILES, cub, token);
  const sibling = (await call('POST', PROFILES, cub, token)).profile;
  const foreign = (await call('POST', PROFILES, cub, other.token)).profile;
  const clock = new Date();
  const today = clock.toISOString().slice(0, 10);
  const yesterday = new Date(clock.getTime() - 86400000).toISOString().slice(0, 10);
  const { weekStart } = progressDates(clock.toISOString());
  let seq = 0;
  const event = (gameId, at, fields) => ({
    profileId: profile.id, gameId, playedAt: at, ...fields,
    eventId: `10000000-0000-4000-8000-${String(++seq).padStart(12, '0')}`,
  });
  const at = (minute) => `${today}T00:${String(minute).padStart(2, '0')}:00.000Z`;
  const play = event('make-ten', at(0), { minutesPlayed: 2.25 });
  const pass = event('make-ten', at(3), { level: 'one', outcome: 'pass', stars: 3 });
  const entries = [
    play,
    event('english-words', `${yesterday}T23:59:00.000Z`, { minutesPlayed: 1 }),
    event('what-next', at(1), { minutesPlayed: 2 }),
    event('shape-match', at(2), { level: 'one', outcome: 'pass' }),
    event('color-pop', at(1), { profileId: foreign.id, minutesPlayed: 7 }),
    event('color-pop', at(1), { profileId: sibling.id, minutesPlayed: 1 }),
    ...[1, 2, 4, 5, 6].map((n) => event('make-ten', at(n), { level: 'one', outcome: 'retry' })),
    ...[2, 3].map((n) => event('make-ten', at(n), { level: 'two', outcome: 'retry' })),
    pass,
  ];
  const save = (batch, session = token) => call('POST', PROGRESS, { entries: batch }, session);
  const outcomes = await Promise.all([save(entries), save([play, pass])]);
  assert.deepEqual(outcomes.map((res) => res.status), [200, 200]);
  assert.equal((await save([
    event('make-ten', at(7), { level: 'one', outcome: 'unknown', minutesPlayed: 2 }),
    event('make-ten', 'yesterday', { minutesPlayed: 2 }),
    event('make-ten', at(7), { level: '<script>', outcome: 'pass', minutesPlayed: 2 }),
  ])).status, 200);
  assert.equal((await call('GET', `${PROGRESS}?profileId=${profile.id}`, undefined, token))
    .progress.find(({ gameId }) => gameId === 'make-ten').minutesPlayed, 2.25);

  const family = await call('GET', FAMILY_PROGRESS, undefined, token);
  assert.equal(family.status, 200);
  assert.equal(family.weekStartsOn, weekStart);
  assert.deepEqual(family.profiles.map(({ id }) => id), [profile.id, sibling.id]);
  const [first, second] = family.profiles;
  assert.deepEqual(first.gamesPlayedThisWeek, [...(yesterday >= weekStart ? ['english-words'] : []), 'make-ten', 'shape-match', 'what-next']);
  assert.deepEqual(first.minutesPerDay.slice(-2), [{ date: yesterday, minutes: 1 }, { date: today, minutes: 4.25 }]);
  assert.deepEqual(first.gamesPerDay.slice(-2), [
    { date: yesterday, gameIds: ['english-words'] },
    { date: today, gameIds: ['make-ten', 'shape-match', 'what-next'] },
  ]);
  assert.deepEqual(first.skills, { english: { played: 1, finished: 0 }, maths: { played: 1, finished: 1 }, logic: { played: 1, finished: 0 } });
  assert.deepEqual(first.finished, [
    { gameId: 'make-ten', level: 'one', passedAt: at(3) },
    { gameId: 'shape-match', level: 'one', passedAt: at(2) },
  ]);
  assert.deepEqual(first.stuck, [{ gameId: 'make-ten', level: 'one', retries: 3 }]);
  assert.deepEqual(second.gamesPlayedThisWeek, ['color-pop']);
  assert.deepEqual(second.gamesPerDay.filter(({ gameIds }) => gameIds.length), [{ date: today, gameIds: ['color-pop'] }]);
  assert.deepEqual(second.stuck, []);
  const otherFamily = await call('GET', FAMILY_PROGRESS, undefined, other.token);
  assert.deepEqual(otherFamily.profiles.map(({ id, gamesPlayedThisWeek }) => [id, gamesPlayedThisWeek]), [[foreign.id, []]]);
  assert.ok(otherFamily.profiles[0].gamesPerDay.every(({ gameIds }) => gameIds.length === 0));

  assert.equal((await save([event('make-ten', at(7), { level: 'one', outcome: 'pass' })])).status, 200);
  assert.deepEqual((await call('GET', FAMILY_PROGRESS, undefined, token)).profiles[0].stuck, []);
  await call('DELETE', PROFILES, { id: profile.id }, token);
  const audit = execFileSync(npx, [...wrangler, 'd1', 'execute', 'edgames', '--local', '--persist-to', persist,
    '--json', '--command', `SELECT COUNT(*) AS count FROM family_activity WHERE profile_id = '${profile.id}'`], cli);
  assert.equal(JSON.parse(audit)[0].results[0].count, 0);
});

test('deleting the grown-up account deletes its profile rows', async () => {
  const { token } = await signup('family-delete@example.test', 'free', '10.0.20.4');
  const added = await call('POST', PROFILES, cub, token);
  assert.equal(added.status, 200);
  assert.match(added.profile.id, /^[a-f0-9-]{36}$/);
  assert.equal((await call('DELETE', '/me', { password: PW }, token)).status, 200);
  const raw = execFileSync(npx, [...wrangler, 'd1', 'execute', 'edgames', '--local', '--persist-to', persist,
    '--json', '--command', `SELECT COUNT(*) AS count FROM child_profiles WHERE id = '${added.profile.id}'`], cli);
  assert.equal(JSON.parse(raw)[0].results[0].count, 0);
});

test('changing plan up and down, and an invalid plan', async () => {
  const s = await signup('change@example.com');
  const up = await call('POST', '/me/plan', { plan: 'basic' }, s.token);
  assert.deepEqual([up.user.plan, up.user.planStatus], ['basic', 'early_access']);
  const down = await call('POST', '/me/plan', { plan: 'free' }, s.token);
  assert.deepEqual([down.user.plan, down.user.planStatus], ['free', 'active']);
  assert.equal((await call('POST', '/me/plan', { plan: 'x' }, s.token)).error, 'bad_plan');
  assert.equal((await call('POST', '/me/plan', { plan: 'pro' })).status, 401);
});

test('too many wrong passwords pause that email, even for the right password', async () => {
  await signup('locked@example.com', 'free', '10.0.0.2');
  for (let i = 0; i < 8; i += 1) await call('POST', '/auth/login', { email: 'locked@example.com', password: 'wrong wrong' }, null, '10.0.0.3');
  const res = await call('POST', '/auth/login', { email: 'locked@example.com', password: PW }, null, '10.0.0.3');
  assert.equal(res.status, 429);
  assert.equal(res.error, 'too_many');
});

test('forgot: the link in the email resets the password once, and signs out every device', async () => {
  const s = await signup('reset@example.com', 'free', '10.0.0.4');
  mail.length = 0;
  assert.equal((await call('POST', '/auth/forgot', { email: 'reset@example.com' })).status, 200);
  assert.equal(mail.length, 1);
  assert.equal(mail[0].to, 'reset@example.com');
  assert.equal(mail[0].subject, 'Reset your EDgames password');
  const token = mail[0].body.match(/token=([0-9a-f]+)/)[1];

  assert.equal((await call('POST', '/auth/reset', { token, password: 'short' })).error, 'weak_password');
  assert.equal((await call('POST', '/auth/reset', { token: 'bad', password: 'a new password' })).error, 'bad_token');
  assert.equal((await call('POST', '/auth/reset', { token, password: 'a new password' })).status, 200);
  assert.equal((await call('POST', '/auth/reset', { token, password: 'another password' })).error, 'bad_token');
  assert.equal((await call('GET', '/me', undefined, s.token)).status, 401);
  assert.equal((await call('POST', '/auth/login', { email: 'reset@example.com', password: PW })).status, 401);
  assert.equal((await call('POST', '/auth/login', { email: 'reset@example.com', password: 'a new password' })).status, 200);
});

test('forgot answers the same for an unknown email and sends nothing', async () => {
  mail.length = 0;
  const res = await call('POST', '/auth/forgot', { email: 'ghost@example.com' });
  assert.equal(res.status, 200);
  assert.equal(mail.length, 0);
});

test('delete account: needs the password, then the account and its sessions are gone', async () => {
  const s = await signup('gone@example.com', 'pro', '10.0.0.5');
  const wrong = await call('DELETE', '/me', { password: 'wrong wrong' }, s.token);
  assert.equal(wrong.status, 403);
  assert.equal((await call('DELETE', '/me', { password: PW }, s.token)).status, 200);
  assert.equal((await call('GET', '/me', undefined, s.token)).status, 401);
  assert.equal((await call('POST', '/auth/login', { email: 'gone@example.com', password: PW })).status, 401);
});

test('CORS: the site is allowed, another site is not, preflight answers', async () => {
  const ok = await fetch(`${API}/health`, { headers: { Origin: ORIGIN } });
  assert.equal(ok.headers.get('access-control-allow-origin'), ORIGIN);
  const other = await fetch(`${API}/health`, { headers: { Origin: 'https://evil.example' } });
  assert.equal(other.headers.get('access-control-allow-origin'), null);
  const pre = await fetch(`${API}/me`, { method: 'OPTIONS', headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'GET' } });
  assert.equal(pre.status, 204);
  assert.match(pre.headers.get('access-control-allow-headers'), /Authorization/);
});

test('sign-ups from one address are limited', async () => {
  let last;
  for (let i = 0; i < 11; i += 1) last = await signup(`bulk${i}@example.com`, 'free', '10.0.0.9');
  assert.equal(last.status, 429);
});

test('unknown routes and broken JSON answer cleanly', async () => {
  assert.equal((await call('GET', '/nope')).status, 404);
  const res = await fetch(`${API}/auth/login`, { method: 'POST', body: '{not json' });
  assert.equal(res.status, 400);
});

test('Chatty: only a paid plan gets a hand-off link; the code works once and opens a session', async () => {
  const free = await signup('chatty-free@example.com', 'free', '10.0.9.1');
  const no = await call('POST', '/chatty/handoff', {}, free.token);
  assert.equal(no.status, 403); assert.equal(no.error, 'needs_plan');
  assert.equal((await call('GET', '/me', undefined, free.token)).user.chatty, false);

  const paid = await signup('chatty-pro@example.com', 'pro', '10.0.9.2');
  assert.equal(paid.user.chatty, true);
  const h = await call('POST', '/chatty/handoff', {}, paid.token);
  assert.equal(h.ok, true);
  const code = new URL(h.url).searchParams.get('edg');
  assert.match(code, /^[0-9a-f]{48}$/);

  const r = await call('POST', '/chatty/redeem', { code });
  assert.equal(r.ok, true); assert.equal(r.user.chatty, true); assert.equal(r.user.email, 'chatty-pro@example.com');
  assert.equal((await call('GET', '/me', undefined, r.token)).user.plan, 'pro');
  const again = await call('POST', '/chatty/redeem', { code });
  assert.equal(again.ok, false); assert.equal(again.error, 'bad_token');
  assert.equal((await call('POST', '/chatty/redeem', { code: 'nope' })).error, 'bad_token');
  assert.equal((await call('POST', '/chatty/handoff', {})).status, 401);
});
