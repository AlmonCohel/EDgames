/* The shell the games sit in: the language, the kid theme, the plan a visitor
   is on, and the "carry on where you left off" card. All of it decides what a
   child sees before anything is drawn, all of it reads localStorage, and none
   of it was tested.

     node --test test/

   The browser files run in a vm with a stand-in document and localStorage; the
   one that calls the accounts API is given a fetch that refuses, so a test can
   prove the site still works with the server unreachable without ever reaching
   for it. */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './browser.mjs';

const SHELL = ['assets/i18n.js', 'assets/catalog.js', 'assets/tiers.js', 'assets/auth.js', 'assets/recent.js'];
const NAMES = ['EDLang', 'EDTheme', 'EDAuth', 'EDRecent', 'UI', 'GAMES', 'gameById', 'tierRank', 'gameTier', 'tierById'];

/* A fetch that fails the test if the site ever calls out. */
const noNetwork = () => { throw new Error('a test must not call the network'); };

const shell = (opts = {}) => load(SHELL, { expose: NAMES, fetch: noNetwork, ...opts });

/* ---- language ---- */

test('Hebrew is the default and stays out of the url', () => {
  const { EDLang } = shell();
  assert.equal(EDLang.current, 'he');
  assert.equal(EDLang.stamp(new URLSearchParams('lang=he')).toString(), '');
  assert.equal(EDLang.stamp(new URLSearchParams()).toString(), '');
});

test('a link in English opens in English, and carries it on', () => {
  const { EDLang, storage } = shell({ url: 'http://127.0.0.1:8080/play.html?lang=en' });
  assert.equal(EDLang.current, 'en');
  assert.equal(EDLang.stamp(new URLSearchParams()).toString(), 'lang=en');
  assert.equal(storage.getItem('edgames-lang'), 'en', 'the shared link also sets the choice for later visits');
});

test('the url wins over the stored choice, and nonsense in it does not', () => {
  const stored = shell();
  stored.EDLang.set('en');                                  // writes the choice, then reloads
  const { EDLang } = shell({ url: 'http://127.0.0.1:8080/play.html?lang=klingon' });
  assert.equal(EDLang.current, 'he');
});

test('a string a language has not been written in reads in Hebrew rather than blank', () => {
  const { EDLang, UI } = shell({ url: 'http://127.0.0.1:8080/play.html?lang=en' });
  assert.equal(EDLang.t('card.age'), UI.en['card.age']);
  assert.equal(EDLang.t('no.such.key'), '');
  delete UI.en['card.age'];
  assert.equal(EDLang.t('card.age'), UI.he['card.age'], 'an untranslated key falls back, it does not empty the badge');
});

test('pick takes a both-languages field, a plain string, or nothing', () => {
  const { EDLang } = shell({ url: 'http://127.0.0.1:8080/play.html?lang=en' });
  assert.equal(EDLang.pick({ he: 'עברית', en: 'English' }), 'English');
  assert.equal(EDLang.pick({ he: 'עברית' }), 'עברית', 'a field written in Hebrew only still reads');
  assert.equal(EDLang.pick('plain'), 'plain');
  assert.equal(EDLang.pick(undefined), '');
});

/* ---- the kid theme ---- */

test('the kid theme comes off the url, then the store, then the studio default', () => {
  assert.equal(shell().EDTheme.current, 'default');
  assert.equal(shell({ url: 'http://127.0.0.1:8080/play.html?theme=princess' }).EDTheme.current, 'princess');
  assert.equal(shell({ url: 'http://127.0.0.1:8080/play.html?theme=batman' }).EDTheme.current, 'default');

  const site = shell();
  site.EDTheme.set('spiderman');
  assert.equal(site.storage.getItem('edgames-kid-theme'), 'spiderman');
  assert.equal(site.document.documentElement.dataset.kidTheme, 'spiderman');
});

test('a theme tried out from a link is not kept', () => {
  const site = shell({ url: 'http://127.0.0.1:8080/play.html?theme=princess' });
  assert.equal(site.EDTheme.current, 'princess');
  assert.equal(site.storage.getItem('edgames-kid-theme'), 'princess');
});

/* ---- plans ---- */

test('the plan ids are the ones the server knows', () => {
  const { TIERS, PLAN_IDS } = load(['assets/tiers.js'], { expose: ['TIERS', 'PLAN_IDS'] });
  const worker = load(['assets/tiers.js'], { expose: [] });   // keeps the loader honest about reuse
  assert.ok(worker);
  const names = Array.from(TIERS).map((t) => t.id).join(',');
  assert.equal(names, 'guest,free,basic,pro');
  assert.equal(Array.from(PLAN_IDS).join(','), 'free,basic,pro');
});

