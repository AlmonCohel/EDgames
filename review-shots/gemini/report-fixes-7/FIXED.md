# gemini/report-fixes-7 — All 3 items from `games-check-4/REPORT.md`

Fixed every remaining item listed in `review-shots/games-check-4/REPORT.md` (on `origin/gemini/games-check-4`):

1. **Star Factory (`games/star-factory.js`) — keep split scissor buttons (`✂️`) inside the bottom edge on `1460×640` (`wide`, `he` & `en`, step 3 `Split` and split rounds in step 4)**
   - `layoutBenchBlocks()` now checks actual vertical clearance under the bench (`geom.vh - geom.benchTop >= hitH + 56`) before staggering even-cut `.sf-seam-btn` handles below a block, and updates `.is-below` dynamically on resize as well as raising `bottomMargin` to `52` whenever staggered lower seams are active.
   - On `1460×640` (`wide`), all scissor buttons now sit in one clean row above the block with full clearance below the bridge and zero bottom-edge clipping, while taller screens (`390×844`, `1024×768`, `1280×800`) keep their staggered layout intact.
   - Before/after shots: `star-factory--before--he-wide-step3.png` / `star-factory--after--he-wide-step3.png`, `star-factory--before--en-wide-step3.png` / `star-factory--after--en-wide-step3.png`.

2. **Stream Crossing (`games/stream-crossing.js`) — move progress dots pill (`•••`) off Little Bear's face (`en`) and the candle-lit burrow (`he`) on sideways phones (`844×390` & `800×310`)**
   - Added a `@media (max-height: 430px) and (orientation: landscape)` rule that centers `.sc-dots-pill` at the top over the open water (`left: 50%; transform: translateX(-50%)`) and slightly trims top HUD spacing/speaker size (`48px`), leaving Little Bear (LTR) and the candle burrow (RTL) completely clear on all 4 steps while keeping taller viewports unchanged.
   - Before/after shots: `stream-crossing--before--en-phone-side-step1.png` / `stream-crossing--after--en-phone-side-step1.png`, `stream-crossing--before--he-phone-side-step1.png` / `stream-crossing--after--he-phone-side-step1.png`, `stream-crossing--before--en-phone-side-bars-step1.png` / `stream-crossing--after--en-phone-side-bars-step1.png`.

3. **Sun-Mirror Valley (`games/sun-mirror-valley.js`) — prevent vertical cropping of the tower lantern, explorer, watermill wheel, and foreground wildflowers on `800×310` (`phone-side-bars`, `he` & `en`, steps 1–4)**
   - Fixed the `vh` clamp in `applyCamera()` (`Math.max(180, sRect.height)` instead of `300`, which previously overestimated the `260px` stage height by `40px`).
   - Added an `.is-ultrawide` camera mode (`aspect > 2.75`, triggered on `800×310` without changing `390×844`, `1024×768`, `1280×800`, `1460×640`, or `844×390`) that caps vertical scale (`vh * 1.18 / WORLD_H`, `panY = 0.24`) so the full sun-lantern tower roof, mirror, crystal, greenhouse, full watermill wheel, full explorer, and foreground wildflowers stay inside the frame, backed by a softly blurred valley continuation (`.smv-wide-backdrop`) behind feathered side edges so there are no black bars or hard seams.
   - Before/after shots: `sun-mirror-valley--before--he-phone-side-bars-step1.png` / `sun-mirror-valley--after--he-phone-side-bars-step1.png`, `sun-mirror-valley--before--en-phone-side-bars-step4.png` / `sun-mirror-valley--after--en-phone-side-bars-step4.png`.

## Checks run

- `node scripts/smoke-games.mjs` — **177/177 passed** (`390px`, `1280px`, `844px`)
- `node scripts/smoke-games.mjs --star-factory` — **3/3 passed** (`390px`, `1280px`, `844px`)
- `node scripts/smoke-games.mjs --stream-crossing` — **3/3 passed** (all 11 sub-checks passed)
- `node scripts/smoke-games.mjs --sun-mirror-valley` — **3/3 passed** (`390px`, `1280px`, `844px`)
- `node scripts/check-game-media.mjs` — **OK** (57 games, 0 broken media refs, 0 shared files)
- `node scripts/check-shell-a11y.mjs` — **18 screens measured, 0 faults** (31 listed, 0 did not open)
- `node scripts/shoot-game.mjs star-factory stream-crossing sun-mirror-valley` — **0 errors, 0 cut-offs, 0 scroll** across all 6 sizes × 2 languages × 4 steps; before/after pictures inspected and committed here
