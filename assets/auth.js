/* Who is signed in, and what they may open.

   The session token and the last answer about the account are kept in
   localStorage, so a page knows the plan before its first paint. EDAuth.refresh()
   asks the server and corrects that copy.

   Guest and free game files are static. The Worker only checks the session
   before delivering a basic or pro game. */

const EDAuth = window.EDAuth = (() => {
  const TOKEN_KEY = 'edgames-session';
  const USER_KEY = 'edgames-user';
  const PROFILE_KEY = 'edgames-active-profile';
  const ENTERED_KEY = 'edgames-entered';

  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const API = local ? `http://${location.hostname}:18791` : 'https://edgames-api.almon-cohel.workers.dev';

  /* localStorage throws in a few browsers on file:// and in private windows. */
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => {
    try {
      if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
    } catch { /* then this tab forgets it */ }
  };

  const token = () => read(TOKEN_KEY);

  function user() {
    try { return JSON.parse(read(USER_KEY)); } catch { return null; }
  }

  function save(session, account) {
    if (session && session !== token()) write(PROFILE_KEY, null);
    write(USER_KEY, JSON.stringify(account));
    if (session) write(TOKEN_KEY, session);
    markEntered();
  }

  function forget() {
    write(PROFILE_KEY, null);
    write(TOKEN_KEY, null);
    write(USER_KEY, null);
  }

  const plan = () => (token() && user() && user().plan) || 'guest';
  const canPlay = (game) => tierRank(plan()) >= tierRank(gameTier(game));

  /* Having chosen once, by signing in or by "play without an account", the
     landing page steps aside on later visits. */
  const markEntered = () => write(ENTERED_KEY, '1');
  const hasEntered = () => read(ENTERED_KEY) === '1';

  /* Rejects with the API error code and HTTP status, or a 'network' error. */
  async function call(method, path, body) {
    let res;
    try {
      res = await fetch(API + path, {
        method,
        headers: {
          ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw Object.assign(new Error('network'), { code: 'network' });
    }
    const out = await res.json().catch(() => ({ ok: false, error: 'server' }));
    if (!res.ok || !out?.ok) {
      throw Object.assign(new Error(out?.error), { code: out?.error, status: res.status });
    }
    return out;
  }

  async function paidGameSource(id) {
    const session = token();
    if (!session) return null;
    const res = await fetch(`${API}/games/${encodeURIComponent(id)}.js`, {
      headers: { Authorization: `Bearer ${session}` },
      cache: 'no-store',
      redirect: 'error',
    });
    if (res.status === 401 || res.status === 403) {
      const out = await res.json().catch(() => null);
      if (res.status === 401 && out?.error === 'signed_out') {
        if (token() === session) forget();
        return null;
      }
      if (res.status === 403 && out?.error === 'needs_plan') { await refresh(); return null; }
    }
    if (!res.ok || !res.headers.get('Content-Type')?.startsWith('text/javascript')) {
      throw new Error('paid game unavailable');
    }
    return res.blob();
  }

  async function signup(fields) {
    const out = await call('POST', '/auth/signup', { ...fields, lang: EDLang.current });
    save(out.token, out.user);
    return out.user;
  }

  async function login(email, password) {
    const out = await call('POST', '/auth/login', { email, password });
    save(out.token, out.user);
    return out.user;
  }

  /* Signing out always works here, even if the server cannot be told. */
  async function logout() {
    try { await call('POST', '/auth/logout', {}); } catch { /* the token just expires */ }
    forget();
  }

  const forgot = (email) => call('POST', '/auth/forgot', { email, lang: EDLang.current });
  const reset = (resetToken, password) => call('POST', '/auth/reset', { token: resetToken, password });

  async function setPlan(next) {
    const out = await call('POST', '/me/plan', { plan: next });
    save(null, out.user);
    return out.user;
  }

  /* Chatty (English lessons) is its own site and comes with the paid plans. The
     server hands back a one-time link that signs the parent in over there. */
  const hasChatty = () => ['basic', 'pro'].includes(plan());
  async function chattyLink() {
    const out = await call('POST', '/chatty/handoff', {});
    return out.url;
  }

  async function deleteAccount(password) {
    await call('DELETE', '/me', { password });
    forget();
  }

  async function familyCall(method, path, body) {
    const session = token();
    if (!session) throw Object.assign(new Error('signed_out'), { code: 'signed_out' });
    let out;
    try {
      out = await call(method, path, body);
    } catch (err) {
      if (session !== token()) throw Object.assign(new Error('signed_out'), { code: 'signed_out' });
      if (err.code === 'signed_out') forget();
      throw err;
    }
    if (session !== token()) throw Object.assign(new Error('signed_out'), { code: 'signed_out' });
    return out;
  }

  const profiles = async () => (await familyCall('GET', '/me/profiles')).profiles;
  const familyProgress = () => familyCall('GET', '/family/progress');
  const profileProgress = async (id) => (await familyCall('GET', `/me/progress?${new URLSearchParams({ profileId: id })}`)).progress;
  const saveProgress = (entries) => familyCall('POST', '/me/progress', { entries });
  const addProfile = async (fields) => (await familyCall('POST', '/me/profiles', fields)).profile;
  const renameProfile = async (id, nickname) => (await familyCall('POST', '/me/profiles/rename', { id, nickname })).profile;
  async function removeProfile(id) {
    await familyCall('DELETE', '/me/profiles', { id });
    if (activeProfile() === id) selectProfile(null);
  }

  const hasFamily = () => ['basic', 'pro'].includes(plan());
  const activeProfile = () => hasFamily() ? read(PROFILE_KEY) : null;
  const selectProfile = (id) => { if (token()) write(PROFILE_KEY, id || null); };

  /* Corrects the stored copy. Resolves true when the plan on this device changed.
     Only a clear "this session is over" signs anyone out; no signal never does. */
  async function refresh() {
    const session = token();
    if (!session) return false;
    const before = plan();
    try {
      const out = await call('GET', '/me');
      if (session === token()) save(null, out.user);
    } catch (err) {
      if (err.code === 'signed_out' && session === token()) forget();
    }
    return plan() !== before;
  }

  return {
    user, plan, canPlay, paidGameSource, markEntered, hasEntered, signup, login, logout, forgot, reset,
    setPlan, deleteAccount, refresh, hasChatty, chattyLink,
    hasFamily, profiles, addProfile, renameProfile, removeProfile, activeProfile, selectProfile, familyProgress, profileProgress, saveProgress,
    profileAvatars: Object.freeze({ fox: '🦊', owl: '🦉', frog: '🐸', cat: '🐱', bear: '🐻', rabbit: '🐰' }),
    profileAges: Object.freeze(['3-5', '6-8', '9-11']),
  };
})();
