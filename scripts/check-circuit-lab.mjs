import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

export async function checkCircuitLab(page) {
  page.setDefaultTimeout(8000);
  const viewport = page.viewportSize();
  const touchDevice = viewport.width === 390;
  const stage = page.locator('#cl-stage');
  const dots = stage.locator('.kit-dot');
  const done = stage.locator('.kit-dot.done');
  const replay = stage.locator('#cl-end [data-again]');
  const wireHit = stage.locator('#cl-wire-hit');
  const targetRing = stage.locator('#cl-target-ring');

  const url = new URL(page.url());
  url.searchParams.set('lang', 'en');

  async function readState() {
    return page.evaluate(() => document.querySelector('#cl-stage')?._clDebug?.getState());
  }

  async function tapEl(loc) {
    await loc.waitFor({ state: 'visible', timeout: 6000 });
    const box = await loc.boundingBox();
    assert.ok(box && box.width > 0 && box.height > 0, 'Interactive control has zero bounding box');
    const x = box.x + box.width * 0.5;
    const y = box.y + box.height * 0.5;
    if (touchDevice) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  }

  async function verifyLayout(stepLabel) {
    const m = await page.evaluate(() => {
      const stageEl = document.querySelector('#cl-stage');
      const sr = stageEl.getBoundingClientRect();
      const inv = document.querySelector('#cl-inv-btn').getBoundingClientRect();
      const bat = document.querySelector('#cl-battery').getBoundingClientRect();
      const interactives = [...stageEl.querySelectorAll('.cl-sw-btn.is-interactive, #cl-wire-hit:not([hidden]), #cl-battery.is-interactive')].map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.id || el.className, w: Math.round(r.width), h: Math.round(r.height), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
      });
      const hudBtns = [...stageEl.querySelectorAll('.cl-say-btn, .cl-icon-btn')].map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.id || el.className, w: Math.round(r.width), h: Math.round(r.height), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
      });
      const resetBarBtn = document.querySelector('#game-reset')?.getBoundingClientRect();
      return {
        stageW: sr.width,
        stageH: sr.height,
        srLeft: sr.left,
        srRight: sr.right,
        srTop: sr.top,
        srBottom: sr.bottom,
        pageScrolls: document.documentElement.scrollWidth > window.innerWidth + 1,
        verticalScrolls: document.documentElement.scrollHeight > window.innerHeight + 1,
        resetInFrame: !resetBarBtn || (resetBarBtn.left >= -1 && resetBarBtn.right <= window.innerWidth + 1),
        invInFrame: inv.left >= sr.left - 8 && inv.right <= sr.right + 8 && inv.bottom <= sr.bottom + 8,
        batInFrame: bat.left >= sr.left - 8 && bat.right <= sr.right + 8 && bat.bottom <= sr.bottom + 8,
        interactives,
        hudBtns,
      };
    });
    assert.equal(m.pageScrolls, false, `${stepLabel}: horizontal scroll at ${viewport.width}x${viewport.height}`);
    assert.equal(m.verticalScrolls, false, `${stepLabel}: vertical scroll at ${viewport.width}x${viewport.height}`);
    assert.equal(m.resetInFrame, true, `${stepLabel}: #game-reset clipped at ${viewport.width}x${viewport.height}`);
    assert.equal(m.invInFrame, true, `${stepLabel}: inventor clipped at ${viewport.width}x${viewport.height}`);
    assert.equal(m.batInFrame, true, `${stepLabel}: battery clipped at ${viewport.width}x${viewport.height}`);
    for (const el of m.interactives) {
      assert.ok(el.w >= 64 && el.h >= 64, `${stepLabel}: ${el.id} target ${el.w}x${el.h} < 64px at ${viewport.width}x${viewport.height}`);
      assert.ok(el.left >= m.srLeft - 12 && el.right <= m.srRight + 12, `${stepLabel}: ${el.id} overflows horizontally`);
      assert.ok(el.top >= m.srTop - 12 && el.bottom <= m.srBottom + 12, `${stepLabel}: ${el.id} overflows vertically`);
    }
    for (const el of m.hudBtns) {
      assert.ok(el.w >= 48 && el.h >= 48, `${stepLabel}: ${el.id} HUD button ${el.w}x${el.h} < 48px at ${viewport.width}x${viewport.height}`);
    }
  }

  /* 1. Play through all 4 steps (light, fan, switches, workshop) to the end screen */
  for (const [index, set] of ['light', 'fan', 'switches', 'workshop'].entries()) {
    url.searchParams.set('set', set);
    await page.goto(url.href, { waitUntil: 'domcontentloaded' });
    await stage.waitFor({ timeout: 8000 });
    assert.equal(await page.locator('#set-chips .chip').nth(index).getAttribute('aria-pressed'), 'true');
    assert.equal(await dots.count(), 4);
    await verifyLayout(set);

    /* Step 1 extra checks: open-gap hint, off-post drop, drag-to-post connect, touch cancel, resize */
    if (set === 'light') {
      /* Closing switch while wire is loose -> inventor says hmm and round stays in play */
      await tapEl(stage.locator('#cl-sw-0'));
      assert.equal(await stage.locator('#cl-inv-btn').getAttribute('data-pose'), 'hmm', 'Open gap should make inventor go hmm');
      assert.equal((await readState()).phase, 'play', 'Open gap must not solve the round');
      await tapEl(stage.locator('#cl-reset-btn'));
      assert.equal((await readState()).switchStates[0], false, 'Reset should reopen switch');

      /* Off-post mouse drag must NOT connect */
      const startBox = await wireHit.boundingBox();
      const targetBox = await targetRing.boundingBox();
      const sx = startBox.x + startBox.width / 2;
      const sy = startBox.y + startBox.height / 2;
      const tx = targetBox.x + targetBox.width / 2;
      const ty = targetBox.y + targetBox.height / 2;
      const [offX, offY] = [
        [Math.max(40, sx - 140), Math.min(viewport.height - 30, sy + 20)],
        [Math.min(viewport.width - 40, sx + 140), Math.min(viewport.height - 30, sy + 20)],
        [Math.max(40, sx - 140), Math.max(80, sy - 60)],
        [Math.min(viewport.width - 40, sx + 140), Math.max(80, sy - 60)],
      ].sort((a, b) => Math.hypot(b[0] - tx, b[1] - ty) - Math.hypot(a[0] - tx, a[1] - ty))[0];
      await page.mouse.move(sx, sy);
      await page.mouse.down();
      await page.mouse.move(offX, offY, { steps: 4 });
      await page.mouse.up();
      assert.equal((await readState()).wireConnected, false, 'Off-post drag should not connect the wire');

      /* Touch cancel at 390px releases drag cleanly */
      if (touchDevice) {
        const cdp = await page.context().newCDPSession(page);
        const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
        const b2 = await wireHit.boundingBox();
        const tx = Math.round(b2.x + b2.width / 2);
        const ty = Math.round(b2.y + b2.height / 2);
        await touch('touchStart', [{ x: tx, y: ty }]);
        await touch('touchMove', [{ x: tx + 35, y: ty + 35 }]);
        await touch('touchCancel', []);
        assert.equal((await readState()).wireConnected, false, 'Cancelled touch should not connect wire');
        await cdp.detach();
      }

      /* Live resize to 844x390 and back keeps loose wire & target post inside stage */
      const altSize = viewport.width === 844 ? { width: 390, height: 844 } : { width: 844, height: 390 };
      await page.setViewportSize(altSize);
      await page.waitForFunction((w) => Math.abs((document.querySelector('#cl-stage')?._clDebug?.getState()?.geom?.vw || 0) - w) <= 4, altSize.width);
      const resizedWire = await wireHit.boundingBox();
      const resizedTarget = await targetRing.boundingBox();
      assert.ok(resizedWire && resizedWire.width >= 64 && resizedWire.x >= -12 && resizedWire.x + resizedWire.width <= altSize.width + 12, 'Loose wire lost coordinates on resize');
      assert.ok(resizedTarget && resizedTarget.width >= 64 && resizedTarget.y >= 0 && resizedTarget.y + resizedTarget.height <= altSize.height + 12, 'Target post lost coordinates on resize');
      await page.setViewportSize(viewport);
      await page.waitForFunction((w) => Math.abs((document.querySelector('#cl-stage')?._clDebug?.getState()?.geom?.vw || 0) - w) <= 4, viewport.width);

      /* Drag-to-post connects the wire */
      const sb = await wireHit.boundingBox();
      const tb = await targetRing.boundingBox();
      await page.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2);
      await page.mouse.down();
      await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 5 });
      await page.mouse.up();
      assert.equal((await readState()).wireConnected, true, 'Dragging wire plug to target post should connect');
      await tapEl(stage.locator('#cl-reset-btn'));
      assert.equal((await readState()).wireConnected, false, 'Reset should restore open wire gap');
    }

    for (let r = 0; r < 4; r += 1) {
      await page.waitForFunction(
        (want) => {
          const s = document.querySelector('#cl-stage')?._clDebug?.getState();
          return s && s.roundIdx === want && s.phase === 'play';
        },
        r,
        { timeout: 8000 },
      );

      const st = await readState();
      if (st.kind === 'loop') {
        if (!st.wireConnected) await tapEl(wireHit);
        if (!st.switchStates[0]) await tapEl(stage.locator('#cl-sw-0'));
      } else if (st.kind === 'switches') {
        const targetIdx = st.machines.indexOf(st.targetMachine);
        /* On first round of switches step, also verify wrong switch gives gentle hmm and can be turned off */
        if (set === 'switches' && r === 0) {
          const wrongIdx = st.machines.findIndex((_, i) => i !== targetIdx);
          await tapEl(stage.locator(`#cl-sw-${wrongIdx}`));
          assert.equal(await stage.locator('#cl-inv-btn').getAttribute('data-pose'), 'hmm', 'Wrong switch should trigger hmm');
          assert.equal((await readState()).phase, 'play', 'Wrong switch must not win round');
          await tapEl(stage.locator(`#cl-sw-${wrongIdx}`));
        }
        await tapEl(stage.locator(`#cl-sw-${targetIdx}`));
      } else if (st.kind === 'cells') {
        for (let guard = 0; guard < 5; guard += 1) {
          const cur = await readState();
          if (cur.phase !== 'play' || cur.cells === cur.needCells) break;
          await tapEl(stage.locator('#cl-battery'));
        }
      }

      await page.waitForFunction(
        (wantDone) => document.querySelectorAll('#cl-stage .kit-dot.done').length >= wantDone,
        r + 1,
        { timeout: 8000 },
      );
    }

    await replay.waitFor({ state: 'visible', timeout: 8000 });
  }

  /* 2. Verify Play Again resets to Step 1 cleanly */
  assert.equal((await replay.innerText()).trim(), 'Play again');
  await replay.click();
  await replay.waitFor({ state: 'hidden', timeout: 5000 });
  assert.equal(await dots.count(), 4);
  assert.equal(await done.count(), 0);
  assert.equal(await page.locator('#set-chips .chip').first().getAttribute('aria-pressed'), 'true');

  /* 3. Verify switch audio plays and respects quiet mode */
  {
    const cdp = await page.context().newCDPSession(page);
    let oscillators = 0;
    cdp.on('WebAudio.audioNodeCreated', ({ node }) => {
      if (node.nodeType === 'Oscillator') oscillators += 1;
    });
    await cdp.send('WebAudio.enable');
    await tapEl(stage.locator('#cl-sw-0'));
    await delay(160);
    assert.ok(oscillators >= 3, `Flipping a switch should play circuit-lab EDSound notes (got ${oscillators} oscillators)`);
    const toggle = page.locator('#sound-toggle');
    for (let i = 0; i < 3 && await toggle.getAttribute('data-state') !== 'off'; i += 1) {
      await toggle.press('Enter');
    }
    assert.equal(await toggle.getAttribute('data-state'), 'off');
    await delay(140);
    const before = oscillators;
    await tapEl(stage.locator('#cl-sw-0'));
    await delay(140);
    assert.equal(oscillators, before, 'Quiet mode should suppress circuit notes');
    await cdp.detach();
  }
}
