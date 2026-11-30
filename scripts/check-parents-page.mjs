/* Run: node scripts/check-parents-page.mjs [--shots review-shots/parents]
   All requests are intercepted. The report uses fixed UTC dates and demo profiles. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:18790';
const api = 'http://127.0.0.1:18791';
const shots = process.argv[2] === '--shots' ? process.argv[3] : null;
const token = 'b'.repeat(64);
const sunday = '2026-11-29';
const monday = '2026-11-30';
const today = '2026-12-01';
const minutes = (sundayMinutes, mondayMinutes, tuesdayMinutes) => [
  { date: sunday, minutes: sundayMinutes },
  { date: monday, minutes: mondayMinutes },
  { date: today, minutes: tuesdayMinutes },
];
const sun = {
  id: 'demo-sun', nickname: '☀', avatar: 'owl',
  minutesPerDay: minutes(2, 4, 3),
  gamesPlayedThisWeek: ['color-pop', 'count-the-ducks', 'memory-pairs'],
  gamesPerDay: [
    { date: sunday, gameIds: ['shape-match'] },
    { date: monday, gameIds: ['color-pop', 'count-the-ducks', 'retired-game'] },
    { date: today, gameIds: ['color-pop'] },
  ],
  finished: [{ gameId: 'count-the-ducks', level: 'few', passedAt: monday + 'T10:00:00.000Z' }],
};
const moon = {
  id: 'demo-moon', nickname: '☾', avatar: 'rabbit',
  minutesPerDay: minutes(0, 0, 5),
  gamesPlayedThisWeek: ['shape-match'],
  gamesPerDay: [{ date: today, gameIds: ['shape-match'] }],
  finished: [],
};
const browser = await chromium.launch({
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});
after(() => browser.close());

const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml' };
async function open(viewport, lang, report, check, active = sun) {
  const context = await browser.newContext({
    viewport, serviceWorkers: 'block', storageState: { cookies: [], origins: [{ origin, localStorage: [
      { name: 'edgames-session', value: token },
      { name: 'edgames-active-profile', value: active.id },
    ] }] },
  });
  const unexpected = [];
  try {
    await context.route('**/*', async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      const file = url.pathname.slice(1);
      if (url.origin === origin && /^(?:parents\.html|favicon\.svg|assets\/[\w-]+\.(?:css|js))$/.test(file)) {
        const body = await readFile(new URL(`../${file}`, import.meta.url));
        return route.fulfill({ body, contentType: types[file.split('.').pop()] });
      }
      if (url.origin === api && url.pathname === '/family/progress') {
        if (request.method() === 'OPTIONS') {
          return route.fulfill({ status: 204, headers: {
            'access-control-allow-origin': origin,
            'access-control-allow-methods': 'GET',
            'access-control-allow-headers': 'authorization',
          } });
        }
        if (request.method() === 'GET' && request.headers().authorization === `Bearer ${token}`) {
          return route.fulfill({ json: await report(), headers: { 'access-control-allow-origin': origin } });
        }
      }
      if (url.hostname === 'fonts.googleapis.com' && request.resourceType() === 'stylesheet') {
        return route.fulfill({ body: '', contentType: 'text/css' });
      }
      unexpected.push(`${request.method()} ${url.href}`);
      return route.abort();
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(`${origin}/parents.html?lang=${lang}`, { waitUntil: 'domcontentloaded' });
    await check(page);
    assert.deepEqual(errors, []);
    assert.deepEqual(unexpected, []);
    assert.ok(await page.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth), 'horizontal overflow');
  } finally {
    await context.close();
  }
}

const success = (...profiles) => ({ ok: true, weekStartsOn: monday, profiles });
const visible = (page, id) => page.locator(`#parents-${id}`).waitFor({ state: 'visible' });
const shot = async (page, state, lang, width) => {
  if (shots) await page.screenshot({ path: join(shots, `${state}-${lang}-${width}.png`), fullPage: true });
};
const day = (page, date) => page.locator(`.parents-day:has(time[datetime="${date}"])`);
async function gamesIn(container, names) {
  assert.deepEqual(await container.locator('.parents-game bdi').allTextContents(), names);
  assert.equal(await container.locator('.parents-game .parents-cover svg').count(), names.length);
}

