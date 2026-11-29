import assert from 'node:assert/strict';

export async function checkPotionLab(page) {
  const viewport = page.viewportSize();
  const touchDevice = viewport.width === 390;
  const stage = page.locator('#pl-stage');
  const dots = stage.locator('.kit-dot');
  const done = stage.locator('.kit-dot.done');
  const mug = stage.locator('#pl-mug-btn');
  const tapBtn = stage.locator('#pl-tap-btn');
  const replay = stage.locator('#pl-end [data-again]');
  const url = new URL(page.url());
  url.searchParams.set('lang', 'en');

  async function tapEl(loc) {
    await loc.waitFor({ state: 'visible', timeout: 6000 });
    const box = await loc.boundingBox();
    assert.ok(box && box.width >= 40 && box.height >= 40, 'Interactive control must be visible and sizeable');
    const x = box.x + box.width * 0.5;
    const y = box.y + box.height * 0.5;
    if (touchDevice) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  }

  async function getState() {
    return stage.evaluate((el) => el._plDebug.getState());
  }

  async function waitIdle() {
    await page.waitForFunction(() => {
      const el = document.querySelector('#pl-stage');
      if (!el || !el._plDebug) return false;
      const st = el._plDebug.getState();
      return !st.busy && (st.phase === 'play' || st.phase === 'ready' || st.phase === 'done');
    }, { timeout: 7000 });
  }

  async function solveCurrentRound() {
    for (let guard = 0; guard < 18; guard++) {
      await waitIdle();
      const st = await getState();
      if (st.phase === 'ready') {
        await tapEl(mug);
        return;
      }
      if (st.phase === 'done') return;

      if (st.round.kind === 'cut') {
        const rem = st.round.target - st.currentPieces;
        const opts = st.round.cutOptions.slice().sort((a, b) => b - a);
        const pick = opts.find((o) => o <= rem) ?? opts[opts.length - 1];
        await tapEl(stage.locator(`[data-action="fruit"][data-pieces="${pick}"]`));
      } else {
        const diff = st.round.target - st.currentVol;
        if (diff < 0 && st.round.hasTap) {
          await tapEl(tapBtn);
        } else {
          const vals = st.round.bottles.map((b) => b.val).sort((a, b) => b - a);
          const pick = vals.find((v) => v <= diff) ?? vals[vals.length - 1];
          await tapEl(stage.locator(`[data-action="bottle"][data-val="${pick}"]`));
        }
      }
    }
    throw new Error('Could not solve round within 18 actions');
  }

  for (const [index, set] of ['pour', 'cut', 'exact', 'feed'].entries()) {
    url.searchParams.set('set', set);
    await page.goto(url.href, { waitUntil: 'domcontentloaded' });
    await stage.waitFor({ timeout: 8000 });
    assert.equal(await page.locator('#set-chips .chip').nth(index).getAttribute('aria-pressed'), 'true');
    assert.equal(await dots.count(), 4);

    for (let r = 1; r <= 4; r++) {
      await solveCurrentRound();
      await page.waitForFunction((expected) => {
        return document.querySelectorAll('#pl-stage .kit-dot.done').length >= expected;
      }, r, { timeout: 7000 });
      if (r < 4) {
        await page.waitForFunction((nextIdx) => {
          const el = document.querySelector('#pl-stage');
          return el?._plDebug?.getState().roundIdx === nextIdx;
        }, r, { timeout: 7000 });
      }
    }
    await replay.waitFor({ state: 'visible', timeout: 7000 });
  }

  assert.equal((await replay.innerText()).trim(), 'Play again');
  await replay.click();
  await replay.waitFor({ state: 'hidden', timeout: 5000 });
  assert.equal(await dots.count(), 4);
  assert.equal(await done.count(), 0);
  assert.equal(await page.locator('#set-chips .chip').first().getAttribute('aria-pressed'), 'true');
}
