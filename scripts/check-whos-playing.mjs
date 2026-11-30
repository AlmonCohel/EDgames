/* Exercises the "Who's playing?" gate (player cartridges, option A) with a
   browser-local API mock — no live backend, no real records.
   Run: node scripts/check-whos-playing.mjs [screenshot directory] */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:18790';
const api = 'http://127.0.0.1:18791';
const token = 'b'.repeat(64);
const output = process.argv[2];
const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml',
  png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg',
};

const sun = { id: '20000000-0000-4000-8000-000000000001', nickname: 'שמש', avatar: 'owl', ageBand: '6-8' };
const moon = { id: '20000000-0000-4000-8000-000000000002', nickname: 'ירח', avatar: 'bear', ageBand: '3-5' };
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

async function serveAndMock(context, { plan, getProfiles }) {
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
    if (path === 'GET /family/progress') return answer(progressFor(getProfiles()));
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
  if (output) await mkdir(output, { recursive: true });
  const go = (page, path) => page.goto(origin + path, { waitUntil: 'domcontentloaded' });
  async function capture(page, label) {
    if (!output) return;
    for (const [width, height] of [[390, 844], [1280, 900]]) {
      await page.setViewportSize({ width, height });
      await page.screenshot({ path: join(output, `${label}-${width}.png`) });
    }
  }

  // Guest: no gate, console opens straight away.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await serveAndMock(ctx, { plan: null, getProfiles: () => [] });
    const page = await ctx.newPage();
    await go(page, '/play.html?lang=en');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#who-gate').isVisible(), false);
    await ctx.close();
  }

  // Signed in on a free plan: gate still skipped.
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, storageState: storage('free') });
    await serveAndMock(ctx, { plan: 'free', getProfiles: () => [] });
    const page = await ctx.newPage();
    await go(page, '/play.html?lang=en');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#who-gate').isVisible(), false);
    await ctx.close();
  }

  // Signed in on a paid (pro) family plan.
  {
    let profiles = [sun, moon];
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, storageState: storage('pro') });
    await serveAndMock(ctx, { plan: 'pro', getProfiles: () => profiles });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    // No active profile yet: the gate opens and the console stays hidden.
    await go(page, '/play.html?lang=en');
    await page.locator('#who-gate').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.deck-layout').isVisible(), false);
    assert.equal(await page.locator('.channel-dock').isVisible(), false);
    await page.getByText('2 players', { exact: true }).waitFor();
    const cards = page.locator('.who-card[data-profile]');
    assert.equal(await cards.count(), 2);
    await page.locator('.who-card').filter({ hasText: 'שמש' }).getByText('▶', { exact: false }).waitFor();
    await page.locator('.who-card').filter({ hasText: 'ירח' }).getByText("Hasn't played yet").waitFor();
    await page.getByText('Add a child').waitFor();
    await page.getByText('Parents area · up to 5 children per account').waitFor();
    await capture(page, 'gate');
    await page.setViewportSize({ width: 390, height: 844 });

    // The add-a-child cartridge opens the existing profile form.
    const addHref = await page.locator('.who-add').getAttribute('href');
    assert.match(addHref, /^account\.html\?view=family(&lang=en)?$/);

    // Picking a child stores the active profile and the console opens.
    await page.locator('.who-card').filter({ hasText: 'שמש' }).click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#who-gate').isVisible(), false);
    assert.equal(await page.evaluate(() => localStorage.getItem('edgames-active-profile')), sun.id);
    await capture(page, 'console-after-pick');
    await page.setViewportSize({ width: 390, height: 844 });

    // With an active profile already stored, a later visit skips the gate.
    await go(page, '/play.html?lang=en');
    await page.locator('#cartridge-grid .cartridge').first().waitFor();
    assert.equal(await page.locator('#who-gate').isVisible(), false);

    // A full account (5 children) has no add-a-child cartridge.
    profiles = [sun, moon, { ...sun, id: 'c3', nickname: 'כוכב' }, { ...sun, id: 'c4', nickname: 'עננה' }, { ...sun, id: 'c5', nickname: 'גל' }];
    await page.evaluate(() => localStorage.removeItem('edgames-active-profile'));
    await go(page, '/play.html?lang=en');
    await page.locator('#who-gate').waitFor({ state: 'visible' });
    assert.equal(await cards.count(), 5);
    assert.equal(await page.locator('.who-add').count(), 0);

    // Hebrew, laptop width.
    profiles = [sun, moon];
    await page.evaluate(() => localStorage.removeItem('edgames-active-profile'));
    await go(page, '/play.html?lang=he');
    await page.locator('#who-gate').waitFor({ state: 'visible' });
    await page.getByText('מי משחק היום?').waitFor();
    await page.getByText('2 שחקנים').waitFor();
    await page.getByText('ילד נוסף').waitFor();
    await page.getByText('🔒').waitFor();
    await capture(page, 'gate-he');

    assert.deepEqual(errors, []);
    await ctx.close();
  }

  console.log('Who\'s playing gate passed: guest/free skip, pro-plan gate, pick-and-reload, 5-child cap, Hebrew + English.');
} finally {
  await browser.close();
}
