# gemini/report-fixes-8 — Remaining item from `games-check-5/REPORT.md`

Fixed the 1 remaining item listed in `review-shots/games-check-5/REPORT.md` (on `origin/gemini/games-check-5`):

1. **Circuit Lab (`games/circuit-lab.js`) — remove browser-default white/gray `<button>` box around the closed lever switch on Step 4 (`All` / `כל הסדנה`) battery-cell counting rounds (`round.kind === 'cells'`)**
   - Applied the transparent button reset (`appearance: none`, `-webkit-appearance: none`, `border: 0`, `padding: 0`, `background: transparent`, `pointer-events: auto`, `cursor: pointer`, `touch-action: manipulation`, `min-width: 64px`, `min-height: 64px`) to `button.cl-prop` in addition to `.cl-prop.is-interactive`.
   - On `'cells'` rounds, the closed lever switch (`<button class="cl-prop cl-sw-btn">`) now renders transparently on the wooden workbench with its grounded shadow across all sizes and both languages (`he` & `en`), and tapping it triggers the existing gentle battery-wobble hint (`sfxGapSpark`, `wobbleEl(dom.battery)`, `cl-need-more-cells`).
   - Before/after shots:
     - `circuit-lab--before--he-laptop-step4.png` / `circuit-lab--after--he-laptop-step4.png` (`1280×800`, `he`)
     - `circuit-lab--before--en-laptop-step4.png` / `circuit-lab--after--en-laptop-step4.png` (`1280×800`, `en`)
     - `circuit-lab--before--en-phone-step4.png` / `circuit-lab--after--en-phone-step4.png` (`390×844`, `en`)
     - `circuit-lab--before--en-phone-side-bars-step4.png` / `circuit-lab--after--en-phone-side-bars-step4.png` (`800×310`, `en`)

## Checks run

- `node scripts/smoke-games.mjs` — **177/177 passed** (`390px`, `1280px`, `844px`)
- `node scripts/smoke-games.mjs --circuit-lab` — **3/3 passed** (`390px`, `1280px`, `844px`)
- `node scripts/check-game-media.mjs` — **OK** (57 games, 0 broken media refs, 0 files shared by different words)
- `node scripts/check-shell-a11y.mjs` — **18 screens measured, 0 faults** (31 listed, 0 did not open)
- `node scripts/shoot-game.mjs circuit-lab` — **0 errors, 0 cut-offs, 0 scroll** across all 6 sizes × 2 languages × 4 steps (48 shots); plus deterministic `'cells'`-round capture & click-hint verification across all 4 viewports (`rgba(0, 0, 0, 0)`, `border: 0px`, `padding: 0px`, `pointer-events: auto`, `#cl-battery.cl-wobble` triggered on click)
