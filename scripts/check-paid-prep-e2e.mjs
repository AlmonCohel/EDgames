#!/usr/bin/env node
/* True end-to-end test of the paid-prep flow: a real local Worker (wrangler
   dev + a throwaway local D1) and a real local static copy of the site,
   driven by Playwright with no API or filesystem mocking — every request is
   live and stays on 127.0.0.1.

   Signs up a family on the Basic plan, adds two child profiles, picks one
   from the player chip, shows the lock dialog on a Pro-only game, plays a
   free game to completion, upgrades to Pro so that game now opens for real,
   and reads the result back on the parents' week page.

   Run: node scripts/check-paid-prep-e2e.mjs */
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path, { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const workerDir = join(root, 'worker');
const origin = 'http://127.0.0.1:18790';
const api = 'http://127.0.0.1:18791';
const persist = mkdtempSync(join(tmpdir(), 'edgames-e2e-'));
const windows = process.platform === 'win32';
const npx = windows ? process.execPath : 'npx';
const npxArgs = windows ? [join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js')] : [];
const wrangler = [...npxArgs, '--yes', 'wrangler@4'];
const cli = { cwd: workerDir, env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' } };

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.woff2': 'font/woff2',
};

/* A real local copy of the Pages site — never the Worker's own `worker/` folder. */
const staticServer = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, origin).pathname);
    const file = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    const relative = path.relative(root, file);
    if (relative.startsWith(`..${path.sep}`) || relative.startsWith(`worker${path.sep}`) ||
        path.isAbsolute(relative) || !types[path.extname(file)]) {
      res.writeHead(404).end();
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] }).end(body);
  } catch (error) {
    res.writeHead(['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code) ? 404 : 500).end();
  }
});
await new Promise((resolve) => staticServer.listen(18790, '127.0.0.1', resolve));

execFileSync(npx, [...wrangler, 'd1', 'migrations', 'apply', 'edgames', '--local', '--persist-to', persist], cli);
const dev = spawn(npx, [...wrangler, 'dev', '--local', '--port', '18791', '--persist-to', persist, '--ip', '127.0.0.1',
  '--var', `ALLOWED_ORIGINS:${origin}`, '--var', `APP_URL:${origin}/account.html`,
  '--var', 'PULSE_PROJECT_ID:disabled'],
  { ...cli, stdio: 'inherit', detached: !windows });

for (let i = 0; ; i += 1) {
  if (dev.exitCode !== null) throw new Error(`wrangler dev exited with code ${dev.exitCode}`);
  try { if ((await fetch(`${api}/health`)).ok) break; } catch { /* not up yet */ }
  if (i >= 120) throw new Error('wrangler dev did not start');
  await new Promise((r) => setTimeout(r, 500));
}

const browser = await chromium.launch({
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});

