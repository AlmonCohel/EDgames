import assert from 'node:assert/strict';

/* Subset-sum helper so tests solve randomized join / make-ten rounds cleanly */
function findSubset(blocks, target) {
  function dfs(idx, rem, chosen) {
    if (rem === 0) return chosen;
    if (rem < 0 || idx >= blocks.length) return null;
    const take = dfs(idx + 1, rem - blocks[idx].value, [...chosen, blocks[idx]]);
    if (take) return take;
    return dfs(idx + 1, rem, chosen);
  }
  return dfs(0, target, []);
}

export async function checkStarFactory(page) {
  const viewport = page.viewportSize();
  const stage = page.locator('#sf-stage');
  const dots = stage.locator('.kit-dot');
  const done = stage.locator('.kit-dot.done');
  const replay = stage.locator('#sf-end [data-again]');
  const tapEl = async (loc) => {
    await loc.waitFor({ state: 'visible', timeout: 6000 });
    const box = await loc.boundingBox();
    assert.ok(box && box.width > 0 && box.height > 0, 'Element has zero box');
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    if (viewport.width === 390) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  };

  const url = new URL(page.url());
  url.searchParams.set('lang', 'en');

  async function readState() {
    return page.evaluate(() => document.querySelector('#sf-stage')?._sfDebug?.getState());
  }

  /* 1. Play through all 4 steps (join, ten, split, all) to the end screen */
  for (const [index, set] of ['join', 'ten', 'split', 'all'].entries()) {
    url.searchParams.set('set', set);
    await page.goto(url.href, { waitUntil: 'domcontentloaded' });
    await stage.waitFor({ timeout: 8000 });
    assert.equal(await page.locator('#set-chips .chip').nth(index).getAttribute('aria-pressed'), 'true');
    assert.equal(await dots.count(), 4);

    /* Verify touch target sizes >= 64px on upright phone & no horizontal overflow */
    const layoutCheck = await page.evaluate(() => {
      const stageEl = document.querySelector('#sf-stage');
      const sr = stageEl.getBoundingClientRect();
      const blocks = [...document.querySelectorAll('.sf-block-wrap')].map((el) => {
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), left: r.left, right: r.right, bottom: r.bottom };
      });
      const lumi = document.querySelector('#sf-lumi-btn').getBoundingClientRect();
      return {
        stageW: sr.width,
        stageH: sr.height,
        pageScrolls: document.documentElement.scrollWidth > window.innerWidth + 1,
        lumiInFrame: lumi.right <= sr.right + 4 && lumi.left >= sr.left - 4,
        blocks,
      };
    });
    assert.equal(layoutCheck.pageScrolls, false, `${set}: horizontal scroll at ${viewport.width}px`);
    assert.equal(layoutCheck.lumiInFrame, true, `${set}: Lumi clipped at ${viewport.width}px`);
    for (const b of layoutCheck.blocks) {
      assert.ok(b.w >= 64 && b.h >= 64, `${set}: block hit area ${b.w}x${b.h} < 64px at ${viewport.width}px`);
      assert.ok(b.left >= -2 && b.right <= layoutCheck.stageW + 2, `${set}: block overflows horizontally`);
    }

    /* On first round of 'join', also verify too-short orb test rolls back cleanly and reset restores blocks */
    if (set === 'join') {
      const st0 = await readState();
      const firstId = st0.bench[0].id;
      await tapEl(stage.locator(`.sf-block-wrap[data-block-id="${firstId}"]`));
      const stPlaced = await readState();
      assert.equal(stPlaced.placed.length, 1, 'Expected 1 placed block');
      /* Tap star orb on incomplete bridge -> gentle bounce rollback */
      await tapEl(stage.locator('#sf-orb-btn'));
      await page.waitForFunction(() => document.querySelector('#sf-stage')._sfDebug.getState().phase === 'build', null, { timeout: 5000 });
      /* Tap placed block -> returns to bench */
      await tapEl(stage.locator(`.sf-placed-block[data-placed-id="${firstId}"]`));
      const stReturned = await readState();
      assert.equal(stReturned.placed.length, 0, 'Expected placed block to return to bench');
    }

    for (let r = 0; r < 4; r += 1) {
      await page.waitForFunction(
        (want) => {
          const s = document.querySelector('#sf-stage')?._sfDebug?.getState();
          return s && s.roundIdx === want && s.phase === 'build';
        },
        r,
        { timeout: 8000 },
      );

      const st = await readState();
      if (st.kind === 'split') {
        /* Test both split paths: direct seam tap on even rounds, overhang bridge cut on odd rounds */
        const big = st.bench[0];
        if (r % 2 === 0) {
          await tapEl(stage.locator(`.sf-block-wrap[data-block-id="${big.id}"] .sf-seam-btn[data-seam-cut="${st.target}"]`));
          const afterSplit = await readState();
          const fit = afterSplit.bench.find((b) => b.value === st.target);
          assert.ok(fit, `Split did not produce block of length ${st.target}`);
          await tapEl(stage.locator(`.sf-block-wrap[data-block-id="${fit.id}"]`));
        } else {
          await tapEl(stage.locator(`.sf-block-wrap[data-block-id="${big.id}"]`));
          await tapEl(stage.locator('#sf-overhang-cut'));
        }
      } else {
        const solution = findSubset(st.bench, st.target);
        assert.ok(solution && solution.length > 0, `No subset sum found for target ${st.target}`);
        /* Test real drag-and-drop on round 0 of step 1, taps on other rounds */
        for (let i = 0; i < solution.length; i += 1) {
          const blkLoc = stage.locator(`.sf-block-wrap[data-block-id="${solution[i].id}"]`);
          if (set === 'join' && r === 0 && i === 0 && viewport.width !== 390) {
            const from = await blkLoc.boundingBox();
            const gapBox = await stage.locator('#sf-gap-wrap').boundingBox();
            await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
            await page.mouse.down();
            await page.mouse.move(gapBox.x + gapBox.width / 2, gapBox.y + gapBox.height / 2, { steps: 6 });
            await page.mouse.up();
          } else {
            await tapEl(blkLoc);
          }
        }
      }

      /* Wait for star orb victory roll + celebration dot */
      await page.waitForFunction(
        (wantDone) => document.querySelectorAll('#sf-stage .kit-dot.done').length >= wantDone,
        r + 1,
        { timeout: 8000 },
      );
    }

    await replay.waitFor({ state: 'visible', timeout: 8000 });
  }

  /* Verify Play Again resets to Step 1 cleanly */
  assert.equal((await replay.innerText()).trim(), 'Play again');
  await replay.click();
  await replay.waitFor({ state: 'hidden', timeout: 5000 });
  assert.equal(await dots.count(), 4);
  assert.equal(await done.count(), 0);
  assert.equal(await page.locator('#set-chips .chip').first().getAttribute('aria-pressed'), 'true');
}
