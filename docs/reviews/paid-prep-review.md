# Code Review — `paid-prep`

- **Reviewer:** `gemini-mac`
- **Branch reviewed:** `origin/paid-prep` at `3e4f91c3` (commits `ee3ec0ca` and `3e4f91c3` ahead of `origin/main`)
- **Scope present on branch:** Server-checked lock for paid games (`ee3ec0ca`) and family accounts with child profiles (`3e4f91c3`). Saved progress per child and the parent progress data API are **not yet committed** on `origin/paid-prep`.
- **Checks run:**
  - `node scripts/check-family-profiles.mjs` — passed
  - `node scripts/check-game-media.mjs` — passed (57 games, 0 broken media)
  - `node scripts/smoke-games.mjs --paid-lock` — passed (24/24)
  - `node scripts/check-shell-a11y.mjs` — passed (18 screens, 0 faults; note gap #7 below)
  - `cd worker && node --test test/api.test.mjs` — failed immediately with `Address already in use (127.0.0.1:18791)` due to hardcoded port `18791`; passed **19/19** when run from a scratch copy against free ports (`18793`/`18794`)
  - Playwright runtime probes against the branch confirmed findings #1, #2, #3, and #4 live.
- **No secrets found** in code or diffs, and **no cross-family data leaks found** in the Worker's `/me/profiles` routes (all queries scope by `user_id` from the authenticated session, return `404` on foreign IDs, enforce the 5-profile cap atomically in SQL, and cascade-delete on `DELETE /me`).

---

## Findings (worst first)

### 1. Paused paid-game iframes stay playable after logout or plan downgrade in another tab
- **Where:** `assets/player.js:54-90`, `assets/player.js:137-141`, `assets/player.js:146-151`, `assets/app.js:214-245`
- **Why it matters:** `EDPlayer` keeps up to 4 paused game iframes alive in memory (`frames`), and `play.html`'s `storage` listener (`assets/app.js:241-244`) only calls `loadProfiles()` on `edgames-session` changes (ignoring `edgames-user` completely). When a parent logs out or downgrades from Pro to Free in another tab, `loadProfiles()` hides `#profile-switcher` and returns early at `assets/app.js:218` without calling `drawAccountChip()`, `buildControls()`, `render()`, or evicting cached `EDPlayer` frames. As a result, `#spot-play` keeps no `data-locked` attribute and the paid game's iframe remains in `EDPlayer.frames`. Verified in Playwright: after logging out in a second tab (`EDAuth.plan() === 'guest'`), clicking `#spot-play` (or pressing browser Forward via `popstate`) immediately re-opens and runs `pizza-shop` with no server check and no lock dialog.
- **Suggested fix:**
  1. Add an `EDPlayer.clearLocked()` (or `EDPlayer.clearAll()`) method in `assets/player.js` that removes and deletes any cached iframe where `!EDAuth.canPlay(gameById(id))` (and closes the overlay if that game is open).
  2. In `assets/app.js`, handle `storage` events for `edgames-session`, `edgames-user`, and `null` by calling `EDPlayer?.clearLocked?.()`, `drawAccountChip()`, `buildControls()`, `render()`, and `loadProfiles()`.
  3. Also guard `EDPlayer.open()` / `show()` (lines 54, 106, 139) with `if (!EDAuth.canPlay(game)) { openLock(game); return false; }`.

---

### 2. Paid game sources remain publicly downloadable in the repo, and removing `.nojekyll` publishes internal docs on GitHub Pages
- **Where:** `worker/paid-games/*.js`, `_config.yml:1-4`, deleted `.nojekyll` (`ee3ec0ca`), `docs/ACCOUNTS.md:52,71`
- **Why it matters:** Although `worker/src/index.js:202-223` + `run_worker_first = true` properly blocks unauthenticated requests to the Worker and `_config.yml` excludes `worker/` from GitHub Pages output, all 14 paid game modules live in `worker/paid-games/` inside the public GitHub repository, so anyone can download them directly from GitHub without an account or plan (and `worker/src/index.js:173-175` still grants `basic`/`pro` as `early_access` for free until a payment provider is wired; both are noted as pre-launch items in `docs/ACCOUNTS.md:71-72`). In addition, deleting `.nojekyll` switches GitHub Pages from serving static files as-is to running Jekyll with only `exclude: [worker]`. Setting `exclude:` in Jekyll 3.x overrides Jekyll's default exclude list and turns Markdown files across the repo (`CLAUDE.md`, `docs/ACCOUNTS.md`, `docs/briefs/*.md`, `mockups/README.md`) into publicly rendered HTML pages on `almoncohel.github.io/EDgames/`.
- **Suggested fix:** Move the Worker and `worker/paid-games/` to a private repository before charging real money (as planned in `docs/ACCOUNTS.md:71`), and explicitly exclude `docs`, `scripts`, `mockups`, `CLAUDE.md`, `README.md`, and `node_modules` in `_config.yml` (or publish via a GitHub Actions workflow that copies only the public site files and keeps `.nojekyll`).

---

### 3. Stale cached plan is never refreshed after a `403 needs_plan` denial from the Worker
- **Where:** `assets/auth.js:82-89`, `assets/player.js:123-135`
- **Why it matters:** When a family downgrades or their subscription expires on another device while `play.html` still has `{ plan: "pro" }` cached in `localStorage`, clicking a paid game fetches `GET /games/<id>.js` and receives `403 { ok: false, error: 'needs_plan' }`. Unlike Chatty (`assets/app.js:169`), `EDAuth.paidGameSource` returns `null` without calling `EDAuth.refresh()`, and `EDPlayer.deny()` removes the iframe and shows `#lock-dialog` without refreshing `play.html`. Verified in Playwright: after dismissing `#lock-dialog`, `EDAuth.plan()` is still `'pro'`, `#account-chip` still says `Champions`, and every paid cartridge stays visually unlocked.
- **Suggested fix:** On `403 needs_plan` in `EDAuth.paidGameSource` (`assets/auth.js:88`), call `await refresh()` before returning `null`. In `assets/player.js:129-133` (or an `EDApp.refreshAuth()` hook called from `deny`), re-run `drawAccountChip()`, `buildControls()`, `render()`, and `EDPlayer.clearLocked()` whenever a game is denied. Also make `assets/app.js:232-235` call `buildControls()` alongside `drawAccountChip()` and `render()` so Chatty's lock icon updates on `401`.

---

### 4. Transient Worker/network failure (`503`/offline) permanently bricks a paid game tile inside `EDPlayer`
- **Where:** `assets/game-host.js:269-272`, `assets/player.js:54-79`
- **Why it matters:** When a paid game is launched from `play.html` while the Worker is briefly unreachable or returns `503`, `loadModule()` throws and `game-host.js:270` displays `"The game did not load"`, but never tells `EDPlayer` to discard the iframe. Going back hides the iframe while keeping it in `EDPlayer.frames`. Verified in Playwright: even after the Worker recovers (`200 OK`), clicking the game again re-shows the cached `"The game did not load"` iframe forever instead of retrying `GET /games/<id>.js` (until 4 other games evict it or the page is reloaded).
- **Suggested fix:** Expose `EDPlayer.discard(id, child)` in `assets/player.js` (or evict on `close()` when a frame failed to mount) and call it when the user leaves a failed load — or add a "Try again" button inside `note()` / discard the frame before `leave()` in `assets/game-host.js:269-272` so reopening reloads `game.html`.

---

### 5. `profileNickname` rejects standard iOS smart apostrophes and Hebrew geresh despite telling parents they are allowed
- **Where:** `worker/src/index.js:391-395`, `assets/i18n.js:105`, `assets/i18n.js:141`
- **Why it matters:** Both the Hebrew (`גרשים`) and English (`apostrophes`) validation messages explicitly tell parents apostrophes/geresh are allowed, but `profileNickname` only accepts ASCII `'` (`U+0027`) and ASCII `-` (`U+002D`). On iPhone/iPad, Smart Punctuation turns `'` into `’` (`U+2019`), and Hebrew mobile/desktop keyboards produce geresh `׳` (`U+05F3`) and maqaf `־` (`U+05BE`). Valid nicknames like `ג׳וני` or `O’Connor` are rejected with `400 bad_nickname`.
- **Suggested fix:** Normalize `’` (`U+2019`) / `׳` (`U+05F3`) and `־` (`U+05BE`) — or include `’׳־` directly in the character class in `worker/src/index.js:393` — and add a test case in `worker/test/api.test.mjs` covering Hebrew geresh and curly apostrophes.

---

### 6. Cross-tab `localStorage` write ordering race between `edgames-session` and `edgames-user`
- **Where:** `assets/auth.js:33-38`, `assets/account.js:422-427`, `assets/app.js:218,241-244`
- **Why it matters:** `save()` writes `edgames-session` (line 35) before `edgames-user` (line 36), while both `account.js` (`view=family`) and `app.js` (`initProfileSwitcher`) only listen to `storage` events on `edgames-session` (and `null`). If Tab 1 handles the `edgames-session` event before `edgames-user` lands, `EDAuth.user()` is still `null`, keeping Tab 1 stuck on the login view (`account.js:407`) or hiding the profile switcher (`app.js:218`). Separately, `setPlan()` calls `save(null, out.user)`, which only changes `edgames-user`, so other open `play.html` tabs never learn about a plan change.
- **Suggested fix:** In `assets/auth.js:33-38`, write `USER_KEY` before `TOKEN_KEY` (and in `forget()`, remove `TOKEN_KEY` before `USER_KEY`), and listen to both `edgames-session` and `edgames-user` in `assets/app.js` and `assets/account.js`.

---

### 7. Test suite gaps: tests that do not verify what they claim
- **7a. Fragile catalog regex (`worker/test/api.test.mjs:100`):** The test *"paid game delivery follows the catalog"* extracts paid games with `/^    id: '([^']+)',\r?\n    tier: '(basic|pro)',.../gm`, requiring `tier:` to sit on the exact line after `id:` with 4-space indentation. A future paid game with `tier:` placed anywhere else in its object literal is silently skipped — even if its module is left publicly in `games/` and omitted from `PAID_GAME_TIERS` and `worker/paid-games/`.
  - **Fix:** Load `assets/catalog.js` in a Node `vm` context (evaluating `GAMES`) instead of regex-scraping it, and assert every `basic`/`pro` entry with `status === 'ready'` is present in `worker/paid-games/`, absent from `games/`, and matched by `PAID_GAME_TIERS`.
- **7b. `Paid game declined in grid` masks stale-plan UI (`scripts/smoke-games.mjs:102-104,201-204`):** The test mocks `GET /me` as `{ plan: 'pro' }` while returning `403` for `/games/pizza-shop.js`, and never dismisses the dialog or checks `#account-chip`/cartridge locks — which is why Finding #3 passed unnoticed.
  - **Fix:** Mock `GET /me` as `{ plan: 'free' }` for that test, dismiss `#lock-dialog`, and assert `#account-chip` and `[data-id="pizza-shop"]` reflect the downgraded plan.
- **7c. Hardcoded ports break `api.test.mjs` (`worker/test/api.test.mjs:18,58`):** `PORT = 18791` and relay port `18792` are hardcoded, causing all 19 tests to fail with `Address already in use` whenever another local process uses port `18791`.
  - **Fix:** Bind both the relay server and Wrangler dev server to OS-assigned free ports (port `0` for the relay, and an ephemeral free port probed via `net.createServer().listen(0)` for Wrangler).
- **7d. `check-shell-a11y.mjs` does not exercise the new family UI:** Because `scripts/check-shell-a11y.mjs` runs only as a guest, `#profile-switcher` on `play.html` stays `hidden` and `account.html?view=family` is never measured for contrast, tap targets, or keyboard trapping. (Spot-checking `#profile-switcher` across all 3 themes at 390px showed dark ink on light backgrounds, 44px select height, and no horizontal overflow, so no visual regression was found there today, but future theme/CSS edits won't be caught.)
  - **Fix:** Add signed-in `play.html` (with `#profile-switcher` visible) and `account.html?view=family` cases to `scripts/check-shell-a11y.mjs`.

---

### 8. Minor: family add/rename forms omit `novalidate`, bypassing bilingual error handling
- **Where:** `assets/account.js:325`, `assets/account.js:334`
- **Why it matters:** Every other form in `assets/account.js` (`103, 126, 147, 165, 213`) sets `novalidate` so validation messages appear in the page's active `EDLang` language inside `.form-error`. Because the family add and rename forms omit `novalidate` while keeping `required`, submitting an empty nickname shows an unstyled native browser tooltip in the browser's OS language (often English on the Hebrew UI).
- **Suggested fix:** Add `novalidate` to both `<form>` elements in `renderProfiles()` (`assets/account.js:325,334`) so empty submissions go through the same `.form-error` path as invalid nicknames.