const copy = {
  en: {
    busy: 'One moment…', retry: 'Try again', error: 'We couldn’t load progress. Please try again.',
    empty: 'There are no profiles yet.', ducks: 'Counting Ducks', color: 'Color Pop',
    shape: 'Find the Shape', memory: 'Pair by Pair', pass: 'Level 1 completed',
  },
  he: {
    busy: 'רגע…', retry: 'טעינה מחדש', error: 'לא הצלחנו לטעון את ההתקדמות. אפשר לנסות שוב.',
    empty: 'עדיין אין פרופילים.', ducks: 'סופרים ברווזים', color: 'פיצוץ צבעים',
    shape: 'מוצאים צורה', memory: 'זוג זוג', pass: 'שלב 1 הושלם',
  },
};

for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
  const { width } = viewport;
  for (const [lang, labels] of Object.entries(copy)) {
    test(`loading, error, retry and empty family at ${width}px (${lang})`, async () => {
      const pending = Promise.withResolvers();
      let requests = 0;
      try {
        await open(viewport, lang, () => ++requests === 1 ? pending.promise : success(), async (page) => {
          const status = page.locator('#parents-status');
          await visible(page, 'status');
          assert.equal(await status.textContent(), labels.busy);
          assert.equal(await page.locator('#parents-report').isVisible(), false);
          await shot(page, 'loading', lang, width);
          pending.resolve({ ok: false, error: 'server' });
          await visible(page, 'retry');
          assert.equal(await status.textContent(), labels.error);
          await shot(page, 'error', lang, width);
          await page.getByRole('button', { name: labels.retry }).click();
          await visible(page, 'add');
          assert.equal(await status.textContent(), labels.empty);
          assert.equal(await page.locator('#parents-retry, #parents-children, #parents-report').locator('visible=true').count(), 0);
          assert.equal(requests, 2);
          await shot(page, 'empty', lang, width);
        });
      } finally {
        pending.resolve({ ok: false, error: 'server' });
      }
    });

    test(`two children, dated games and today's outline at ${width}px (${lang})`, async () => {
      await open(viewport, lang, () => success(sun, moon), async (page) => {
        await visible(page, 'report');
        const children = page.locator('#parents-children button');
        const current = day(page, today);
        const html = page.locator('html');
        assert.equal(await html.getAttribute('lang'), lang);
        assert.equal(await html.getAttribute('dir'), lang === 'he' ? 'rtl' : 'ltr');
        assert.equal(await page.locator('.parents-day').count(), 7);
        assert.equal(await children.count(), 2);
        assert.equal(await children.nth(0).getAttribute('aria-pressed'), 'true');
        assert.equal(await page.locator('.parents-day[aria-current="date"]').count(), 1);
        assert.equal(await current.getAttribute('aria-current'), 'date');
        assert.ok(await current.evaluate(el => {
          const style = getComputedStyle(el);
          const probe = document.createElement('span');
          probe.style.color = 'var(--console-accent)';
          el.append(probe);
          const accent = getComputedStyle(probe).color;
          probe.remove();
          return parseFloat(style.borderTopWidth) > 0 && style.borderTopColor === accent;
        }), 'today should have the console accent border');
        await shot(page, 'week', lang, width);
        await gamesIn(day(page, sunday), [labels.shape]);
        await gamesIn(day(page, monday), [labels.color, labels.ducks]);
        await gamesIn(current, [labels.color]);
        await gamesIn(page.locator('#parents-week-games'), [labels.memory]);
        assert.ok((await day(page, monday).locator('.parents-highlights').textContent()).includes(labels.pass));

        await children.nth(1).click();
        assert.equal(await children.nth(0).getAttribute('aria-pressed'), 'false');
        assert.equal(await children.nth(1).getAttribute('aria-pressed'), 'true');
        await gamesIn(page.locator('#parents-week'), [labels.shape]);
        assert.equal(await page.locator('#parents-week-games').isVisible(), false);
        await shot(page, 'sibling', lang, width);
      });
    });

    test(`one child with a legacy report at ${width}px (${lang})`, async () => {
      const { gamesPerDay, ...legacy } = moon;
      await open(viewport, lang, () => success(legacy), async (page) => {
        await visible(page, 'report');
        const children = page.locator('#parents-children button');
        assert.equal(await children.count(), 1);
        assert.equal(await children.first().getAttribute('aria-pressed'), 'true');
        await shot(page, 'one-child', lang, width);
        await gamesIn(page.locator('#parents-week-games'), [labels.shape]);
        await gamesIn(page.locator('#parents-week'), []);
      }, moon);
    });
  }
}
