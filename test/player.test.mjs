/* The game layer: the piece that makes "back" keep a child's round instead of
   throwing it away. It holds a few live frames, pauses the hidden ones, drops
   the one left longest ago, and drives the history entry behind the home
   screen — the most moving parts of anything in assets/, and nothing tested it.

     node --test test/

   The page it needs is small enough to stand in for: a div, some iframes, a
   history stack that really pushes and pops, and listeners that can be fired.
   No browser, no network, nothing real. */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './browser.mjs';

/* A page that remembers what was done to it. */
function fakePage() {
  const listeners = { window: new Map(), document: new Map() };
  const on = (bag) => (type, fn) => {
    if (!bag.has(type)) bag.set(type, []);
    bag.get(type).push(fn);
  };
  const fire = (bag, type, event) => (bag.get(type) || []).forEach((fn) => fn(event));

  const element = (tag) => {
    const el = {
      tag, hidden: false, className: '', title: '', src: '', children: [], removed: false,
      classList: {
        names: new Set(),
        add(n) { this.names.add(n); },
        remove(n) { this.names.delete(n); },
        contains(n) { return this.names.has(n); },
        toggle(n, on) { if (on) this.add(n); else this.remove(n); },
      },
      style: {}, dataset: {},
      append(child) { this.children.push(child); },
      remove() { this.removed = true; },
      setAttribute() {}, addEventListener: () => {},
      /* An iframe whose page is not loaded has no window to reach into — which
         is also what a cross-origin frame looks like from here. */
      contentWindow: null,
    };
    return el;
  };

  const body = element('body');
  const page = {
    document: {
      body,
      documentElement: element('html'),
      readyState: 'complete',
      createElement: element,
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: on(listeners.document),
    },
    /* A history that really keeps a stack, so back() is a real step back. */
    history: {
      stack: [{ state: null }],
      get state() { return this.stack[this.stack.length - 1].state; },
      pushState(state, _title, url) { this.stack.push({ state, url }); },
      replaceState(state, _title, url) { this.stack[this.stack.length - 1] = { state, url }; },
      back() {
        if (this.stack.length > 1) this.stack.pop();
        fire(listeners.window, 'popstate', { state: this.state });
      },
    },
    addEventListener: on(listeners.window),
    fireWindow: (type, event) => fire(listeners.window, type, event),
    fireDocument: (type, event) => fire(listeners.document, type, event),
    frames: () => body.children.flatMap((c) => c.children.filter((f) => f.tag === 'iframe')),
    layer: () => body.children.find((c) => c.className === 'player'),
  };
  return page;
}

function site(url = 'http://127.0.0.1:8080/play.html') {
  const page = fakePage();
  const music = { wanted: null, want(on) { this.wanted = on; } };
  const bag = load(['assets/i18n.js', 'assets/catalog.js', 'assets/tiers.js', 'assets/player.js'], {
    expose: ['EDPlayer', 'GAMES', 'gameById'],
    url,
    stubs: { document: page.document, history: page.history, addEventListener: page.addEventListener, EDMusic: music },
  });
  return { ...bag, page, music };
}

const QUIET = 'color-pop';          // no sounds of its own: the tune plays under it
const LOUD = 'animal-sounds';       // sound: true in the catalog

test('opening a game lays a frame over the home screen and pushes one entry', () => {
  const { EDPlayer, page } = site();
  assert.equal(EDPlayer.open(`game.html?id=${QUIET}`), true);
  assert.equal(EDPlayer.current, QUIET);
  assert.equal(page.frames().length, 1);
  assert.equal(page.frames()[0].src, `game.html?id=${QUIET}`);
  assert.equal(page.layer().hidden, false);
  assert.equal(page.document.body.classList.contains('playing'), true);
  assert.equal(page.history.stack.length, 2);
  assert.equal(page.history.state.edPlay, QUIET);
});

test('a link to a game that is not in the catalog is not opened', () => {
  const { EDPlayer, page } = site();
  assert.equal(EDPlayer.open('game.html?id=a-game-that-was-renamed'), false);
  assert.equal(EDPlayer.open('game.html'), false);
  assert.equal(page.frames().length, 0);
  assert.equal(page.history.stack.length, 1);
});

test('back hides the layer and leaves the frame alive underneath', () => {
  const { EDPlayer, page, music } = site();
  EDPlayer.open(`game.html?id=${QUIET}`);
  EDPlayer.close();
  assert.equal(page.layer().hidden, true);
  assert.equal(page.frames().length, 1, 'the round is kept: the frame is hidden, not removed');
  assert.equal(page.frames()[0].removed, false);
  assert.equal(EDPlayer.current, null);
  assert.equal(page.document.body.classList.contains('playing'), false);
  assert.equal(music.wanted, true, 'the tune comes back on the home screen');
});

test('the same game opened again is the same frame, where it was left', () => {
  const { EDPlayer, page } = site();
  EDPlayer.open(`game.html?id=${QUIET}`);
  const first = page.frames()[0];
  EDPlayer.close();
  EDPlayer.open(`game.html?id=${QUIET}`);
  assert.equal(page.frames().length, 1);
  assert.equal(page.frames()[0], first);
});

