/* Exercises the family UI with synthetic profiles and a browser-local API mock.
   Run: node scripts/check-family-profiles.mjs [ignored screenshot directory] */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const origin = 'http://127.0.0.1:18790';
const api = 'http://127.0.0.1:18791';
const token = 'a'.repeat(64);
const user = { email: 'grownup@example.test', plan: 'free' };
const id = '10000000-0000-4000-8000-000000000001';
const owl = { id: '10000000-0000-4000-8000-000000000002', nickname: 'Night Owl', avatar: 'owl', ageBand: '9-11' };
const output = process.argv[2];
const types = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml',
  png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg',
};
const browser = await chromium.launch({
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});

try {
  if (output) await mkdir(output, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  let profiles = [];
  let offline = false;
  let profileReads = 0;
  const mutations = [];
  await page.route('**/*', async (route) => {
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
    if (url.origin !== api || offline) return route.abort();
    const path = `${request.method()} ${url.pathname}`;
    const answer = (fields, status = 200) => route.fulfill({ status, json: { ok: status === 200, ...fields } });
    if (path === 'POST /auth/login') return answer({ token, user });
    if (request.headers().authorization !== `Bearer ${token}`) return answer({ error: 'signed_out' }, 401);
    if (path === 'GET /me') return answer({ user });
    if (path === 'POST /auth/logout') return answer({});
    if (path === 'GET /me/profiles') {
      profileReads += 1;
      return answer({ profiles });
    }
    const fields = request.postDataJSON();
    mutations.push([path, fields]);
    if (path === 'POST /me/profiles') {
      const profile = { ...fields, id };
      profiles.push(profile);
      return answer({ profile });
    }
    if (path === 'POST /me/profiles/rename') {
      const profile = profiles.find((item) => item.id === fields.id);
      profile.nickname = fields.nickname;
      return answer({ profile });
    }
    if (path === 'DELETE /me/profiles') {
      profiles = profiles.filter((item) => item.id !== fields.id);
      return answer({});
    }
    return answer({ error: 'not_found' }, 404);
  });

  const go = (path) => page.goto(origin + path, { waitUntil: 'domcontentloaded' });
  const account = '/account.html?view=family&lang=en';
  const play = '/play.html?lang=en';
  const chooser = page.locator('#active-profile');
  const add = page.locator('#family-add');
  const active = async () => (await page.context().storageState()).origins[0]?.localStorage
    .find(({ name }) => name === 'edgames-active-profile')?.value;
  async function capture(label) {
    if (!output) return;
    for (const [width, height] of [[390, 844], [768, 1024], [1280, 900]]) {
      await page.setViewportSize({ width, height });
      await page.screenshot({
        path: join(output, `${label}-${width}.png`),
        mask: [page.locator('.brand, .brand-name, .console-logo, #logo')],
        maskColor: '#667085',
      });
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }

  await go(play);
  await page.locator('#cartridge-grid .cartridge').first().waitFor();
  assert.equal(await chooser.isVisible(), false);
  assert.equal(profileReads, 0);
  await go(account);
  await page.locator('input[name="email"]').fill(user.email);
  await page.locator('input[name="password"]').fill('synthetic password');
  await page.locator('button[type="submit"]').click();
  await page.getByText('There are no profiles yet.').waitFor();
  await add.locator('input[name="nickname"]').fill('Moon Cub');
  await add.locator('select[name="avatar"]').selectOption('bear');
  await add.locator('select[name="ageBand"]').selectOption('6-8');
  await add.getByRole('button', { name: 'Add a profile' }).click();
  const row = page.locator(`[data-profile="${id}"]`);
  await row.locator('summary').click();
  await row.locator('input').fill('Sun Cub');
  await row.getByRole('button', { name: 'Save nickname' }).click();
  await row.getByText('Sun Cub').waitFor();
  profiles.push(owl);
  await go(account);
  await page.getByText('Night Owl').waitFor();
  await capture('family');
  await row.locator('summary').click();
  await capture('edit');

  await go(play);
  await chooser.selectOption(id);
  assert.equal(await active(), id);
  await go(play);
  await chooser.waitFor();
  assert.equal(await chooser.inputValue(), id);
  await capture('switcher');
  await chooser.selectOption('');
  assert.equal(await active(), undefined);
  await chooser.selectOption(id);

  offline = true;
  await go(play);
  await page.locator('#cartridge-grid .cartridge').first().waitFor();
  assert.equal(await chooser.isVisible(), false);
  assert.equal(await active(), id);
  await go('/game.html?id=color-pop&lang=en');
  await page.locator('#stage .cp-balloons button').first().waitFor();
  await go('/game.html?id=sort-baskets&lang=en');
  await page.locator('#stage .stage-note').waitFor({ state: 'hidden' });
  await page.locator('#stage button').first().waitFor();
  await go(account);
  await page.getByRole('alert').waitFor();
  offline = false;
  await page.getByRole('button', { name: 'Reload profiles' }).click();
  await row.locator('summary').click();
  page.once('dialog', (dialog) => dialog.dismiss());
  await row.getByRole('button', { name: 'Remove profile' }).click();
  assert.equal(await row.isVisible(), true);
  page.once('dialog', (dialog) => dialog.accept());
  await row.getByRole('button', { name: 'Remove profile' }).click();
  await row.waitFor({ state: 'detached' });
  assert.equal(await active(), undefined);
  assert.deepEqual(mutations, [
    ['POST /me/profiles', { nickname: 'Moon Cub', avatar: 'bear', ageBand: '6-8' }],
    ['POST /me/profiles/rename', { id, nickname: 'Sun Cub' }],
    ['DELETE /me/profiles', { id }],
  ]);
  await go('/account.html?view=family&lang=he');
  await page.getByRole('heading', { name: 'פרופילים למשפחה' }).waitFor();
  await add.getByLabel('טווח גילאים').waitFor();
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  await go('/privacy.html?lang=he');
  await page.getByRole('heading', { name: "DRAFT — needs Almon's review" }).waitFor();
  await go(play);
  await chooser.selectOption(owl.id);
  await go('/account.html?view=account&lang=en');
  await page.locator('#logout').click();
  await page.locator('input[name="email"]').waitFor();
  assert.equal(await active(), undefined);
  await go(play);
  assert.equal(await chooser.isVisible(), false);
  assert.deepEqual(errors, []);
  console.log('Family UI passed: guest and sign-in, create/rename/remove, device selection, logout and offline play.');
} finally {
  await browser.close();
}