test('without an account a visitor plays the open games and nothing else', () => {
  const { EDAuth, GAMES, gameTier } = shell();
  assert.equal(EDAuth.plan(), 'guest');
  const open = Array.from(GAMES).find((g) => gameTier(g) === 'guest');
  const paid = Array.from(GAMES).find((g) => gameTier(g) === 'pro');
  assert.equal(EDAuth.canPlay(open), true);
  assert.equal(EDAuth.canPlay(paid), false);
});

test('each plan opens its own games and everything under them', () => {
  const site = shell();
  const { EDAuth, GAMES, gameTier, tierRank } = site;
  const sample = {};
  Array.from(GAMES).forEach((g) => { sample[gameTier(g)] = sample[gameTier(g)] || g; });

  ['free', 'basic', 'pro'].forEach((plan) => {
    site.storage.setItem('edgames-session', 'a-made-up-token');
    site.storage.setItem('edgames-user', JSON.stringify({ plan }));
    assert.equal(EDAuth.plan(), plan);
    Object.entries(sample).forEach(([tier, game]) => {
      const expected = tierRank(plan) >= tierRank(tier);
      assert.equal(EDAuth.canPlay(game), expected, `${plan} and a ${tier} game`);
    });
  });
});

test('half a session is no session', () => {
  const site = shell();
  const paid = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'pro');

  site.storage.setItem('edgames-user', JSON.stringify({ plan: 'pro' }));
  assert.equal(site.EDAuth.plan(), 'guest', 'an account with no token is not signed in');
  assert.equal(site.EDAuth.canPlay(paid), false);

  site.storage.clear();
  site.storage.setItem('edgames-session', 'a-made-up-token');
  assert.equal(site.EDAuth.plan(), 'guest', 'a token with no account is not signed in either');

  site.storage.setItem('edgames-user', 'not json at all');
  assert.equal(site.EDAuth.user(), null);
  assert.equal(site.EDAuth.plan(), 'guest');
});

test('a plan the server invented and this copy does not know opens nothing paid', () => {
  const site = shell();
  site.storage.setItem('edgames-session', 'a-made-up-token');
  site.storage.setItem('edgames-user', JSON.stringify({ plan: 'platinum' }));
  const paid = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'pro');
  assert.equal(site.EDAuth.canPlay(paid), false, 'an unknown plan must not unlock more than a guest has');
});

test('a private window, where localStorage throws, still plays the open games', () => {
  const site = shell({ storageThrows: true });
  const open = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'guest');
  assert.equal(site.EDAuth.plan(), 'guest');
  assert.equal(site.EDAuth.canPlay(open), true);
  assert.equal(site.EDAuth.hasEntered(), false);
  site.EDAuth.markEntered();                      // must not throw
  assert.equal(site.EDRecent.read(), null);
  site.EDRecent.write('color-pop');               // must not throw
  assert.equal(site.EDRecent.game(), null);
});

/* ---- the last game played ---- */

test('the last game played comes back with its step', () => {
  const site = shell();
  const game = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'guest');
  site.EDRecent.write(game.id, 'two');
  const back = site.EDRecent.game();
  assert.equal(back.id, game.id);
  assert.equal(back.lastSetId, 'two');
});

test('a game with no steps is remembered by its id alone', () => {
  const site = shell();
  const game = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'guest');
  site.EDRecent.write(game.id);
  assert.equal(site.storage.getItem('edgames-last-played'), game.id);
  assert.equal(site.EDRecent.game().lastSetId, undefined);
});

test('a visit from before a rename, or on a plan that no longer opens it, is not offered', () => {
  const site = shell();
  site.EDRecent.write('a-game-that-was-renamed', 'one');
  assert.equal(site.EDRecent.game(), null, 'the catalog is the authority');

  const paid = Array.from(site.GAMES).find((g) => site.gameTier(g) === 'pro');
  site.EDRecent.write(paid.id);
  assert.equal(site.EDRecent.game(), null, 'signed out of the plan that opened it');

  site.storage.setItem('edgames-session', 'a-made-up-token');
  site.storage.setItem('edgames-user', JSON.stringify({ plan: 'pro' }));
  assert.equal(site.EDRecent.game().id, paid.id);
});

test('nothing played yet is nothing offered', () => {
  const site = shell();
  assert.equal(site.EDRecent.read(), null);
  assert.equal(site.EDRecent.game(), null);
});

for (const response of [{ ok: true, user: { plan: 'pro' } }, { ok: false, error: 'signed_out' }]) {
  test('late refresh preserves a replacement session on ' + (response.error || 'success'), async () => {
    const { storage, EDAuth } = shell({ fetch: async () => ({ json: async () => response }) });
    storage.setItem('edgames-session', 'old');
    storage.setItem('edgames-user', JSON.stringify({ plan: 'pro' }));
    const pending = EDAuth.refresh();
    storage.setItem('edgames-session', 'new');
    storage.setItem('edgames-user', JSON.stringify({ plan: 'free' }));
    await pending;
    assert.equal(EDAuth.plan(), 'free');
    assert.equal(storage.getItem('edgames-session'), 'new');
  });
}
