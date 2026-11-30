#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { checkCircuitLab } from './check-circuit-lab.mjs';
import { checkPotionLab } from './check-potion-lab.mjs';
import { checkStarFactory } from './check-star-factory.mjs';
import { checkSunMirrorValley } from './check-sun-mirror-valley.mjs';
import { checkStreamCrossing, checkWhisperingWoods } from './check-woodland-games.mjs';
import { checkSentenceTrain } from './check-word-games.mjs';
import { mockPaidGame, previewSession } from './paid-game-fixture.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const checks = {
  'circuit-lab': checkCircuitLab, 'potion-lab': checkPotionLab, 'star-factory': checkStarFactory,
  'stream-crossing': checkStreamCrossing, 'whispering-woods': checkWhisperingWoods,
  'sentence-train': checkSentenceTrain,
  'sun-mirror-valley': checkSunMirrorValley,
};
const gameCheck = Object.keys(checks).find((id) => process.argv.includes(`--${id}`));
const paidLockOnly = process.argv.includes('--paid-lock');
// 844x390 = a phone held sideways (added 27 Nov 2026): the game is shrunk to
// fit there, so the game checks also prove taps and drags still land.
const sizes = [{ width: 390, height: 844 }, { width: 1280, height: 800 }, { width: 844, height: 390 }];
const timeout = 8000;
// "Settled" = no request of this page in flight for 500 ms, counted here rather
// than with Playwright's networkidle: on a phone-sized touch screen Whispering
// Woods starts its picture loads after a ~1 s first-frame paint, and Chromium's
// network-idle signal then never fires although every request has finished
// (traced 2026-11-26: 46 requests, all done within 3 s, none open after 15 s).
async function settled(page, net, timeout) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (!net.inflight.size && Date.now() - net.last >= 500) return;
    await page.waitForTimeout(100);
  }
  throw new Error(`Still loading after ${timeout / 1000}s (${net.inflight.size} request(s) open)`);
}
const cartridges = '#cartridge-grid .cartridge[data-status="ready"]';
const firstScreen = '#stage > :not(.stage-note, script, style):is(:not(:empty), canvas, img, svg):visible';
// A top-level `const` in assets/sound.js never became a window property, so
// every game that checked `window.EDSound` before making a sound stayed
// silent while still passing every other check here. Catch that again for
// any game, not just the five with their own afterLoad check below.
async function checkSound(page) {
  const hasSound = await page.evaluate(
    () => Boolean(window.EDSound && typeof window.EDSound.note === 'function'),
  );
  if (!hasSound) throw new Error('window.EDSound is missing — this game’s sound effects cannot play');
}
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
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

