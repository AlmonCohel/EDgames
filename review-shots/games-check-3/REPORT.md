# EDgames — Third Read-Only Re-Check (`origin/gemini/report-fixes-5` @ `eff7aa6`)

Checked **57 games** (all `games/*.js`, **1,074 step-views**) in Hebrew and English at **390×844** (phone upright), **844×390** (phone sideways), and **1280×800** (laptop/desktop) — plus targeted stress checks at **360×844** (`final-letters`) and **800×310** (`star-factory`) — alongside full smoke, every per-game deep check, shell a11y, landing resilience, and media checks.

- **54 OK**, **3 with a minor remaining problem** (up from **50 OK / 7 problems** in `games-check-2` and **16 OK / 41 problems** in `games-check-1`). All 3 remaining visual items come from one shared CSS/JS edge case in the full-screen step-chip strip on step 4 at `390×844`.
- **Zero vertical or horizontal page scroll** (`scrollY = 0`, `scrollX = 0`) across all 1,074 step-views, and **zero** console, JS, HTTP, or broken-image errors.
- **Smoke & audits:**
  - `node scripts/smoke-games.mjs`: **177/177 passed** (0 console, JS, HTTP, or missing-`EDSound` errors across Home + Play + all 57 games at 390 px, 1280 px, and 844 px).
  - `node scripts/check-game-media.mjs`: **OK** (57 games, 0 broken media refs, 0 files shared by different words; 199 voice/picture gaps and 54 unused files listed for info).
  - `node scripts/check-shell-a11y.mjs`: **0 faults** across 18 screens (31 listed, 0 did not open).
  - `node scripts/check-landing-resilience.mjs`: **PASS**.
  - Per-game deep checks (`node scripts/smoke-games.mjs --<id>`): **6 of 7 passed 3/3**:
    - `--potion-lab`: **3/3 PASS**
    - `--star-factory`: **3/3 PASS**
    - `--stream-crossing`: **3/3 PASS** (all 11 sub-checks PASS — fixed since `games-check-2`)
    - `--whispering-woods`: **3/3 PASS** (all 9 sub-checks PASS)
    - `--sentence-train`: **3/3 PASS** (all 9 sub-checks PASS)
    - `--sun-mirror-valley`: **3/3 PASS**
    - **`--circuit-lab`: 2/3 PASS, 1 FAIL (`390px: Off-post drag should not connect the wire`)** — deterministic across 2 runs, caused by test geometry in `scripts/check-circuit-lab.mjs:103` rather than a broken game (see note below).

---

## Remaining Problems (3 Games — All One Shared Step-Chip Edge Case)

All 7 problems from `games-check-2` were fixed on steps 1–3 and across sideways/laptop/360 px screens. The only remaining visible player/parent problem across all 57 games is **one shared one-sided fade mask** in `assets/game-host.js` (`markChipsMore`) + `assets/styles.css` (`.game-sets-chips.has-more`): the trailing edge fades cleanly on steps 1–3, but when scrolled to **step 4** on a **390×844** upright phone, `has-more` turns off (`mask-image: none`) and the **leading** chips (step 1, and part of step 2 in `sun-mirror-valley` EN) are hard-clipped with no fade cue that a parent can swipe back:

1. **sun-mirror-valley — Step 4 hard-clips leading chips with no swipe-back fade cue (`390×844`, `en` & `he`).**
   - **English (`390×844`, step 4):** `🪞 Mirror` is completely off-screen (`+92 px` hidden left) and `💎 Crystal` is hard-clipped mid-icon (`+12 px` left) with `mask-image: none`. (`sun-mirror-valley--en-phone-step4.png`)
   - **Hebrew (`390×844`, step 4):** `🪞 מראה` has its icon hard-clipped on the right (`+14 px` hidden right) with `mask-image: none`. (`sun-mirror-valley--he-phone-step4.png`)

2. **star-factory — Step 4 hard-clips / hides step 1 chip with no swipe-back fade cue (`390×844`, `en` & `he`).**
   - **English (`390×844`, step 4):** `🧱 Join` is completely off-screen (`+63 px` hidden left), leaving `Make Ten` flush against the left edge as if it were step 1, with `mask-image: none`. (`star-factory--en-phone-step4.png`)
   - **Hebrew (`390×844`, step 4):** `🧱 מחברים` is hard-clipped on the right (`+25 px` hidden right) with `mask-image: none`. (`star-factory--he-phone-step4.png`)

3. **potion-lab — Step 4 hard-clips step 1 chip mid-word with no swipe-back fade cue (`390×844`, `en` & `he`).**
   - **English (`390×844`, step 4):** `🧪 Pour` is hard-clipped mid-word to `"ur"` (`+44 px` hidden left) with `mask-image: none`. (`potion-lab--en-phone-step4.png`)
   - **Hebrew (`390×844`, step 4):** `🧪 מוזגים` is hard-clipped mid-word to `"וזגים"` (`+40 px` hidden right) with `mask-image: none`. (`potion-lab--he-phone-step4.png`)

*(Note: `circuit-lab` Hebrew on `390×844` step 4 overflows by only `3 px` at the pill border — `"💡 נורה"` and its icon are completely legible, so `circuit-lab` is clean visually.)*

---

## Automated Test Note (Not a Broken Game)

