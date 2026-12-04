/* Runs the site's own browser files in Node, so their logic can be tested
   without a browser and without touching anything real.

   The files in `assets/` are plain scripts, not modules: they declare
   `const GAMES`, `const EDLang` and so on at the top of the file and expect the
   next <script> tag to see them. A separate vm.runInContext per file would give
   each one its own lexical scope and catalog.js's GAMES would be invisible to
   auth.js, so `load()` joins the files into one script, exactly the way the
   page's <script> tags do, and runs that.

   The stand-in document, localStorage and location are the smallest thing the
   files touch while loading — enough for them to reach their first line of
   logic, not a DOM. Nothing here reads or writes anything outside the
   process. */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
export const read = (relative) => readFileSync(join(repoRoot, relative), 'utf8');

/* localStorage, including the browsers that throw instead of answering (a
   private window, or the site opened as a file) — every assets/ file claims to
   survive that, so a test has to be able to ask for it. */
function fakeStorage({ throws = false } = {}) {
  const map = new Map();
  const bang = () => { throw new Error('storage is not available here'); };
  return {
    getItem: (k) => (throws ? bang() : (map.has(k) ? map.get(k) : null)),
    setItem: (k, v) => (throws ? bang() : void map.set(k, String(v))),
    removeItem: (k) => (throws ? bang() : void map.delete(k)),
    clear: () => map.clear(),
  };
}

/* Enough of an element for a file to set a property or a dataset key on it. */
const fakeElement = () => ({
  dataset: {},
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  style: {},
  setAttribute() {},
  removeAttribute() {},
  append() {},
  insertAdjacentHTML() {},
  addEventListener() {},
  querySelector: () => null,
  querySelectorAll: () => [],
});

function fakeDocument() {
  return {
    documentElement: fakeElement(),
    body: fakeElement(),
    head: fakeElement(),
    readyState: 'complete',
    title: '',
    referrer: '',
    fonts: { ready: Promise.resolve() },
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => fakeElement(),
    addEventListener() {},
    removeEventListener() {},
  };
}

/* Loads browser files into one context and hands back the names asked for.

     const { GAMES, gameById } = load(['assets/catalog.js'], { expose: ['GAMES', 'gameById'] });

   `url` is what the page was opened with, so a test can check what ?lang= or
   ?theme= does. `storageThrows` is the private-window browser. */
export function load(files, { expose = [], url = 'http://127.0.0.1:8080/play.html', storageThrows = false, fetch, stubs = {} } = {}) {
  const here = new URL(url);
  const location = {
    href: here.href,
    hostname: here.hostname,
    host: here.host,
    pathname: here.pathname,
    search: here.search,
    hash: here.hash,
    origin: here.origin,
    replace() {},
    assign() {},
  };
  const sandbox = {
    console,
    URL,
    URLSearchParams,
    CustomEvent,
    Promise,
    setTimeout,
    clearTimeout,
    fetch,
    location,
    localStorage: fakeStorage({ throws: storageThrows }),
    sessionStorage: fakeStorage({ throws: storageThrows }),
    document: fakeDocument(),
    history: { length: 1, state: null, replaceState() {}, back() {} },
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    MutationObserver: class { observe() {} disconnect() {} },
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
    ...stubs,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);

  const source = files.map((f) => `/* ${f} */\n${read(f)}`).join('\n;\n');
  const epilogue = `\n;globalThis.__exposed = { ${expose.join(', ')} };\n`;
  vm.runInContext(source + epilogue, context, { filename: files.join('+') });

  return { ...sandbox.__exposed, window: sandbox, location, document: sandbox.document, storage: sandbox.localStorage };
}

/* The furniture a game module finds already on the page. A game file's top level
   only declares its rounds, its text and its sets and then registers itself, so
   stand-ins that answer and do nothing are enough to get at what it registered.
   Nothing here plays a sound, fetches a file or speaks. */
function siteStubs() {
  const nothing = () => {};
  const el = () => ({
    style: {}, dataset: {}, hidden: false, innerHTML: '', textContent: '',
    classList: { add: nothing, remove: nothing, toggle: nothing, contains: () => false },
    append: nothing, setAttribute: nothing, removeAttribute: nothing, insertAdjacentHTML: nothing,
    addEventListener: nothing, remove: nothing,
    querySelector: () => null, querySelectorAll: () => [],
    getBoundingClientRect: () => ({ top: 0, left: 0, width: 300, height: 300 }),
  });
  return {
    EDGames: { registry: {}, register(id, module) { this.registry[id] = module; } },
    EDKit: {
      style: nothing, drag: nothing, dots: () => '', head: () => '', voice: nothing,
      nope: nothing, yes: nothing, praise: nothing, confetti: nothing, end: nothing,
      shuffle: (arr) => arr.slice(), pick: (arr) => arr[0],
      timers: () => ({ later: nothing, clear: nothing }), text: () => ({}),
    },
    EDSound: {
      note: nothing, drum: nothing, tone: nothing, hush: nothing, wobble: () => [],
      sample: () => Promise.resolve(), load: () => Promise.resolve(),
      listen: () => Promise.reject(new Error('no microphone in a test')),
      quiet: () => false, canPlay: () => false, wake: () => false, running: () => false,
    },
    EDVoice: { say: () => Promise.resolve(true), stop: nothing, warm: nothing, text: () => '' },
    EDLang: { current: 'he', t: () => '', pick: (f) => (typeof f === 'string' ? f : (f?.he ?? '')) },
    EDGlyphs: { mark: () => '', icon: () => '', variant: () => 0, tone: () => '' },
    EDScenes: { picture: () => '', scene: () => '', has: () => false },
    EDCovers: { has: () => false, art: () => '' },
    newElement: el,
  };
}

/* Loads one games/<id>.js and hands back what it registered. */
export function loadGame(id) {
  const bag = load(['assets/voice-lines.js', `games/${id}.js`], {
    url: `http://127.0.0.1:8080/game.html?id=${id}`,
    stubs: siteStubs(),
  });
  return { module: bag.window.EDGames.registry[id], window: bag.window };
}
