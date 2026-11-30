# EDgames — Second Read-Only Re-Check (`origin/main` @ `52d85ad`)

Checked **57 games** (all `games/*.js`) in Hebrew and English at **390×844** (phone upright), **844×390** (phone sideways), and **1280×800** (laptop/desktop), plus full smoke, per-game deep smoke, shell a11y, and media checks.
- **50 OK**, **7 with real problems** (up from **16 OK**, **41 with problems** in the first check).
- **Smoke & audits:**
  - `node scripts/smoke-games.mjs`: **177/177 passed** (0 console, JS, HTTP, or missing-`EDSound` errors across all 57 games + Home + Play).
  - `node scripts/check-game-media.mjs`: **OK** (0 broken file refs).
  - `node scripts/check-shell-a11y.mjs`: **0 faults** across 18 screens (top hardware bar buttons are now ≥44 px on touch screens).
  - Per-game deep checks (`smoke-games.mjs --<id>`): **6 of 7 passed 3/3** (`circuit-lab`, `potion-lab`, `star-factory`, `whispering-woods`, `sentence-train`, `sun-mirror-valley`). Only **`--stream-crossing` failed 0/3**, and purely because commit `f306cb0` improved the count-stone `aria-label` from `"1 stone"` to `"stone with 1 dot"` without updating the test selector in `scripts/check-woodland-games.mjs` (the game itself plays cleanly on phone and desktop).

## Top Ten Problems (7 Real Child/Parent Problems Remaining)

Only **7 games** still show a real problem a child or parent would hit (no 8th–10th real player problem was found; items are ranked from worst to mildest):

1. **star-factory — Blocks pushed completely off-screen on sideways phone step 2, plus clipped badges.** On 844×390 in step 2 (`Make Ten` / `עד עשר`), rounds with 4 blocks (2 of 5 tested trials) wrap two blocks to a second row at `y=395..459` below the 390 px screen inside `overflow: hidden`, leaving only blocks that cannot sum to 10 (e.g. `5` and `2`). In steps 2–4 sideways, the bottom number badges also clip 5 px past the viewport edge. On 390 upright phone, the 4th step chip clips mid-word (`"The Whol"` / `"כל המפ"`) with no scroll cue. (`star-factory--en-side-step2.png`, `star-factory--he-side-step3.png`, `star-factory--en-phone-step1.png`)
2. **final-letters — Missing-letter `?` box is broken on step 2 at every screen size.** In step 2 (`סוף המילה` / `End of the word`), `.fn-slot.empty` inherits the global `.empty` rule from `assets/styles.css` (`margin: 10px var(--gutter); padding: 44px 20px`), knocking the `?` slot out of alignment with the word's other letters, shoving `?` onto its bottom dashed border on all sizes (`he` and `en`), and pushing 5-letter words (`לימון`) past the right edge of the white stage card on 390 upright phone. (`final-letters--he-phone-step2.png`, `final-letters--he-desktop-step2.png`, `final-letters--en-phone-step2.png`)
3. **sun-mirror-valley — 4th step chip cut off mid-word on 390 upright phone with no scroll indicator.** Top Reset is now visible, but the `scrollbar-width: none` chip row clips `"The Whole Valley"` to `"The"` (+92 px hidden in English; `"כל העמק"` clips +14 px in Hebrew) with no fade or arrow clue that a parent can swipe it. (`sun-mirror-valley--en-phone-step1.png`)
4. **potion-lab — 4th step chip cut off mid-word on 390 upright phone with no scroll indicator.** Top Reset is now visible, but the horizontal chip row clips `"מוקו צמא"` to `"מוק"` (+40 px hidden) and `"Moko is Thirsty"` to `"Moko is T"` (+44 px hidden) with no fade or arrow clue that it slides. (`potion-lab--he-phone-step1.png`, `potion-lab--en-phone-step1.png`)
5. **letter-hunt — Slight vertical scroll (+34 px) at 1280×800 in English steps 2–3.** All 16 letter tiles now fit inside the screen (Hebrew fits with 0 scroll), but English steps 2 and 3 still push the bottom stage frame 34 px past 800 px. (`letter-hunt--en-desktop-step2.png`)
6. **ladybug-spots — Tap-to-count spots are 24.5–26.8 px on phone.** Step 2 invites children to tap individual spots to count them aloud, but the SVG spots (`.lb-spot`) are 24.5×24.5 px on 390 upright phone (26.8 px sideways) — small for a 3–5 year old's finger (the main answer buttons and `+ נקודה` button are large and fine). (`ladybug-spots--he-side-step2.png`)
7. **number-rods — Direct-tap top unit block is 27 px tall on phone in step 3.** Step 3 tells children to tap the top block or the button to remove a block; while the green `"מורידים קובייה"` button is comfortable (138×46.8 px), tapping the top block directly hits a 27 px tall strip on 390 upright phone (30 px sideways). (`number-rods--he-phone-step3.png`)

