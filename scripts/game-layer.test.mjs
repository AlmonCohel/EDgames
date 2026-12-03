/* The game layer (assets/player.js) — the frames a child's games live in while
   the home screen stays underneath. Run with node --test scripts/game-layer.test.mjs.

   Nothing real is touched: the catalog and the plan rules are the project's own
   source, the browser around them is the small stand-in below, and no request
   ever leaves the machine. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = (file) => readFileSync(new URL(`../assets/${file}`, import.meta.url), 'utf8');
const tick = () => new Promise((done) => { setTimeout(done, 0); });

const profileA = '10000000-0000-4000-8000-000000000001';
const profileB = '10000000-0000-4000-8000-000000000002';

/* ---- the stand-in browser ---- */

class Element {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.parentNode = null;
    this.hidden = false;
    this.className = '';
    this.attributes = new Map();
    this.handlers = new Map();
    const names = new Set();
    this.classList = {
      add: (name) => names.add(name),
      remove: (name) => names.delete(name),
      contains: (name) => names.has(name),
    };
    if (this.tagName === 'IFRAME') {
      this.contentWindow = {
        focus() {},
        EDPause: { paused: false, pause() { this.paused = true; }, resume() { this.paused = false; } },
      };
    }
  }

  append(...kids) {
    for (const kid of kids) { kid.parentNode = this; this.children.push(kid); }
  }

  remove() {
    const list = this.parentNode?.children;
    if (list) list.splice(list.indexOf(this), 1);
    this.parentNode = null;
    this.removed = true;
  }

  setAttribute(name, value) { this.attributes.set(name, String(value)); }

  removeAttribute(name) { this.attributes.delete(name); }

  hasAttribute(name) { return this.attributes.has(name); }

  addEventListener(type, fn) {
    if (!this.handlers.has(type)) this.handlers.set(type, []);
    this.handlers.get(type).push(fn);
  }

  dispatch(type, event = {}) {
    (this.handlers.get(type) || []).forEach((fn) => fn(event));
  }
}

function startLayer({ plan = 'guest', profile = null, hash = '' } = {}) {
  const body = new Element('body');
  /* The home screen the layer lays itself over, as play.html wraps it. */
  const chassis = new Element('div');
  chassis.className = 'console-chassis';
  body.append(chassis);
  const listeners = new Map();
  const on = (type, fn) => {
    if (!listeners.has(type)) listeners.set(type, []);
    listeners.get(type).push(fn);
  };
  const fire = (type, event) => (listeners.get(type) || []).forEach((fn) => fn(event));

  const location = { protocol: 'http:', hostname: '127.0.0.1', pathname: '/play.html', search: '', hash };
  Object.defineProperty(location, 'href', {
    get() { return `http://127.0.0.1${this.pathname}${this.search}${this.hash}`; },
  });
  const goTo = (url) => {
    const next = new URL(url, 'http://127.0.0.1/');
    location.pathname = next.pathname;
    location.search = next.search;
    location.hash = next.hash;
  };

  /* Back and forward hand control to the page in a later task, as a browser
     does, so anything the caller runs straight after close() still sees the
     entry it is leaving. */
  const entries = [{ state: null, url: location.href }];
  let at = 0;
  const step = (to) => {
    if (to < 0 || to >= entries.length) return;
    at = to;
    goTo(entries[at].url);
    setTimeout(() => fire('popstate', { state: entries[at].state }), 0);
  };
  const history = {
    get state() { return entries[at].state; },
    get length() { return entries.length; },
    pushState(state, _title, url) {
      entries.length = at + 1;
      entries.push({ state, url: new URL(url, 'http://127.0.0.1/').href });
      at += 1;
      goTo(url);
    },
    replaceState(state, _title, url) {
      entries[at] = { state, url: new URL(url ?? location.href, 'http://127.0.0.1/').href };
      goTo(entries[at].url);
    },
    back() { step(at - 1); },
    forward() { step(at + 1); },
  };

  const localStorage = {
    store: new Map(),
    getItem(key) { return this.store.has(key) ? this.store.get(key) : null; },
    setItem(key, value) { this.store.set(key, String(value)); },
    removeItem(key) { this.store.delete(key); },
  };
  if (plan !== 'guest') {
    localStorage.setItem('edgames-session', 'synthetic-session');
    localStorage.setItem('edgames-user', JSON.stringify({ plan }));
  }
  if (profile) localStorage.setItem('edgames-active-profile', profile);

  const locked = [];
  const window = { addEventListener: on, openLock: (game) => locked.push(game?.id ?? null) };
  const document = {
    readyState: 'complete',
    body,
    addEventListener: on,
    createElement: (tag) => new Element(tag),
    querySelector: (selector) => (selector === '.console-chassis' ? chassis : null),
  };

  const context = createContext({
    window, document, location, history, localStorage, console,
    URL, URLSearchParams, fetch: () => Promise.reject(new Error('offline')),
    setTimeout, clearTimeout, Date,
    EDLang: { current: 'he', pick: (field) => field?.he ?? '', stamp: (params) => params },
    openLock: (game) => locked.push(game?.id ?? null),
  });
  runInContext(read('tiers.js'), context);
  runInContext(read('catalog.js'), context);
  runInContext(read('auth.js'), context);
  runInContext(read('player.js'), context);

  const player = window.EDPlayer;
  const layer = () => body.children.find((el) => el.className === 'player') || null;
  return {
    player, locked, history, location, localStorage, fire, body,
    layer,
    homeScreenReachable: () => !chassis.hasAttribute('inert'),
    /* The frames still alive, oldest first, by the game each one holds. */
    frames: () => (layer()?.children || []).map((frame) => new URL(frame.src, 'http://127.0.0.1/').searchParams.get('id')),
    shown: () => (layer()?.children || []).filter((frame) => !frame.hidden)
      .map((frame) => new URL(frame.src, 'http://127.0.0.1/').searchParams.get('id')),
    paused: (id) => {
      const frame = (layer()?.children || []).find((f) => new URL(f.src, 'http://127.0.0.1/').searchParams.get('id') === id);
      return frame?.contentWindow.EDPause.paused;
    },
    open: async (id) => { player.open(`game.html?id=${id}`); await tick(); },
    selectProfile(id) { localStorage.setItem('edgames-active-profile', id); },
    setPlan(next) { localStorage.setItem('edgames-user', JSON.stringify({ plan: next })); },
  };
}

