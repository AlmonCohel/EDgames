# EDgames — Report Layout/Text Fixes, Pass 4 (`gemini/report-fixes-4`)

Final batch of layout/text fixes from `review-shots/games-check/REPORT.md` (on `origin/gemini/games-check`), branched from `origin/main` (`8176269`), covering the last 7 remaining games plus the remaining unfixed `?` button size on `stream-crossing`.
- **8 games fixed in this pass** (layout/tap-target only, no redesign, no new features, no art changes)
- **24 games already fixed on `main`** (10 in `gemini/report-fixes` + 10 in `gemini/report-fixes-2` + 4 in `circuit-lab`, `mouse-moves`, `stream-crossing`, `frog-hops`)
- **10 games fixed in `gemini/report-fixes-3`** (merged to `origin/main` in `35f746a`, untouched here to avoid merge conflicts: `castle-shadows`, `memory-pairs`, `click-catch`, `birthday-candles`, `cookie-share`, `sentence-train`, `rhythm-tap`, `english-words`, `color-lab`, `number-line`)
- **16 games already OK** in `REPORT.md`
- **0 remaining layout/text items** from `REPORT.md` unfixed after this branch is merged (aside from the shared shell note in `REPORT.md`, which is explicitly excluded from per-game fixes)

## Fixed in This Pass (8 Games)

- **what-next**: Added a sideways phone layout (`@media (max-height: 520px) and (orientation: landscape)`) placing the step 3 3×3 board beside the prompt and answer buttons (`zoom=1`, speaker `50×50 px`, answer tiles `64×64 px`, 0 cut-off)
- **piano-pets**: Enforced `min-height: 48px` on `"Hear the tune"` / `"לשמוע את השיר"` and compacted sideways phone vertical spacing and key height (`min-height: 112px`) so all 3 steps fit at `zoom=1` (`"Hear the tune"` `>= 48 px` tall, all 8 piano keys `~92×112 px`, 0 cut-off)
- **make-ten**: Added a 2-column sideways phone layout placing the ten-frame and sum beside the prompt and number choices (`zoom=1`, speaker `50×50 px`, answer tiles `62×62 px`, 0 cut-off)
- **more-or-less**: Compacted sideways phone basket and number sizing (`166 px` / `142 px` baskets, `42 px` target number) so all 3 steps fit at `zoom=1` (speaker `50×50 px`, 0 cut-off)
- **odd-one-out**: Added a 2-column sideways phone layout placing the picture grid (`2×2` for 4 cards, `3×2` for 6 cards) beside the prompt and speaker (`zoom=1`, speaker `50×50 px`, cards `96×96 px`, 0 cut-off)
- **bubble-count**: Compacted sideways phone bubble size (`68×68 px`) and sea container (`max-width: 460px` so 10 bubbles stay in two balanced rows of 5) so all 3 steps fit at `zoom=1` (speaker `50×50 px`, 0 cut-off)
- **abc-big-small**: Compacted sideways phone pond and duck/card sizing while preserving the vertical mother-to-duckling pond layout (`zoom=1`, speaker `50×50 px`, duckling buttons `>= 56×94 px`, 0 cut-off)
- **stream-crossing**: Raised `.sc-info-btn` (`?` parent-note button) from `40×40 px` to `48×48 px` (matching `sun-mirror-valley`, `potion-lab`, `whispering-woods`, and `star-factory`), which was still unfixed on `main` from `REPORT.md`