*(Test-suite note, not counted as a player bug: `node scripts/smoke-games.mjs --stream-crossing` fails 0/3 because `scripts/check-woodland-games.mjs` still queries the old `"1 stone"` aria-label after commit `f306cb0`.)*

## Fixed Since the First Check vs Still Open

### Fixed since the first check (35 of 41 previously flagged games now OK, plus major fixes on the remaining 6)
- **circuit-lab:** Completely rebuilt as a sculpted clay diorama workbench — zero adult/technical jargon, zero mixed Hebrew/English, fits 390 upright / 844×390 / 1280 with no scrolling, big controls, and `smoke-games.mjs --circuit-lab` now passes 3/3.
- **mouse-moves:** Touch-and-hold on `point` rounds now works on touch phones/tablets (verified interactively at 390×844: holding 800 ms fills the bar and advances the round) with touch-specific Hebrew/English prompts.
- **WebAudio sound in all 5 world games:** `assets/sound.js` now exposes `window.EDSound`, `canPlay()`, and `tone()` — sound works across `whispering-woods`, `stream-crossing`, `sun-mirror-valley`, `potion-lab`, and `star-factory`.
- **stream-crossing & whispering-woods upright phone framing:** Little Bear (with camera panning to his burrow as he hops) and the lantern girl are both visible on 390 upright phone; `whispering-woods` Hebrew catalog title typo fixed (`"פנס היער הלוחש"`).
- **frog-hops:** Step 2 lays out 10 lily pads in two 5-pad rows on 390 upright phone (57×57 px pads instead of 22×22 px).
- **star-factory scissors & Reset:** Step 3 scissors stagger cleanly above and below the bar with big targets, and the top Reset button fits on 390 upright phone.
- **potion-lab & sun-mirror-valley Reset:** Top Reset button is no longer pushed off-screen on 390 upright phone; parent `?` buttons are ≥48 px.
- **mini-sudoku, keyboard-keys, shape-match, letter-hunt (worst parts):** All fit cleanly without cut-off rows or tiny 25–28 px buttons; sideways phone layouts place grids and controls side by side.
- **Shared shell & 27 other games:** Top hardware bar buttons are now ≥44 px on touch screens; `abc-big-small`, `alefbet-dots`, `arrow-trail`, `balance-scale`, `birthday-candles`, `bubble-count`, `castle-builder`, `castle-shadows`, `click-catch`, `color-lab`, `cookie-share`, `english-words`, `letter-trace`, `make-ten`, `memory-pairs`, `more-or-less`, `number-line`, `odd-one-out`, `piano-pets`, `pizza-shop`, `princess-dress`, `puzzle-park`, `rhythm-tap`, `sentence-train`, `spell-it`, `unicorn-rainbow`, and `what-next` all pass cleanly across all 3 sizes; `ladybug-spots` Hebrew grammar (`"נקודה אחת"`) fixed.

### Still open (6 partially open + 1 newly caught)
- **star-factory** (open/new): 4-block rounds wrap 2 blocks completely off the bottom of 844×390 sideways phone in step 2; bottom number badges clip +5 px sideways; 4th chip clips mid-word on 390 phone with no scroll clue.
- **sun-mirror-valley & potion-lab** (partially open): Reset is fixed, but 4th step chip still clips mid-word on 390 upright phone with no scroll clue.
- **letter-hunt** (partially open): +34 px vertical scroll remains on English 1280×800 steps 2–3 (down from +240–292 px).
- **ladybug-spots** (minor still open): Optional tap-to-count SVG spots are 24.5–26.8 px on phone.
- **number-rods** (minor still open): Step 3 top unit block is 27 px tall if tapped directly instead of using the button.
- **final-letters** (newly caught, missed in check 1): `.fn-slot.empty` collides with global `.empty` CSS in step 2 on all 3 sizes.