test('the tune stops only for a game with sounds of its own', () => {
  const { EDPlayer, music } = site();
  EDPlayer.open(`game.html?id=${QUIET}`);
  assert.equal(music.wanted, true);
  EDPlayer.open(`game.html?id=${LOUD}`);
  assert.equal(music.wanted, false);
});

test('only four games stay alive, and the one left longest ago goes first', () => {
  const { EDPlayer, GAMES, page } = site();
  const ids = Array.from(GAMES).filter((g) => g.status === 'ready' && !g.tier).slice(0, 5).map((g) => g.id);
  ids.forEach((id) => EDPlayer.open(`game.html?id=${id}`));
  assert.equal(page.frames().filter((f) => !f.removed).length, 4);
  const live = page.frames().filter((f) => !f.removed).map((f) => f.src);
  assert.ok(!live.includes(`game.html?id=${ids[0]}`), 'the first game opened is the one dropped');
  ids.slice(1).forEach((id) => assert.ok(live.includes(`game.html?id=${id}`), `${id} is still alive`));
});

test('the game in front is never the one dropped', () => {
  const { EDPlayer, GAMES, page } = site();
  const ids = Array.from(GAMES).filter((g) => g.status === 'ready' && !g.tier).slice(0, 5).map((g) => g.id);
  ids.slice(0, 4).forEach((id) => EDPlayer.open(`game.html?id=${id}`));
  EDPlayer.open(`game.html?id=${ids[0]}`);      // back to the first, so it is in front and the oldest
  EDPlayer.open(`game.html?id=${ids[4]}`);
  const live = page.frames().filter((f) => !f.removed).map((f) => f.src);
  assert.ok(live.includes(`game.html?id=${ids[0]}`), 'the game that was in front is kept');
  assert.equal(live.length, 4);
});

test('a reload while a game was open comes back to it, and a stale address does not', () => {
  const back = site(`http://127.0.0.1:8080/play.html#play=${QUIET}`);
  assert.equal(back.EDPlayer.current, QUIET);
  assert.equal(back.page.frames().length, 1);

  const stale = site('http://127.0.0.1:8080/play.html#play=a-game-that-was-renamed');
  assert.equal(stale.EDPlayer.current, null);
  assert.equal(stale.page.frames().length, 0);
});

test('the browser pressing back on a history entry for a game since renamed does not break the layer', () => {
  const { EDPlayer, page } = site();
  EDPlayer.open(`game.html?id=${QUIET}`);
  /* What a history entry from before a rename looks like: the id is gone from
     the catalog, but the browser still has the entry. Going forward on to it
     must not throw, or the layer is left half open with nothing in it. */
  page.fireWindow('popstate', { state: { edPlay: 'a-game-that-was-renamed', href: 'game.html?id=a-game-that-was-renamed' } });
  assert.equal(page.frames().filter((f) => !f.removed).length, 1, 'no frame is made for a game that is not there');
  assert.equal(page.layer().hidden, true, 'the layer closes rather than showing an empty frame');
  assert.equal(EDPlayer.current, null);
});

test('a click on a game link opens the layer, and a new-tab click is left alone', () => {
  const { page, EDPlayer } = site();
  const link = { getAttribute: () => `game.html?id=${QUIET}`, closest(sel) { return sel === 'a[href^="game.html"]' ? this : null; } };
  let prevented = false;
  page.fireDocument('click', { target: { closest: (sel) => link.closest(sel) }, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(EDPlayer.current, QUIET);

  const other = site();
  let prevented2 = false;
  other.page.fireDocument('click', { target: { closest: (sel) => link.closest(sel) }, metaKey: true, preventDefault() { prevented2 = true; } });
  assert.equal(prevented2, false, 'a new-tab click belongs to the browser');
  assert.equal(other.EDPlayer.current, null);
});

test('a malformed play escape leaves the home screen usable', () => {
  const { EDPlayer } = site('http://127.0.0.1/play.html#play=%FF');
  assert.equal(EDPlayer.current, null);
  assert.equal(EDPlayer.open('game.html?id=color-pop'), true);
});

test('a game finishing loading after Back pauses until reopened', () => {
  const { EDPlayer, page } = site();
  const create = page.document.createElement;
  let loaded;
  page.document.createElement = tag => {
    const el = create(tag);
    if (tag === 'iframe') el.addEventListener = (type, fn) => { if (type === 'load') loaded = fn; };
    return el;
  };
  EDPlayer.open('game.html?id=color-pop');
  EDPlayer.close();
  let paused = false;
  page.frames()[0].contentWindow = {
    EDPause: { pause() { paused = true; }, resume() { paused = false; } },
    focus() {},
  };
  loaded();
  assert.equal(paused, true);
  EDPlayer.open('game.html?id=color-pop');
  assert.equal(paused, false);
});
