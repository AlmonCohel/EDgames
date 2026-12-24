import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { load, loadGame, read } from './browser.mjs';

// Use the site's fake services with a controllable clock and clickable elements.
function game(id) {
  const { window: w } = loadGame(id);
  const timers = new Map();
  const later = (fn, ms) => { const job = () => fn(); timers.set(job, ms); return job; };
  const clear = fn => timers.delete(fn);
  const run = ms => {
    for (const [fn, delay] of [...timers]) {
      if (delay === ms && timers.delete(fn)) fn();
    }
  };
  function element() {
    const children = new Map();
    const el = w.newElement();
    el.isConnected = true;
    el.style.setProperty = () => {};
    el.firstElementChild = { animate() {} };
    el.addEventListener = (type, fn) => { el[type] = fn; };
    el.querySelector = sel => {
      if (!children.has(sel)) children.set(sel, element());
      return children.get(sel);
    };
    el.buttons = [];
    el.append = b => el.buttons.push(b);
    el.querySelectorAll = () => el.buttons;
    return el;
  }
  const wrap = element();
  w.document.createElement = tag => tag === 'div' ? wrap : element();
  Object.assign(w, { setTimeout: later, clearTimeout: clear, performance: { now: () => 1 },
    requestAnimationFrame: fn => later(fn, 16), cancelAnimationFrame: clear, Math: Object.assign(Object.create(Math), { random: () => 0.999 }) });
  w.EDKit.timers = () => {
    const jobs = [];
    return { later: (fn, ms) => jobs.push(later(fn, ms)), clear: () => jobs.forEach(clear) };
  };
  w.EDKit.drag = (btn, handlers) => { btn.click = handlers.onTap; };
  const { window } = load(['assets/voice-lines.js', `games/${id}.js`], { stubs: w });
  const mod = window.EDGames.registry[id];
  const mount = set => mod.mount({ append() {} }, { lang: 'he', set });
  return { w, mod, mount, wrap, element, run, timers, get: s => wrap.querySelector(s) };
}

test('number-line rejects excess hops when the flag is at 20', async () => {
  const { w, mod, mount, wrap, element, run } = game('number-line');
  let result;
  w.EDKit.yes = () => { result = true; };
  w.EDKit.nope = () => { result = false; };
  const btn = element();
  btn.dataset.n = '10';
  wrap.buttons = [btn];
  mount(mod.sets.find(s => s.mode === 'gap'));
  assert.match(wrap.innerHTML, /data-n="10"/);
  btn.click();
  for (let i = 0; i < 10; i++) { run(300); await new Promise(resolve => setImmediate(resolve)); }
  assert.equal(result, false);
});

for (const scenario of ['double listen', 'listen after final key']) {
  test('piano-pets ' + scenario, () => {
    const { w, mount, run, get, mod } = game('piano-pets');
    const tune = mod.sets[1].tunes[0];
    mount({ tunes: [tune], rounds: 1 });
    let notes = 0;
    w.EDSound.note = () => notes++;
    const listen = get('[data-listen]');
    listen.click();
    if (scenario === 'double listen') listen.click();
    for (const ms of [0, 540, 1080, 1620]) run(ms);
    assert.equal(notes, tune.length);
    if (scenario === 'listen after final key') {
      tune.forEach(i => get('.pp-board').buttons[i].click());
      listen.click();
    }
  });
}

test('rhythm-tap releases late microphone permission after reset', async () => {
  const { w, mount, mod, get, timers } = game('rhythm-tap');
  let stopped = false;
  w.EDSound.listen = async () => ({ stop() { stopped = true; } });
  mount();
  const pending = get('[data-listen]').click();
  mod.unmount();
  await pending;
  assert.deepEqual([stopped, timers.size], [true, 0]);
});

