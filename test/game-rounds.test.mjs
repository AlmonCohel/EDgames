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
    el.getAttribute = key => el[key] ?? null;
    el.querySelector = selector => lists[selector]?.[0] ?? element();
    el.querySelectorAll = selector => lists[selector] || [];
    el.clientHeight = 500;
    el.src = '';
    el.classList.toggle = (key, on) => on ? classes.add(key) : classes.delete(key);
    el.appendChild = () => {};
    el.replaceChildren = () => {};
    el.children = [];
    el.getContext = () => ({ setTransform() {}, scale() {} });
    el.removeEventListener = () => {};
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

test('A–M and Q–Z games release window listeners, direct timers and animation frames on reset', async () => {
  const files = readdirSync(new URL('../games/', import.meta.url)).filter(f => /^[a-mq-z].*\.js$/i.test(f));
  let seed = 71;
  for (const file of files) {
    const { w, element, module } = game(file.slice(0, -3));
    w.Image = class {};
    w.ResizeObserver = class { observe() {} disconnect() {} };
    w.Math = Object.create(Math, { random: { value: () => (seed = seed * 16807 % 2147483647) / 2147483647 } });
    const listeners = new Map(), timers = new Set(), frames = new Set();
    w.addEventListener = (name, fn) => listeners.set(fn, name);
    w.removeEventListener = (name, fn) => { if (listeners.get(fn) === name) listeners.delete(fn); };
    w.setTimeout = fn => { timers.add(fn); return fn; };
    w.clearTimeout = fn => timers.delete(fn);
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

test('star-factory wins when cutting the last block on a partly built bridge', () => {
  const g = game('star-factory');
  const [stage] = g.lists['#sf-stage'] = [g.element()];
  const [cut] = g.lists['#sf-overhang-cut'] = [g.element()];
  g.mount(2);
  const blocks = () => g.nodes.filter(n => n.className === 'sf-block-wrap');
  const click = { stopPropagation() {} };
  g.nodes.find(n => n.dataset.seamCut === '1').click(click);
  for (const block of blocks().slice(-2)) {
    const current = blocks().findLast(n => n.dataset.blockId === block.dataset.blockId);
    current.keydown({ target: current, key: 'Enter', preventDefault() {} });
  }
  cut.click(click);
  assert.ok(stage.classList.contains('is-solved'));
  g.leave();
});

test('star-factory lets Enter activate the focused cut button', () => {
  const g = game('star-factory');
  g.mount(2);
  const block = g.nodes.find(n => n.className === 'sf-block-wrap');
  const seam = g.nodes.find(n => n.dataset.seamCut === '1');
  // A nested button's keydown bubbles to the block before its native click.
  let prevented = false;
  block.keydown({ target: seam, key: 'Enter', preventDefault() { prevented = true; } });
  if (!prevented) seam.click({ stopPropagation() {} });
  assert.ok(g.nodes.some(n => n.dataset.value === '1'));
  g.leave();
});

test('star-factory accepts a new drag after a second finger splits a held block', () => {
  const g = game('star-factory');
  g.mount(2);
  const down = pointerId => ({ pointerId, clientX: 10, clientY: 10, target: { closest: () => null } });
  const block = () => g.nodes.findLast(n => n.className === 'sf-block-wrap');
  block().pointerdown(down(1));
  g.nodes.find(n => n.dataset.seamCut === '1').click({ stopPropagation() {} });
  // Rebuilding the bench removes the captured element before pointerup.
  const next = block();
  let captured = false;
  next.setPointerCapture = () => { captured = true; };
  next.pointerdown(down(3));
  assert.ok(captured);
  g.leave();
});
