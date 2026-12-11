/* Exercises player chip account states and tab sync with a
   browser-local API mock — no live backend, no real records.
   Run: node scripts/check-whos-playing.mjs */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:18790';
const api = 'http://127.0.0.1:18791';
const token = 'b'.repeat(64);
const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml',
  png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg',
};

const sun = { id: '20000000-0000-4000-8000-000000000001', nickname: 'שמש', avatar: 'owl', ageBand: '6-8' };
const moon = { id: '20000000-0000-4000-8000-000000000002', nickname: 'ירח', avatar: 'rabbit', ageBand: '3-5' };
const progressFor = (profiles) => ({
  weekStartsOn: '2026-11-24',
  profiles: profiles.map((p, i) => ({
    ...p,
    gamesPlayedThisWeek: i === 0 ? ['count-the-ducks'] : [],
    minutesPerDay: [],
    skills: { english: { played: 0, finished: 0 }, maths: { played: 0, finished: 0 }, logic: { played: 0, finished: 0 } },
    finished: i === 0 ? [{ gameId: 'first-letter', level: 'three', passedAt: '2026-11-28T10:00:00.000Z' }] : [],
    stuck: [],
  })),
});

const browser = await chromium.launch({
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});

async function serveAndMock(context, { plan, getProfiles, reportAvailable = () => true }) {
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) {
      const file = url.pathname.slice(1);
      const contentType = types[file.split('.').pop()];
      if (!contentType || !/^(?:[a-z-]+\.(?:html|svg)|(?:assets|games)\/[\w./-]+)$/.test(file)) {
        return route.fulfill({ status: 404 });
      }
      const data = await readFile(new URL(`../${file}`, import.meta.url)).catch(() => null);
      return route.fulfill(data ? { body: data, contentType } : { status: 404 });
    }
    if (url.origin !== api) return route.abort();
    const path = `${request.method()} ${url.pathname}`;
    const answer = (fields, status = 200) => route.fulfill({ status, json: { ok: status === 200, ...fields } });
    if (!plan) return answer({ error: 'signed_out' }, 401);
    if (request.headers().authorization !== `Bearer ${token}`) return answer({ error: 'signed_out' }, 401);
    if (path === 'GET /me') return answer({ user: { email: 'grownup2@example.test', plan } });
    if (path === 'GET /family/progress') {
      return reportAvailable() ? answer(progressFor(getProfiles())) : answer({ error: 'server' }, 500);
    }
    if (path === 'GET /me/profiles') return answer({ profiles: getProfiles() });
    if (path === 'GET /me/progress') return answer({ progress: [] });
    return answer({ error: 'not_found' }, 404);
  });
}

function storage(plan) {
  if (!plan) return { cookies: [], origins: [] };
  return { cookies: [], origins: [{ origin, localStorage: [
    { name: 'edgames-session', value: token },
    { name: 'edgames-user', value: JSON.stringify({ plan }) },
  ] }] };
}

try {
  const go = (page, path) => page.goto(origin + path, { waitUntil: 'domcontentloaded' });

  // Guest: no chip, console opens straight away.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await serveAndMock(ctx, { plan: null, getProfiles: () => [] });
    const page = await ctx.newPage();
    await go(page, '/play.html?lang=en');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#player-chip').isVisible(), false);
    await ctx.close();
  }

  // Signed in on a free plan: the chip stays hidden.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, storageState: storage('free') });
    await serveAndMock(ctx, { plan: 'free', getProfiles: () => [] });
    const page = await ctx.newPage();
    await go(page, '/play.html?lang=en');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#player-chip').isVisible(), false);
    await ctx.close();
  }

  // Basic gets the same chip. With no children yet it links to the profile form.
  {
    let profiles = [];
    let reportAvailable = true;
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, storageState: storage('basic') });
    await serveAndMock(ctx, { plan: 'basic', getProfiles: () => profiles, reportAvailable: () => reportAvailable });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const chip = page.locator('#player-chip');
    const options = page.locator('#player-options');

    await go(page, '/play.html');
    await chip.click();
    await options.getByRole('link', { name: 'ילד נוסף' }).waitFor();
    assert.equal(await options.locator('.player-row').count(), 0);
    await page.locator('.bay-title').click();
    assert.equal(await options.isVisible(), false);

    // The roster endpoint still works when the report is temporarily unavailable.
    profiles = [sun, moon];
    reportAvailable = false;
    await page.reload({ waitUntil: 'domcontentloaded' });
    await chip.getByText('שמש').waitFor();
    assert.equal(await page.locator('html').getAttribute('data-kid-theme'), 'default');

    await go(page, '/game.html?id=color-pop');
    await page.locator('.cp-balloons button').first().waitFor();
    await go(page, '/play.html');
    await page.locator('.spot-recent-badge').waitFor();

    const other = await ctx.newPage();
    await go(other, '/play.html?lang=en');
    await other.locator('#player-chip').getByText('שמש').waitFor();
    await other.locator('#player-chip').click();
    const otherOptions = other.locator('#player-options');
    assert.equal(await otherOptions.getByRole('link', { name: 'Parents area' }).getAttribute('href'), 'parents.html?lang=en');
    await otherOptions.getByRole('button', { name: /ירח/ }).click();
    await chip.getByText('ירח').waitFor();
    assert.equal(await page.locator('html').getAttribute('data-kid-theme'), 'princess');
    assert.equal(await page.locator('.spot-recent-badge').count(), 0);
    assert.equal(await other.locator('.spot-recent-badge').count(), 0);

    // A deleted active profile falls back to the next available child.
    profiles = [sun];
    await page.reload({ waitUntil: 'domcontentloaded' });
    await chip.getByText('שמש').waitFor();
    await other.locator('#player-chip').getByText('שמש').waitFor();
    await page.locator('.spot-recent-badge').waitFor();
    await other.locator('.spot-recent-badge').waitFor();

    profiles = [sun, moon, ...['Cloud', 'Rain', 'Star'].map((nickname, index) => ({
      ...moon, id: `20000000-0000-4000-8000-00000000000${index + 3}`, nickname,
    }))];
    await go(page, '/play.html');
    await chip.getByText('שמש').waitFor();
    await chip.press('Enter');
    assert.equal(await options.locator('.player-row').count(), 5);
    assert.equal(await options.locator('#player-add').isVisible(), false);
    const menuBounds = await options.boundingBox();
    assert.ok(menuBounds.x >= 0 && menuBounds.x + menuBounds.width <= 390);
    await options.locator('.player-row').first().press('Escape');
    assert.equal(await options.isVisible(), false);
    assert.equal(await page.locator('#player-chip:focus').count(), 1);

    assert.deepEqual(errors, []);
    await ctx.close();
  }

  console.log('Player chip passed: guest/free hidden, parents link, five-profile limit, mobile and keyboard controls, roster fallback, cross-tab switching, and separate recent games.');

} finally {
  await browser.close();
}
