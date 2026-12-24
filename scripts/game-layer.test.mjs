/* The game layer (assets/player.js) — the frames a child's games live in while
   the home screen stays underneath. Run with node --test scripts/game-layer.test.mjs.

   Runs the catalog and player source in a stand-in browser with no network. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = (file) => readFileSync(new URL(`../assets/${file}`, import.meta.url), 'utf8');
const tick = () => new Promise((done) => { setTimeout(done, 0); });

/* ---- the stand-in browser ---- */

class Element {
  constructor(tag) {
    this.parent = null;
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.hidden = false;
    this.className = '';
    this.attributes = new Map();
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

  append(child) { child.parent = this; this.children.push(child); }

  remove() { this.parent.children.splice(this.parent.children.indexOf(this), 1); }

  setAttribute(name, value) { this.attributes.set(name, String(value)); }

  removeAttribute(name) { this.attributes.delete(name); }

  hasAttribute(name) { return this.attributes.has(name); }

  addEventListener() {}
}

function startLayer({ hash = '', search = '' } = {}) {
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

  const location = { protocol: 'http:', hostname: '127.0.0.1', pathname: '/play.html', search, hash };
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

  const window = { addEventListener: on };
  const document = {
    readyState: 'complete',
    body,
    addEventListener: on,
    createElement: (tag) => new Element(tag),
    querySelector: (selector) => (selector === '.console-chassis' ? chassis : null),
  };

  const locked = [];
  const storage = new Map([['edgames-session', 'demo'], ['edgames-user', '{"plan":"pro"}']]);
  const context = createContext({
    localStorage: { getItem: key => storage.get(key) },
    openLock: game => locked.push(game.id),
    window, document, location, history,
    URL, URLSearchParams, Date,
    EDLang: { current: 'he', pick: (field) => field?.he ?? '', stamp: (params) => params },
  });
  runInContext(read('catalog.js'), context);
  runInContext(read('tiers.js'), context);
  runInContext(read('auth.js'), context);
  runInContext(read('player.js'), context);

  const player = window.EDPlayer;
  const layer = () => body.children.find((el) => el.className === 'player') || null;
  return {
    player, history, location, locked, logout: () => storage.clear(),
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
});

test('back to a removed game returns home without reopening the preceding game', async () => {
  const app = startLayer({ search: '?lang=en' });
  await app.open('color-pop');
  app.history.pushState(
    { edPlay: 'removed-game', href: 'game.html?id=removed-game' },
    '',
    '/play.html?lang=en#play=removed-game',
  );
  await app.open('letter-hunt');
  const length = app.history.length;

  app.history.back();
  await tick();
  assert.equal(app.player.current, null);
  assert.equal(app.layer().hidden, true);
  assert.equal(app.paused('letter-hunt'), true);
  assert.equal(app.homeScreenReachable(), true);
  assert.equal(app.location.hash, '');
  assert.equal(app.location.search, '?lang=en');
  assert.equal(app.history.state, null);
  assert.equal(app.history.length, length);

  app.history.forward();
  await tick();
  assert.equal(app.player.current, 'letter-hunt');
});

test('Forward after logout cannot resume a cached paid game', async () => {
  const app = startLayer();
  await app.open('mini-sudoku');
  assert.equal(app.player.current, 'mini-sudoku');
  app.history.back();
  await tick();
  app.logout();
  app.history.forward();
  await tick();
  assert.equal(app.player.current, null);
  assert.deepEqual(app.locked, ['mini-sudoku']);
  assert.equal(app.location.hash, '');
});
