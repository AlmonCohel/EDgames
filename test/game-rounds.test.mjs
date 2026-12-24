import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { loadGame } from './browser.mjs';

// Drive the registered handlers with deterministic choices and no real audio or time.
function game(id) {
  const { module, window: w } = loadGame(id);
  const spoken = [], praise = [], nodes = [], lists = {};
  let frame, connected = true;
  function element(dataset = {}) {
    const el = w.newElement();
    nodes.push(el);
    const classes = new Set();
    Object.defineProperty(el, 'isConnected', { get: () => connected });
    el.dataset = dataset;
    el.classList = { add: c => classes.add(c), contains: c => classes.has(c), remove: c => classes.delete(c) };
    el.style.setProperty = () => {};
    el.addEventListener = (event, fn) => { el[event] = fn; };
    el.setAttribute = (key, value) => { el[key] = value; };
    el.getAttribute = key => el[key];
    el.querySelector = selector => lists[selector]?.[0] ?? element();
    el.querySelectorAll = selector => lists[selector] || [];
    el.clientHeight = 500;
    el.src = '';
    el.classList.toggle = (key, on) => on ? classes.add(key) : classes.delete(key);
    el.appendChild = () => {};
    el.replaceChildren = () => {};
    el.children = [];
    el.getContext = () => ({ setTransform() {} });
    el.clientWidth = 390;
    el.style.removeProperty = () => {};
    el.setPointerCapture = () => {};
    return el;
  }
  w.document.createElement = () => element();
  w.Math = Object.create(Math, { random: { value: () => 0 } });
  w.performance = { now: () => 0 };
  w.requestAnimationFrame = fn => { frame = fn; return 1; };
  w.cancelAnimationFrame = () => { frame = null; };
  w.EDKit.drag = (el, handlers) => { el.tap = handlers.onTap; };
  w.EDKit.praise = lang => praise.push(lang);
  w.EDVoice.say = async key => { spoken.push(key); return true; };
  return {
    module, w, element, lists, nodes, spoken, praise,
    mount: (index = 0) => module.mount(element(), { lang: 'he', set: module.sets[index] }),
    leave() { module.unmount(); connected = false; },
    tick: now => frame(now),
  };
}

test('letter-balloons counts only three pops during a round', () => {
  const g = game('letter-balloons');
  g.mount();
  for (let now = 50; now <= 4000; now += 50) g.tick(now);
  const balloons = g.nodes.filter(n => n.className === 'lb-b');
  const targets = balloons.filter(n => n['aria-label'] === balloons[0]['aria-label']);
  assert.equal(targets.length, 4);
  targets.forEach(b => b.pointerdown({ preventDefault() {} }));
  assert.equal(g.praise.length, 1);
  g.leave();
});

test('ladybug-spots counts each lit spot once', () => {
  const g = game('ladybug-spots');
  const [a, b] = g.lists['.lb-spot'] = [g.element(), g.element()];
  g.mount(1);
  a.click();
  a.click();
  b.click();
  assert.deepEqual(g.spoken, ['num-1', 'num-2']);
});

test('letter-trace ignores a font load after leaving', () => {
  const g = game('letter-trace');
  let ready;
  g.w.EDVoice.say = () => assert.fail("detached round started speaking");
  g.w.document.fonts.load = () => ({ then(fn) { ready = fn; } });
  g.mount();
  g.leave();
  ready();
  assert.equal(g.spoken.length, 0);
});

for (const id of ['english-words', 'cookie-share', 'ladybug-spots']) {
  test(id + ' drops pending praise after leaving', async () => {
    const g = game(id);
    const option = g.element({ n: '2', w: g.module.sets[0].words?.[0][0] });
    g.lists['.kit-opt'] = [option];
    const cookie = g.element();
    g.lists['.cs-cookie'] = [cookie];
    g.mount(id === 'ladybug-spots' ? 1 : 0);
    if (id === 'cookie-share') { cookie.tap(); cookie.tap(); }
    else if (id === 'english-words') option.click();
    else option.tap();
    assert.ok(Array.isArray(g.spoken.at(-1)), 'answer accepted');
    g.leave();
    await Promise.resolve();
    assert.equal(g.praise.length, 0);
  });
}

test('animal-sounds ignores a failed call after reset', async () => {
  const g = game('animal-sounds');
  const [speaker] = g.lists['.an-speaker'] = [g.element()];
  const notes = [];
  g.w.EDSound.wake = () => true;
  g.w.EDSound.sample = () => Promise.reject(new Error('offline'));
  g.w.EDSound.note = pitch => notes.push(pitch);
  g.mount();
  speaker.click();
  g.leave();
  await Promise.resolve();
  assert.equal(notes.length, 0);
});

