# gemini/report-fixes-6 — Remaining items from `games-check-3/REPORT.md`

Fixed every remaining item listed in `review-shots/games-check-3/REPORT.md` (on `origin/gemini/games-check-3`):

1. **Bidirectional step-chip fade on upright phones (`assets/game-host.js`, `assets/styles.css`) — fixes `sun-mirror-valley`, `star-factory`, `potion-lab` (and stale font-load fade on `circuit-lab` HE step 1)**
   - `markChipsMore()` now toggles both `.has-prev` (`Math.abs(scrollLeft) > 2`) and `.has-more` (`scrollWidth - clientWidth - Math.abs(scrollLeft) > 2`), and re-runs on `document.fonts?.ready` so the fade state reflects final font widths.
   - `assets/styles.css` adds matching 44 px leading-edge fade masks for `.has-prev` (LTR left / RTL right) and a symmetric two-sided mask when both `.has-prev.has-more` are active mid-scroll.
   - Verified on `390×844` in both `he` and `en`:
     - Steps 1–3 fade the trailing edge (`.has-more`).
     - Step 4 fades the leading edge (`.has-prev`) on `sun-mirror-valley`, `star-factory`, and `potion-lab` with no hard-clipped leading chips.
     - Mid-scroll fades both edges (`.has-prev.has-more`).
     - `circuit-lab` (which fits once fonts load) clears both classes (`mask-image: none`) on all 4 steps in both `he` and `en`.

2. **Circuit Lab off-post drag test vector (`scripts/check-circuit-lab.mjs`)**
   - Updated the off-post drag drop target to pick whichever clamped candidate offset around the plug is farthest from the target ring center, avoiding accidental drops inside the game's 88 px snap radius at both `390×844` and `844×390`.
   - `node scripts/smoke-games.mjs --circuit-lab` now passes 3/3 (`390px`, `1280px`, `844px`).

## Checks run

- `node scripts/check-game-media.mjs` — OK (57 games, 0 broken media refs)
- `node scripts/check-shell-a11y.mjs` — 18 screens measured, 0 faults (31 listed)
- `node scripts/smoke-games.mjs` — 177/177 passed
- `node scripts/smoke-games.mjs --circuit-lab` — 3/3 passed (`390px`, `1280px`, `844px`)
- `node scripts/shoot-game.mjs sun-mirror-valley star-factory potion-lab` — 0 errors, 0 cut-offs, 0 scroll across all 6 sizes × 2 languages × 4 steps; before/after phone step-4 pictures inspected and committed here
