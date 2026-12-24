# Marble Play A–F review · 2026-12-24

## Balance Scale

Restarting while dragging a weight could leave a floating copy over the next board. The game now cancels outstanding drags before replacing the round or leaving.

Test `balance-scale removes the floating piece on mid-drag reset`. Fix in `games/balance-scale.js:119`, `games/balance-scale.js:199` and `assets/kit.js:198`.

## Cookie Share

A cookie could stay under the child's finger after reset or when another move replaced the tray. The game now cancels drags before rebuilding the plates and on exit.

Test `cookie-share removes the floating piece on mid-drag reset`. Fix in `games/cookie-share.js:322`, `games/cookie-share.js:405` and `assets/kit.js:198`.

## Circuit Lab — stuck plug

If the browser stopped sending pointer events to the plug during a drag, the game kept waiting for the old finger. Further drags did nothing. Losing capture now cancels the gesture.

Test `circuit-lab accepts a new drag after losing pointer capture`. Fix in `games/circuit-lab.js:1816`.

## Circuit Lab — stale celebration

Two quick taps on the inventor followed by reset could bring back the cheering pose and leave it stuck. A delayed response now applies only while its original pose is current.

Test `circuit-lab double tap cannot restore cheering after reset`. Fix in `games/circuit-lab.js:904` and `games/circuit-lab.js:1891`.

## Offline verification

- `node --test test/game-rounds.test.mjs` — 12 passed and 4 failed before fixes. 16 passed and 0 failed afterward.
- `node --test test/*.test.mjs scripts/*.test.mjs` — 97 passed, 0 failed, including the 16 above.
- `npm_config_offline=true WRANGLER_SEND_METRICS=false CI=1 node --test worker/test/*.test.mjs` — 22 passed, 0 failed. Initially 20 setup failures and 2 passes because npm lacked registry metadata. A temporary PATH wrapper routed npx to cached Wrangler 4.177.0 for the local rerun.
- `node scripts/check-game-media.mjs` — 62 games, 0 broken references. `git diff --check` passed.
- Tests used simulated events and fake game data. macOS denied Chromium Mach port registration at launch, so browser smoke checks and screenshots were unavailable.

## Coverage

Reviewed restart, timers, listeners and answer handling across all 21 A–F modules. The existing lifecycle test exercised 130 set and language combinations in this range. No scoring error reproduced. Clock Tower was explicitly excluded. The other four exclusions fall outside A–F.

`games/abc-big-small.js`, `games/abc-caterpillar.js`, `games/alefbet-dots.js`, `games/animal-sounds.js`, `games/arrow-trail.js`, `games/balance-scale.js`, `games/birthday-candles.js`, `games/bubble-count.js`, `games/build-a-word.js`, `games/castle-builder.js`, `games/castle-shadows.js`, `games/circuit-lab.js`, `games/click-catch.js`, `games/color-lab.js`, `games/color-pop.js`, `games/cookie-share.js`, `games/count-the-ducks.js`, `games/english-words.js`, `games/final-letters.js`, `games/first-letter.js`, `games/frog-hops.js`.
