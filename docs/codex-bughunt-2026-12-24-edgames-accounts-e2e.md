# Marble Play accounts and family bug hunt · 2026-12-24

The working branch starts at main `e74b75b8`. Family features exist only on paid-prep. The [separate paid-prep patch](codex-bughunt-2026-12-24-edgames-accounts-e2e-paid-prep.patch) includes the shared fixes and tests and applies to `4383e7ea`. I applied it to a fresh local archive and compared all nine files byte for byte with the tested copy. Line numbers below refer to the fixed versions. Each regression failed before its fix and passed afterward.

## Late plan change overwrote another family's plan

A reply for the previous account could give the next account its cached plan. Test `late setPlan cannot replace a new family's session`. Fixed in `assets/auth.js:100` (paid-prep line 124).

## Late logout signed out the next family

A slow logout could erase a newer login in another tab. Test `late logout cannot replace a new family's session`. Fixed in `assets/auth.js:91` (paid-prep line 115).

## Late deletion cleared a different login

Deleting one account could sign a different account out locally when the reply arrived. Test `late deleteAccount cannot replace a new family's session`. Fixed in `assets/auth.js:115` (paid-prep line 139).

## Forward reopened a paid game after logout

On main, Forward resumed an already loaded Pro game after the family signed out. Test `Forward after logout cannot resume a cached paid game`. Fixed in `assets/player.js:63`.

## Another family erased offline progress

On paid-prep, the server skipped another family's entries but acknowledged the batch. The device then deleted those entries. Tests `another family cannot drain the modern queue` and `another family cannot drain the legacy queue`. Fixed in `assets/progress.js:72–109`. Reports for unrecognized IDs stay local, including IDs belonging to deleted profiles.

## Older offline scores replaced newer results

An older pass arriving late rolled the level, stars and score back. Its minutes still need to count. Test `late offline pass adds minutes without rolling back a newer result`. Fixed in paid-prep `worker/src/index.js:542–555`.

## Empty child report left a sibling's figures on screen

Selecting a child with no daily rows threw while reading the date. Test `a child with empty activity can be selected beside a sibling at month end`. Fixed in paid-prep `assets/parents.js:78–91,126–132`.

## Malformed game link broke startup

An incomplete percent escape threw during link decoding. Test `a malformed play link leaves the home screen usable`. Fixed in paid-prep `assets/player.js:239`.

## Forward left a locked game in the address

After a downgrade, Forward showed the lock but kept the game address, so reload tried it again. Test `Forward to a newly locked game clears the stale play address`. Fixed in paid-prep `assets/player.js:99`.

## Back to a removed game crashed the player

History could reference a game missing from the catalog. Checking its tier threw and left the previous game open. Test `back to a removed game returns home without reopening the preceding game`. Fixed in paid-prep `assets/player.js:98`.

## A paid download could finish after logout

A late download still returned runnable game content after sign-out. Test `a paid download finishing after logout cannot start a game`. Fixed in paid-prep `assets/auth.js:95–96`.

## Offline checks

- Main baseline with `node --test worker/test/*.test.mjs scripts/game-layer.test.mjs` passed 30, failed 0.
- Main final with `node --test scripts/*.test.mjs worker/test/{local-port-24,retries.test}.mjs` passed 34, failed 0. The temporary copy of `api.test.mjs` changed only port 18791 to 28791. A stranded local browser-test Worker on the default port caused two unrelated API failures on an intermediate run.
- Paid-prep with `node --test scripts/*.test.mjs worker/test/*.test.mjs` passed 55, failed 0. Includes UTC New Year splitting, Hebrew punctuation, simultaneous profile creation, isolation, retries and plan enforcement. Both runs used cached Wrangler 4, local disposable data and no package downloads.
- Six browser commands blocked before assertions. Chromium failed macOS Mach registration. Main ran `node scripts/check-accounts-e2e.mjs` and `node scripts/check-shell-a11y.mjs`. Paid-prep attempted `node scripts/check-family-profiles.mjs`, `node scripts/check-whos-playing.mjs`, `node scripts/check-parents-page.mjs` and `node scripts/check-paid-prep-e2e.mjs`. The last also hit the occupied port. No browser or visual pass claimed.

## Coverage

- Account and lock paths in `account.html`, `play.html`, `game.html`, `assets/{account,auth,app,tiers,catalog,player,game-host,recent}.js` and paid-prep `assets/lock.js`.
- Paid-prep profile selection, themes, forms, game tracking, queue and weekly reports in the files above plus `parents.html`, `assets/{progress,parents}.js`. Checked completion call sites in `games/{first-letter,build-a-word,memory-pairs,count-the-ducks,plus-minus}.js`.
- Worker account, entitlement, profile, progress and report paths in `worker/src/index.js`, paid-prep `worker/src/family-progress.mjs` and profile, progress and activity migrations 0003–0005.
- Test files in `scripts/{account-session,game-layer,progress-queue}.test.mjs`, `worker/test/{api,retries}.test.mjs` and browser checks listed above. Rendering, focus, actual multi-tab navigation and end-to-end browser behavior remain unverified.
