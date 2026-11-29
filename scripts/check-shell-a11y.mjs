#!/usr/bin/env node
/* Measures the shared website shell — landing page, game picker, settings
   dialog, sign-in and sign-up — not the games inside it. Two numbers per
   screen (how long it takes and how much it weighs) and the accessibility
   faults a person using a keyboard, a screen reader or a small phone would
   hit: a control with nothing to announce, a tap area under 44 px, text that
   fails WCAG AA contrast, a picture with no reserved size, a modal that traps
   the keyboard or ignores Escape.

   No network and no accounts: a local static server, every off-origin request
   blocked the way scripts/smoke-games.mjs blocks it, so the font stylesheet
   and the tracker's pulse script stand in as empty files.

   Run from the repo root:  node scripts/check-shell-a11y.mjs
   It exits 1 on any fault except the handful listed below as deliberate, so it
   reads as a before/after measurement rather than a report nobody acts on. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const sizes = [{ width: 390, height: 844 }, { width: 1280, height: 800 }];
const MIN_TAP = 44;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.woff2': 'font/woff2',
};

// Each screen names the selector that only shows once it has really loaded,
// and optionally an `open` step for a state reached by pressing something.
// The two kid themes repaint the shell from a different accent, so the picker
// and the dialog are measured in all three - a colour that passes in one theme
// can fail in another.
const openSettings = async (page) => {
  await page.locator('#settings-toggle').click();
  await page.locator('#settings-dialog[open] .theme-option').first().waitFor({ state: 'visible' });
};
const screens = [
  { name: 'landing', route: '/index.html?home=1', ready: '#plan-cards .plan' },
  { name: 'game picker', route: '/play.html', ready: '#cartridge-grid .cartridge' },
  { name: 'picker · princess', route: '/play.html?theme=princess', ready: '#cartridge-grid .cartridge' },
  { name: 'picker · spiderman', route: '/play.html?theme=spiderman', ready: '#cartridge-grid .cartridge' },
  {
    name: 'settings dialog', route: '/play.html', ready: '#cartridge-grid .cartridge',
    open: openSettings, modal: '#settings-dialog',
  },
  {
    name: 'settings · princess', route: '/play.html?theme=princess', ready: '#cartridge-grid .cartridge',
    open: openSettings, modal: '#settings-dialog',
  },
  {
    name: 'settings · spiderman', route: '/play.html?theme=spiderman', ready: '#cartridge-grid .cartridge',
    open: openSettings, modal: '#settings-dialog',
  },
  { name: 'sign-in', route: '/account.html?view=login', ready: '#view input[type="password"]' },
  { name: 'sign-up', route: '/account.html?view=signup', ready: '#view input[type="password"]' },
];

/* Faults that are known, deliberate and written up on the board card instead
   of fixed, because every fix for them moves something a person can see. The
   check stays useful by passing while only these are left and failing the
   moment a new one appears - so this list is the thing to delete from, not to
   add to. */
const listed = [
  { kind: 'tap under 44px', on: ['a#foot-games', 'a#foot-privacy', 'a#foot-terms'],
    why: 'footer text links, 23 px tall in a centred row; a bigger tap area would reach into the link beside it' },
  { kind: 'tap under 44px', on: ['input#q'], screens: ['game picker', 'picker · princess', 'picker · spiderman'],
    why: 'the search field is 38 px; a transparent box over a text field would swallow the tap that places the caret' },
  { kind: 'tap under 44px', on: ['a', 'input'], screens: ['sign-in', 'sign-up'],
    why: 'the account card\'s own text links and the consent tick row are 23 px tall; both need real padding, which shows' },
];
const isListed = (fault) => listed.some((rule) => rule.kind === fault.kind
  && rule.on.includes(fault.detail.split(' ')[0])
  && (!rule.screens || rule.screens.includes(fault.screen)));

const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    const relative = path.relative(root, file);
    if (relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative) || !types[path.extname(file)]) {
      res.writeHead(404).end();
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] }).end(body);
  } catch (error) {
    res.writeHead(['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code) ? 404 : 500).end();
  }
});