/* ---- what the layer is for ---- */

test('a game opens in the layer, and opening it again is the same frame', async () => {
  const app = startLayer();
  await app.open('color-pop');
  assert.deepEqual(app.frames(), ['color-pop']);
  assert.equal(app.layer().hidden, false);
  assert.equal(app.player.current, 'color-pop');
  assert.equal(app.history.state.edPlay, 'color-pop');
  assert.equal(app.location.hash, '#play=color-pop');

  const first = app.layer().children[0];
  app.player.close();
  await tick();
  assert.equal(app.layer().hidden, true, 'back puts the layer away');
  assert.equal(app.player.current, null);

  await app.open('color-pop');
  assert.equal(app.layer().children[0], first, 'the same frame comes back, where the child left it');
  assert.equal(app.history.length, 2, 'reopening does not pile up history entries');
});

test('only four games stay alive, and never the one on screen', async () => {
  const app = startLayer();
  for (const id of ['color-pop', 'letter-hunt', 'shape-match', 'memory-pairs']) await app.open(id);
  assert.deepEqual(app.frames(), ['color-pop', 'letter-hunt', 'shape-match', 'memory-pairs']);

  await app.open('frog-hops');
  assert.deepEqual(app.frames(), ['letter-hunt', 'shape-match', 'memory-pairs', 'frog-hops'],
    'the game left longest ago is the one dropped');

  /* Back to an older one, then a new game: the one on screen is safe. */
  await app.open('letter-hunt');
  await app.open('tower-steps');
  assert.ok(app.frames().includes('letter-hunt'), 'the game being played is never evicted');
  assert.equal(app.frames().length, 4);
});

test('the game on screen is the only one running', async () => {
  const app = startLayer();
  await app.open('color-pop');
  await app.open('letter-hunt');
  assert.deepEqual(app.shown(), ['letter-hunt']);
  assert.equal(app.paused('color-pop'), true, 'the game behind is held');
  assert.equal(app.paused('letter-hunt'), false);

  app.player.close();
  await tick();
  assert.equal(app.paused('letter-hunt'), true, 'putting the layer away holds the open game too');
});

test('opening the game already on screen does not make back a no-op', async () => {
  const app = startLayer();
  await app.open('color-pop');
  const before = app.history.length;
  await app.open('color-pop');
  assert.equal(app.history.length, before, 'the same game twice is still one entry to come back out of');

  app.player.close();
  await tick();
  assert.equal(app.layer().hidden, true, 'one back leaves the game');
  assert.equal(app.player.current, null);
  assert.equal(app.location.hash, '');
});

test('the home screen behind a game is out of reach until the game is put away', async () => {
  const app = startLayer();
  assert.equal(app.homeScreenReachable(), true);
  await app.open('color-pop');
  assert.equal(app.homeScreenReachable(), false,
    'a cartridge behind the game must not be openable with the keyboard');
  app.player.close();
  await tick();
  assert.equal(app.homeScreenReachable(), true, 'and it comes back the moment the layer is away');
});

