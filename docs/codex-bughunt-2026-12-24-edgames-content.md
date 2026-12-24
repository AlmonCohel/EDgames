# Marble Play content review · 2026-12-24

## Hebrew rhyme in Word Garden

Children were rewarded for pairing כֶּלֶב with חָלָב. The recorded endings differ. The answer now uses the existing sock picture and גֶּרֶב recording. No copy or recordings changed.

Test `Hebrew ev rhyme matches the spoken ending of כלב` failed on the vowel and now passes. Fix in `games/word-garden.js:270`.

## ABC Caterpillar sometimes gives away the answer

Near the alphabet ends the four-letter search radius could leave one or zero wrong answers. For example, when Z was missing from VWXYZ, only Z was offered. The game now takes the nearest available alternatives when fewer than two fit.

Test `ABC Caterpillar offers two wrong leaves even at the alphabet edges` failed on ABCDE missing B and now passes for every allowed start and gap combination. Fix in `games/abc-caterpillar.js:74`.

## Word Garden media was skipped

The audit counted zero words. It passed even when two words pointed to one picture or a word requested a nonexistent recording. It now resolves all 30 picture references and both languages for each item.

Tests `audit catches a shared Word Garden picture` and `audit catches a missing Word Garden recording key` both failed before and pass now. Fix in `scripts/check-game-media.mjs:192`.

## A broken prompt list stopped the whole audit

When the candle list could not be read, the script threw before printing any findings. Game-specific prompt expansion now runs inside each game's error handler, preserving the report and failing exit code.

Test `unreadable candle sets leave the rest of the media report intact` failed with an uncaught exception and now passes. Fix in `scripts/check-game-media.mjs:151` and `scripts/check-game-media.mjs:371`.

## Offline checks

- `node --test test/content.test.mjs` — 5 passed, 0 failed. Each regression failed before its fix.
- `node --test test/*.test.mjs scripts/*.test.mjs worker/test/*.test.mjs` — 120 passed, 0 failed, 0 skipped, including 115 existing tests. The first worker setup failed on an offline npm cache lookup. The successful run used a temporary PATH wrapper for the installed Wrangler 4.177.0 with local test storage and telemetry disabled.
- `node scripts/check-game-media.mjs` — 62 games, 0 broken references, 0 collisions. The 199 informational gaps and 89 unused files were unchanged. Word Garden went from 0 to 60 entries.
- `git diff --check` passed. Both `node scripts/smoke-games.mjs` and `node scripts/check-shell-a11y.mjs` stopped before any browser checks because macOS denied Chromium Mach port registration. No browser pass claimed.

## Coverage

Reviewed the audit functions in `scripts/check-game-media.mjs`, the word and letter pools, answer selection, and references to pictures and voice keys. Checked `assets/catalog.js`, `assets/voice-lines.js`, `assets/voice/recorded.json`, and the runtime asset inventory. Scanned the game and shared asset scripts for duplicate literal keys and bilingual field mismatches. The list below includes every game module scanned. Coverage was static and test-based, without listening to recordings or playing every round.

### games/ (62 scripts)

`abc-big-small.js`, `abc-caterpillar.js`, `alefbet-dots.js`, `animal-sounds.js`, `arrow-trail.js`, `balance-scale.js`, `birthday-candles.js`, `bubble-count.js`, `build-a-word.js`, `castle-builder.js`, `castle-shadows.js`, `circuit-lab.js`, `click-catch.js`, `clock-tower.js`, `color-lab.js`, `color-pop.js`, `cookie-share.js`, `count-the-ducks.js`, `english-words.js`, `final-letters.js`, `first-letter.js`, `frog-hops.js`, `keyboard-keys.js`, `ladybug-spots.js`, `letter-balloons.js`, `letter-hunt.js`, `letter-listen.js`, `letter-trace.js`, `make-ten.js`, `memory-pairs.js`, `mini-sudoku.js`, `more-or-less.js`, `mouse-moves.js`, `night-orchestra.js`, `number-line.js`, `number-rods.js`, `odd-one-out.js`, `piano-pets.js`, `pizza-shop.js`, `plus-minus.js`, `pond-in-a-jar.js`, `potion-lab.js`, `princess-dress.js`, `puzzle-park.js`, `rhythm-tap.js`, `robot-code.js`, `sentence-train.js`, `shape-match.js`, `sort-baskets.js`, `spell-it.js`, `star-factory.js`, `story-order.js`, `stream-crossing.js`, `sun-mirror-valley.js`, `tower-steps.js`, `treehouse-hide.js`, `unicorn-rainbow.js`, `weather-day.js`, `what-next.js`, `whispering-woods.js`, `wizard-spell.js`, `word-garden.js`.

### assets/ (19 scripts)

`account.js`, `app.js`, `auth.js`, `catalog.js`, `covers.js`, `game-host.js`, `glyphs.js`, `i18n.js`, `kit.js`, `landing.js`, `music.js`, `play-shell.js`, `player.js`, `recent.js`, `scenes.js`, `sound.js`, `tiers.js`, `voice-lines.js`, `voice.js`.
