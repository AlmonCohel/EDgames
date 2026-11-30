# EDgames — Report Layout/Text Fixes, Pass 3 (`gemini/report-fixes-3`)

Continuation of layout/text fixes from `review-shots/games-check/REPORT.md` (on `origin/gemini/games-check`), branched from `origin/main` (`8176269`), after the 10 games fixed in `gemini/report-fixes` (`bd16a64`), the 10 games fixed in `gemini/report-fixes-2` (`8176269`), and the 4 games fixed on separate branches (`circuit-lab`, `mouse-moves`, `stream-crossing`, `frog-hops`).
- **10 games fixed in this pass** (layout/text only, capped at 10 games per instructions)
- **24 games already fixed on `main`** (10 in `gemini/report-fixes` + 10 in `gemini/report-fixes-2` + 4 in `circuit-lab`, `mouse-moves`, `stream-crossing`, `frog-hops`)
- **16 games already OK** in `REPORT.md`
- **7 games remaining** (lower severity; sideways phone speaker or "Hear the song" button shrinkage under 48 px)

## Fixed in This Pass (10 Games)

- **castle-shadows**: Tightened `.csh` spacing and `.cs-mirror` desktop height formula so both English and Hebrew fit cleanly with 0 scroll at 1280×800 and 390×844 (0 cut-off), and added a horizontal sideways phone layout placing the shelf next to the magic mirror (`zoom=1`, speaker 50×50 px, option cards 78×78 px)
- **memory-pairs**: Raised card-size `−` / `+` buttons (`.mp-size .chip`) to `min-width: 48px; min-height: 48px`, adjusted `fit()` bottom clearance so 1280×800 desktop has 0 scroll across all 3 sets, and added a 2-column sideways phone layout with card sizing recomputed for the side-by-side width (`zoom=1`, `−`/`+` 48×48 px, cards >= 48 px, hint >= 13.6 px)
- **click-catch**: Gave `.cc-thing` `min-width: 52px; min-height: 52px` so step 3 bubbles stay >= 52×52 px on 390 phone and all screens, height-bounded `.cc-field` on desktop (0 scroll in English and Hebrew), and added a 2-column sideways phone layout (`zoom=1`, targets >= 52×52 px)
- **birthday-candles**: Tightened `.bc` vertical spacing and `.bc-stage` desktop formula (0 scroll at 1280×800), enforced `min-height: 48px` on the "Done!" button, and added a 2-column sideways phone layout (`zoom=1`, speaker 50×50 px, "Done!" >= 48 px tall, hint 13.6 px)
- **cookie-share**: Raised `.cs-cookie` tap targets to `48×48 px` on both the baking tray and plates (0 small buttons on 390 phone), and added a 2-column sideways phone layout placing the prompt beside the picnic table (`zoom=1`, speaker 50×50 px, cookies 48×48 px, hint 13.6 px)
- **sentence-train**: Set `.st-card` to `min-width: 54px; min-height: 50px` so short words (`"I"`, `"a"`, `"in"`) stay >= 52×48 px everywhere, widened `.st-pool` and tightened spacing so step 3 has 0 scroll at 1280×800, and added a compact sideways phone grid placing the picture beside the prompt above single-row train and word rows (`zoom=1`, speaker 50×50 px, all word cards >= 52×48 px)
- **rhythm-tap**: Set `min-height: 48px` on "Hear the beat" and mic chip, and added a 2-column sideways phone layout placing the drum beside the prompt and button (`zoom=1`, "Hear the beat" >= 48 px tall, hint 14.4 px)
- **english-words**: Added a 2-column sideways phone layout placing the 2×2 picture grid beside the prompt and speaker (`zoom=1`, speaker 50×50 px, picture cards 112×112 px)
- **color-lab**: Added a 2-column sideways phone layout placing the target splat and flask beside the prompt and paint pots (`zoom=1`, speaker 50×50 px, paint pots 66×74 px, colour label 14.4 px)
- **number-line**: Added a compact sideways phone layout (`zoom=1`, speaker 50×50 px, Undo / Hop / "I'm here!" buttons >= 50 px tall, step 4 answer tiles 60×56 px) while preserving all existing Hebrew/English strings and RTL/LTR directionality

## Remaining Lower-Severity Games (7 Games, Deferred to Next Pass)

- **what-next**: Sideways phone shrinks speaker to 40×40 px
- **piano-pets**: Sideways phone shrinks "Hear the song" to 40.5 px tall
- **make-ten**: Sideways phone shrinks speaker to 42×42 px
- **more-or-less**: Sideways phone shrinks speaker to 42×42 px
- **odd-one-out**: Sideways phone shrinks speaker to 43×43 px
- **bubble-count**: Sideways phone shrinks speaker to 44×44 px
- **abc-big-small**: Sideways phone shrinks speaker to 46×46 px
