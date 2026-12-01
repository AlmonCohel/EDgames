# EDgames — Sixth Read-Only Re-Check (`origin/main` @ `5fea058`)

Checked **57 games** (all `games/*.js`) on top of `origin/main` (`5fea058`, merging `gemini/report-fixes-5..8` and `gemini/frog-hops-wide`) with every automated check, all 7 per-game deep checks, `node scripts/shoot-game.mjs` on all 57 games (`390×844`, `1024×768`, `1280×800`, `1460×640`, `844×390`, `800×310`, `he` and `en`), a companion read-only multi-step + `360×844` DOM/visual sweep (**2,148 step-views** across `360×844`, `390×844`, `844×390`, `800×310`, `1280×800`, `1460×640` in `he` and `en`, opening `#sets-toggle` on phones so every step of every standard game was inspected), and a targeted `circuit-lab` Step 4 battery-cell (`round.kind === 'cells'`) verification across all 6 sizes in `he` and `en`. **No game code was changed.**

- **Games OK:** **57 / 57** across all tested sizes (`390×844`, `844×390`, `1280×800`, plus spot checks `360×844`, `800×310`, `1460×640`, and `1024×768`) in both `he` and `en`.
- **Remaining problems:** **0.**
- **The 1 remaining problem from `games-check-5` (`circuit-lab` Step 4 battery-cell round opaque `<button>` box around the closed lever switch) is verified FIXED** across all 6 sizes (`360×844`, `390×844`, `844×390`, `800×310`, `1280×800`, `1460×640`) in both `he` and `en` (`1fcd1b6`, merged in `5fea058`).
- **All 6 fullscreen illustrative games are 6/6 OK** (every step × every size × `he`/`en` visually inspected — 288 `shoot-game.mjs` shots + 12 `360×844` shots + 12 `circuit-lab` Step 4 `'cells'` shots).
- **All 51 standard card games are 51/51 OK** across every size, step, and language.
- **Zero vertical or horizontal page scroll**, **zero `shoot-game.mjs` cut-offs**, and **zero** console, JS, HTTP, broken-image, or wrong-language errors across all 57 games.

---

## Automated Checks (All Green)

