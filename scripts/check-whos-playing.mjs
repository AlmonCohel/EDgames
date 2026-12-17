/* Exercises player chip account states and tab sync with a
   browser-local API mock — no live backend, no real records.
   Run: node scripts/check-whos-playing.mjs [--screenshots <directory>] */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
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
const screenshotFlag = process.argv.indexOf('--screenshots');
const screenshotDir = screenshotFlag === -1 ? null : process.argv[screenshotFlag + 1];
if (screenshotFlag !== -1 && !screenshotDir) throw new Error('--screenshots requires a directory');
if (screenshotDir) await mkdir(screenshotDir, { recursive: true });

const sunHistory = [
  { gameId: 'first-letter', lastPlayedAt: '2026-11-28T10:00:00.000Z' },
  { gameId: 'count-the-ducks', lastPlayedAt: '2026-11-29T10:00:00.000Z' },
];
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
    if (path === 'GET /me/progress') {
      return answer({ progress: url.searchParams.get('profileId') === sun.id ? sunHistory : [] });
    }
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

  // Check the default Hebrew and explicit English layouts, with history in
  // which the last played game differs from the last completed level.
  for (const locale of [
    { id: 'he', query: '', dir: 'rtl', last: 'משחק אחרון: סופרים ברווזים', empty: 'עדיין לא שיחקו', add: 'ילד נוסף' },
    { id: 'en', query: '?lang=en', dir: 'ltr', last: 'Last game: Counting Ducks', empty: "Hasn't played yet", add: 'Add a child' },
  ]) {
    const ctx = await browser.newContext({ storageState: storage('pro') });
    await serveAndMock(ctx, { plan: 'pro', getProfiles: () => [
      { ...sun, nickname: 'Sunny' }, { ...moon, nickname: 'Moon' },
    ] });
    const page = await ctx.newPage();
    for (const [width, height] of [[390, 844], [768, 1024], [1280, 900]]) {
      await page.setViewportSize({ width, height });
      await go(page, '/play.html' + locale.query);
      assert.equal(await page.locator('html').getAttribute('dir'), locale.dir);
      const chip = page.locator('#player-chip');
      await chip.getByText('Sunny', { exact: true }).waitFor();
      await chip.click();
      const options = page.locator('#player-options');
      const active = options.getByRole('button', { pressed: true });
      await active.getByText(locale.last, { exact: true }).waitFor();
      await options.getByRole('button', { name: /Moon/, pressed: false }).getByText(locale.empty).waitFor();
      const addHref = await options.getByRole('link', { name: locale.add }).getAttribute('href');
      assert.equal(addHref, 'account.html?view=family' + (locale.id === 'en' ? '&lang=en' : '') + '#family-add');
      const bounds = await options.boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width, `${locale.id} player menu overflows at ${width}px`);
      if (screenshotDir) {
        await page.screenshot({
          path: join(screenshotDir, `player-menu-${locale.id}-${width}.png`),
          style: '.brand-name { visibility: hidden; }',
        });
      }
    }
    await ctx.close();
  }

  console.log('Player chip passed: guest/free hidden, parents link, five-profile limit, keyboard controls, roster fallback, cross-tab switching, separate recent games, and Hebrew/English last-game labels and layouts at 390, 768 and 1280px.');

} finally {
  await browser.close();
}
