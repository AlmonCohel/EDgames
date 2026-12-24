# Marble Play game review, N–Z · 2026-12-24

## Offline checks

- `node --test test/games-n-z.test.mjs` against the original game files from HEAD gave 4 passes and 20 failures. After the fixes all 24 passed, with 0 failures. The four controls check that an active round still gives praise.
- `node --test test/*.test.mjs scripts/game-layer.test.mjs` gave 81 passes and 0 failures, including those 24.
- `npm_config_offline=true WRANGLER_SEND_METRICS=false node --test worker/test/*.test.mjs` gave 22 passes and 0 failures. A temporary PATH wrapper resolved the suite’s `npx --yes wrangler@4` to cached Wrangler 4.177.0 after offline npm could not resolve the package. Only local test storage was used.
- `node scripts/check-game-media.mjs` passed with 0 broken references. `git diff --check` passed.
- A temporary VM harness mounted and unmounted every step in Hebrew and English. All 194 checks passed with no tracked timers, animation frames or window listeners left. Separate simulations sampled round generation in ten games. These checks used fake elements and services.
- `node scripts/smoke-games.mjs` could not start Chromium. macOS denied Mach port registration before any page opened. Browser gameplay and visual checks remain unverified.

## Findings

### Number Line credited an overshoot

Choosing ten hops from 11 to 20 counted as correct because the frog stopped at the edge. Fix in `games/number-line.js:248`.

- `number-line rejects excess hops when the flag is at 20`

### Number Line cut off the last hops

A child choosing too many hops could see the frog land on the flag instead of going past it. The line now has room for the largest offered guess. Fix in `games/number-line.js:134`.

- `number-line shows every guessed hop beyond the flag`

### Number Line kept moving the old camera

Reset during the opening camera adjustment left a frame queued for the discarded board. Fix in `games/number-line.js:197`, `games/number-line.js:308`.

- `number-line cancels pending camera frames on reset`

### Piano Pets overlapped demonstrations

Two quick Listen taps played two copies of the tune. Fix in `games/piano-pets.js:277`.

- `piano-pets double listen`

### Piano Pets crashed at the finish

Listen could still run after the final key, when there was no next tune. Fix in `games/piano-pets.js:277`.

- `piano-pets listen after final key`

### Piano Pets gave the previous instruction

Starting the next tune immediately let the old prompt tell the child to start listening again during playback. Fix in `games/piano-pets.js:320`.

- `piano-pets keeps the playing hint during an immediate next tune`

### Piano Pets played a sound after reset

A failed animal recording could trigger its fallback sound in the new game. Fix in `games/piano-pets.js:259`.

- `piano-pets ignores a failed animal recording after reset`

### Rhythm Tap reopened the microphone after reset

Granting permission after leaving the step kept the old microphone active and scheduled the old beat. Fix in `games/rhythm-tap.js:244`, `games/rhythm-tap.js:286`.

- `rhythm-tap releases late microphone permission after reset`

### Rhythm Tap kept the microphone open at the end

The microphone remained active while the results screen was visible. Fix in `games/rhythm-tap.js:394`.

- `rhythm-tap closes microphone at the end`

### Rhythm Tap kept an abandoned turn alive

Reset after one tap left the four-second timeout running on the old board. Fix in `games/rhythm-tap.js:419`.

- `rhythm-tap clears unfinished turn on reset`

### Pond in a Jar grew the frog twice

Moving back across midnight and returning to the same date awarded another growth stage. The saved date now only moves forward. Fix in `games/pond-in-a-jar.js:271`.

- `pond-in-a-jar does not grow twice after a date rollback`

### Sentence Train restarted old feedback

Finishing speech after reset could play the old celebration and schedule another round on the discarded train. Fix in `games/sentence-train.js:181`.

- `sentence-train ignores voice completion after reset`

### Number Line praised a previous answer

Late speech could interrupt the next question or a restarted game with praise for the previous answer. Fix in `games/number-line.js:230`.

- `number-line ignores voice completion after reset`
- `number-line ignores delayed praise once the next question is shown`

### Number Rods praised a previous answer

Late speech could interrupt the next question or a restarted game with praise for the previous answer. Fix in `games/number-rods.js:246`.

- `number-rods ignores voice completion after reset`
- `number-rods ignores delayed praise once the next question is shown`

### Spell It praised a previous answer

Late speech could interrupt the next question or a restarted game with praise for the previous answer. Fix in `games/spell-it.js:168`.

- `spell-it ignores voice completion after reset`
- `spell-it ignores delayed praise once the next question is shown`

### Stream Crossing played old effects

Delayed splash and cheer sounds could play after restarting the step. Fix in `games/stream-crossing.js:326`, `games/stream-crossing.js:349`.

- `stream-crossing cancels delayed effects on reset`

### Whispering Woods played old effects

Delayed cheer sounds could play after restarting the step. Fix in `games/whispering-woods.js:457`.

- `whispering-woods cancels delayed effects on reset`

## Coverage

All 29 matching files, with none skipped.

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