async function open(context, origin, route, screen, afterLoad, { paidStatus = 200, mockAccount = false } = {}) {
  const page = await context.newPage();
  const errors = new Set();
  page.on('console', (message) => {
    if (message.type() === 'error' && !(paidStatus !== 200 && message.text().includes(`status of ${paidStatus}`))) {
      errors.add(`Console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => errors.add(`Page error: ${error.message}`));
  // Every start and finish moves `last`, so even a request too quick to be seen
  // open still counts as activity.
  const net = { inflight: new Set(), last: Date.now() };
  page.on('request', (request) => { net.inflight.add(request); net.last = Date.now(); });
  page.on('requestfinished', (request) => { net.inflight.delete(request); net.last = Date.now(); });
  page.on('requestfailed', (request) => { net.inflight.delete(request); net.last = Date.now(); });
  page.on('response', (response) => {
    if (response.status() >= 400 &&
        !(response.status() === paidStatus && response.url() === 'http://127.0.0.1:18791/games/pizza-shop.js')) {
      errors.add(`HTTP ${response.status()}: ${response.url()}`);
    }
  });
  page.on('requestfailed', (request) => {
    errors.add(`Request failed: ${request.url()} (${request.failure()?.errorText})`);
  });
  try {
    // Stand in for the two optional remote assets and fail on any other off-origin request.
    await page.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      if (url.origin === 'https://fonts.googleapis.com' && url.pathname === '/css2') {
        return route.fulfill({ contentType: 'text/css', body: '' });
      }
      if (url.protocol === 'https:' && url.pathname === '/pulse.js' && route.request().resourceType() === 'script') {
        return route.fulfill({ contentType: 'text/javascript', body: '' });
      }
      if (mockAccount && url.href === 'http://127.0.0.1:18791/me') {
        return route.fulfill({ json: { ok: true, user: { plan: 'pro' } } });
      }
      if (mockAccount && url.href === 'http://127.0.0.1:18791/me/profiles') {
        return route.fulfill({ json: { ok: true, profiles: [] } });
      }
      if (mockAccount && url.href === 'http://127.0.0.1:18791/family/progress') {
        return route.fulfill({ json: { ok: true, weekStartsOn: '2026-11-24', profiles: [] } });
      }
      if (paidStatus && await mockPaidGame(route, origin, paidStatus)) return;
      return route.abort('blockedbyclient');
    });
    await page.goto(origin + route, { timeout });
    if (new URL(page.url()).pathname !== new URL(route, origin).pathname) {
      throw new Error(`Unexpected navigation to ${page.url()}`);
    }
    try {
      await page.locator(screen).first().waitFor({ state: 'visible', timeout });
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      throw new Error(`First screen did not appear within ${timeout / 1000}s (${screen})`);
    }
    // Game mounts can start image or audio requests after the document loads.
    await settled(page, net, timeout);
    const result = await afterLoad?.(page);
    return { errors, result };
  } catch (error) {
    errors.add(error.message.split('\n')[0]);
    return { errors };
  } finally {
    await page.close();
  }
}

function printTable(results) {
  const labelWidth = Math.max('Page'.length, ...[...results.keys()].map((name) => name.length));
  console.log(`${'Page'.padEnd(labelWidth)}  ${sizes.map(({ width }) => `${width}px`.padStart(7)).join('  ')}`);
  for (const [name, checks] of results) {
    const statuses = sizes.map(({ width }) => checks.get(width) ?? 'SKIP');
    console.log(`${name.padEnd(labelWidth)}  ${statuses.map((status) => status.padStart(7)).join('  ')}`);
  }
}

let browser;
try {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({
    args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
  });
  const results = new Map();
  const failures = [];
  let passed = 0;

  for (const viewport of sizes) {
    const options = { viewport, hasTouch: viewport.width === 390, serviceWorkers: 'block' };
    if (gameCheck === 'potion-lab' || gameCheck === 'star-factory') options.deviceScaleFactor = 1.333;
    const guest = await browser.newContext(options);
    const record = async (context, name, route, screen, afterLoad, network) => {
      const { errors, result } = await open(context, origin, route, screen, afterLoad, network);
      if (!results.has(name)) results.set(name, new Map());
      results.get(name).set(viewport.width, errors.size ? 'FAIL' : 'PASS');
      if (errors.size) failures.push(`${name} (${viewport.width}px)\n  ${[...errors].join('\n  ')}`);
      else passed++;
      return result;
    };

    if (!gameCheck && !paidLockOnly) await record(guest, 'Home', '/', 'main h1');
    const ids = paidLockOnly ? [] : gameCheck ? [gameCheck] : await record(guest, 'Play', '/play.html', cartridges, async (page) => {
      // Read the rendered catalog so new ready games (including missing modules) get tested.
      const cards = await page.locator(cartridges).all();
      return Promise.all(cards.map((card) => card.getAttribute('data-id')));
    });
    if (!gameCheck) {
      await record(guest, 'Guest game with Worker blocked', '/game.html?id=color-pop', firstScreen, undefined, { paidStatus: 0 });
      await record(guest, 'Paid game without session', '/game.html?id=pizza-shop&lang=en',
        '#lock-dialog[open] #lock-go[href*="view=signup"]', undefined, { paidStatus: 0 });
    }
    await guest.close();

    const pro = await browser.newContext({
      ...options,
      storageState: { cookies: [], origins: [{ origin, localStorage: [
        { name: 'edgames-session', value: previewSession },
        { name: 'edgames-user', value: JSON.stringify({ plan: 'pro' }) },
      ] }] },
    });
    for (const id of ids || []) {
      await record(pro, id, `/game.html?id=${encodeURIComponent(id)}`, firstScreen, async (page) => {
        await checkSound(page);
        return checks[gameCheck]?.(page);
      });
    }
    if (!gameCheck) {
      const gameUrl = '/game.html?id=pizza-shop&lang=en';
      await record(pro, 'Paid game eligible session', gameUrl, firstScreen);
      await record(pro, 'Paid game lacks plan', gameUrl, '#lock-dialog[open] #lock-go[href*="view=account"]',
        async (page) => {
          await page.getByRole('button', { name: 'Not now' }).click();
          await page.locator('#stage .stage-note a[href*="plan=basic"][href*="next=pizza-shop"]').waitFor({ state: 'visible' });
        }, { paidStatus: 403, mockAccount: true });
      await record(pro, 'Paid game declined in grid', '/play.html?lang=en#play=pizza-shop',
        '#lock-dialog[open] #lock-go[href*="view=account"]', async (page) => {
          if (await page.locator('.player iframe').count()) throw new Error('Denied frame was kept in the player');
        }, { paidStatus: 403, mockAccount: true });
      await record(pro, 'Paid game Worker unavailable', gameUrl, '#stage h2:text-is("The game did not load")',
        undefined, { paidStatus: 503 });
      await record(pro, 'Free game with Worker blocked', '/game.html?id=sort-baskets', firstScreen,
        undefined, { paidStatus: 0 });
      await record(pro, 'Paid game session ended', gameUrl, '#lock-dialog[open] #lock-go[href*="view=signup"]',
        undefined, { paidStatus: 401 });
    }
    await pro.close();
  }

  printTable(results);
  if (failures.length) console.error(`\n${failures.join('\n\n')}`);
  const skipped = results.size * sizes.length - passed - failures.length;
  console.log(`\n${passed} passed, ${failures.length} failed, ${skipped} skipped`);
  if (failures.length || skipped) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  try {
    await browser?.close();
  } finally {
    server.close();
  }
}
