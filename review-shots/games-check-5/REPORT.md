# EDgames — Fifth Read-Only Re-Check (`origin/gemini/frog-hops-wide` @ `1519d75`)

Checked **57 games** (all `games/*.js`) on top of `origin/gemini/frog-hops-wide` (`1519d75`, which includes `origin/gemini/report-fixes-7` @ `db077eb`) with every automated check plus `node scripts/shoot-game.mjs` on all 57 games (`390×844`, `1024×768`, `1280×800`, `1460×640`, `844×390`, `800×310`, `he` and `en`) and a companion read-only multi-step + `360×844` DOM/visual sweep (**2,148 step-views** across all 6 sizes with `#sets-toggle` opened on phones so steps 2–4 of non-fullscreen games were inspected too). **No game code was changed.**

- **Games OK:** **56 / 57** across all tested sizes (`390×844`, `844×390`, `1280×800`, plus spot checks `360×844`, `800×310`, `1460×640`, and `1024×768`) in both `he` and `en`.
- **All 3 remaining items from `games-check-4` (`1951bee`) are verified FIXED** (`star-factory` wide scissors, `stream-crossing` sideways HUD dots pill, and `sun-mirror-valley` `800×310` framing), and **`frog-hops`** is confirmed clean with zero scroll on `1460×640` across all 3 steps in `he` and `en`.
- **1 remaining visual problem** was spotted during the visual inspection of `circuit-lab` Step 4 (`All` / `כל הסדנה`): whenever Step 4 rolls a battery-cell counting round (`round.kind === 'cells'`), the closed lever switch renders inside a glaring opaque white/gray default `<button>` box instead of a transparent cut-out on the wooden workbench.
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
| `node scripts/shoot-game.mjs` (all 57 games) | **57/57 reports freshly generated**, 0 errors, 0 `CUT OFF`, 0 `page scrolls` |
| Companion multi-step + `360×844` DOM/visual sweep | **2,148 step-views checked** (`390×844`, `360×844`, `844×390`, `800×310`, `1280×800`, `1460×640`, `he` & `en`), 0 scroll, 0 broken images, 0 wrong `dir`/language leaks |

---

## Remaining Problem (1 Game)