## Per-Game Results (57 Games)

- **abc-big-small**: OK
- **abc-caterpillar**: OK
- **alefbet-dots**: OK
- **animal-sounds**: OK
- **arrow-trail**: OK
- **balance-scale**: OK
- **birthday-candles**: OK
- **bubble-count**: OK
- **build-a-word**: OK
- **castle-builder**: OK
- **castle-shadows**: OK
- **circuit-lab**: OK
- **click-catch**: OK
- **color-lab**: OK
- **color-pop**: OK
- **cookie-share**: OK
- **count-the-ducks**: OK
- **english-words**: OK
- **final-letters**: Step 2 `.fn-slot.empty` inherits global `.empty` padding/margin (`assets/styles.css`), misaligning the `?` slot, pushing `?` onto its bottom dashed border at all sizes (`he` and `en`), and pushing 5-letter words past the stage edge on 390 upright phone (`final-letters--he-phone-step2.png`, `final-letters--he-desktop-step2.png`, `final-letters--en-phone-step2.png`)
- **first-letter**: OK
- **frog-hops**: OK
- **keyboard-keys**: OK
- **ladybug-spots**: Step 2 optional tap-to-count SVG spots are 24.5×24.5 px on 390 phone and 26.8×26.8 px sideways, small for young fingers (main buttons are large and Hebrew grammar is fixed) (`ladybug-spots--he-side-step2.png`)
- **letter-balloons**: OK
- **letter-hunt**: English steps 2–3 still scroll +34 px at 1280×800, cutting off the bottom stage border (all 16 tiles are visible; Hebrew fits with 0 scroll) (`letter-hunt--en-desktop-step2.png`)
- **letter-listen**: OK
- **letter-trace**: OK
- **make-ten**: OK
- **memory-pairs**: OK
- **mini-sudoku**: OK
- **more-or-less**: OK
- **mouse-moves**: OK
- **number-line**: OK
- **number-rods**: Step 3 direct-tap top unit block is 27 px tall on 390 phone (30 px sideways), though the main `"מורידים קובייה"` button underneath is 46.8 px tall (`number-rods--he-phone-step3.png`)
- **odd-one-out**: OK
- **piano-pets**: OK
- **pizza-shop**: OK
- **plus-minus**: OK
- **potion-lab**: 4th step chip clips mid-word on 390 upright phone (`"מוק"` +40 px hidden in Hebrew, `"Moko is T"` +44 px hidden in English) with no scroll indicator (`potion-lab--he-phone-step1.png`, `potion-lab--en-phone-step1.png`)
- **princess-dress**: OK
- **puzzle-park**: OK
- **rhythm-tap**: OK
- **robot-code**: OK
- **sentence-train**: OK
- **shape-match**: OK
- **sort-baskets**: OK
- **spell-it**: OK
- **star-factory**: Step 2 4-block rounds wrap 2 blocks completely below the 844×390 sideways phone viewport (`y=395..459`), making the round unsolvable; bottom number badges clip +5 px sideways in steps 2–4; 4th step chip clips mid-word (`"The Whol"` / `"כל המפ"`) on 390 phone with no scroll indicator (`star-factory--en-side-step2.png`, `star-factory--he-side-step3.png`, `star-factory--en-phone-step1.png`)
- **story-order**: OK
- **stream-crossing**: OK (game plays cleanly at all 3 sizes; note that automated deep check `smoke-games.mjs --stream-crossing` fails 0/3 due to stale `"1 stone"` aria-label selector in `scripts/check-woodland-games.mjs`)
- **sun-mirror-valley**: 4th step chip clips mid-word on 390 upright phone (`"The"` +92 px hidden in English, `"כל העמק"` +14 px in Hebrew) with no scroll indicator (`sun-mirror-valley--en-phone-step1.png`)
- **tower-steps**: OK
- **unicorn-rainbow**: OK
- **weather-day**: OK
- **what-next**: OK
- **whispering-woods**: OK
- **wizard-spell**: OK
