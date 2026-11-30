# EDgames — Report Fixes Pass 2 (`gemini/report-fixes-2`)

Continuation of layout/text fixes from `review-shots/games-check/REPORT.md` (on `origin/gemini/games-check`), branched from `origin/main` (`205fbd8`), after the 10 games fixed in `gemini/report-fixes` (`bd16a64`) and the 4 games fixed on separate branches (`circuit-lab`, `mouse-moves`, `stream-crossing`, `frog-hops`).
- **10 games fixed in this pass** (layout/text only, capped at 10 games per instructions)
- **14 games already fixed on `main`** (10 in `gemini/report-fixes` + 4 in `circuit-lab`, `mouse-moves`, `stream-crossing`, `frog-hops`)
- **16 games already OK** in `REPORT.md`
- **17 games remaining** (lower severity; mostly sideways phone speaker button shrinkage under 48 px)

## Fixed in This Pass (10 Games)

- **puzzle-park**: Added a compact 3-column sideways phone layout so the board, reference preview, and piece tray sit side by side without `zoom` shrinkage (`zoom=1`, pieces >= 52×52 px, holes >= 50×50 px, "See again" >= 48×48 px, guide text >= 12.5 px, 0 cut-off)
- **ladybug-spots**: Fixed Hebrew singular grammar on step 1 (`שימו נקודה אחת גם על הכנף השנייה`), sized `.lb-stage` / `.lb-svg` to fit desktop 1280×800 and phone with 0 scroll and no SVG clipping, and added a 2-column sideways phone layout (`zoom=1`, speaker & buttons >= 50 px, hint text >= 13.6 px)
- **unicorn-rainbow**: Reduced `.ur-sky` desktop height formula so bottom colour pots fit cleanly at 1280×800 (0 scroll, 0 cut-off), raised `.ur-plan` label to `0.8rem` (12.8 px), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, pots 58×58 px)
- **arrow-trail**: Raised `.at-key` minimum tap size to `50×50 px` on 390 phone, placed the arrow pad beside the board on desktop (`min-width: 760px`, 0 scroll, 0 cut-off), and added a 2-column sideways phone layout with height-bounded board cells (`zoom=1`, arrow keys 52×52 px, text >= 13.6 px)
- **letter-trace**: Sized `.lt-pad` and `.lt-meter` to viewport height on desktop so the Clear button stays 100% on-screen at 1280×800 (0 scroll, min 48 px height), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, Clear >= 48 px tall, text >= 13.6 px)
- **pizza-shop**: Tightened desktop spacing and `.pz-pizza` height formula so "Serve it!" fits cleanly at 1280×800 in both Hebrew and English (0 scroll, 0 cut-off), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, "Serve it!" >= 48 px tall)
- **castle-builder**: Reduced `.cb-site` desktop height formula so bottom shape buttons stay 100% on-screen at 1280×800 in English and Hebrew (0 scroll, 0 cut-off), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, shape buttons 68×68 px)
- **spell-it**: Widened `.sp-bench` so all 7 step-3 letter tiles fit on one row at 1280×800 (0 scroll), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, letter tiles 52×56 px, H2 >= 18 px)
- **balance-scale**: Compacted `.bs-stage` height and widened desktop `.bs-tray` (0 scroll on 390 phone and 1280×800 desktop), and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, answer tiles 52×52 px, weight text >= 14 px)
- **alefbet-dots**: Computed a tight per-picture SVG `viewBox`, increased visible letter pin radius from `r=8` to `r=12` (with 12 px SVG font, keeping 5+ units clearance between dots), and kept the paper filling full sideways height so every letter dot is >= 48×48 px visually and touchably on phone, sideways phone, and desktop

## Remaining Lower-Severity Games (17 Games, Deferred to Next Pass)

- **castle-shadows**: Speaker 38×38 px sideways, +61 px scroll at 1280×800 English
- **memory-pairs**: Card-size +/- buttons 46×46 px on 390 phone / 33×33 px sideways, +41 px scroll at 1280×800
- **click-catch**: Moving target 45×45 px on 390 phone step 3 and 34×34 px sideways
- **birthday-candles**: Sideways phone shrinks "Done" to 61×29 px, speaker to 32×32 px, hint to 9.1 px
- **cookie-share**: Sideways phone shrinks cookies to 31×31 px, speaker to 40×40 px, hint to 9.9 px
- **sentence-train**: Sideways phone shrinks word cards to 29×32 px and speaker to 34–37 px
- **rhythm-tap**: Sideways phone shrinks "Hear the beat" to 34 px tall
- **english-words**: Sideways phone shrinks speaker to 37×37 px
- **color-lab**: Sideways phone shrinks speaker to 38×38 px
- **number-line**: Sideways phone shrinks speaker and jump buttons to 39–40 px
- **what-next**: Sideways phone shrinks speaker to 40×40 px
- **piano-pets**: Sideways phone shrinks "Hear the song" to 40.5 px tall
- **make-ten**: Sideways phone shrinks speaker to 42×42 px
- **more-or-less**: Sideways phone shrinks speaker to 42×42 px
- **odd-one-out**: Sideways phone shrinks speaker to 43×43 px
- **bubble-count**: Sideways phone shrinks speaker to 44×44 px
- **abc-big-small**: Sideways phone shrinks speaker to 46×46 px
