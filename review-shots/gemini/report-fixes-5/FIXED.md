# gemini/report-fixes-5 — Remaining items from `games-check-2/REPORT.md`

Note: `origin/main` already contained commits `81b9b70` and `b0a9bb9` addressing most of the 7 games and `scripts/check-woodland-games.mjs`. Re-testing every item against `origin/main` (`b0a9bb9`) found two remaining real layout defects, fixed here:

1. **`star-factory` (`games/star-factory.js`)**
   - On sideways phones with browser bars (`800×310`, `phone-side-bars`), `benchTop` was forced down to `paintedBenchRailY + 6`, clipping the bottom half of every workbench block and cutting off all number badges (+33–38 px past viewport bottom).
   - On `844×390` step 3 (`Split`), the `.has-seams .sf-block-num` badge (`bottom: -14px`) still clipped 1 px past the viewport bottom (`391/390`).
   - Fixed by capping `benchTop` on short landscape viewports so at least 86 px stays above the bottom edge, raising `trackY` slightly when stage height `<= 300 px`, and reserving 18 px bottom clearance when split seams are shown (`12 px` otherwise).
   - Verified: `844×390` badge bottom is now `373–378/390` across all 4 steps; `800×310` badge bottom is now `293–298/310` across all 4 steps, with `✂️` seams clear of the bridge.

2. **`final-letters` (`games/final-letters.js`)**
   - Commit `81b9b70` fixed `.fn-slot.empty` → `.fn-slot.fn-gap`, so 390 px and 1280 px fit cleanly.
   - However, 5-letter words (`לימון`) still overflowed the white `#stage` card by 9 px on both left and right on 360 px upright phones.
   - Added a narrow-phone (`max-width: 420px`) rule scaling `.fn-slot` / `button.fn-slot` (`clamp(48px, 14vw, 64px)`) and tightening `.fn-word` gap to `6px` so 5-letter words sit comfortably inside `#stage` on both 360 px and 390 px phones.

## Already fixed on `origin/main` (`81b9b70` / `b0a9bb9`) — re-verified clean

- **`sun-mirror-valley`, `potion-lab`, `star-factory` (4th step chip on 390 upright):** `has-more` trailing fade mask in `assets/game-host.js` + `assets/styles.css` is active and clearly visible in both Hebrew (RTL) and English (LTR).
- **`letter-hunt` (1280×800 English steps 2–3):** `scrollExtra=0px`, `stageBottom=764/800` across all 3 steps in both languages.
- **`ladybug-spots` (step 2 tap-to-count spots):** transparent `stroke-width: 10` increases real hit-tested tap diameter to 32 px (390 upright) / 36 px (844 sideways), right up to neighbor spot spacing.
- **`number-rods` (step 3 direct-tap top block):** `.nr-stack.mine::before` extends the top hit band by 18 px (45 px upright / 48 px sideways) on top of the full tappable stack and 47 px button.
- **`scripts/check-woodland-games.mjs` (`--stream-crossing`):** updated to `"stone with 1 dot"` / `"stone with N dots"` and passes 3/3 (all 11 sub-checks PASS).

## Checks run

- `node scripts/check-game-media.mjs` — OK (0 broken media refs)
- `node scripts/smoke-games.mjs` — 177/177 passed
- `node scripts/smoke-games.mjs --star-factory` — 3/3 passed
- `node scripts/smoke-games.mjs --stream-crossing` — 3/3 passed (11/11 sub-checks)
- `node scripts/shoot-game.mjs star-factory` — 0 errors, 0 cut-offs, all pictures inspected
- `node scripts/shoot-game.mjs final-letters` — 0 errors, 0 cut-offs, all pictures inspected
