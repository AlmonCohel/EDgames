#!/usr/bin/env node
/* End-to-end test of accounts on the live site's code (main): a real local
   Worker (wrangler dev + a throwaway local D1), a real local copy of the site
   and a tiny local mail relay that catches the password-reset email. Nothing
   leaves 127.0.0.1.

   Sign-up (with the two refusals a form can hit), duplicate email, sign-out,
   wrong password, sign-in, forgot + reset by the emailed link, old password
   refused, plan change, the Chatty hand-off link, and deleting the account.

   Run: node scripts/check-accounts-e2e.mjs   (ports 18790-18792 must be free) */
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
const relay = 'http://127.0.0.1:18792';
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
  '--var', 'PULSE_PROJECT_ID:disabled', '--var', `MAIL_RELAY_URL:${relay}`, '--var', 'MAIL_RELAY_SECRET:e2e', '--var', 'CHATTY_URL:https://marblewords.kids'],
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


/* The mail relay: keeps every email the Worker sends. */
const mails = [];
const relayServer = createServer((req, res) => {
  let body = '';
  req.on('data', (c) => { body += c; });
  req.on('end', () => { mails.push(JSON.parse(body)); res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}'); });
});
await new Promise((resolve) => relayServer.listen(18792, '127.0.0.1', resolve));

const step = (s) => console.log(`ok   ${s}`);
let failed = false;
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const go = (p) => page.goto(origin + p, { waitUntil: 'domcontentloaded' });
  const email = `edgames-e2e-${Date.now()}@example.test`;
  const pw1 = 'first-pass-1234';
  const pw2 = 'second-pass-5678';
  const errorShown = async () => {
    const box = page.locator('form .form-error, .form-error').first();
    await box.waitFor({ state: 'visible' });
    return (await box.textContent()).trim();
  };
  const signedIn = () => page.evaluate(() => !!localStorage.getItem('edgames-session'));

  // 1. Sign-up refusals: no consent, then a short password.
  await go('/account.html?view=signup&plan=basic&lang=en');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', pw1);
  await page.click('button[type="submit"]');
  assert.ok((await errorShown()).length > 0);
  step('sign-up without ticking the terms shows an error');
  await page.check('input[name="accept"]');
  await page.fill('input[name="password"]', 'short');
  await page.click('button[type="submit"]');
  assert.ok((await errorShown()).length > 0);
  assert.equal(await signedIn(), false);
  step('sign-up with a 5-letter password shows an error');

  // 2. Real sign-up on Basic.
  await page.fill('input[name="password"]', pw1);
  await page.click('button[type="submit"]');
  await page.waitForURL(/play\.html/);
  assert.equal(await signedIn(), true);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('edgames-user')).plan), 'basic');
  step('sign-up on Basic lands on the games, signed in, plan basic');

  // 3. Account page, sign out.
  await go('/account.html?lang=en');
  await page.locator('#logout').click();
  await page.locator('input[name="password"]').waitFor();
  assert.equal(await signedIn(), false);
  step('sign-out from the account page');

  // 4. Same email again is refused.
  await go('/account.html?view=signup&lang=en');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', pw1);
  await page.check('input[name="accept"]');
  await page.click('button[type="submit"]');
  assert.ok((await errorShown()).length > 0);
  assert.equal(await signedIn(), false);
  step('signing up twice with the same email is refused');

  // 5. Wrong password, then the right one.
  await go('/account.html?view=login&lang=en');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', 'not-my-password');
  await page.click('button[type="submit"]');
  assert.ok((await errorShown()).length > 0);
  assert.equal(await signedIn(), false);
  step('wrong password is refused');
  await page.fill('input[name="password"]', pw1);
  await page.click('button[type="submit"]');
  await page.waitForURL(/play\.html/);
  assert.equal(await signedIn(), true);
  step('sign-in with the right password');

  // 6. Forgot password: the email arrives with a working link.
  await page.evaluate(() => { localStorage.removeItem('edgames-session'); localStorage.removeItem('edgames-user'); });
  await go('/account.html?view=forgot&lang=en');
  await page.fill('input[name="email"]', email);
  await page.click('button[type="submit"]');
  await page.locator('.form-ok').waitFor();
  for (let i = 0; i < 20 && !mails.length; i += 1) await new Promise((r) => setTimeout(r, 250));
  assert.equal(mails.length, 1, 'one reset email');
  assert.equal(mails[0].to, email);
  const link = mails[0].body.match(/https?:\/\/\S+/)[0];
  assert.ok(link.startsWith(`${origin}/account.html?view=reset&token=`), link);
  step('forgot password sends one email with a reset link');
  await page.goto(link);
  await page.fill('input[name="password"]', pw2);
  await page.click('button[type="submit"]');
  await page.locator('.form-ok').waitFor();
  assert.ok(!page.url().includes('token='), 'token left the address bar');
  step('reset link sets a new password');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', pw1);
  await page.click('button[type="submit"]');
  assert.ok((await errorShown()).length > 0);
  step('old password no longer works');
  await page.fill('input[name="password"]', pw2);
  await page.click('button[type="submit"]');
  await page.waitForURL(/play\.html/);
  step('new password works');
  const again = await fetch(`${api}/auth/reset`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify({ token: new URL(link).searchParams.get('token'), password: 'third-pass-9999' }) }).then((r) => r.json());
  assert.equal(again.ok, false);
  step('a reset link works only once');

  // 7. Plan change to Pro.
  await go('/account.html?lang=en');
  await page.click('button[data-plan="pro"]');
  await page.locator('.form-ok:not([hidden])').waitFor();
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('edgames-user')).plan), 'pro');
  step('plan change Basic -> Pro');

  // 8. Chatty hand-off goes to the new address.
  const hand = await page.evaluate(() => EDAuth.chattyLink());
  assert.ok(String(hand.url || hand).startsWith('https://marblewords.kids/?edg='), JSON.stringify(hand));
  step('Chatty link points to https://marblewords.kids');

  // 9. Delete the account: wrong password refused, right one deletes.
  await go('/account.html?lang=en');
  await page.locator('details.danger summary').click();
  await page.fill('.danger input[name="password"]', 'nope-nope-nope');
  await page.click('.danger button[type="submit"]');
  await page.locator('.danger .form-error').waitFor({ state: 'visible' });
  step('delete with the wrong password is refused');
  await page.fill('.danger input[name="password"]', pw2);
  await page.click('.danger button[type="submit"]');
  await page.locator('.form-ok').waitFor();
  assert.equal(await signedIn(), false);
  const gone = await fetch(`${api}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify({ email, password: pw2 }) }).then((r) => r.json());
  assert.equal(gone.ok, false);
  step('account deleted; signing in again is refused');

  // 10. Hebrew sign-up page renders right to left.
  await go('/account.html?view=signup&lang=he');
  assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
  step('Hebrew sign-up page is right to left');

  assert.deepEqual(errors, [], 'no page errors');
  step('no page errors');
  console.log('\nAccounts end-to-end passed.');
} catch (err) {
  failed = true;
  console.error(err);
} finally {
  await new Promise((resolve) => relayServer.close(resolve));
  await stop();
}
process.exit(failed ? 1 : 0);
