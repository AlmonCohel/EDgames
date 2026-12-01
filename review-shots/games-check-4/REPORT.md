# EDgames — Fourth Read-Only Re-Check (`origin/gemini/report-fixes-6` @ `1951bee`)

Checked **57 games** (all `games/*.js`) with full automated checks plus `node scripts/shoot-game.mjs` on all 57 games (`390×844`, `1024×768`, `1280×800`, `1460×640`, `844×390`, `800×310`, `he` and `en`) and a companion read-only multi-step + `360×844` DOM/visual audit (**1,890 step-views** across all 6 sizes with `#sets-toggle` opened on phones so steps 2–4 of non-fullscreen games were inspected too). **No game code was changed.**

- **Games OK:** **54 / 57** across all 6 tested sizes (including spot checks `360×844`, `800×310`, `1460×640`), and **56 / 57** on the 3 primary sizes (`390×844`, `844×390`, `1280×800`).
- **All 4 items from `games-check-3` (`eff7aa6`) are verified FIXED** (the 3 upright-phone step-4 chip-fade issues on `sun-mirror-valley`, `star-factory`, `potion-lab`, and the `--circuit-lab` off-post drag test failure).
- **3 remaining visual/layout problems** were spotted during the expanded visual review of `1460×640`, `844×390`, and `800×310` (all in the 6 full-screen world games; all 51 standard card games are **51/51 OK** across every size and language).
- **Zero vertical or horizontal page scroll** (`scrollY = 0`, `scrollX = 0`), **zero `shoot-game.mjs` cut-offs**, and **zero** console, JS, HTTP, or broken-image errors across all 57 games.

---

## Automated Checks (All Green)

| Check | Result |
|---|---|
| `node scripts/smoke-games.mjs` | **177/177 PASS** (Home + Play + 57 games at `390px`, `1280px`, `844px`; 0 console/JS/HTTP/missing-`EDSound` errors) |
| `node scripts/smoke-games.mjs --circuit-lab` | **3/3 PASS** (`390px`, `1280px`, `844px` — **fixed since `games-check-3`**) |
| `node scripts/smoke-games.mjs --potion-lab` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/smoke-games.mjs --star-factory` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/smoke-games.mjs --stream-crossing` | **3/3 PASS** (all 11 sub-checks PASS) |
| `node scripts/smoke-games.mjs --whispering-woods` | **3/3 PASS** (all 9 sub-checks PASS) |
| `node scripts/smoke-games.mjs --sentence-train` | **3/3 PASS** (all 9 sub-checks PASS) |
| `node scripts/smoke-games.mjs --sun-mirror-valley` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/check-game-media.mjs` | **OK** (57 games, 0 broken media refs, 0 files shared by different words; 199 gaps and 54 unused files listed for info) |
| `node scripts/check-shell-a11y.mjs` | **0 faults** across 18 screens (31 listed, 0 did not open) |
| `node scripts/check-landing-resilience.mjs` | **PASS** |
| `node scripts/shoot-game.mjs` (all 57 games) | **57/57 reports generated**, 0 errors, 0 `CUT OFF`, 0 `page scrolls` |

---

## Remaining Problems (3 Games — Found on Wide / Sideways Views)

1. **`star-factory` — Bottom scissor buttons (`✂️`) cut in half off the bottom edge (`1460×640`, `he` & `en`, step 3 `Split`/`חותכים` & split rounds in step 4 `The Whole Factory`/`כל המפעל`).**
   - On `1460×640` (`wide`), split rounds keep the staggered above-and-below scissor layout instead of placing all scissors above the bar (as they do on `844×390` and `800×310`). The bottom row of orange `✂️` buttons sits at `y = 612..660` against the `640 px` viewport, clipping **20 px** (nearly half of every lower scissor button) off the bottom edge.
   - `docs/GAME-STANDARD.md` §3 specifically requires `1460×640` to keep every playable control inside the frame. Clean at `390×844`, `360×844`, `844×390`, `800×310`, and `1280×800`.
   - Screenshots: `star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`, `star-factory--en-wide-step4.png`.

2. **`stream-crossing` — Progress dots pill (`•••`) overlaps Little Bear's face (`en`) and the candle-lit burrow (`he`) (`844×390` & `800×310`, `en` & `he`, steps 1–4).**
   - On sideways phones (`844×390` and `800×310`), the top-corner HUD `•••` progress pill sits directly across Little Bear's eyes/face in **English (`LTR`)** and across the candle flame inside his burrow in **Hebrew (`RTL`)** on all 4 steps.
   - Clean on `390×844`, `360×844`, `1280×800`, and `1460×640`.
   - Screenshots: `stream-crossing--en-phone-side-step1.png`, `stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-bars-step1.png`.

3. **`sun-mirror-valley` — Vertical crop trims the explorer character, lower watermill wheel, foreground target flowers, and top of the sun-lantern tower (`800×310`, `he` & `en`, steps 1–4).**
   - At `800×310` (`phone-side-bars`), subtracting the top bar leaves an `800×258` (~`3.1:1`) play area. `cover` framing trims top and bottom: the boy is cut off below the shoulders, the lower half of the watermill wheel and foreground flowers are clipped off the bottom edge, and the top of the sun-lantern tower is clipped under the top bar.
   - Clean on `390×844`, `360×844`, `844×390`, `1280×800`, and `1460×640`.
   - Screenshots: `sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`.

---

## Comparison with `review-shots/games-check-3/REPORT.md`

| Metric | `games-check-3` (`eff7aa6`) | `games-check-4` (`1951bee`) |
|---|---|---|
| `smoke-games.mjs` | 177/177 PASS | **177/177 PASS** |
| Per-game deep checks (`--<id>`) | 6/7 PASS (`--circuit-lab` FAIL at `390px`) | **7/7 PASS (21/21 PASS)** |
| `check-game-media.mjs` | OK (0 broken) | **OK (0 broken)** |
| `check-shell-a11y.mjs` | 0 faults (18 screens) | **0 faults (18 screens)** |
| `check-landing-resilience.mjs` | PASS | **PASS** |
| `games-check-3` problems (3 step-4 chip fades) | 3 open (`sun-mirror-valley`, `star-factory`, `potion-lab`) | **0 open — all 3 verified FIXED** |
| Remaining problems (3 primary sizes) | 3 (`390×844` step-4 chips) | **1** (`stream-crossing` HUD pill at `844×390`) |
| Remaining problems (all 6 sizes incl. spot checks) | 3 (only `360×844` on `final-letters` & `800×310` on `star-factory` were spot-checked) | **3** (`star-factory` `1460×640`, `stream-crossing` `844×390`/`800×310`, `sun-mirror-valley` `800×310`) |

### Verified Fixed Since `games-check-3` (`1951bee`)

- **Bidirectional step-chip fade (`assets/game-host.js`, `assets/styles.css`):** Verified clean on both `390×844` and `360×844` across all 4 steps in both `he` and `en`:
  - `sun-mirror-valley`: smooth 44 px `.has-prev` leading fade on step 4 (`sun-mirror-valley--en-phone-step4.png`, `sun-mirror-valley--he-phone-step4.png`).
  - `star-factory`: smooth 44 px `.has-prev` leading fade on step 4 (`star-factory--en-phone-step4.png`, `star-factory--he-phone-step4.png`).
  - `potion-lab`: smooth 44 px `.has-prev` leading fade on step 4 (`potion-lab--en-phone-step4.png`, `potion-lab--he-phone-step4.png`).
  - `circuit-lab`, `stream-crossing`, `whispering-woods`: `.has-prev` / `.has-more` match exact overflow state on both `390×844` and `360×844`.
- **Circuit Lab deep check (`scripts/check-circuit-lab.mjs`):** `node scripts/smoke-games.mjs --circuit-lab` now passes **3/3** (`390px`, `1280px`, `844px`).

---

## Tooling Note (Not a Game Bug)

- **`scripts/shoot-game.mjs` does not open `#sets-toggle` on phone sizes (`390×844`, `844×390`, `800×310`) for non-fullscreen games.** Because non-fullscreen games intentionally fold step chips behind `#sets-toggle` on phones, `chips.nth(s).click()` waits 30 s, times out silently, and captures step 1 again for `step2..step4`. In this check, we separately opened `#sets-toggle` and verified every step (`1..4`) of all 57 games on phone viewports (all 51 standard games passed on every step).