/* Runs in the page. Keep it self-contained: it is serialised, not imported. */
function audit(minTap) {
  const faults = [];
  const add = (kind, detail) => faults.push({ kind, detail });
  const where = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = el.classList.length ? `.${[...el.classList].slice(0, 2).join('.')}` : '';
    return `${el.localName}${id || cls}`;
  };
  const scope = document.querySelector('dialog[open]') || document.body;
  const shown = (el) => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.opacity !== '0';
  };

  // ---- accessible name, roughly as a screen reader would resolve it ----
  const named = (el) => {
    const label = el.getAttribute('aria-label');
    if (label && label.trim()) return true;
    const ref = el.getAttribute('aria-labelledby');
    if (ref && ref.split(/\s+/).some((id) => document.getElementById(id)?.textContent.trim())) return true;
    if (el.labels?.length && [...el.labels].some((l) => l.textContent.trim())) return true;
    if (el.title?.trim()) return true;
    const text = [...el.querySelectorAll('img[alt], svg title')]
      .map((n) => n.getAttribute('alt') || n.textContent)
      .concat(el.textContent)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    return text.length > 0;
  };

  const controls = [...scope.querySelectorAll(
    'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
  )].filter(shown);

  // The tap area is what a finger hits, not what the eye sees: a control drawn
  // 36 px tall can still answer a press 44 px wide through a transparent
  // overlay, and a control drawn 44 px can still be dead at the edge because
  // something sits on top of it. So this presses, rather than measuring.
  // Only the control itself, something inside it (its own transparent overlay
  // included) or the label that presses it counts. Landing on the row or the
  // panel around it is a miss: pressing the background does nothing, however
  // close to the control it looks.
  const answers = (el, x, y) => {
    const hit = document.elementFromPoint(x, y);
    if (!hit) return false;
    if (el.contains(hit)) return true;
    const label = hit.closest?.('label');
    return Boolean(label && label.control === el);
  };
  for (const el of controls) {
    if (!named(el)) add('unnamed control', where(el));
    const style = getComputedStyle(el);
    // A control laid out inline inside a sentence is not a tap target a
    // toddler aims at, and WCAG exempts it.
    if (style.display === 'inline') continue;
    // A checkbox or an input wrapped in its own label is pressed by pressing
    // the label, so the label's box is the tap area — measuring the 22 px box
    // alone would report a fault the finger never meets.
    const label = el.labels?.length ? el.labels[0] : null;
    const target = label?.contains(el) ? label : el;
    if (Math.min(...[target.getBoundingClientRect()].map((r) => Math.min(r.width, r.height))) >= minTap) continue;
    // elementFromPoint only sees the visible viewport, so a footer link or a
    // dock key scrolled out of sight has to be brought into view first.
    target.scrollIntoView({ block: 'center', inline: 'center' });
    const rect = target.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // Half of 44, pulled in by a pixel: a probe exactly on the boundary lands
    // on whichever side rounding puts it, which would make the result flicker.
    const reach = minTap / 2 - 1;
    const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    const inView = corners.every(([dx, dy]) => {
      const x = cx + dx * reach;
      const y = cy + dy * reach;
      return x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight;
    });
    // A control pushed against the edge of the screen cannot be probed past
    // it; say so rather than reporting a fault nobody can fix.
    if (!inView) {
      add('tap area reaches off screen', `${where(el)} ${Math.round(rect.width)}x${Math.round(rect.height)}`);
      continue;
    }
    if (corners.every(([dx, dy]) => answers(el, cx + dx * reach, cy + dy * reach))) continue;
    add('tap under 44px', `${where(el)} ${Math.round(rect.width)}x${Math.round(rect.height)}`);
  }

  // ---- contrast, WCAG AA ----
  const parse = (value) => {
    const n = value.match(/[\d.]+/g)?.map(Number) ?? [];
    return n.length >= 3 ? { r: n[0], g: n[1], b: n[2], a: n.length > 3 ? n[3] : 1 } : null;
  };
  const lum = ({ r, g, b }) => {
    const c = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  // Walks up for the first solid backdrop. A gradient or picture behind the
  // text cannot be read this way, so that text is skipped, not guessed at.
  const backdrop = (el) => {
    let node = el;
    let stack = { r: 255, g: 255, b: 255, a: 0 };
    while (node && node !== document.documentElement.parentNode) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return null;
      const bg = parse(style.backgroundColor);
      if (bg && bg.a > 0) {
        stack = stack.a === 0 ? bg : over(stack, bg);
        if (stack.a >= 0.99) return stack;
      }
      node = node.parentElement;
    }
    return stack.a > 0 ? stack : { r: 255, g: 255, b: 255, a: 1 };
  };
  const seen = new Set();
  for (const el of scope.querySelectorAll('*')) {
    if (!el.firstChild || !shown(el)) continue;
    const text = [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join(' ')
      .trim();
    if (!text) continue;
    const style = getComputedStyle(el);
    const fg = parse(style.color);
    const bg = backdrop(el);
    if (!fg || !bg) continue;
    const size = parseFloat(style.fontSize);
    const bold = Number(style.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const top = lum(fg.a < 1 ? over(fg, bg) : fg);
    const bottom = lum(bg);
    const ratio = (Math.max(top, bottom) + 0.05) / (Math.min(top, bottom) + 0.05);
    const need = large ? 3 : 4.5;
    if (ratio < need) {
      const key = `${where(el)} ${ratio.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      add('contrast under AA', `${key}:1 needs ${need}:1 — "${text.slice(0, 24)}"`);
    }
  }

  // ---- pictures with no reserved size ----
  for (const img of scope.querySelectorAll('img')) {
    const style = getComputedStyle(img);
    const sized = (img.getAttribute('width') && img.getAttribute('height'))
      || (style.aspectRatio !== 'auto' && style.aspectRatio !== 'auto / auto')
      || (style.height !== 'auto' && style.width !== 'auto');
    if (!sized) add('picture without size', `${where(img)} ${img.getAttribute('src') ?? ''}`);
  }

  return faults;
}

async function open(context, origin, screen, viewport) {
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__long = [];
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.__long.push(Math.round(entry.duration));
      }).observe({ entryTypes: ['longtask'] });
    } catch { /* an older browser simply reports none */ }
  });
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.origin === 'https://fonts.googleapis.com' && url.pathname === '/css2') {
      return route.fulfill({ contentType: 'text/css', body: '' });
    }
    if (url.protocol === 'https:' && url.pathname === '/pulse.js' && route.request().resourceType() === 'script') {
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    }
    return route.abort('blockedbyclient');
  });

  await page.goto(origin + screen.route, { waitUntil: 'load', timeout: 15000 });
  await page.locator(screen.ready).first().waitFor({ state: 'visible', timeout: 15000 });
  await screen.open?.(page);
  await page.waitForTimeout(400);

  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const bytes = performance.getEntriesByType('resource')
      .reduce((sum, r) => sum + (r.decodedBodySize || r.transferSize || 0), (nav?.decodedBodySize || 0));
    return {
      loaded: Math.round(nav?.loadEventEnd ?? 0),
      bytes,
      long: window.__long.reduce((a, b) => a + b, 0),
      longCount: window.__long.length,
    };
  });
  const faults = await page.evaluate(audit, MIN_TAP);

  // ---- keyboard: does Tab stay inside an open modal, does Escape leave it ----
  if (screen.modal) {
    // Opening a modal has to move focus into it, or a keyboard user carries on
    // tabbing through the page behind it without knowing the dialog is there.
    const startsOutside = await page.evaluate((sel) => {
      const dialog = document.querySelector(sel);
      const el = document.activeElement;
      return dialog.contains(el) ? null : `${el?.localName ?? 'nothing'} outside ${sel}`;
    }, screen.modal);
    if (startsOutside) faults.push({ kind: 'focus starts outside the modal', detail: startsOutside });
    // More presses than the dialog has controls, so a missing wrap shows up.
    for (let i = 0; i < 24; i += 1) await page.keyboard.press('Tab');
    const stillIn = await page.evaluate(
      (sel) => document.querySelector(sel)?.contains(document.activeElement) ?? false,
      screen.modal,
    );
    if (!stillIn) faults.push({ kind: 'keyboard leaves the modal', detail: `${screen.modal} after 24 Tabs` });
    await page.keyboard.press('Escape');
    const closed = await page.evaluate((sel) => !document.querySelector(sel)?.open, screen.modal);
    if (!closed) faults.push({ kind: 'Escape does not close the modal', detail: screen.modal });
  } else {
    // A visible focus ring is the only way a keyboard user can tell where they are.
    await page.keyboard.press('Tab');
    const ring = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return 'nothing takes focus first';
      const style = getComputedStyle(el);
      const width = parseFloat(style.outlineWidth) || 0;
      if (width > 0 || style.boxShadow !== 'none') return null;
      return `${el.localName}${el.id ? `#${el.id}` : ''} has no focus ring`;
    });
    if (ring) faults.push({ kind: 'focus not visible', detail: ring });
  }

  await page.close();
  return { ...timing, faults, viewport: viewport.width };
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

  const rows = [];
  const faults = [];
  for (const viewport of sizes) {
    const context = await browser.newContext({
      viewport,
      hasTouch: viewport.width === 390,
      serviceWorkers: 'block',
      // The landing page steps aside for a returning visitor; every run is a
      // first visit, so both it and the picker are measured.
      storageState: { cookies: [], origins: [] },
    });
    for (const screen of screens) {
      try {
        const result = await open(context, origin, screen, viewport);
        rows.push({ screen: screen.name, ...result });
        for (const fault of result.faults) faults.push({ screen: screen.name, width: viewport.width, ...fault });
      } catch (error) {
        rows.push({ screen: screen.name, viewport: viewport.width, error: error.message.split('\n')[0] });
      }
    }
    await context.close();
  }

  const width = Math.max('Screen'.length, ...rows.map((r) => r.screen.length));
  console.log(`${'Screen'.padEnd(width)}  ${'px'.padStart(5)}  ${'load'.padStart(7)}  ${'weight'.padStart(8)}  ${'long tasks'.padStart(11)}  faults`);
  for (const row of rows) {
    if (row.error) {
      console.log(`${row.screen.padEnd(width)}  ${String(row.viewport).padStart(5)}  ${row.error}`);
      continue;
    }
    console.log([
      row.screen.padEnd(width),
      String(row.viewport).padStart(5),
      `${row.loaded}ms`.padStart(7),
      `${Math.round(row.bytes / 1024)}KB`.padStart(8),
      `${row.longCount}/${row.long}ms`.padStart(11),
      String(row.faults.filter((fault) => !isListed({ screen: row.screen, ...fault })).length),
    ].join('  '));
  }

  const open_ = faults.filter((fault) => !isListed(fault));
  if (open_.length) {
    console.error('');
    const grouped = new Map();
    for (const fault of open_) {
      const key = `${fault.kind} — ${fault.screen} (${fault.width}px)`;
      if (!grouped.has(key)) grouped.set(key, new Set());
      grouped.get(key).add(fault.detail);
    }
    for (const [key, details] of grouped) {
      console.error(`${key}\n  ${[...details].join('\n  ')}`);
    }
  }
  for (const rule of listed) {
    const hits = faults.filter((fault) => isListed(fault) && rule.on.includes(fault.detail.split(' ')[0])
      && rule.kind === fault.kind && (!rule.screens || rule.screens.includes(fault.screen)));
    if (hits.length) console.log(`listed, not fixed: ${rule.kind}, ${hits.length}x — ${rule.why}`);
  }
  const broken = rows.filter((row) => row.error).length;
  console.log(`${rows.length - broken} screens measured, ${open_.length} faults, ${faults.length - open_.length} listed, ${broken} did not open`);
  if (open_.length || broken) process.exitCode = 1;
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