- **`scripts/smoke-games.mjs --circuit-lab` fails at `390×844` (`Off-post drag should not connect the wire`).**
  - On `390×844`, the loose wire plug starts at `(322.5, 626.9)` and the bulb's target ring sits directly above it at `(312.5, 517.8)` (`109.6 px` away).
  - `scripts/check-circuit-lab.mjs:103` drags `dy = sy - 60` (upward toward the target ring) and `dx = min(360, sx + 80) = 360`, dropping at `(360, 566.9)` — only **`68.3 px`** from the target ring, inside the game's `88 px` snap radius.
  - Verified directly that dragging genuinely off-post (leftward `-120, +20`) cleanly returns the plug (`wireConnected: false`). The game plays cleanly at all 3 sizes; only the test's off-post drop vector needs to move away from the bulb post rather than upward toward it. (`circuit-lab--en-phone-step1.png`)

---

## Changes Since `games-check-2` (All 7 Previous Items Verified Fixed)

- **star-factory (`b0a9bb9` + `eff7aa6`):** Fixed. Step 2 4-block rounds stay on 1 row (`0/12` wrapped) with all blocks and number badges cleanly inside both `844×390` (`badgeBottom ≤ 378/390`) and `800×310` (`badgeBottom ≤ 298/310`). Steps 1–3 fade cleanly on `390×844` (only step 4's leading-edge fade remains above).
- **final-letters (`81b9b70` + `eff7aa6`):** Fixed. `.fn-slot.fn-gap` aligns cleanly at all sizes (`he` and `en`), and 5-letter words (`לימון`) fit inside `#stage` with `0 px` overflow at both `390×844` and `360×844`.
- **letter-hunt (`b0a9bb9`):** Fixed. `0 px` vertical scroll (`stageBottom = 764/800`) across all 3 steps in both Hebrew and English at `1280×800`.
- **number-rods (`b0a9bb9`):** Fixed. `.nr-stack.mine::before` extends the top hit band by `+18 px` (`45 px` upright / `48 px` sideways), on top of the full tappable stack (`120–134 px`) and the `47 px` button.
- **ladybug-spots (`b0a9bb9`):** Fixed to physical wing-spacing ceiling. Transparent `stroke-width: 10` raises real hit-tested spot diameter from `24.5–26.8 px` to `32 px` (`390×844`) and `36 px` (`844×390`), right up to neighbor spot spacing (`33.5` SVG units on 4-spot wings), while main answer buttons are large.
- **stream-crossing (`81b9b70`):** Deep check `smoke-games.mjs --stream-crossing` now passes **3/3** (all 11 sub-checks PASS).
- **sun-mirror-valley & potion-lab (`b0a9bb9`):** Trailing-edge `has-more` fade works cleanly on steps 1–3 (`he` and `en` on `390×844`); only the start-edge fade on step 4 remains above.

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
- **circuit-lab**: OK (plays cleanly across all 3 sizes in `he` and `en`; note `smoke-games.mjs --circuit-lab` fails at `390px` due to `scripts/check-circuit-lab.mjs:103` dragging `sy - 60` upward into the bulb post's `88 px` snap zone; `circuit-lab--en-phone-step1.png`)
- **click-catch**: OK
- **color-lab**: OK
- **color-pop**: OK
- **cookie-share**: OK
- **count-the-ducks**: OK
- **english-words**: OK
- **final-letters**: OK
- **first-letter**: OK
- **frog-hops**: OK
- **keyboard-keys**: OK
- **ladybug-spots**: OK (optional count-aloud SVG spots now hit-test at `32 px` on `390×844` and `36 px` on `844×390`, maximized to neighbor spot spacing; main answer buttons are large)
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
- **potion-lab**: Minor — on `390×844` step 4 (`Moko is Thirsty` / `מוקו צמא`), shared `has-more` fade turns off so step 1 (`🧪 Pour` / `🧪 מוזגים`) hard-clips mid-word (`"ur"`, +44 px `en`; `"וזגים"`, +40 px `he`) with no swipe-back fade cue (`potion-lab--en-phone-step4.png`, `potion-lab--he-phone-step4.png`)
- **princess-dress**: OK
- **puzzle-park**: OK
- **rhythm-tap**: OK
- **robot-code**: OK
- **sentence-train**: OK
- **shape-match**: OK
- **sort-baskets**: OK
- **spell-it**: OK
- **star-factory**: Minor — on `390×844` step 4 (`The Whole Factory` / `כל המפעל`), shared `has-more` fade turns off so step 1 (`🧱 Join` +63 px `en`; `🧱 מחברים` +25 px `he`) hides/hard-clips with no swipe-back fade cue (`star-factory--en-phone-step4.png`, `star-factory--he-phone-step4.png`)
- **story-order**: OK
- **stream-crossing**: OK
- **sun-mirror-valley**: Minor — on `390×844` step 4 (`The Whole Valley` / `כל העמק`), shared `has-more` fade turns off so step 1 (`🪞 Mirror` +92 px `en`, plus `💎 Crystal` +12 px; `🪞 מראה` +14 px `he`) hides/hard-clips with no swipe-back fade cue (`sun-mirror-valley--en-phone-step4.png`, `sun-mirror-valley--he-phone-step4.png`)
- **tower-steps**: OK
- **unicorn-rainbow**: OK
- **weather-day**: OK
- **what-next**: OK
- **whispering-woods**: OK
- **wizard-spell**: OK