async function stop() {
  await browser.close();
  await new Promise((resolve) => staticServer.close(resolve));
  if (dev.pid) {
    try {
      if (windows) execFileSync('taskkill', ['/pid', String(dev.pid), '/t', '/f']);
      else process.kill(-dev.pid);
    } catch { /* already gone */ }
  }
  rmSync(persist, { recursive: true, force: true, maxRetries: 5 });
}

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const go = (p) => page.goto(origin + p, { waitUntil: 'domcontentloaded' });
  const email = `edgames-e2e-${Date.now()}@example.test`;

  // 1. Sign up a family on the Basic plan.
  await go('/account.html?view=signup&plan=basic&lang=en');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill('correct horse battery');
  await page.locator('input[name="plan"][value="basic"]').check();
  await page.locator('input[name="accept"]').check();
  await page.locator('button[type="submit"]').click();
  await page.locator('#cartridge-grid .cartridge').first().waitFor();

  // 2. Add two child profiles.
  await go('/account.html?view=family&lang=en');
  await page.getByText('There are no profiles yet.').waitFor();
  const add = page.locator('#family-add');
  async function addProfile(nickname, avatar, ageBand) {
    await add.locator('input[name="nickname"]').fill(nickname);
    await add.locator('select[name="avatar"]').selectOption(avatar);
    await add.locator('select[name="ageBand"]').selectOption(ageBand);
    await add.getByRole('button', { name: 'Add a profile' }).click();
    await page.getByText(nickname).waitFor();
  }
  await addProfile('Sun Cub', 'bear', '6-8');
  await addProfile('Moon Cub', 'rabbit', '3-5');

  // 3. Pick a child from the player chip in the console bar.
  await go('/play.html?lang=en');
  const chip = page.locator('#player-chip');
  const options = page.locator('#player-options');
  await chip.getByText('Sun Cub').waitFor();
  await chip.click();
  await options.locator('.player-row').filter({ hasText: 'Sun Cub' }).click();
  assert.equal(await options.isVisible(), false);
  const active = async () => (await page.context().storageState()).origins[0]?.localStorage
    .find(({ name }) => name === 'edgames-active-profile')?.value;
  const sunId = await active();
  assert.ok(sunId);

  // 4. A Pro-only game shows the lock dialog, not the game, on a Basic plan.
  const englishCart = page.locator('#cartridge-grid .cartridge[data-id="english-words"]');
  await englishCart.scrollIntoViewIfNeeded();
  await englishCart.click();
  await englishCart.click();
  const lockDialog = page.locator('#lock-dialog');
  await lockDialog.waitFor({ state: 'visible' });
  assert.equal(await page.locator('#lock-title').textContent(), 'This game is part of Champions');
  const lockHref = new URL(await page.locator('#lock-go').getAttribute('href'), origin);
  assert.equal(lockHref.pathname, '/account.html');
  assert.deepEqual([lockHref.searchParams.get('plan'), lockHref.searchParams.get('next')], ['pro', 'english-words']);
  assert.equal(await page.locator('#lock-go').textContent(), 'Unlock this plan');
  await page.locator('#lock-close').click();
  await lockDialog.waitFor({ state: 'hidden' });

  // 5. A free (guest-tier) game opens directly and records real progress for the active child.
  await go('/game.html?id=first-letter&lang=en');
  await page.locator('.fl-choice').first().waitFor();
  for (let i = 0; i < 3; i += 1) await page.locator('#game-reset').click();
  const progressPosted = page.waitForResponse((response) =>
    response.request().method() === 'POST' && response.url() === `${api}/me/progress` && response.ok());
  for (let i = 0; i < 5; i += 1) {
    const letter = await page.locator('.fl-word b').textContent();
    await page.locator('.fl-choice').filter({ hasText: new RegExp(`^${letter}$`, 'u') }).click();
    await page.locator('.fl[data-lock]').waitFor({ state: 'detached' });
  }
  await page.locator('.fl-end').waitFor();
  await progressPosted;
  await page.locator('#back').click();

  // 6. Upgrade to Pro: the previously locked game now opens for real through the Worker.
  await go('/account.html?view=account&lang=en');
  await page.locator('[data-plan="pro"]').click();
  await page.getByText('Your plan was updated.').waitFor();
  await go('/game.html?id=english-words&lang=en');
  assert.equal(await page.locator('.stage-note .emoji', { hasText: '🔒' }).count(), 0);
  await page.locator('.ew-grid').waitFor();

  // 7. The parents' week page reads the real progress just saved, with a per-day cover.
  await go('/parents.html?lang=en');
  const children = page.locator('#parents-children button');
  await children.filter({ hasText: 'Sun Cub' }).waitFor();
  assert.equal(await children.count(), 2);
  assert.equal(await children.filter({ hasText: 'Sun Cub' }).getAttribute('aria-pressed'), 'true');
  const today = page.locator('.parents-day[aria-current="date"]');
  await today.waitFor();
  const todaysGames = await today.locator('.parents-game bdi').allTextContents();
  assert.ok(todaysGames.includes('First Letter'), `today's games should include First Letter, got: ${todaysGames}`);
  assert.equal(await today.locator('.parents-game .parents-cover svg').count(), todaysGames.length);

  assert.deepEqual(errors, []);
  console.log('Paid-prep end-to-end passed: real local Worker + real local Pages — signup, two profiles, player chip, lock dialog, a plan upgrade that really unlocks a game, real saved progress, and the parents week page reading it back.');
} finally {
  await stop();
}