for (const finish of [false, true]) {
  test(finish ? 'rhythm-tap closes microphone at the end' : 'rhythm-tap clears unfinished turn on reset', async () => {
    const { w, mount, mod, get, timers, run } = game('rhythm-tap');
    let stopped = false;
    w.EDSound.listen = async () => ({ stop() { stopped = true; } });
    mount({ patterns: [[1]], shape: false });
    await get('[data-listen]').click();
    for (const ms of [...timers.values()]) run(ms);
    get('.rt-drum').click();
    if (finish) {
      get('.rt-drum').click();
      run(800);
      assert.ok(stopped);
    } else {
      mod.unmount();
      assert.equal(timers.size, 0);
    }
  });
}

test('pond-in-a-jar does not grow twice after a date rollback', () => {
  let day = 1;
  const ctx = { EDGames: { register() {} }, Date: class extends Date {
    constructor() { super(2027, 0, day, 12); }
  } };
  let saved = JSON.stringify({ frogStage: 1, lastDay: '2026-12-31' });
  ctx.window = { localStorage: { getItem: () => saved, setItem: (_, value) => { saved = value; } } };
  vm.runInNewContext(read('games/pond-in-a-jar.js').replace('  EDGames.register(', '  globalThis.loadJar = loadJar; EDGames.register('), ctx);
  assert.equal(ctx.loadJar().jar.frogStage, 2);
  day = 0;
  ctx.loadJar();
  day = 1;
  assert.equal(ctx.loadJar().jar.frogStage, 2);
});

for (const id of ['sentence-train', 'spell-it', 'number-line', 'number-rods']) {
  const scenarios = ['ignores voice completion after reset', 'praises a completed answer'];
  if (id !== 'sentence-train') scenarios.push('ignores delayed praise once the next question is shown');
  for (const scenario of scenarios) test(id + ' ' + scenario, async () => {
    const { w, mod, mount, wrap, element, get, run } = game(id);
    let praised = 0;
    const voice = Promise.withResolvers();
    w.EDVoice.say = () => voice.promise;
    w.EDKit.praise = () => praised++;
    const btn = element();
    if (id === 'number-line') {
      btn.dataset.n = '9';
      wrap.buttons = [btn];
      mount(mod.sets.find(s => s.mode === 'gap'));
      btn.click();
      for (let i = 0; i < 9; i++) { run(300); await new Promise(resolve => setImmediate(resolve)); }
    } else if (id === 'number-rods') {
      mount(mod.sets.find(s => s.mode === 'take'));
      get('.nr-tray').querySelector('.nr-take-btn').click();
      get('.nr-tray').querySelector('.nr-take-btn').click();
    } else {
      const train = id === 'sentence-train';
      const set = mod.sets[0];
      const [value] = (train ? set.items : set.words)[0];
      wrap.buttons = value.split(train ? ' ' : '').map(part => {
        const tile = element();
        tile.dataset[train ? 'w' : 'c'] = part;
        return tile;
      });
      mount(set);
      wrap.buttons.forEach(tile => tile.click());
      if (!train) run(250);
    }
    const current = scenario === 'praises a completed answer';
    if (!current) {
      if (scenario.endsWith('reset')) {
        mod.unmount();
        wrap.isConnected = false;
      } else {
        // Keep the wrapper mounted while next() replaces its children.
        w.Math.random = () => 0.1;
        run(id === 'spell-it' ? 3300 : 2700);
      }
      get('.nl-pill').isConnected = false;
      get('.nr-eq').isConnected = false;
      wrap.buttons.forEach(b => { b.isConnected = false; });
    }
    voice.resolve(true);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(praised, current ? 1 : 0);
  });
}

