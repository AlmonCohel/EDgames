# Marble Play games G–P · 2026-12-24

## Offline checks

- `node --test test/game-rounds.test.mjs` with the final tests and original game files from HEAD gave 12 passes and 9 failures. With fixes, 21 passed and 0 failed.
- `node --test test/*.test.mjs scripts/game-layer.test.mjs` gave 102 passes and 0 failures, including the 21 above. The restart check mounted and unmounted every registered step in Hebrew and English with fake elements and services.
- `npm_config_offline=true WRANGLER_SEND_METRICS=false CI=1 node --test worker/test/*.test.mjs` gave 22 passes and 0 failures. Offline npm initially failed to resolve Wrangler. A temporary PATH wrapper routed the suite's npx command to cached Wrangler 4.177.0 with local test storage.
- `node scripts/check-game-media.mjs` passed for 62 games with 0 broken references. `git diff --check` passed.
- `node scripts/smoke-games.mjs` could not launch Chromium. macOS denied Mach port registration before any page opened. Browser gameplay and visual RTL checks remain unverified.

## Keyboard Keys

Holding Space let repeated key presses reach the browser and scroll the page. The game now consumes repeats without guessing again.

- Test `keyboard keys consumes held Space without another guess`
- Fix `games/keyboard-keys.js:324–328`

## Mouse Moves

An interrupted apple drag counted as a win if the apple overlapped the basket when the browser cancelled the gesture.

- Test `cancelled apple drag does not score`
- Fix `games/mouse-moves.js:409`

## Night Orchestra

Leaving during a note kept its cleanup timers running after the game closed. The first note left three timers in the test.

- Test `night orchestra releases note timers when leaving mid-note`
- Fix `games/night-orchestra.js:806`

## Pond in a Jar — interrupted item animation

Resetting or leaving while an item flew into the jar could leave a copy floating over the next screen. Cleanup now removes the copy and cancels its animation frame.

- Tests `pond removes flying items on reset` and `pond removes flying items on unmount`
- Fix `games/pond-in-a-jar.js:2311`, `:3150`, `:3320`

## Pond in a Jar — replay

When the first fish arrived, the speaker button could stay silent or repeat an earlier instruction. It now remembers the question following the arrival announcement.

- Test `pond replays the first fish instruction`
- Fix `games/pond-in-a-jar.js:2154`

## Pond in a Jar — reset confirmation

After starting a reset and pressing Escape, reopening the panel and tapping reset once could erase the jar. Reopening now requires a fresh confirmation.

- Test `pond Escape cancels pending jar deletion`
- Fix `games/pond-in-a-jar.js:3210`

## Potion Lab — hover

After pressing a fruit and releasing outside it, moving the mouse back over it could cut fruit without another press.

- Test `hover after releasing outside the fruit does not cut`
- Fix `games/potion-lab.js:1495`

## Potion Lab — slow swipe

If the first slices landed before the child released the fruit, the click following the swipe could start a second cut.

- Test `one slow fruit swipe cuts only once`
- Fix `games/potion-lab.js:1486–1505`

## Files reviewed
- `games/keyboard-keys.js`
- `games/ladybug-spots.js`
- `games/letter-balloons.js`
- `games/letter-hunt.js`
- `games/letter-listen.js`
- `games/letter-trace.js`
- `games/make-ten.js`
- `games/memory-pairs.js`
- `games/mini-sudoku.js`
- `games/more-or-less.js`
- `games/mouse-moves.js`
- `games/night-orchestra.js`
- `games/number-line.js`
- `games/number-rods.js`
- `games/odd-one-out.js`
- `games/piano-pets.js`
- `games/pizza-shop.js`
- `games/plus-minus.js`
- `games/pond-in-a-jar.js`
- `games/potion-lab.js`
- `games/princess-dress.js`
- `games/puzzle-park.js`
