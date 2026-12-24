# Marble Play Q–Z bug hunt, 2026-12-24

## Rhythm Tap could count its own drum
An earlier timer reopened the microphone during a later tap. Only the latest echo timer can now reopen it. Fix at `games/rhythm-tap.js:231`.

Test `rhythm-tap keeps the microphone muted through the latest drum tap`.

## Rhythm Tap could freeze after a miss
Turning the microphone back on while playing could leave both controls disabled if permission was still pending at retry time. Automatic retries now play while permission is pending. Fix at `games/rhythm-tap.js:293`.

Test `rhythm-tap retries a missed beat after pending mic permission`.

## Star Factory missed a complete bridge
Cutting the last block to fit counted only the new piece. The game now checks the whole bridge. Fix at `games/star-factory.js:1484`.

Test `star-factory wins when cutting the last block on a partly built bridge`.

## Star Factory placed a block instead of cutting it
Enter or Space on a cut button activated its parent block. The block now handles only its own keystrokes. Fix at `games/star-factory.js:1759`.

Test `star-factory lets Enter activate the focused cut button`.

## Star Factory could stop accepting drags
Splitting a held block with another finger removed the original block before it could receive the release. Rebuilding the bench now clears that drag. Fix at `games/star-factory.js:1336`.

Test `star-factory accepts a new drag after a second finger splits a held block`.

## Offline checks

- `node --test --test-name-pattern='^star-factory |latest drum|pending mic permission' test/{game-rounds,games-n-z}.test.mjs` ran against the original modules in a temporary copy (0 passed, 5 failed) and the fixes (5 passed, 0 failed).
- `node --test test/*.test.mjs scripts/*.test.mjs` ran 98 tests, 98 passed, 0 failed. Includes the five above and a mount/reset sweep of every listed set in Hebrew and English with fake browser services.
- `node --test worker/test/*.test.mjs` ran 22 tests, 22 passed, 0 failed. Offline npx initially missed its registry metadata. A temporary local npx wrapper selected cached Wrangler 4.177.0 with telemetry off and throwaway local data.
- `node scripts/check-game-media.mjs` passed with zero broken references.
- `node scripts/smoke-games.mjs`, `node scripts/check-shell-a11y.mjs` and `node scripts/check-landing-resilience.mjs` were blocked before page checks. The Mac sandbox denied Chromium permission to start its Mach port server. Browser layout and physical input remain unverified.

## Coverage

All 18 matching modules, checked against the directory listing. Review covered round generation, answer handling, retries, reset, delayed callbacks, listeners and language direction.
- `games/rhythm-tap.js`
- `games/robot-code.js`
- `games/sentence-train.js`
- `games/shape-match.js`
- `games/sort-baskets.js`
- `games/spell-it.js`
- `games/star-factory.js`
- `games/story-order.js`
- `games/stream-crossing.js`
- `games/sun-mirror-valley.js`
- `games/tower-steps.js`
- `games/treehouse-hide.js`
- `games/unicorn-rainbow.js`
- `games/weather-day.js`
- `games/what-next.js`
- `games/whispering-woods.js`
- `games/wizard-spell.js`
- `games/word-garden.js`
