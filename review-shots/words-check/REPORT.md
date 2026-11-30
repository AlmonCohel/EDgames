# EDgames Words & Text Check

Read-only audit of every on-screen and spoken text across all 57 games (`games/*.js`), shared UI strings (`assets/i18n.js`), spoken voice lines (`assets/voice-lines.js`), and catalog titles/blurbs (`assets/catalog.js`) in Hebrew and English, checked against `origin/main` for children aged 4–8 (and 3–5 where targeted).

Format for every entry: **`the text now` -> `your suggested text` -> `why`**.

---

## Worst Ten

1. **`games/circuit-lab.js:22-109` & `assets/voice-lines.js:260-263, 368-371` (Adult jargon for ages 4–8)**
   `Turn or tap the bakelite voltage dial` / `Edison Filament & Photometer` / `braided cloth cable onto its brass binding post` / `porcelain & brass knife switches` / `Polarity Reverser` / `Grand Contraption` (HE: `נורת להט אדיסון ומד אור` / `עמוד ההברגה מנחושת` / `כבל הארקה שחור שלילי` / `חיבור טורי` / `חיבור מקבילי`) -> `Turn or tap the black power dial` / `Light Bulb` / `wire onto the gold pin` / `metal switches` / `Direction switch` / `Big Machine` (HE: `הנורה` / `כפתור החיבור` / `כבל שחור` / `שני מפסקים יחד` / `מסלול עוקף`) -> Filled with dense electrical-engineering and historical jargon that 4–8 year olds cannot read or understand (`הארקה` is also technically wrong for a DC negative cable).

2. **`games/circuit-lab.js:28, 32-33, 42, 62, 2034-2078` (English left inside Hebrew UI & canvas)**
   `SW1: פתוח ○` / `SW2: סגור ✓` / `בורר המסילה (A / B)` (canvas `A`, `B`, `AB`) / `ספק כוח מעבדתי · DC` / `מד מתח (VOLTS)` -> `מפסק 1: פתוח ○` / `מפסק 2: סגור ✓` / `מחליף מסילה (1 / 2)` (with `1` and `2` drawn on the two machines) / `ספק חשמל` / `מד מתח` -> Untranslated English labels (`SW1`, `SW2`, `A/B/AB`, `DC`, `VOLTS`) appear directly inside the Hebrew game screen and canvas, and neither machine panel displays an `A` or `B` label for the child to match.