---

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
- **circuit-lab**: OK (`smoke-games.mjs --circuit-lab` now 3/3 PASS; clean across all 6 sizes in `he` and `en`)
- **click-catch**: OK
- **color-lab**: OK
- **color-pop**: OK
- **cookie-share**: OK
- **count-the-ducks**: OK
- **english-words**: OK
- **final-letters**: OK (verified on `360×844` step 1 & step 2 as well as all standard sizes)
- **first-letter**: OK
- **frog-hops**: OK
- **keyboard-keys**: OK
- **ladybug-spots**: OK
- **letter-balloons**: OK
- **letter-hunt**: OK
- **letter-listen**: OK
- **letter-trace**: OK
- **make-ten**: OK
- **memory-pairs**: OK
- **mini-sudoku**: OK
- **more-or-less**: OK
- **mouse-moves**: OK
- **number-line**: OK
- **number-rods**: OK
- **odd-one-out**: OK
- **piano-pets**: OK
- **pizza-shop**: OK
- **plus-minus**: OK
- **potion-lab**: OK (step-4 leading-edge chip fade fixed on `390×844` & `360×844` in `he` & `en`: `potion-lab--en-phone-step4.png`, `potion-lab--he-phone-step4.png`)
- **princess-dress**: OK
- **puzzle-park**: OK
- **rhythm-tap**: OK
- **robot-code**: OK
- **sentence-train**: OK
- **shape-match**: OK
- **sort-baskets**: OK
- **spell-it**: OK
- **star-factory**: Problem — on `1460×640` (`wide`, `he` & `en`), bottom row of `✂️` scissor buttons in step 3 (`Split`/`חותכים`) and split rounds of step 4 (`The Whole Factory`/`כל המפעל`) is cut in half off the bottom edge (`y = 612..660` vs `640`) (`star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`, `star-factory--en-wide-step4.png`). Upright phone step-4 chip fade is fixed (`star-factory--en-phone-step4.png`, `star-factory--he-phone-step4.png`).
- **story-order**: OK
- **stream-crossing**: Problem — on sideways phones (`844×390` & `800×310`, steps 1–4), the `•••` progress dots pill sits over Little Bear's face (`en`) and over the candle flame inside his burrow (`he`) (`stream-crossing--en-phone-side-step1.png`, `stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-bars-step1.png`).
- **sun-mirror-valley**: Problem — on short sideways phones with browser bars (`800×310`, `he` & `en`, steps 1–4), vertical `cover` crop trims the boy below the shoulders, lower half of the watermill wheel and foreground target flowers, and top of the sun-lantern tower (`sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`). Upright phone step-4 chip fade is fixed (`sun-mirror-valley--en-phone-step4.png`, `sun-mirror-valley--he-phone-step4.png`).
- **tower-steps**: OK
- **unicorn-rainbow**: OK
- **weather-day**: OK
- **what-next**: OK
- **whispering-woods**: OK
- **wizard-spell**: OK