for (const type of ['order', 'beforeAfter', 'resize']) {
  test('clock-tower cleans up interrupted window drags - ' + type, t => {
    const g = game('clock-tower');
    t.after(() => g.leave());
    let resize;
    g.w.addEventListener = (name, fn) => { if (name === 'resize') resize = fn; };
    const ghosts = new Set();
    g.w.document.body.appendChild = el => {
      ghosts.add(el);
      el.remove = () => ghosts.delete(el);
    };
    g.w.document.elementFromPoint = () => null;
    if (type === 'beforeAfter') {
      g.w.EDKit.shuffle = arr => arr[1] === 'beforeAfter' ? [arr[1], arr[0], ...arr.slice(2)] : arr.slice();
    }
    const [a, b] = g.lists['[data-win-id]'] = ['morning', 'noon'].map(winId => g.element({ winId }));
    g.mount(1);
    const pointer = pointerId => ({ pointerId, clientX: 10, clientY: 5, preventDefault() {} });
    const touches = type === 'resize' ? [[a, 1]] : [[a, 1], [b, 2]];
    for (const [el, id] of touches) {
      el.pointerdown(pointer(id));
      el.pointermove({ ...pointer(id), clientX: 50 });
    }
    assert.ok(ghosts.size);
    if (type === 'resize') {
      resize();
    } else {
      a.pointercancel(pointer(1));
      b.pointercancel(pointer(2));
    }
    assert.equal(ghosts.size, 0);
  });
}

test('circuit-lab reset releases the plug and socket during a drag', t => {
  const g = game('circuit-lab');
  t.after(() => g.leave());
  const [wire] = g.lists['#cl-wire-hit'] = [g.element()];
  const [ring] = g.lists['#cl-target-ring'] = [g.element()];
  const [reset] = g.lists['#cl-reset-btn'] = [g.element()];
  g.mount();
  wire.pointerdown({ pointerId: 1, clientX: 5, clientY: 10 });
  wire.pointermove({ pointerId: 1, clientX: parseFloat(ring.style.left), clientY: parseFloat(ring.style.top) });
  const state = () => [wire.classList.contains('is-dragging'), ring.classList.contains('is-hover')];
  assert.deepEqual(state(), [true, true]);
  reset.click({ stopPropagation() {} });
  assert.deepEqual(state(), [false, false]);
});

test('A–P games release window listeners, direct timers and animation frames on reset', async () => {
  const files = readdirSync(new URL('../games/', import.meta.url)).filter(f => /^[a-p].*\.js$/i.test(f));
  let seed = 71;
  for (const file of files) {
    const { w, element, module } = game(file.slice(0, -3));
    w.Math = Object.create(Math, { random: { value: () => (seed = seed * 16807 % 2147483647) / 2147483647 } });
    const listeners = new Map(), timers = new Set(), frames = new Set();
    w.addEventListener = (name, fn) => listeners.set(fn, name);
    w.removeEventListener = (name, fn) => { if (listeners.get(fn) === name) listeners.delete(fn); };
    w.Image = class {};
    w.setInterval = w.setTimeout = fn => { timers.add(fn); return fn; };
    w.clearInterval = w.clearTimeout = fn => timers.delete(fn);
    w.requestAnimationFrame = fn => { frames.add(fn); return fn; };
    w.cancelAnimationFrame = fn => frames.delete(fn);
    // Leave tracing at the font wait. Its delayed callback is tested separately.
    w.document.fonts.load = () => new Promise(() => {});
    for (const lang of ['he', 'en']) {
      for (const set of module.sets || [null]) {
        module.mount(element(), { lang, set });
        module.unmount();
        await new Promise(resolve => setImmediate(resolve));
        assert.deepEqual([listeners.size, timers.size, frames.size], [0, 0, 0], `${file} ${lang} ${set?.id}`);
      }
    }
  }
});

function pond() {
  const g = game('pond-in-a-jar');
  const ghosts = new Set();
  g.w.setInterval = () => 1;
  g.w.clearInterval = () => {};
  g.w.document.body.appendChild = el => {
    ghosts.add(el);
    el.remove = () => ghosts.delete(el);
  };
  const info = g.element(), note = g.element();
  note.hidden = true;
  g.lists['#pj-info-btn'] = [info];
  g.lists['#pj-parent-note'] = [note];
  let keydown;
  g.w.addEventListener = (name, fn) => { if (name === 'keydown') keydown = fn; };
  const button = g.element({ item: 'plant' });
  button.cloneNode = () => g.element();
  g.lists['.pj-tray-btn'] = [button];
  const say = g.element(), reset = g.element();
  g.lists['#pj-say'] = [say];
  g.lists['#pj-reset-jar'] = [reset];
  g.mount();
  return { g, ghosts, button, say, reset, info, note, keydown };
}

for (const action of ['reset', 'unmount']) test('pond removes flying items on ' + action, () => {
  const { g, ghosts, button, reset } = pond();
  const frames = new Set();
  g.w.requestAnimationFrame = fn => { frames.add(fn); return fn; };
  g.w.cancelAnimationFrame = fn => frames.delete(fn);
  button.tap();
  assert.equal(ghosts.size, 1);
  if (action === 'unmount') g.leave();
  else {
    reset.click({ stopPropagation() {} });
    reset.click({ stopPropagation() {} });
  }
  assert.equal(ghosts.size, 0);
  assert.equal(frames.size, 0);
});