| Check | Result |
|---|---|
| `node scripts/smoke-games.mjs` | **177/177 PASS** (Home + Play + 57 games at `390px`, `1280px`, `844px`; 0 console/JS/HTTP/missing-`EDSound` errors) |
| `node scripts/smoke-games.mjs --circuit-lab` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/smoke-games.mjs --potion-lab` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/smoke-games.mjs --star-factory` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/smoke-games.mjs --stream-crossing` | **3/3 PASS** (all 11 sub-checks PASS) |
| `node scripts/smoke-games.mjs --whispering-woods` | **3/3 PASS** (all 9 sub-checks PASS) |
| `node scripts/smoke-games.mjs --sentence-train` | **3/3 PASS** (all 9 sub-checks PASS) |
| `node scripts/smoke-games.mjs --sun-mirror-valley` | **3/3 PASS** (`390px`, `1280px`, `844px`) |
| `node scripts/check-game-media.mjs` | **OK** (57 games, 0 broken media refs, 0 files shared by different words; 199 gaps and 54 unused files listed for info) |
| `node scripts/check-shell-a11y.mjs` | **0 faults** across 18 screens (31 listed, 0 did not open) |
| `node scripts/check-landing-resilience.mjs` | **PASS** |
| `node scripts/shoot-game.mjs` (all 57 games) | **57/57 reports freshly generated**, 0 errors, 0 `CUT OFF`, 0 `page scrolls`, 0 missing covers |
| Companion multi-step + `360×844` DOM/visual sweep | **2,148 step-views checked** (`360×844`, `390×844`, `844×390`, `800×310`, `1280×800`, `1460×640`, `he` & `en`), 0 scroll, 0 broken images, 0 wrong `dir`/language leaks, 0 missing step chips |
| Targeted `circuit-lab` Step 4 `'cells'` round check | **12/12 PASS** (`360×844`, `390×844`, `844×390`, `800×310`, `1280×800`, `1460×640`, `he` & `en`): `.cl-sw-btn` computes `background-color: rgba(0, 0, 0, 0)`, `border: 0px`, `pointer-events: auto` |

---

## Remaining Problems

None — **0 remaining visual or functional problems** across all 57 games.

---

## Comparison with `review-shots/games-check-5/REPORT.md`

| Metric | `games-check-5` (`1519d75`) | `games-check-6` (`5fea058`) |
|---|---|---|
| Automated checks (`smoke-games`, 7 deep checks, media, shell a11y, landing) | All green | **All green** |
| `shoot-game.mjs` cut-offs / page scrolls / errors (57 games) | 0 / 0 / 0 | **0 / 0 / 0** |
| Open items from previous check | 1 (`circuit-lab` Step 4 `'cells'` round opaque `<button>` box) | **0 — verified FIXED** |
| Newly spotted visual bugs | 1 | **0** |
| Games OK (all tested sizes) | 56 / 57 | **57 / 57** |

### Verified Fixed Since `games-check-5` (`1fcd1b6` in `5fea058`)

- **`circuit-lab` (`all sizes`, `he` & `en`, step 4 `All` / `כל הסדנה` on battery-cell rounds `round.kind === 'cells'`):** The closed lever switch `<button class="cl-prop cl-sw-btn">` now inherits `appearance: none; border: 0; padding: 0; background: transparent; pointer-events: auto` (`games/circuit-lab.js:413–425`). The opaque white/gray browser-default rectangle is completely gone and the wooden switch cut-out sits cleanly on the workbench across all 6 sizes in both `he` and `en` (`circuit-lab--he-laptop-step4-cells.png`, `circuit-lab--en-laptop-step4-cells.png`, `circuit-lab--en-phone-step4-cells.png`, `circuit-lab--en-phone-side-bars-step4-cells.png`, `circuit-lab--he-360-step4-cells.png`, `circuit-lab--en-wide-step4-cells.png`).

### Confirmed Still Clean From `games-check-4` / `games-check-5` (`5fea058`)

- **Overflowing phone step chips fade (`1951bee`):** Soft edge fade confirmed intact on narrow phones (`360×844` and `390×844`, both RTL `he` and LTR `en`) on `circuit-lab`, `potion-lab`, `star-factory`, `stream-crossing`, and `sun-mirror-valley` (`circuit-lab--he-360-step4-cells.png`).
- **`star-factory` (`1460×640`, `he` & `en`, step 3 `Split` / `חותכים` & step 4):** All orange `✂️` scissor buttons sit in a single clean row above the number block with full clearance and zero clipping (`star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`).
- **`stream-crossing` (`844×390` & `800×310`, `he` & `en`, steps 1–4):** The `•••` progress dots pill stays centered over open water, keeping Little Bear and the candle-lit burrow clear (`stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-step1.png`).
- **`sun-mirror-valley` (`800×310`, `he` & `en`, steps 1–4):** The `.is-ultrawide` camera keeps the full tower roof, mirror, crystal, greenhouse, watermill wheel, explorer, and foreground wildflowers inside the frame with soft side continuation (`sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`).
- **`frog-hops` (`1460×640`, `he` & `en`, steps 1–3):** Zero vertical/horizontal scroll and clean layout across all 3 steps (`frog-hops--he-wide-step2.png`, `frog-hops--en-wide-step3.png`).
- **`final-letters` (`360×844`, `he` & `en`, steps 1–3):** Clean single-card layout with zero overflow (`final-letters--he-360-step1.png`).
- **`potion-lab` & `whispering-woods`:** Clean across all 6 sizes, all 4 steps, and both languages (`potion-lab--en-wide-step3.png`, `whispering-woods--he-phone-side-bars-step4.png`).

---

## Visual & Tooling Notes (Not Bugs)

- **`stream-crossing` (`800×310`):** The invisible `.sc-hit` touch-target overlay is 76 px tall and extends 19 px below the 310 px bottom edge (leaving 57 px of tap area on screen); visually, all painted stones sit cleanly inside the mossy bank with zero clipping.
- **Phone header `<h1>` truncation (`360×844` / `390×844`):** Long game titles in the compact single-row phone header intentionally use `text-overflow: ellipsis` beside the step selector pill so the header stays compact with zero scroll or overlap.
- **`sentence-train` (`he`):** English words (`I`, `like`, `milk`, etc.) appear intentionally inside the Hebrew UI because the game teaches English sentences to Hebrew-speaking kids.
- **`scripts/shoot-game.mjs` (`#sets-toggle` on phones):** As noted in `games-check-5`, `shoot-game.mjs` does not click `#sets-toggle` before steps 2–4 on phones for non-fullscreen games. Our companion read-only sweep opened `#sets-toggle` and verified all 2,148 step-views across all 57 games.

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
- **circuit-lab**: OK (verified FIXED since `games-check-5`: Step 4 `'cells'` closed lever switch renders transparently on the workbench with zero browser-default button box across all 6 sizes in `he` and `en`: `circuit-lab--he-laptop-step4-cells.png`, `circuit-lab--en-laptop-step4-cells.png`, `circuit-lab--en-phone-step4-cells.png`, `circuit-lab--en-phone-side-bars-step4-cells.png`, `circuit-lab--he-360-step4-cells.png`, `circuit-lab--en-wide-step4-cells.png`)
- **click-catch**: OK
- **color-lab**: OK
- **color-pop**: OK
- **cookie-share**: OK
- **count-the-ducks**: OK
- **english-words**: OK
- **final-letters**: OK (`final-letters--he-360-step1.png`)
- **first-letter**: OK
- **frog-hops**: OK (`frog-hops--he-wide-step2.png`, `frog-hops--en-wide-step3.png`)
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
- **potion-lab**: OK (`potion-lab--en-wide-step3.png`)
- **princess-dress**: OK
- **puzzle-park**: OK
- **rhythm-tap**: OK
- **robot-code**: OK
- **sentence-train**: OK
- **shape-match**: OK
- **sort-baskets**: OK
- **spell-it**: OK
- **star-factory**: OK (`star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`)
- **story-order**: OK
- **stream-crossing**: OK (`stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-step1.png`)
- **sun-mirror-valley**: OK (`sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`)
- **tower-steps**: OK
- **unicorn-rainbow**: OK
- **weather-day**: OK
- **what-next**: OK
- **whispering-woods**: OK (`whispering-woods--he-phone-side-bars-step4.png`)
- **wizard-spell**: OK
