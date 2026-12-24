# Marble Play A–M bug hunt · 2026-12-24

## Offline verification

- `node --test test/game-rounds.test.mjs` — original HEAD files in a temporary copy, 1 passed and 11 failed. Fixed worktree, 12 passed and 0 failed. Each regression was run before its fix.
- `node --test test/*.test.mjs scripts/*.test.mjs` — 69 passed, 0 failed, including the 12 above.
- `node --test worker/test/*.test.mjs` — 22 passed, 0 failed with local SQLite and cached Wrangler 4.177.0. The initial offline npx lookup failed setup for 20 tests. A temporary PATH shim routed the same Wrangler commands to the cached executable.
- `node scripts/check-game-media.mjs` — passed across 62 games, 0 broken references. The audit also lists 199 informational gaps and 89 unused files.
- Chromium startup failed at the macOS Mach port permission check. Browser smoke tests and screenshots were unavailable. The gameplay tests drive registered handlers with fake DOM, time and audio. They do not verify rendering or actual sound playback.

## Letter Balloons skips rounds

A fourth correct pop during the celebration awarded a second win and scheduled another round change. `letter-balloons counts only three pops during a round` covers `games/letter-balloons.js:131`.

## Ladybug Spots counts a spot twice

Tapping a lit spot and then another spot could announce three for two spots. `ladybug-spots counts each lit spot once` covers `games/ladybug-spots.js:242`.

## Letter Trace starts after reset

A font finishing its load could start the old letter prompt after the child switched steps. `letter-trace ignores a font load after leaving` covers `games/letter-trace.js:127`.

## English Words interrupts the next prompt

The old word could trigger praise after reset. `english-words drops pending praise after leaving` covers `games/english-words.js:97`.

## Cookie Share praises the previous answer

The explanation of an equal share could trigger praise in the restarted game. `cookie-share drops pending praise after leaving` covers `games/cookie-share.js:293`.

## Ladybug Spots praises the previous total

The previous count could trigger praise after switching steps. `ladybug-spots drops pending praise after leaving` covers `games/ladybug-spots.js:258`.

## Animal Sounds plays an old call

When a recording failed after reset, the previous animal's fallback call still played. `animal-sounds ignores a failed call after reset` covers `games/animal-sounds.js:257`.

## Clock Tower loses the first drag

Dragging two windows at once could leave a floating copy even after leaving the game. `clock-tower cleans up interrupted window drags - order` and `clock-tower cleans up interrupted window drags - beforeAfter` cover `games/clock-tower.js:2526` and `games/clock-tower.js:2713`.

## Clock Tower leaves a window behind on resize

Changing screen size mid-drag replaced the board while the dragged window stayed on screen. `clock-tower cleans up interrupted window drags - resize` covers `games/clock-tower.js:2071`.

## Circuit Lab keeps a drag active after reset

Resetting while holding the plug over the socket left both marked as being dragged or targeted. `circuit-lab reset releases the plug and socket during a drag` covers `games/circuit-lab.js:1850`.

## Coverage

All 33 files under `games/` matching A–M. The reset test mounts and unmounts every set in both languages (204 cases), tracking window listeners, direct timers and animation frames. Shared kit timers are stubbed. Letter Trace waits for the font in this sweep and has a separate delayed-load test. The sweep does not play every round.

- `abc-big-small.js`, `abc-caterpillar.js`, `alefbet-dots.js`, `animal-sounds.js`, `arrow-trail.js`
- `balance-scale.js`, `birthday-candles.js`, `bubble-count.js`, `build-a-word.js`
- `castle-builder.js`, `castle-shadows.js`, `circuit-lab.js`, `click-catch.js`, `clock-tower.js`, `color-lab.js`, `color-pop.js`, `cookie-share.js`, `count-the-ducks.js`
- `english-words.js`
- `final-letters.js`, `first-letter.js`, `frog-hops.js`
- `keyboard-keys.js`
- `ladybug-spots.js`, `letter-balloons.js`, `letter-hunt.js`, `letter-listen.js`, `letter-trace.js`
- `make-ten.js`, `memory-pairs.js`, `mini-sudoku.js`, `more-or-less.js`, `mouse-moves.js`