test("the browser's back and forward move in and out of the layer", async () => {
  const app = startLayer();
  await app.open('color-pop');
  app.history.back();
  await tick();
  assert.equal(app.layer().hidden, true);
  app.history.forward();
  await tick();
  assert.equal(app.layer().hidden, false);
  assert.equal(app.player.current, 'color-pop');
  assert.equal(app.paused('color-pop'), false, 'coming back lets the game run again');
});

test('a reload with a game open comes back to it, and a stale address does not', async () => {
  const app = startLayer({ hash: '#play=color-pop' });
  await tick();
  assert.deepEqual(app.frames(), ['color-pop']);
  assert.equal(app.layer().hidden, false);

  const gone = startLayer({ hash: '#play=a-game-that-was-renamed' });
  await tick();
  assert.equal(gone.layer(), null, 'an id no longer in the catalog opens nothing');
  assert.deepEqual(gone.locked, []);
});

/* ---- plans ---- */

test('a game above the plan never opens; the plan dialog does', async () => {
  const app = startLayer();
  assert.equal(app.player.open('game.html?id=mini-sudoku'), false);
  await tick();
  assert.deepEqual(app.locked, ['mini-sudoku']);
  assert.equal(app.layer(), null, 'no frame is made for a game the child cannot play');
  assert.equal(app.location.hash, '', 'and nothing is written to the address');

  const pro = startLayer({ plan: 'pro' });
  await pro.open('mini-sudoku');
  assert.deepEqual(pro.frames(), ['mini-sudoku']);
});

test('a plan that drops elsewhere takes its games out of the layer', async () => {
  const app = startLayer({ plan: 'pro' });
  await app.open('color-pop');
  await app.open('mini-sudoku');
  app.setPlan('free');
  app.player.clearLocked();
  await tick();
  assert.deepEqual(app.frames(), ['color-pop'], 'the paid game is gone');
  assert.equal(app.layer().hidden, true, 'and the layer closed, because that game was open');
  assert.equal(app.player.current, null, 'no other game is brought up in its place');
  assert.equal(app.location.hash, '', 'the address is back on the home screen');
});

test('a game denied by the Worker is dropped, but only by its own frame', async () => {
  const app = startLayer({ plan: 'pro' });
  await app.open('color-pop');
  await app.open('mini-sudoku');
  const frame = app.layer().children.at(-1);
  assert.equal(app.player.deny('mini-sudoku', { not: 'the frame' }), false);
  assert.deepEqual(app.frames(), ['color-pop', 'mini-sudoku']);

  assert.equal(app.player.deny('mini-sudoku', frame.contentWindow), true);
  await tick();
  assert.deepEqual(app.frames(), ['color-pop']);
  assert.deepEqual(app.locked, ['mini-sudoku']);
  assert.equal(app.layer().hidden, true, 'the plan dialog is shown on the home screen, not over a game');
  assert.equal(app.player.current, null);
  assert.equal(app.location.hash, '');
});

test('a game that failed to load is thrown away so opening it tries again', async () => {
  const app = startLayer();
  await app.open('color-pop');
  const frame = app.layer().children[0];
  assert.equal(app.player.discard('color-pop', { not: 'the frame' }), false);
  assert.equal(app.player.discard('color-pop', frame.contentWindow), true);
  assert.deepEqual(app.frames(), []);

  await app.open('color-pop');
  assert.deepEqual(app.frames(), ['color-pop']);
  assert.notEqual(app.layer().children[0], frame, 'a fresh frame, not the broken one');
});

/* ---- more than one child on one account ---- */

test("switching child puts away the other child's games", async () => {
  const app = startLayer({ plan: 'pro', profile: profileA });
  await app.open('color-pop');
  await app.open('mini-sudoku');
  assert.equal(app.frames().length, 2);

  app.selectProfile(profileB);
  app.player.clearOtherProfiles();
  await tick();
  assert.deepEqual(app.frames(), [], "nothing of the first child's round is left");
  assert.equal(app.layer().hidden, true);
  assert.equal(app.player.current, null, 'the next child lands on the home screen, not in a game');
  assert.equal(app.location.hash, '');

  await app.open('color-pop');
  assert.deepEqual(app.frames(), ['color-pop'], 'the second child starts their own');
});

test("a game left open by one child is not handed to the next", async () => {
  const app = startLayer({ plan: 'pro', profile: profileA });
  await app.open('color-pop');
  const first = app.layer().children[0];
  app.player.close();
  await tick();

  app.selectProfile(profileB);
  await app.open('color-pop');
  assert.notEqual(app.layer().children[0], first, 'the second child gets a fresh round');
  assert.deepEqual(app.frames(), ['color-pop']);
});