3. **`assets/catalog.js:47` & `games/whispering-woods.js:1` (Wrong Hebrew word in title of Cartridge #01)**
   `פנס היער הלוחץ` -> `פנס היער הלוחש` -> Typo (`ץ` instead of `ש`) turns "The Whispering Woods" into "The Pressing / Stressful Woods", contradicting English `The Lantern in the Whispering Woods`.

4. **`games/number-line.js:113-117` (Spoken instruction drops the target number and asks for an unreachable value)**
   `from = between(0, 12); hops = between(3, 9)` producing `from + hops = 21` on a `0–20` line -> cap `from` at `20 - hops` (`between(0, 20 - hops)`) -> When `from = 12` and `hops = 9`, `numKey(21)` returns `null` and is dropped, so the voice says `"הצפרדע במספר שתים עשרה, והיא רוצה להגיע למספר. כמה קפיצות צריך?"` / `"The frog is on number twelve, and wants to reach number. How many hops does it need?"` without the target number, and `21` does not exist on the line.

5. **`games/first-letter.js:58` (Wrong Hebrew gender & number agreement on 35 of 47 words)**
   `` `נכון! ${word} מתחילה ב־${letter}` `` (renders e.g. `נכון! כלב מתחילה ב־כ`, `נכון! ענבים מתחילה ב־ע`) -> `` `נכון! המילה ${word} מתחילה ב־${letter}` `` -> 35 of the 47 Hebrew words in `WORDS.he` are masculine singular or plural, clashing with feminine singular `מתחילה`. Adding `המילה` fixes every word.

6. **`games/star-factory.js:65, 72, 75-76`, `assets/catalog.js:121` & `assets/voice-lines.js:326-330` (Wrong/confusing Hebrew verb vs gameplay)**
   `חצו את הקובייה כדי לבנות גשר באורך ${n}!` / `חוצים` / `חֲצוּ אֶת הַקֻּבִּיָּה...` -> `חתכו את הקובייה כדי לבנות גשר באורך ${n}!` / `חותכים` / `חִתְכוּ אֶת הַקֻּבִּיָּה...` -> In Hebrew, `לחצות` means either "to cross" (confusing for 4–8 year olds right next to `גשר` = bridge) or "to bisect into equal halves", whereas rounds split blocks into unequal pieces (e.g. `7 -> 3 + 4`, `9 -> 7 + 2`) using scissors (`✂️`).

7. **`games/mini-sudoku.js:31, 35` & `assets/voice-lines.js:232-235, 339-341` (Instruction mentions non-existent boxes in 3×3 + wrong Hebrew nikud)**
   `בכל שורה, עמודה ותיבה - כל תמונה פעם אחת` / `In every row, column and box - each picture once` (plus spoken `חִפְשׂוּ` and `לַחוּקִים`) -> use a box-free line when `set.box === null` (`בכל שורה ועמודה - כל תמונה פעם אחת` / `In every row and column - each picture once`), and fix spoken nikud to `חַפְּשׂוּ` and `לַחֻקִּים` -> The 3×3 beginner set has no boxes at all, and `חִפְשׂוּ` has wrong nikud ("chifsu" instead of imperative "chapsu") that causes Hebrew TTS mispronunciation.

8. **`games/balance-scale.js:150` & `assets/voice-lines.js:231` (Wrong Hebrew nikud changes imperative to past tense)**
   `מָצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם` -> `מִצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם` -> Kamatz on `מָצְאוּ` turns "Find!" into past-tense "They found", so Hebrew TTS speaks *"matz'u..."* on rounds 2–5 instead of matching English `Find the number that balances the scale`.

9. **`games/rhythm-tap.js:53, 68` (Broken/unintended Hebrew phrasing)**
   `מחאתם את כל הקצבים!` and `מקשיבים לקצב ומוחאים אותו בחזרה` -> `חזרתם על כל המקצבים!` and `מקשיבים לקצב וחוזרים עליו` -> `מחאתם` without `כפיים` reads as "you protested", unvocalized `קצבים` reads as "butchers" (instead of `מקצבים`), and `מוחאים אותו בחזרה` is a literal English calque ("clap it back").

10. **`games/cookie-share.js:29, 38` (Singular/plural bug in both Hebrew and English for ages 3–5)**
    `` `${n} עוגיות לכל חבר!` `` / `` `${n} cookies for each friend!` `` -> `עוגייה אחת לכל חבר!` / `1 cookie for each friend!` when `n === 1` -> `makeProblem()` generates `per = 1` (line 166), displaying ungrammatical `1 עוגיות לכל חבר!` and `1 cookies for each friend!` right on screen for 3–5 year olds.

---

## Shared UI (`assets/i18n.js`)

- **`assets/i18n.js:82` [Mixed language]** `ED-DECK · קונסולת משחקים` -> `קונסולת משחקים` (or `אד-דק · קונסולת משחקים`) -> English `ED-DECK` is left inside the Hebrew top bar seen by every child.
- **`assets/i18n.js:53-56` [Wrong Hebrew singular/plural]** `results.lineOne: '{count} משחקים{fit} · {ready} מוכנים לשחק'` and `results.fitOne: ' מתאימים'` -> `results.lineOne: 'משחק אחד{fit} · {ready} מוכן לשחק'` and `results.fitOne: ' מתאים'` -> When 1 game matches, Hebrew renders `1 משחקים מתאימים · 1 מוכנים לשחק` (English handles singular properly on lines 248, 250).
- **`assets/i18n.js:86, 280` [Age vocab + singular/plural]** `{count} קלטות` / `{count} cartridges` -> `{count} משחקים` / `{count} games` (with singular `משחק אחד` / `1 game`) -> Most 4–8 year olds today do not know what "cartridges" / `קלטות` are, and `count === 1` produces `1 קלטות` / `1 cartridges`.
- **`assets/i18n.js:76` [Wrong Hebrew grammar]** `לגילאי 4–8` -> `לגילי 4–8` -> Standard Hebrew construct plural of `גיל` is `גילי`, not `גילאי`.
- **`assets/i18n.js:123` [Clumsy/broken Hebrew]** `תשובה לא נכונה פשוט מנסים שוב, בלי ניקוד ובלי מפסידים.` -> `טעיתם? פשוט מנסים שוב, בלי ניקוד ובלי מפסידים.` (or `על תשובה לא נכונה פשוט מנסים שוב...`) -> Missing preposition makes the opening clause ungrammatical.
- **`assets/i18n.js:106-107, 300-301` [Age vocab]** `👑 מהדורת נסיכות` / `👑 Princess Edition` and `🕷️ מהדורת ספיידרמן` / `🕷️ Spider-Man Edition` -> `👑 עיצוב נסיכות` / `👑 Princess Look` and `🕷️ עיצוב ספיידרמן` / `🕷️ Spider-Man Look` -> `מהדורה` / `Edition` is adult publishing/retail vocabulary in a kid-facing top-bar badge.
- **`assets/i18n.js:31` vs `228` [HE/EN meaning difference]** HE `איזה משחק מחפשים?` ("Which game are you looking for?") vs EN `Which game shall we play?` -> EN `Which game are you looking for?` (or align both to `איזה משחק נשחק?` / `Which game shall we play?`) -> The two languages ask different questions in the search box.
- **`assets/i18n.js:97, 101` vs `291, 295` [HE/EN meaning difference + adult vocab]** HE `כהה, מקצועי ונקי` vs EN `Sleek, dark & focused`, and HE `קורי עכביש וגיבורי־על` vs EN `Webs & comic action` -> align meanings with simpler kid-friendly words, e.g. HE `כהה ונקי` / EN `Dark and clean`, and HE `קורי עכביש וגיבורי־על` / EN `Webs and superheroes` -> The subtitles mean different things in Hebrew vs English, and `מקצועי` / `Sleek` / `focused` are adult terms.
- **`assets/i18n.js:252` [Clumsy English]** `We found no game like that` -> `We didn't find a game like that` -> Literal translation of Hebrew `לא מצאנו משחק כזה`; sounds stiff for young kids.
- **`assets/i18n.js:20, 22` vs `217, 219` [HE/EN difference — note]** HE `הגנון של עלמון` ("Almon's Preschool") vs EN `EDgames` -> Keep if intentional branding, or align if the English side should also reflect the playful brand name.

---

## Per-Game Audit (All 57 Games)

### 1. `games/abc-big-small.js` (Ages 4–7)
No issues found. Checked set labels, `TEXT.he`/`TEXT.en`, `aria-label`s, catalog blurb, click mechanics, and all voice lines (`bigsmall-ask`, `letter-a..z`, `praise-*`, `step-done`).

### 2. `games/abc-caterpillar.js` (Ages 4–7)
- **`games/abc-caterpillar.js:22-23, 65-67, 81` & `assets/voice-lines.js:96, 184` [Instruction vs gameplay]** `איזו אות חסרה בזחל?` / `Which letter is missing from the caterpillar?` -> For the `two` set (`gaps: 2`), prompt `איזו אות חסרה קודם בזחל?` / `Which missing letter comes first?` (and highlight the active gap) -> Both empty segments look identical, yet the code only accepts the leftmost gap first (`want = () => run[gapAt[filled]]`), while the prompt asks in singular.
- **`assets/catalog.js:538` [Instruction vs gameplay / HE–EN diff]** `לזחל חסרה אות באמצע. איזו אות באנגלית באה שם?` -> `לזחל חסרה אות. איזו אות באנגלית באה שם?` -> `באמצע` ("in the middle") is not in the English blurb and contradicts line 65 (`slice(1)`), where the gap can be the very last segment.

### 3. `games/alefbet-dots.js` (Ages 4–7)
- **`games/alefbet-dots.js:156` & `assets/voice-lines.js:92-93` [Wrong Hebrew gender]** `'dots-wow': 'וָאוּ! יָצָא'` + `'pic-boat': 'סִירָה'` -> add feminine `'dots-wow-f': 'וָאוּ! יָצְאָה'` for `boat` (or neutral `'וָאוּ! תִּרְאוּ —'`) -> `סִירָה` is feminine, so completing the boat in the first set speaks ungrammatical `וָאוּ! יָצָא סִירָה`.

### 4. `games/animal-sounds.js` (Ages 3–5)
- **`games/animal-sounds.js:72` [Wrong Hebrew spelling]** `says: { he: 'צִיוּ צִיוּ', en: 'Tweet' }` -> `says: { he: 'צִיץ צִיץ', en: 'Tweet' }` (or `'צִיוּץ צִיוּץ'`) -> Missing the final `ץ`; in Hebrew a bird chirps `צִיץ צִיץ` / `צִיוּץ`, not `צִיוּ`.
- **`games/animal-sounds.js:61` [Wrong Hebrew spelling/nikud]** `says: { he: 'מִיאָאוּ', en: 'Meow' }` -> `says: { he: 'מִיָּאוּ', en: 'Meow' }` (or `'מִיאוּ'`) -> Misspelled with double alef (`אא`) and kamatz on the first alef.
- **`games/animal-sounds.js:80` (and `:47`) [Wrong Hebrew nikud]** `says: { he: 'קְוָואק', en: 'Ribbit' }` (and `גַע גַע`) -> `says: { he: 'קְוָאק', en: 'Ribbit' }` (and `גַּע גַּע`) -> Double `ו` mixes ktiv male with nikud; `גַע` is missing its dagesh.
- **`games/animal-sounds.js:123` [Clumsy Hebrew]** `לא זאת החיה. שומעים עוד פעם?` -> `לא החיה הזאת. שומעים עוד פעם?` (or `זאת לא החיה. שומעים עוד פעם?`) -> Unnatural Hebrew word order for ages 3–5.
- **`games/animal-sounds.js:137` [Hard word for ages 3–5]** `This device has no sound — the call is written under the speaker.` -> `This device has no sound — the sound is written under the speaker.` -> "the call" is literary/unfamiliar for 3–5 year olds (Hebrew line 124 uses plain `הקול`).

### 5. `games/arrow-trail.js` (Ages 4–7)
- **`games/arrow-trail.js:38, 52` [Instruction vs gameplay]** `לוחצים על מקשי החצים במקלדת` / `Press the arrow keys on the keyboard` -> `לוחצים על החצים במקלדת או על המסך` / `Press the arrow keys on the keyboard or on the screen` -> The game renders an interactive on-screen arrow pad (`.at-pad`, lines 290–315) and lights it up for hints, yet the instruction only mentions the physical keyboard.
- **`games/arrow-trail.js:44` [Clumsy Hebrew / HE–EN diff]** `הגעתם הביתה בכל הדרכים!` -> `הגעתם הביתה בכל השלבים!` (or `מצאתם את הדרך הביתה בכל פעם!`) -> In Hebrew, `בכל הדרכים` idiomatically means "by all means", differing from English `You found your way home every time!`.

### 6. `games/balance-scale.js` (Ages 6–8)
- **`games/balance-scale.js:150` & `assets/voice-lines.js:231` [Wrong Hebrew nikud / HE–EN diff]** `מָצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם` -> `מִצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם` -> `מָצְאוּ` (kamatz) is past tense ("they found") instead of imperative `מִצְאוּ` ("find!"), causing Hebrew TTS to speak *"matz'u"* on rounds 2–5.

### 7. `games/birthday-candles.js` (Ages 3–5)
- **`games/birthday-candles.js:25, 27, 35, 37, 154, 159` & `assets/voice-lines.js:51, 53, 149, 151` [Singular/plural bug]** `צריך עוד נרות!` / `We need more candles!` and `מכבים את הנרות — לוחצים על כל להבה` / `Blow out the candles — tap every flame` -> Add singular forms when `want === 1` (`צריך לשים נר!` / `Put a candle on the cake!` and `מכבים את הנר — לוחצים על הנר` / `Blow out the candle — tap the candle`) -> `want === 1` appears in every run of the first set (`Up to 3`), so both feedback and blow-out instructions incorrectly use plural `נרות` / `candles`.
- **`games/birthday-candles.js:27, 37` & `assets/voice-lines.js:53, 151` [Hard word for ages 3–5 + mechanic]** `לוחצים על כל להבה` / `tap every flame` -> `לוחצים על כל נר` / `tap each candle` -> `להבה` / `flame` is unfamiliar to some 3-year-olds, and tapping anywhere on the candle button blows it out (lines 125, 139–140).

### 8. `games/bubble-count.js` (Ages 3–6)
No issues found. Checked set labels, `TEXT.he`/`TEXT.en`, hints, `aria-label`s, click mechanics, catalog blurb, and voice lines (`bubbles-ask`, `bubbles-back`, `num-1..10`, `praise-*`, `step-done`).

### 9. `games/build-a-word.js` (Ages 6–8)
No issues found. Checked all 35 Hebrew words, 33 English words, set labels, prompts, feedback, `aria-label`s, end screen, catalog blurb, and tap-in-order mechanics (no voice lines).

### 10. `games/castle-builder.js` (Ages 4–7)
No issues found. Checked set labels, 5 shape names and `aria-label`s, `TEXT.he`/`TEXT.en`, catalog blurb, tap mechanics, and voice lines (`build-ask`, `build-done`, `shape-*`, `step-done`).

### 11. `games/castle-shadows.js` (Ages 3–6)
- **`games/castle-shadows.js:86` [Mixed language]** `aria-label="${k}"` -> localized item names (`כתר`/`crown`, `יהלום`/`jewel`, etc.) matching `assets/voice-lines.js:78-82, 165-169` -> Choice buttons use raw English internal keys (`crown`, `princess`, `pumpkin`, `gem`) as `aria-label` in Hebrew mode (and `gem` instead of `jewel` in English).
- **`games/castle-shadows.js:24` [Clumsy Hebrew]** `label: { he: 'יותר לבחור', en: 'More to choose' }` -> `label: { he: 'יותר אפשרויות', en: 'More to choose' }` -> Literal translation of English `"More to choose"`; reads unnaturally as a Hebrew button label.

### 12. `games/circuit-lab.js` (Ages 4–8)
- **`games/circuit-lab.js:22-35, 39, 47-49, 60-62, 69-82, 94-96, 107-109` & `assets/voice-lines.js:260-263, 368-371` [Hard words for ages 4–8]** EN `bakelite voltage dial`, `Edison Filament & Photometer`, `braided cloth cable onto its brass binding post`, `porcelain & brass knife switches`, `Track Diverter`, `Polarity Reverser`, `Series Logic`, `Parallel Logic (Bypass branch)`, `Grand Contraption`, `Engage!`, `Copper Electromagnet Hoist`; HE `נורת להט אדיסון ומד אור`, `עמוד ההברגה מנחושת`, `כבל הארקה שחור שלילי`, `בורר המסילה`, `לנתב את הזרם`, `ספק כוח מעבדתי`, `חיבור טורי`, `חיבור מקבילי (מסלול עוקף)`, `מנוף אלקטרומגנט` -> replace with kid-level words: EN `black power dial`, `Light Bulb`, `wire onto the gold pin`, `metal switches`, `path switch`, `direction switch`, `Two switches together`, `Side path`, `Big Machine`, `Go!`, `Magnet Crane`; HE `הנורה`, `כפתור החיבור`, `כבל שחור`, `מחליף מסילה`, `לשלוח את החשמל`, `ספק חשמל`, `שני מפסקים יחד`, `מסלול עוקף`, `מנוף מגנט` -> Far too technical for 4–8 year olds (and `הארקה` is technically wrong for a DC negative cable).
- **`games/circuit-lab.js:28, 32-33, 42, 62, 2034-2078` [Mixed language]** Canvas switches `SW1` / `SW2` (rendering `SW1: פתוח ○`), diverter `A` / `B` / `AB`, `ספק כוח מעבדתי · DC`, `מד מתח (VOLTS)` -> localize to `מפסק 1` / `מפסק 2`, `1` / `2` / `1+2` (or `א` / `ב` / `א+ב`), `ספק חשמל`, `מד מתח` -> Untranslated English strings inside Hebrew UI and canvas; 4–6 year old Hebrew kids cannot read `SW1` or `A/B/AB`.
- **`games/circuit-lab.js:28, 42, 75, 89, 203-208, 236-241, 2078` [Instruction vs gameplay]** `לחצו על בורר המסילה (A / B) כדי לנתב את הזרם אל המכונה הנכונה` / `Tap the brass Track Diverter (A / B) to route electricity to the right apparatus` -> include `AB` / both machines when `targetDiverter === 'AB'`, and label the two machines on canvas -> In `machine` round 4 (`targetDiverter: 'AB'`), the child must select `AB` to power BOTH machines, and neither machine panel displays an `A` or `B` label on canvas.
- **`games/circuit-lab.js:22, 27, 69, 74, 120-125, 139-143` & `assets/voice-lines.js:260, 368` [Instruction vs gameplay]** `חברו את המעגל, סגרו את המפסק...` / `Clamp the cables, close the switch...` and plural `מפסקי הנחושת` / `knife switches` -> match the instruction to what is actually open/disconnected, and use singular when only 1 switch is on screen -> In `spark` round 4 (`startSwitches: [true, true]`), the switch starts closed, so following "close the switch" opens and breaks the circuit; 13 of 20 rounds only have 1 switch.
- **`games/circuit-lab.js:22-25, 30, 34, 44-45, 50-59, 63, 69-72, 97-106` & `assets/voice-lines.js:263, 371` [Wrong/clumsy Hebrew & English]**
  - `מזח קרוב מזרח (+3V)` / `מצוף אמצעי מזרח (+6V)` -> `המזח המזרחי הקרוב` / `המצוף המזרחי האמצעי` -> Clumsy noun-stacking and missing `ה` after `אל`, inconsistent with `פעמון הנמל המזרחי`.
  - Composed prompts repeat voltage with nested parentheses (`כוונו מתח 6V כדי להדליק את נורת האדיסון (אור קריאה (6V))`) and inject raw arrow button labels (`בכיוון + מזרח →`, `Run the wind motor + EAST → at 6V`) -> strip `(6V)` from target names, use plain direction words (`מזרחה`/`east`), and add `ל-` (`כוונו ל-${v}V`).
  - `ווסת` -> `וסת` -> Initial vav is not doubled in Hebrew spelling.
  - `הפעל!` / `חבר כבל` -> `הפעילו!` / `חברו כבל` -> Masculine singular breaks the plural gender-neutral voice used everywhere else in the game.
  - `assets/voice-lines.js:263, 371`: `חַבְּרוּ אֶת כָּל הַמַּעְגָּל, הַמַּפְסְקִים וְהַמֶּתַח` / `wire the circuit, switches, and voltage` -> `חַבְּרוּ אֶת הַמַּעְגָּל, סִגְרוּ אֶת הַמַּפְסְקִים וְכַוְּנוּ אֶת הַמֶּתַח` / `connect the circuit, close the switches, and set the voltage` -> You cannot "wire/connect" voltage.
- **`games/circuit-lab.js:59, 106, 1569` [Instruction vs visual]** `cargoNames: { 3: 'ארגז כלים קל' / 'Light Steel Toolbox', 6: 'תיבת גלגלי שיניים' / 'Brass Gear Crate', 9: 'עוגן פלדה כבד' / 'Heavy Ship Anchor' }` vs canvas always drawing `⚓ ${targetVolt}V` -> draw matching icons (`🧰`, `⚙️`, `⚓`) or name all three as anchors -> Canvas shows an anchor even when text says toolbox or gear crate.
- **`games/circuit-lab.js:22, 69` & `assets/voice-lines.js:261, 369` [HE/EN & spoken diff]** EN `heat the Edison bulb` vs HE `להדליק את נורת האדיסון` (and EN voice `light the Edison bulb`) -> `light the bulb`; and `cl-motor` always says `לַמַּצּוֹף` / `target buoy` even on Pier (`±3V`) and Harbor Bell (`±9V`) rounds -> `to the target` / `אל המטרה`.
- **`games/circuit-lab.js:45, 92, 1795-1799` [Instruction vs gameplay]** `⚡ מעגל יציב — הפעל!` / `⚡ Circuit Stable — Engage!` -> `הצלחתם! ממשיכים →` / `Done! Next →` -> The round auto-completes in ~0.88s while the machine is already running, before a child can tap "Engage!".

### 13. `games/click-catch.js` (Ages 5–8)
- **`games/click-catch.js:66, 317` [Singular/plural bug]** `Slowing them down a little` -> `Slowing down a little` (or singular when `things.length === 1`) -> Rounds 1–3 of Set 1 and round 1 of Set 2 only have 1 target on screen, yet the hint says `"them"`.
- **`games/click-catch.js:57` [Hebrew gender agreement]** `תפסתם את כולם!` -> `תפסתם הכול!` (or feminine `תפסתם את כולן!` for Sets 1 and 3) -> Uses masculine `כולם` for feminine `חיפושיות` (Set 1) and `בועות` (Set 3).
- **`games/click-catch.js:304` [Singular/plural bug]** `hint(text.aim(count === 1 ? oneName : manyName))` -> check remaining `things.length === 1` -> When only 1 target remains in a multi-target round, clicking empty grass still says plural `אל החיפושיות` / `onto the ladybirds`.

### 14. `games/color-lab.js` (Ages 4–7)
No issues found. Checked all 12 paint names, set labels, prompts, `aria-label`s, catalog blurb, tap-to-mix mechanics, and voice lines (`lab-ask`, `lab-oops`, `color-*`, `praise-*`, `step-done`).

### 15. `games/color-pop.js` (Ages 3–5)
- **`games/color-pop.js:17, 51` [Wrong Hebrew spelling]** `מצאו את הבלון הורוד` (`ask` concatenates `ה` + `ורוד`) -> `מצאו את הבלון הוורוד` -> In standard unvocalized Hebrew (כתיב מלא), `ורוד` doubles the `ו` after `ה` (`הוורוד`); `הורוד` is misspelled and visually clashes with `הוורד` ("the rose").

### 16. `games/cookie-share.js` (Ages 3–5)
- **`games/cookie-share.js:29` [Wrong Hebrew singular/plural]** `` `${n} עוגיות לכל חבר!` `` -> `עוגייה אחת לכל חבר!` when `n === 1` -> `makeProblem()` generates `per = 1` (line 166), displaying `1 עוגיות לכל חבר!`.
- **`games/cookie-share.js:38` [Wrong English singular/plural]** `` `${n} cookies for each friend!` `` -> `1 cookie for each friend!` when `n === 1` -> Displays `1 cookies for each friend!` when `per === 1`.
- **`games/cookie-share.js:28` [Clumsy Hebrew]** `לצלחת אחת יש יותר! העבירו עוגייה לחבר שיש לו פחות` -> `בצלחת אחת יש יותר! העבירו עוגייה לחבר שיש לו פחות` -> Literal calque of `"One plate has more!"`; in natural Hebrew cookies are *on* a plate (`בצלחת`), not owned by it (`לצלחת`).
- **`assets/voice-lines.js:242` [Inconsistent Hebrew nikud/spelling]** `כַּמָּה עֻגִיּוֹת קִבֵּל כָּל חָבֵר?` -> `כַּמָּה עוּגִיּוֹת קִבֵּל כָּל חָבֵר?` -> Drops the root `ו` (from `עוּגָה`) and conflicts with `הָעוּגִיּוֹת` two lines above (line 240).

### 17. `games/count-the-ducks.js` (Ages 3–5)
No issues found. Checked all 3 set labels, `TEXT.he`/`TEXT.en`, `aria-label`s, end screen, catalog blurb, and tap-to-count mechanics (no voice lines).

### 18. `games/english-words.js` (Ages 4–8)
- **`games/english-words.js:69-70` [Instruction vs gameplay in quiet mode]** `מקשיבים ומוצאים את התמונה` / `Listen and find the picture` when `quiet` is true -> `קוראים ומוצאים את התמונה` / `Read and find the picture` when `quiet` is true -> In quiet/muted mode no audio plays and the written English word is shown up front, contradicting the instruction to listen.

### 19. `games/final-letters.js` (Ages 6–8)
- **`games/final-letters.js:33` [Clumsy Hebrew]** `` `לאות ${l} יש צורה סופית. איזו היא?` `` -> `` `לאות ${l} יש צורה סופית. איזו מהן?` `` -> `איזו היא?` sounds stiff/archaic for 6–8 year olds.

### 20. `games/first-letter.js` (Ages 4–6)
- **`games/first-letter.js:58` [Wrong Hebrew gender & number]** `` `נכון! ${word} מתחילה ב־${letter}` `` -> `` `נכון! המילה ${word} מתחילה ב־${letter}` `` -> 35 of the 47 Hebrew words are masculine or plural (`כלב`, `אריה`, `ענבים`, etc.), producing `נכון! כלב מתחילה ב־כ` and `נכון! ענבים מתחילה ב־ע`.

### 21. `games/frog-hops.js` (Ages 3–5)
No issues found. Checked set labels, `TEXT.he`/`TEXT.en`, `aria-label`s, catalog blurb, tap mechanics, and voice lines (`hop-to`, `num-1..10`, `praise-*`, `step-done`).

### 22. `games/keyboard-keys.js` (Ages 5–8)
- **`games/keyboard-keys.js:32` [Clumsy/inconsistent Hebrew]** `מקש השיפט` -> `מקש שיפט` -> Inconsistent with `מקש אנטר` on line 30; putting `ה־` on the loanword `שיפט` sounds awkward.

### 23. `games/ladybug-spots.js` (Ages 3–5)
- **`games/ladybug-spots.js:26` [Wrong Hebrew singular/plural]** `` `שימו ${n} נקודות גם על הכנף השנייה` `` -> `שימו נקודה אחת גם על הכנף השנייה` when `n === 1` -> `makeProblem()` generates `left = between(1, 4)` (line 112), so 1 in 4 rounds displays `שימו 1 נקודות גם על הכנף השנייה` (English on line 35 already handles singular `1 spot`).

### 24. `games/letter-balloons.js` (Ages 4–6)
- **`games/letter-balloons.js:20-21, 149` [Clumsy text]** `` `עוד ${n}` `` / `` `${n} to go` `` -> return `'כל הכבוד!'` / `'Well done!'` (or `''`) when `n <= 0` -> After popping the last balloon of a round, the hint displays `עוד 0` / `0 to go` for 1.3 seconds.

### 25. `games/letter-hunt.js` (Ages 5–7)
- **`games/letter-hunt.js:51` [Wrong/clumsy Hebrew dual]** `` `מצאו את האות ${letter} — היא מסתתרת ${n} פעמים` `` -> `מצאו את האות ${letter} — היא מסתתרת פעמיים` when `n === 2` -> The default first set uses `targets: 2`, rendering `היא מסתתרת 2 פעמים` instead of the Hebrew dual `פעמיים`.
- **`games/letter-hunt.js:52` [Wrong Hebrew singular/plural]** `` `נמצאו ${n} מתוך ${of}` `` -> `` `מצאתם ${n} מתוך ${of}` `` -> After finding the first letter in every round, renders `נמצאו 1 מתוך 2` (plural verb with singular 1). Active `מצאתם` works for all counts and matches `מצאתם את כל האותיות!`.

### 26. `games/letter-listen.js` (Ages 3–6)
No issues found. Checked set labels, `TEXT.he`/`TEXT.en`, look-alike pools, tap mechanics, catalog blurb, and voice lines (`listen-find`, `HE_LETTERS`, `praise-*`, `step-done`).

### 27. `games/letter-trace.js` (Ages 3–6)
No issues found. Checked set labels, Hebrew/English letter lists, `TEXT.he`/`TEXT.en`, tracing mechanics, catalog blurb, and voice lines (`trace-ask`, `trace-ask-small` for EN lowercase only, `HE_LETTERS`, `EN_LETTERS`, `praise-*`).

### 28. `games/make-ten.js` (Ages 5–8)
No issues found. Checked set labels, `TEXT.he`/`TEXT.en`, `aria-label`s, five/ten-frame mechanics, catalog blurb, and voice lines (`ten-ask-5`, `ten-ask-10`, `ten-sum`, `try-again`, `praise-*`, `step-done`).

### 29. `games/memory-pairs.js` (Ages 4–7)
- **`games/memory-pairs.js:44` [Wrong Hebrew singular/plural]** `` `נמצאו ${n} זוגות מתוך ${of}` `` -> `נמצא זוג אחד מתוך ${of}` when `n === 1` -> After matching the first pair in every round, renders `נמצאו 1 זוגות מתוך 3`.

### 30. `games/mini-sudoku.js` (Ages 5–8)
- **`games/mini-sudoku.js:31, 35` & `assets/voice-lines.js:232-234, 339-341` [Instruction vs gameplay]** `בכל שורה, עמודה ותיבה - כל תמונה פעם אחת` / `In every row, column and box - each picture once` (and `clash` / `sudoku-ask` / `sudoku-again` / `sudoku-clash`) -> use a box-free variant when `set.box === null` (`בכל שורה ועמודה...` / `In every row and column...`) -> The 3×3 beginner set (`set.box: null`, line 18) has no boxes drawn or checked.
- **`assets/voice-lines.js:235` [Wrong Hebrew nikud]** `זֶה מַתְאִים לַחוּקִים, אֲבָל לֹא לַמָּקוֹם הַזֶּה. חִפְשׂוּ מִשְׁבֶּצֶת עִם אֶפְשָׁרוּת אַחַת` -> `זֶה מַתְאִים לַחֻקִּים, אֲבָל לֹא לַמָּקוֹם הַזֶּה. חַפְּשׂוּ מִשְׁבֶּצֶת עִם אֶפְשָׁרוּת אַחַת` -> `חִפְשׂוּ` has wrong nikud (TTS reads "chifsu" instead of imperative "chapsu"), and `לַחוּקִים` mixes un-dageshed ktiv male with nikud.
- **`assets/voice-lines.js:232-233` (and `assets/catalog.js:727`) [Clumsy Hebrew / HE–EN diff / nikud]** `תְּמוּנָה אַחַת בְּכָל שׁוּרָה, עַמּוּדָה וְתֵּיבָה` -> `כָּל תְּמוּנָה פַּעַם אַחַת בְּכָל שׁוּרָה, עַמּוּדָה וְתֵיבָה` -> Literally says "one picture in every row" instead of English `One of each picture in every row, column and box`; also `וְתֵּיבָה` (lines 232–233) has an invalid dagesh in `ת` after `וְ`.
- **`games/mini-sudoku.js:298-312` & `assets/voice-lines.js:236, 343` [Instruction vs gameplay]** `במשבצת המסומנת יש רק אפשרות אחת` / `The marked square has only one choice` -> add a second hint for hidden singles (`תמונה אחת מתאימה רק למשבצת המסומנת` / `One picture can only go in the marked square`) -> When no naked single exists, lines 298–307 highlight a hidden-single cell that still has 2+ legal choices, contradicting "only one choice".

### 31. `games/more-or-less.js` (Ages 3–5)
- **`assets/catalog.js:430-431` [Catalog blurb vs gameplay]** `שני סלים של פירות — באיזה יש יותר, באיזה פחות, ובאיזה בדיוק המספר.` / `Two baskets of fruit — which has more, which has less, and which has exactly the number.` -> `סלים של פירות — ...` / `Baskets of fruit — ...` -> The third set (`match`, lines 72–73, 90) displays three baskets, not two. (All in-game text and voice lines have no issues.)

### 32. `games/mouse-moves.js` (Ages 4–7)
No issues found. Checked all `TEXT.he`/`TEXT.en`, all 12 item nouns, `aria-label`s, catalog blurb, and hover/click/double-click/drag listeners (no voice lines).

### 33. `games/number-line.js` (Ages 5–8)
- **`games/number-line.js:113-117` [Spoken text drops target + unreachable goal]** `const from = between(0, 12); const hops = between(3, 9);` (`max: 20`) -> `const hops = between(3, 9); const from = between(0, 20 - hops);` -> When `from = 12` and `hops = 9`, `from + hops = 21` exceeds `max: 20` and `numKey(21)` is `null`, so the spoken sentence omits the target number completely.
- **`games/number-line.js:149` [Mixed language]** `aria-label="frog"` -> `aria-label="${lang === 'he' ? 'צפרדע' : 'frog'}"` -> Hardcoded English `aria-label` in Hebrew mode.
- **`games/number-line.js:156` [Instruction vs gameplay]** `${p.dir > 0 ? '◀' : '▶'} ${text.back}` (`אחורה` / `Back`) -> `חזרה` / `Undo` (or `בטל` / `Undo`) -> In subtraction mode (`קופצים אחורה` / `Hop back`), the undo button hops right/forward (`+1 ▶`) yet is labeled `▶ אחורה` / `▶ Back`.
- **`games/number-line.js:141` [Broken Hebrew punctuation]** `${EDKit.head(\`<span dir="ltr">${p.title}</span>\`, lang)}` -> apply `dir="ltr"` only to numeric equations (`add`/`sub`), not Hebrew text prompts (`skip`/`gap`) -> Forces Hebrew question `מ-3 עד 8: כמה קפיצות?` into LTR, moving the `?` to the wrong side.

### 34. `games/number-rods.js` (Ages 3–5)
- **`games/number-rods.js:201` & `assets/voice-lines.js:243-245, 351-353` [Broken spoken sentence]** `EDKit.voice(wrap, [voiceKey, EDVoiceLines.num(p.goal)], lang)` -> either play only `voiceKey`, or rewrite `rods-build`/`rods-fit`/`rods-take` to end with `... לגובה` / `... to height` -> Appending a standalone number after complete sentences (including a question!) makes the voice say `"איזה חלק ישלים את המגדל עד הכוכב? ... חמש"` / `"Which piece completes the tower up to the star? ... five"`.
- **`games/number-rods.js:31, 43` [Clumsy button label]** `מורידים קובייה 1−` / `Take 1 off −1` -> `הורידו קובייה` / `Take 1 off` -> English repeats `1` twice (`Take 1 off −1`); Hebrew uses an awkward reversed `1−`.

### 35. `games/odd-one-out.js` (Ages 4–7)
- **`games/odd-one-out.js:35`, `assets/voice-lines.js:188` & `assets/catalog.js:560` [Clumsy English calque]** `Who does not belong?` -> `Which one does not belong?` -> Literal translation of Hebrew `מי לא שייך?`; unnatural in English for inanimate sets like food, clothes, or vehicles.

### 36. `games/piano-pets.js` (Ages 3–6)
- **`games/piano-pets.js:61` [Wrong Hebrew singular/plural]** `` `הכרתם ${n} חיות מתוך ${of}` `` -> `הכרתם חיה אחת מתוך ${of}` when `n === 1` -> After pressing the first key, displays `הכרתם 1 חיות מתוך 8`.
- **`games/piano-pets.js:62` [Clumsy Hebrew]** `מקשיבים לשיר ומנגנים אותו בחזרה` -> `מקשיבים למנגינה ומנגנים אותה שוב` -> Literal calque of English `"play it back"`.

### 37. `games/pizza-shop.js` (Ages 4–7)
- **`games/pizza-shop.js:31, 35, 139-144` & `assets/voice-lines.js:105, 193` [Feedback mismatch]** `יש יותר מדי ${e}` / `Too many ${e}` (plus `pizza-less`) when an unordered topping like `🌽` is placed -> add a dedicated message `לא הזמינו ${e}` / `No ${e} on this order` -> Saying "Too many 🌽" when 1 unrequested topping was added (or "Too many" with uncountable cheese/corn) is confusing for ages 4–7.
- **`games/pizza-shop.js:31` [Hebrew gender agreement]** `חסר עוד ${e}` -> `צריך עוד ${e}` -> Masculine singular `חסר` disagrees with all three feminine orderable toppings (`פטריות`, `עגבניות`, `גבינה`); `צריך עוד` is gender/number-neutral.

### 38. `games/plus-minus.js` (Ages 6–8)
- **`games/plus-minus.js:41, 53, 229` [Instruction vs gameplay]** `אפשר לספור את העוגיות אחת־אחת` / `You can count the cookies one by one` -> for subtraction (`minus`), say `אפשר לספור רק את העוגיות שנשארו` / `You can count only the cookies that are left` -> In subtraction rounds, all `sum.a` cookies are drawn with `sum.b` greyed out (`.eaten`), so telling a struggling child to count the cookies one by one leads them to count every cookie and get the wrong answer again.

### 39. `games/potion-lab.js` (Ages 4–8)
- **`games/potion-lab.js:61, 79, 1801` [Duplicate end-screen heading]** `done: 'כל הכבוד! מוקו שמח ומלא קסם!'` / `done: 'Well done! Moko is full of magic!'` -> `מוקו שמח ומלא קסם!` / `Moko is full of magic!` -> `EDKit.end()` (`assets/kit.js:123-124`) already renders `<h2>כל הכבוד!</h2>` / `<h2>Well done!</h2>` directly above `done`, repeating it twice in a row.
- **`assets/voice-lines.js:316` [Wrong Hebrew nikud]** `הֵמְּם, קְצָת יוֹתֵר מִדַּי! נְנַסֶּה שׁוּב` -> `אוֹפְּס, קְצָת יוֹתֵר מִדַּי! נְנַסֶּה שׁוּב` (or `אוֹי, קְצָת יוֹתֵר מִדַּי! נְנַסֶּה שׁוּב`) -> Tzeire on `הֵמְּם` makes Hebrew TTS say "hem" ("they") instead of "hmm".
- **`games/potion-lab.js:47` & `assets/voice-lines.js:367` [HE/EN diff + gameplay mismatch]** `label: { he: 'מוקו רעב', en: 'Feed Moko' }` and EN voice `Feed it to Moko` (vs HE `תְּנוּ לְמוֹקוֹ לִשְׁתּוֹת`) -> `label: { he: 'מוקו צמא', en: 'Moko is Thirsty' }` (or `המתכון המלא` / `Full Recipe`) and EN voice `Give it to Moko to drink` -> Moko drinks a liquid potion from a mug, not food; calling him hungry (`רעב`) and saying "Feed" clashes with drinking and differs between languages.
- **`games/potion-lab.js:53` & `assets/voice-lines.js:309-310` [Clumsy Hebrew]** `חותכים פירות עד ${n} חתיכות!` (and voice `חוֹתְכִים פֵּרוֹת עַד שֵׁשׁ/שְׁמוֹנֶה חֲתִיכוֹת!`) -> `חותכים את הפרי ל-${n} חתיכות!` (for `n <= 4`) / `חותכים פירות ל-${n} חתיכות!` (for `n > 4`) -> `חותכים פירות עד 2 חתיכות!` ("cutting fruits until 2 pieces") is awkward Hebrew and inconsistent with `voice-lines.js:307-308` (`לשתי/לארבע חתיכות`).
- **`games/potion-lab.js:58, 76, 1351-1368, 1750` [Instruction not shown when needed]** `tipFeed` (`כשהשיקוי מוכן, לוחצים על הספל הזהוב או על מוקו כדי לתת לו לשתות!` / `When the potion is ready, tap the golden mug or Moko to give him a drink!`) -> wire `tipEl.textContent = t.tipFeed` in `enterReadyToFeed()` -> `tipFeed` is defined but never displayed, so the `?` parent note still shows the old pouring/cutting tip once the potion is ready.

### 40. `games/princess-dress.js` (Ages 3–6)
No issues found. Checked all 6 colour names and gender/number inflections (`שמלה ורודה`, `אבן כחולה`, `נעליים אדומות`), set labels, `aria-label`s, catalog blurb, and all 19 voice lines in `assets/voice-lines.js`.

### 41. `games/puzzle-park.js` (Ages 4–8)
- **`games/puzzle-park.js:84, 99, 290, 308, 315` [Instruction vs state]** `התמונה מכוסה. זוכרים איפה כל חתיכה?` / `The picture is covered. Do you remember where each piece goes?` shown immediately on round start -> show `תסתכלו טוב — עוד רגע התמונה מתכסה` / `Look closely — the picture is about to hide` while lifted, then switch to `text.covered` when the cover closes -> In set 3 (`remember: true`), the picture starts uncovered for 2.6 seconds while the text already claims it is covered.

### 42. `games/rhythm-tap.js` (Ages 4–7)
- **`games/rhythm-tap.js:68` [Wrong/broken Hebrew]** `מחאתם את כל הקצבים!` -> `חזרתם על כל המקצבים!` (or `מחאתם כפיים בכל המקצבים!`) -> `מחאתם` without `כפיים` reads as "you protested", and unvocalized `קצבים` reads as "butchers" rather than `מקצבים`.
- **`games/rhythm-tap.js:53` [Wrong/clumsy Hebrew]** `מקשיבים לקצב ומוחאים אותו בחזרה` -> `מקשיבים לקצב וחוזרים עליו` -> Literal calque of English `"clap it back"`; in Hebrew `למחוא` requires `כפיים` and does not take `קצב` as direct object.
- **`games/rhythm-tap.js:45` [Clumsy Hebrew]** `קצבים ארוכים` -> `מקצבים ארוכים` -> Standard Hebrew plural for rhythms is `מקצבים`; unvocalized `קצבים` visually reads as "butchers".
- **`games/rhythm-tap.js:63` [Clumsy Hebrew]** `🎤 מחיאות כפיים כבויות` -> `🎤 המיקרופון כבוי` (or `🎤 בלי מיקרופון`) -> Literal translation of `"Claps off"`; claps cannot be `כבויות` ("switched off") in Hebrew.
- **`games/rhythm-tap.js:57` [Clumsy Hebrew]** `קצת מהר מדי. נשמע עוד פעם ומנסים לאט` -> `קצת מהר מדי. נשמע עוד פעם וננסה לאט` -> Awkward mid-sentence shift from future (`נשמע`) to present (`ומנסים`).

### 43. `games/robot-code.js` (Ages 5–8)
- **`games/robot-code.js:32` [Hebrew spelling/article]** `התוכנית ריקה. לוחצים על חיצים` -> `התוכנית ריקה. לוחצים על החצים` -> Standard unvocalized spelling is `חצים` (as in `catalog.js:234` and `voice-lines.js:107`), and `החצים` matches English `Press the arrows`.

### 44. `games/sentence-train.js` (Ages 5–8)
- **`games/sentence-train.js:24` [HE/EN diff & clumsy English]** `label: { he: 'משפטים באורך בינוני', en: 'Middle sentences' }` -> `label: { he: 'משפטים באורך בינוני', en: 'Medium sentences' }` -> `"Middle sentences"` means sentences positioned in the middle, not medium-length sentences.
- **`games/sentence-train.js:162` [Mixed language]** `<b dir="ltr">${sentence}.</b><span>${he}</span>` -> render `<span>${he}</span>` only when `lang === 'he'` -> In English mode (`lang === 'en'`), Hebrew glosses (`החתול ישן`, etc.) still appear under every finished sentence.

### 45. `games/shape-match.js` (Ages 3–5)
- **`games/shape-match.js:22, 60, 208` [Wrong Hebrew gender]** `` `איפה מתאים ${def}?` `` with `{ id: 'oval', he: 'אליפסה' }` (renders `איפה מתאים האליפסה?`) -> track feminine gender on `oval` so it renders `איפה מתאימה האליפסה?` -> Masculine `מתאים` clashes with feminine `האליפסה`.

### 46. `games/sort-baskets.js` (Ages 3–6)
- **`assets/catalog.js:578` [Clumsy Hebrew]** `ולפי מה הוא בכלל.` -> `ולפי מה שהוא.` (or `ולפי הסוג שלו.`) -> `מה הוא בכלל` sounds dismissive/overly colloquial compared to English `and by what it is.` (All in-game text and voice lines have no issues.)

### 47. `games/spell-it.js` (Ages 5–8)
- **`assets/catalog.js:672` [Wrong Hebrew spelling]** `ומאיתים אותה` -> `ומאייתים אותה` -> Missing double `י` required in unvocalized Hebrew for לְאַיֵּת (`games/spell-it.js:31` spells it `ומאייתים`); `מאיתים` reads as "hundredths" or "slow down".
- **`games/spell-it.js:31-32, 88` [Singular/plural & gameplay mismatch]** `done: 'כתבתם את המילה!'` / `done: 'You spelled it!'` -> `done: 'כתבתם את כל המילים!'` / `done: 'You spelled all the words!'` -> Displayed on the end screen only after completing all 5 words in the step, not a single word.
- **`games/spell-it.js:31` & `assets/voice-lines.js:228` [Hard word for age 5]** `שומעים ומאייתים את המילה` / `שׁוֹמְעִים אֶת הַמִּלָּה וּמְאַיְּתִים אוֹתָהּ` -> `שומעים וכותבים את המילה אות אחרי אות` / `שׁוֹמְעִים אֶת הַמִּלָּה וְכוֹתְבִים אוֹתָהּ אוֹת אַחֲרֵי אוֹת` -> 5-year-olds often do not know the verb `מאייתים`.
- **`games/spell-it.js:154` [Mixed language]** `<b dir="ltr">${word}</b><span>${he}</span>` -> show `<span>${he}</span>` only when `lang === 'he'` -> In English mode (`lang === 'en'`), Hebrew translations still appear below every finished word.

### 48. `games/star-factory.js` (Ages 4–8)
- **`games/star-factory.js:65, 72, 75-76`, `assets/catalog.js:121` & `assets/voice-lines.js:326-330` [Wrong/confusing Hebrew verb vs gameplay]** `חוצים` / `חצו את הקובייה כדי לבנות גשר באורך ${n}!` / `חֲצוּ אֶת הַקֻּבִּיָּה...` -> `חותכים` / `חתכו את הקובייה כדי לבנות גשר באורך ${n}!` / `חִתְכוּ אֶת הַקֻּבִּיָּה...` -> `לחצות` means "to cross" (confusing next to `גשר`) or "to bisect into equal halves", whereas rounds split blocks into unequal pieces (e.g. 7 into 3+4, 9 into 7+2) with scissors (`✂️`).
- **`games/star-factory.js:80, 98, 1592` [Duplicate end-screen heading]** `done: 'כל הכבוד! הכוכבים הגיעו ללומי!'` / `done: 'Well done! The stars rolled all the way to Lumi!'` -> `הכוכבים הגיעו ללומי!` / `The stars rolled all the way to Lumi!` -> `EDKit.end()` already renders `<h2>כל הכבוד!</h2>` / `<h2>Well done!</h2>` directly above `done`.
- **`games/star-factory.js:71` & `assets/voice-lines.js:325` [Instruction vs gameplay / HE–EN diff]** `השלימו את הגשר עד 10!` / `הַשְׁלִימוּ אֶת הַגֶּשֶׁר עַד עֶשֶׂר!` -> `בנו גשר באורך 10!` / `בְּנוּ גֶּשֶׁר בְּאֹרֶךְ עֶשֶׂר!` -> `makeTenRound` starts with an empty bridge (0 blocks), so "complete the bridge" implies blocks are already placed; English simply says `Make the bridge 10 long!`.

### 49. `games/story-order.js` (Ages 4–7)
- **`games/story-order.js:71` [Wrong Hebrew verb + hard/archaic word]** `he: 'דוקרת אצבע בכישור', en: 'A prick from a spindle'` -> `he: 'נדקרת באצבע ממחט', en: 'Pricks her finger on a needle'` -> Active `דוקרת אצבע` means "stabs someone's finger" instead of reflexive `נדקרת באצבע`, and `כישור` / `spindle` is archaic vocabulary 4–7 year olds do not know (unvocalized `כישור` also reads as "skill").
- **`games/story-order.js:116` [Wrong Hebrew singular/plural]** `` `${n} תמונות מתוך ${of} בסדר הנכון` `` -> `תמונה אחת מתוך ${of} בסדר הנכון` when `n === 1` -> After placing the first card in every round, renders `1 תמונות מתוך 3 בסדר הנכון`.
- **`games/story-order.js:96` [Hard/archaic word for ages 4–7]** `he: 'גלגל טווייה', en: 'A spinning wheel'` -> `he: 'גלגל קסום לחוטים', en: 'A magic thread wheel'` (or `גלגל חוטים`) -> `טווייה` is archaic vocabulary 4–7 year olds do not know or read unvocalized.
- **`games/story-order.js:129` [Instruction mismatch / HE–EN diff]** `Something happened before that. Look for what came first` -> `Something happened before that. Look for what came earlier` -> When picture 1 is already placed and the child taps picture 3 instead of picture 2, English still says "what came first" (Hebrew `מה קרה קודם` correctly says "earlier").

### 50. `games/stream-crossing.js` (Ages 3–4)
- **`games/stream-crossing.js:37, 48, 794-797` [Broken English / unclear Hebrew `aria-label`]** `stoneAria: (label) => \`${label} stone\`` / `אבן ${label}` called with `String(ch.dots)` -> add a dedicated count label (`stone with 1 dot` / `stone with ${n} dots` and `אבן עם נקודה אחת` / `אבן עם ${n} נקודות`) -> Produces ungrammatical English (`"2 stone"`, `"3 stone"`) and unclear Hebrew (`"אבן 2"`).
- **`games/stream-crossing.js:30` vs `41` & `assets/voice-lines.js:284-287` vs `392-395` [HE/EN verb diff]** HE `שימו את האבן עם נקודה אחת!` ("Put...") vs EN `Find the stone with one dot!` ("Find...") -> align both verbs (e.g. EN `Put the stone with one dot!` or HE `מצאו את האבן עם נקודה אחת!`) -> Hebrew tells the child to put/place the stone while English tells them to find it.

### 51. `games/sun-mirror-valley.js` (Ages 6–8)
- **`games/sun-mirror-valley.js:55, 72, 1713` & `assets/voice-lines.js:300` [Wrong Hebrew verb + duplicate end-screen heading]** HE `כל הכבוד! העמק כולו מאיר!` / EN `Well done! The whole valley is glowing!` (voice `כָּל הַכָּבוֹד! הָעֵמֶק כֻּלּוֹ מֵאִיר!`) -> HE `העמק כולו זוהר!` / EN `The whole valley is glowing!` (voice `כָּל הַכָּבוֹד! הָעֵמֶק כֻּלּוֹ זוֹהֵר!`) -> `מֵאִיר` is active ("shining light onto something else"), wrong for a valley (`זוהר` matches English `"glowing"`, or `מואר` = lit up); also `EDKit.end()` already renders `<h2>כל הכבוד!</h2>` / `<h2>Well done!</h2>`, duplicating the heading.
- **`games/sun-mirror-valley.js:49, 66` & `assets/voice-lines.js:298, 406` [Instruction vs gameplay + hard Hebrew word]** HE `פצלו את האור בגביש כדי להאיר גם את החממה וגם את טחנת המים!` / EN `Split the light in the crystal so both the greenhouse and the watermill light up!` -> HE `סובבו את הגביש כדי להאיר גם את החממה וגם את טחנת המים!` / EN `Turn the crystal so both the greenhouse and the watermill light up!` -> The crystal already splits the beam into two fixed rays; the child only **turns** it. Also `פצלו` is formal/advanced Hebrew for a 6-year-old.
- **`games/sun-mirror-valley.js:38` [Hard word / HE–EN diff]** `label: { he: 'שני יעדים', en: 'Two Places' }` -> `label: { he: 'שני מקומות', en: 'Two Places' }` -> `יעדים` ("targets/objectives") is adult/formal Hebrew compared to English `Two Places`.

### 52. `games/tower-steps.js` (Ages 5–8)
No issues found. Checked set labels, prompts, directional hints against stair-height rendering, `aria-label`s, end screen, and catalog blurb (no voice lines).

### 53. `games/unicorn-rainbow.js` (Ages 3–6)
- **`games/unicorn-rainbow.js:103` [Mixed language]** `aria-label="${c}"` -> localized colour name (`אדום`/`red`, `כתום`/`orange`, etc.) -> Paint-pot buttons use raw English colour IDs as `aria-label` in Hebrew mode.
- **`games/unicorn-rainbow.js:30-31` & `assets/catalog.js:454-455` [Confusing word for ages 3–6 + mismatch with prompt]** `plan: 'התוכנית'` / `plan: 'The plan'` (catalog `לפי התוכנית` / `to the plan`) -> `plan: 'התמונה'` (or `'דוגמה'`) / `plan: 'Picture'` (or `'Example'`) -> For Israeli 3–6 year olds, `תוכנית` usually means a TV show, and the game's own heading and spoken prompt (`rainbow-ask`) already call it `התמונה הקטנה` / `the little picture`.

### 54. `games/weather-day.js` (Ages 5–7)
- **`games/weather-day.js:44` [Wrong Hebrew gender]** `he: 'גרביים חמות'` -> `he: 'גרביים חמים'` -> `גֶּרֶב` (sock) is masculine in Hebrew, so the plural adjective must be masculine (`חמים`, not `חמות`).
- **`games/weather-day.js:64` [Clumsy Hebrew]** `he: 'מתלבשים לגמרי'` -> `he: 'מתלבשים לכל יום'` (or `כל הבגדים`) -> `מתלבשים לגמרי` ("getting completely dressed") is unnatural Hebrew for the multi-day set.
- **`games/weather-day.js:22, 31, 40, 232` [Awkward standalone EN label vs HE]** `.wd-day` renders lowercase `a sunny day` / `a rainy day` / `a snowy day` -> use title-case `Sunny day` / `Rainy day` / `Snowy day` for the caption while keeping `a sunny day` inside `text.ask` -> Hebrew shows a clean title `יום שמשי` while English shows a sentence fragment `a sunny day`.

### 55. `games/what-next.js` (Ages 4–8)
- **`games/what-next.js:17` [HE/EN diff & wrong meaning]** `label: { he: 'הלוח החסר', en: 'The missing square' }` -> `label: { he: 'המשבצת החסרה', en: 'The missing square' }` -> `הלוח החסר` means "the missing board", contradicting English `The missing square` and the prompt `מה חסר במשבצת?`.
- **`assets/catalog.js:659` [Wrong Hebrew gender]** `ולוח שחסר בו משבצת.` -> `ולוח שחסרה בו משבצת.` -> `משבצת` is feminine (`חסרה`, not `חסר`).
- **`games/what-next.js:76, 114, 141` [Mixed language]** `aria-label="${o.label}"` where `label: p.shape` -> localized Hebrew shape names (`עיגול`, `ריבוע`, `משולש`, `כוכב`, `מעוין`) when `lang === 'he'` -> Shape buttons put raw English shape IDs (`circle`, `square`, `triangle`, `star`, `diamond`) in `aria-label` in Hebrew mode.

### 56. `games/whispering-woods.js` (Ages 3–4)
- **`assets/catalog.js:47` & `games/whispering-woods.js:1` [Wrong Hebrew word / typo]** `פנס היער הלוחץ` -> `פנס היער הלוחש` -> `הלוחץ` means "pressing/squeezing/stressful" instead of `הלוחש` ("whispering", matching English `The Lantern in the Whispering Woods`).
- **`games/whispering-woods.js:30, 774` [Hebrew gender agreement]** `done: 'כל הכבוד! מצאתם את כולם!'` -> `כל הכבוד! מצאתם את כל החיות!` (or feminine `כולן` on frog rounds) -> Uses masculine `כולם` even on frog (`צפרדעים`, feminine) rounds.
- **`games/whispering-woods.js:29, 44` [Instruction omits desktop mouse]** `הזיזו את האצבע להאיר בפנס ולחצו על כל חיה שמצאתם` / `Move your finger to shine the lantern, then tap each animal you find` -> `הזיזו את האצבע או העכבר להאיר בפנס ולחצו על כל חיה שמצאתם` / `Move your finger or mouse to shine the lantern, then tap each animal you find` -> Works with both mouse and touch, so mentioning only "finger" leaves out computer users.

### 57. `games/wizard-spell.js` (Ages 5–8)
- **`games/wizard-spell.js:31` [Hebrew spelling]** `{ emoji: '🧚', word: 'פיה' }` -> `{ emoji: '🧚', word: 'פייה' }` -> In unvocalized Hebrew (כתיב מלא), "fairy" is spelled `פייה` (double `י`); `פיה` without nikud reads as "her mouth" or "nozzle". (All other 35 words, prompts, hints, and mechanics are clean.)