for (const id of ['stream-crossing', 'whispering-woods']) {
  test(id + ' cancels delayed effects on reset', () => {
    const pending = new Set();
    let heard = 0;
    const later = fn => pending.add(fn);
    const tm = { later, clear: () => pending.clear() };
    const raw = [];
    const ctx = { EDGames: { register() {} }, setTimeout: fn => raw.push(fn),
      EDSound: { canPlay: () => true, tone: () => heard++ } };
    ctx.window = ctx;
    // Exercise the effect with the same clock the scene clears on unmount.
    vm.runInNewContext(read(`games/${id}.js`).replace('  EDGames.register(',
      '  globalThis.effects = { sfxCheer, splash: typeof sfxSplash === "function" && sfxSplash }; EDGames.register('), ctx);
    ctx.effects.sfxCheer(tm);
    if (ctx.effects.splash) ctx.effects.splash(1, tm);
    const before = heard;
    assert.ok(pending.size + raw.length >= 4);
    tm.clear();
    // Raw timeouts are independent of the scene clock.
    for (const fn of raw) fn();
    assert.equal(heard, before);
  });
}

test('piano-pets keeps the playing hint during an immediate next tune', () => {
  const { mount, get, mod, run } = game('piano-pets');
  const tune = mod.sets[1].tunes[0];
  mount({ tunes: [tune, tune], rounds: 2 });
  get('[data-listen]').click();
  for (const ms of [0, 540, 1080, 1620]) run(ms);
  tune.forEach(i => get('.pp-board').buttons[i].click());
  get('[data-listen]').click();
  const hint = get('.pp-hint');
  const playing = hint.textContent;
  run(800);
  assert.equal(hint.textContent, playing);
});

test('number-line shows every guessed hop beyond the flag', async () => {
  const { mount, mod, element, wrap, get, run } = game('number-line');
  const btn = element();
  btn.dataset.n = '10';
  wrap.buttons = [btn];
  let jumps = 0;
  get('.nl-frog').firstElementChild.animate = () => jumps++;
  mount(mod.sets.find(s => s.mode === 'gap'));
  btn.click();
  for (let i = 0; i < 10; i++) { run(300); await new Promise(resolve => setImmediate(resolve)); }
  assert.equal(jumps, 10);
});

test('piano-pets ignores a failed animal recording after reset', async () => {
  const { mount, w, get, mod, wrap } = game('piano-pets');
  let notes = 0;
  w.EDSound.note = () => notes++;
  w.EDSound.sample = async () => { throw new Error('offline'); };
  mount();
  get('.pp-board').buttons[0].click();
  mod.unmount();
  wrap.isConnected = false;
  await Promise.resolve();
  assert.equal(notes, 0);
});

test('number-line cancels pending camera frames on reset', () => {
  const { mount, mod, timers, run } = game('number-line');
  mount();
  run(16);
  mod.unmount();
  assert.equal(timers.size, 0);
});

test('rhythm-tap keeps the microphone muted through the latest drum tap', async () => {
  const { w, mount, get, run, timers } = game('rhythm-tap');
  const ears = { stop() {} };
  w.EDSound.listen = async () => ears;
  mount({ patterns: [[1, 1]], shape: false });
  await get('[data-listen]').click();
  run(860 + 420); // The drum is enabled before the playback echo expires.
  get('.rt-drum').click();
  run(860 + 650);
  assert.equal(ears.deaf, true);
  const first = [...timers].find(([, ms]) => ms === 260)[0];
  get('.rt-drum').click();
  if (timers.delete(first)) first();
  assert.equal(ears.deaf, true);
  run(260);
  assert.equal(ears.deaf, false);
});

test('rhythm-tap retries a missed beat after pending mic permission', async () => {
  const { w, mount, get, run, timers } = game('rhythm-tap');
  const permission = Promise.withResolvers();
  w.EDSound.listen = async () => ({ stop() {} });
  mount({ patterns: [[1, 2]], shape: true });
  await get('[data-listen]').click();
  for (const ms of [...timers.values()]) run(ms);
  get('[data-mic]').click();
  w.EDSound.listen = () => permission.promise;
  get('[data-mic]').click();
  for (let i = 0; i < 3; i++) get('.rt-drum').click(); // Too fast.
  run(1100);
  permission.resolve({ stop() {} });
  await new Promise(resolve => setImmediate(resolve));
  for (const ms of [...timers.values()]) run(ms);
  assert.equal(get('.rt-drum').disabled, false);
});