1. **`circuit-lab` — Opaque white/gray browser-default `<button>` box around the closed lever switch (`all sizes`, `he` & `en`, step 4 `All` / `כל הסדנה` on battery-cell rounds).**
   - **Where seen:** `1280×800` (`he` & `en`), `1024×768` (`he`), `390×844` (`en`), and `800×310` (`en`) — occurs on every viewport and both languages whenever Step 4 (`All` / `כל הסדנה`) rolls one of its battery-cell counting rounds (`round.kind === 'cells'`).
   - **What is wrong:** `switch-closed.png` itself has clean alpha transparency, so the white rectangle is CSS, not art: in `games/circuit-lab.js:1043–1046`, when `round.kind === 'cells'`, `swInteractive` is `false` and `swBtn` is still created as `<button type="button" class="cl-prop cl-sw-btn">` without `.is-interactive`. Because `appearance: none; border: 0; padding: 0; background: transparent;` are only declared on `.cl-prop.is-interactive` (`games/circuit-lab.js:408–418`), the browser paints a solid light-gray/white rectangular button background and gray 1 px border behind the wooden lever switch. (In addition, `.cl-prop`'s `pointer-events: none` prevents the tap-for-hint click listener at lines 1057–1065 from firing when a child taps the closed switch during a `'cells'` round.)
   - **Why it was not caught in `games-check-4`:** Step 4 randomizes round order among `'loop'`, `'switches'`, and `'cells'`; previous captures happened to land on `'loop'` or `'switches'` rounds where `swInteractive === true`.
   - **Screenshots:** `circuit-lab--he-laptop-step4.png`, `circuit-lab--en-laptop-step4.png`, `circuit-lab--en-phone-step4.png`, `circuit-lab--en-phone-side-bars-step4.png`.

---

## Comparison with `review-shots/games-check-4/REPORT.md`

| Metric | `games-check-4` (`1951bee`) | `games-check-5` (`1519d75`) |
|---|---|---|
| `smoke-games.mjs` | 177/177 PASS | **177/177 PASS** |
| Per-game deep checks (`--<id>`) | 7/7 PASS (21/21 PASS) | **7/7 PASS (21/21 PASS)** |
| `check-game-media.mjs` | OK (0 broken) | **OK (0 broken)** |
| `check-shell-a11y.mjs` | 0 faults (18 screens) | **0 faults (18 screens)** |
| `check-landing-resilience.mjs` | PASS | **PASS** |
| `games-check-4` open problems | 3 (`star-factory`, `stream-crossing`, `sun-mirror-valley`) | **0 open — all 3 verified FIXED** |
| Newly spotted visual bug | — | **1** (`circuit-lab` Step 4 `'cells'` round opaque `<button>` box around closed switch) |
| Games OK (all tested sizes) | 54 / 57 | **56 / 57** |

### Verified Fixed Since `games-check-4` (`db077eb` & `1519d75`)

- **`star-factory` (`1460×640`, `he` & `en`, step 3 `Split` / `חותכים` & step 4):** All orange `✂️` scissor buttons now sit in a single clean row above the number block with full clearance below the bridge and zero bottom-edge clipping (`star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`). Clean across all 6 sizes and both languages.
- **`stream-crossing` (`844×390` & `800×310`, `he` & `en`, steps 1–4):** The `•••` progress dots pill is now centered at the top over the open water, leaving Little Bear's face (`en`) and the candle-lit burrow (`he`) completely clear (`stream-crossing--en-phone-side-step1.png`, `stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-bars-step1.png`).
- **`sun-mirror-valley` (`800×310`, `he` & `en`, steps 1–4):** The `.is-ultrawide` camera keeps the full sun-lantern tower roof, mirror, crystal, greenhouse, full watermill wheel, full explorer character, and foreground wildflowers inside the frame with soft atmospheric side continuation and no black bars (`sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`).
- **`frog-hops` (`1460×640`, `he` & `en`, steps 1–3):** Confirmed zero vertical/horizontal scroll and clean layout across all 3 steps (`frog-hops--he-wide-step2.png`, `frog-hops--en-wide-step3.png`).

---

## Tooling Note (Not a Game Bug)

- **`scripts/shoot-game.mjs` does not open `#sets-toggle` on phone sizes (`390×844`, `844×390`, `800×310`) for non-fullscreen games**, so `chips.nth(s).click()` waits 30 s per extra step and captures step 1 again. Our companion read-only sweep opened `#sets-toggle` before clicking each step chip on phones and verified all 2,148 step-views across all 57 games (all 51 standard card games passed every step with 0 DOM or visual issues).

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
- **circuit-lab**: Problem — on Step 4 (`All` / `כל הסדנה`) battery-cell rounds (`round.kind === 'cells'`), `<button class="cl-prop cl-sw-btn">` lacks `.is-interactive` so browser-default button styling paints an opaque white/gray square box with a border around `switch-closed.png` at every size in `he` and `en` (`circuit-lab--he-laptop-step4.png`, `circuit-lab--en-laptop-step4.png`, `circuit-lab--en-phone-step4.png`, `circuit-lab--en-phone-side-bars-step4.png`). Steps 1–3 and non-`cells` rounds are clean; `smoke-games.mjs --circuit-lab` passes 3/3.
- **click-catch**: OK
- **color-lab**: OK
- **color-pop**: OK
- **cookie-share**: OK
- **count-the-ducks**: OK
- **english-words**: OK
- **final-letters**: OK (verified on `360×844` as well as all standard sizes)
- **first-letter**: OK
- **frog-hops**: OK (confirmed zero scroll on `1460×640` across all 3 steps in `he` and `en`: `frog-hops--he-wide-step2.png`, `frog-hops--en-wide-step3.png`)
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
- **potion-lab**: OK
- **princess-dress**: OK
- **puzzle-park**: OK
- **rhythm-tap**: OK
- **robot-code**: OK
- **sentence-train**: OK
- **shape-match**: OK
- **sort-baskets**: OK
- **spell-it**: OK
- **star-factory**: OK (verified FIXED since `games-check-4`: `1460×640` split scissors sit cleanly above the block in `he` & `en`: `star-factory--he-wide-step3.png`, `star-factory--en-wide-step3.png`)
- **story-order**: OK
- **stream-crossing**: OK (verified FIXED since `games-check-4`: `844×390` & `800×310` `•••` progress pill centered over open water in `he` & `en`: `stream-crossing--en-phone-side-step1.png`, `stream-crossing--he-phone-side-step1.png`, `stream-crossing--en-phone-side-bars-step1.png`)
- **sun-mirror-valley**: OK (verified FIXED since `games-check-4`: `800×310` ultrawide camera keeps full scene inside frame in `he` & `en`: `sun-mirror-valley--he-phone-side-bars-step1.png`, `sun-mirror-valley--en-phone-side-bars-step4.png`)
- **tower-steps**: OK
- **unicorn-rainbow**: OK
- **weather-day**: OK
- **what-next**: OK
- **whispering-woods**: OK
- **wizard-spell**: OK