test('pond replays the first fish instruction', () => {
  const { g, say } = pond();
  say.click({ stopPropagation() {} });
  assert.deepEqual([...g.spoken[0]], ['pj-fish-arrived', 'pj-s1-air']);
  assert.equal(g.spoken[1], 'pj-s1-air');
});

test('cancelled apple drag does not score', () => {
  const g = game('mouse-moves');
  const set = { ...g.module.sets[0], rounds: ['drag'] };
  g.module.mount(g.element(), { set, lang: 'he' });
  const apple = g.nodes.find(n => n.classList.contains('grab'));
  const basket = g.nodes.find(n => n.className === 'mm-basket');
  apple.getBoundingClientRect = basket.getBoundingClientRect = () => ({ left: 10, top: 10, right: 80, bottom: 80 });
  apple.pointerdown({ pointerId: 1, clientX: 20, clientY: 20, preventDefault() {} });
  apple.pointercancel({ type: 'pointercancel', pointerId: 1 });
  assert.equal(apple.classList.contains('grabbing'), false);
  assert.equal(apple.classList.contains('gone'), false);
  g.leave();
});

function cutRound() {
  const g = game('potion-lab');
  g.w.Image = class {};
  g.w.Math = Object.assign(Object.create(Math), { random: () => 0.99 });
  const canvas = new Proxy({}, { get: () => () => canvas });
  for (const id of ['#pl-liquid-canvas', '#pl-fx-canvas']) {
    const el = g.element();
    el.getContext = () => canvas;
    g.lists[id] = [el];
  }
  const stage = g.element();
  g.lists['#pl-stage'] = [stage];
  const jobs = [];
  g.w.EDKit.timers = () => ({ later: fn => jobs.push(fn), clear: () => { jobs.length = 0; } });
  g.mount(1);
  const state = () => stage._plDebug.getState();
  assert.equal(state().round.target, 4);
  const fruit = g.nodes.find(n => n.dataset.pieces === '2');
  fruit.pointerdown({ pointerId: 1, clientX: 10, clientY: 10 });
  return { fruit, state, g, jobs };
}

test('hover after releasing outside the fruit does not cut', () => {
  const { fruit, state, g } = cutRound();
  // Mouse release outside the button delivers no pointerup or click to it.
  fruit.pointermove({ pointerId: 1, clientX: 30, clientY: 10, buttons: 0 });
  assert.equal(state().busy, false);
  g.leave();
});

test('one slow fruit swipe cuts only once', () => {
  const { fruit, state, g, jobs } = cutRound();
  fruit.pointermove({ pointerId: 1, clientX: 30, clientY: 10, buttons: 1 });
  while (jobs.length) jobs.shift()();
  for (let now = 16; now < 1100; now += 16) g.tick(now);
  assert.equal(state().currentPieces, 2);
  assert.equal(state().busy, false);
  fruit.pointerup?.({ pointerId: 1 });
  fruit.click({ detail: 1 });
  assert.equal(state().busy, false);
  g.leave();
});

test('night orchestra releases note timers when leaving mid-note', async () => {
  const g = game('night-orchestra');
  const pending = new Map();
  g.w.setTimeout = (fn, ms) => { pending.set(fn, ms); return fn; };
  g.w.clearTimeout = fn => pending.delete(fn);
  g.w.EDKit.timers = () => {
    const jobs = [];
    return { later: (fn, ms) => jobs.push(g.w.setTimeout(fn, ms)), clear: () => jobs.forEach(g.w.clearTimeout) };
  };
  let started = 0;
  const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} };
  const node = () => ({ gain: param, frequency: param, Q: param, connect: target => target,
    start() { started++; }, stop() {} });
  g.w.AudioContext = class {
    currentTime = 0;
    createGain = node;
    createOscillator = node;
    createBiquadFilter = node;
    async close() {}
  };
  g.mount();
  await new Promise(resolve => setImmediate(resolve));
  for (const [fn, ms] of pending) if (ms === 260 && pending.delete(fn)) fn();
  await new Promise(resolve => setImmediate(resolve));
  assert.ok(started > 0);
  g.leave();
  assert.equal(pending.size, 0);
});

test('pond Escape cancels pending jar deletion', () => {
  const { info, note, reset, keydown } = pond();
  const event = { stopPropagation() {} };
  info.click(event);
  reset.click(event);
  keydown({ key: 'Escape' });
  assert.equal(note.hidden, true);
  info.click(event);
  reset.click(event);
  assert.equal(note.hidden, false);
  assert.ok(reset.classList.contains('is-confirm'));
});

test('keyboard keys consumes held Space without another guess', () => {
  const g = game('keyboard-keys');
  let keydown, prevented = false;
  g.w.addEventListener = (name, fn) => { if (name === 'keydown') keydown = fn; };
  const key = g.element();
  g.lists['.kk-key[data-code="Space"]'] = [key];
  g.mount();
  keydown({ code: 'Space', repeat: true, preventDefault() { prevented = true; } });
  g.leave();
  assert.ok(prevented);
  assert.equal(key.classList.contains('nope'), false);
});
