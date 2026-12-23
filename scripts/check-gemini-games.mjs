import assert from 'node:assert/strict';

// Run through smoke-games.mjs, using its local server and blocked remote requests.
async function openStep(page, set, stage, ready) {
  await page.evaluate(() => localStorage.setItem('edgames-sound', 'off'));
  const url = new URL(page.url());
  url.searchParams.set('set', set);
  await page.goto(url.href);
  await page.locator(stage).waitFor();
  if (ready) await page.waitForFunction(ready);
}

async function checkControlsFit(page, stage, selector) {
  const clipped = await page.locator(stage).evaluate((el, selector) => {
    const bounds = el.getBoundingClientRect();
    return [...el.querySelectorAll(selector)].filter((control) => {
      const rect = control.getBoundingClientRect();
      return rect.width && rect.height && (rect.left < bounds.left - 2 || rect.right > bounds.right + 2);
    }).map((control) => control.getAttribute('aria-label'));
  }, selector);
  assert.deepEqual(clipped, [], 'all playable controls must fit inside the stage');
}

export async function checkTreehouseHide(page) {
  await openStep(page, 'tidy', '#th-stage', () => !document.querySelector('#th-stage')?._thDebug?.getState().busy);
  await checkControlsFit(page, '#th-stage', '[data-zone-id], [data-toy-id]');
  const result = await page.evaluate(() => {
    const stage = document.querySelector('#th-stage');
    const answer = stage._thDebug.getState().answer;
    const toy = stage.querySelector(answer.toySelector);
    const fire = (type, x, y) => toy.dispatchEvent(new PointerEvent(type, {
      bubbles: true, pointerId: 1, clientX: x, clientY: y,
    }));
    fire('pointerdown', answer.toyRect.cx, answer.toyRect.cy);
    fire('pointermove', answer.zoneRect.cx, answer.zoneRect.cy);
    // The release can arrive at a different position than the last move.
    fire('pointerup', 1, 1);
    return stage._thDebug.getState();
  });
  assert.equal(result.busy, false, 'releasing away from the room must not place the toy in the last hovered zone');
}

export async function checkClockTower(page) {
  await openStep(page, 'order', '#ct-stage', () => document.querySelector('#ct-stage')?._ctDebug?.getState().phase === 'answer');
  await checkControlsFit(page, '#ct-stage', '[data-win-id], [data-slot-idx]');
  const result = await page.evaluate(() => {
    const [first, second] = document.querySelectorAll('#ct-stage [data-win-id]');
    const fire = (el, type, pointerId, dx = 0) => {
      const r = el.getBoundingClientRect();
      // Synthetic PointerEvents do not have native pointer capture.
      el.setPointerCapture = () => {};
      el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId,
        clientX: r.x + r.width / 2 + dx, clientY: r.y + r.height / 2 }));
    };
    const count = () => [...document.body.children].filter((el) => el.style.zIndex === '70').length;
    fire(first, 'pointerdown', 1);
    fire(first, 'pointermove', 1, 40);
    const lifted = count();
    fire(second, 'pointerdown', 2);
    fire(second, 'pointermove', 2, 40);
    fire(first, 'pointercancel', 1);
    fire(second, 'pointercancel', 2);
    const remaining = count();
    const firstOpacity = first.style.opacity;
    fire(first, 'pointerdown', 3);
    fire(first, 'pointermove', 3, 40);
    window.dispatchEvent(new Event('resize'));
    const afterResize = count();
    const current = document.querySelector('#ct-stage [data-win-id]');
    fire(current, 'pointerdown', 4);
    fire(current, 'pointermove', 4, 40);
    const liftedAgain = count();
    fire(current, 'pointercancel', 4);
    return { lifted, remaining, firstOpacity, afterResize, liftedAgain };
  });
  assert.equal(result.lifted, 1, 'the first drag lifts a window');
  assert.equal(result.remaining, 0, 'two fingers cancelling must leave no floating window');
  assert.equal(result.firstOpacity, '', 'the first window must recover its opacity');
  assert.equal(result.afterResize, 0, 'redrawing the stage must release the old drag');
  assert.equal(result.liftedAgain, 1, 'a new drag must work after the stage is redrawn');
}

export async function checkWordGarden(page) {
  await openStep(page, 'sounds', '#wg-stage');
  await checkControlsFit(page, '#wg-stage', '.wg-packet-btn, #wg-can-btn');
  const result = await page.evaluate(() => {
    const packet = () => document.querySelector('#wg-stage .wg-packet-btn');
    packet().click();
    packet().click();
    const flying = document.querySelectorAll('.wg-fly-packet').length;
    document.querySelector('#game-reset').click();
    return { flying, remaining: document.querySelectorAll('.wg-fly-packet').length };
  });
  assert.equal(result.flying, 1, 'the second tap starts the packet flight');
  assert.equal(result.remaining, 0, 'reset during planting must remove the flying packet');
}

export async function checkNightOrchestra(page) {
  const ready = () => {
    const state = document.querySelector('#no-stage')?._noDebug?.getState();
    return state?.phase === 'answer' && !state.busy;
  };
  await openStep(page, 'echo', '#no-stage', ready);
  await checkControlsFit(page, '#no-stage', '[data-animal]');
  const first = await page.evaluate(() => document.querySelector('#no-stage')._noDebug.getState().round.seq[0]);
  await page.locator(`#no-stage [data-animal="${first}"]`).click();
  await page.waitForFunction(ready);
  assert.equal(await page.evaluate(() => document.querySelector('#no-stage')._noDebug.getState().userSeq.length), 1);
  await page.locator('#no-say').click();
  await page.waitForFunction(ready);
  assert.equal(await page.evaluate(() => document.querySelector('#no-stage')._noDebug.getState().userSeq.length), 0,
    'replaying the whole tune must allow the child to repeat it from its first note');
}

export async function checkPondInAJar(page) {
  await openStep(page, 'missing', '#pj-stage');
  const result = await page.evaluate(() => {
    document.querySelector('#pj-stage .pj-tray-btn').click();
    const flying = document.querySelectorAll('.pj-fly-ghost').length;
    document.querySelector('#game-reset').click();
    return { flying, remaining: document.querySelectorAll('.pj-fly-ghost').length };
  });
  assert.equal(result.flying, 1, 'the tray item starts flying towards the jar');
  assert.equal(result.remaining, 0, 'reset during the flight must remove the floating item');
}
