# EDgames — Words & Text Fixes Status (`gemini/words-fixes`)

Based on `review-shots/words-check/REPORT.md` (on `origin/gemini/words-check`), branched from `origin/main` (`205fbd8`).
- **12 games fixed** (worst first, starting with `number-line` and `first-letter`, capped at 12 games per instructions): `number-line`, `first-letter`, `star-factory`, `mini-sudoku`, `rhythm-tap`, `cookie-share`, `number-rods`, `story-order`, `potion-lab`, `sun-mirror-valley`, `birthday-candles`, `spell-it`.
- **Skipped as already fixed on main**: `circuit-lab` (all items), `whispering-woods` title (`פנס היער הלוחש`).
- **Voice recordings**: per instructions, no voice files were re-recorded; items requiring new/updated voice recordings had only their on-screen text fixed and are listed under **Voice Recordings Still To Do** below.

---

## Shared UI (`assets/i18n.js`)

- **`assets/i18n.js:82` (`ED-DECK · קונסולת משחקים`)**: NOT FIXED — deferred (12-game scope; `CLAUDE.md` specifies `ED-DECK` LED kicker in the Console Deck shell).
- **`assets/i18n.js:53-56` (`results.lineOne` / `fitOne` Hebrew singular)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:86, 280` (`קלטות` / `cartridges` singular/plural)**: NOT FIXED — deferred (outside the 12-game fix cap; `CLAUDE.md` uses Cartridge Bay terminology).
- **`assets/i18n.js:76` (`לגילאי 4–8`)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:123` (`תשובה לא נכונה פשוט מנסים שוב...`)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:106-107, 300-301` (`מהדורת נסיכות` / `Princess Edition`)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:31` vs `228` (search box HE/EN question diff)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:97, 101` vs `291, 295` (theme subtitles HE/EN diff)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:252` (`We found no game like that`)**: NOT FIXED — deferred (outside the 12-game fix cap).
- **`assets/i18n.js:20, 22` vs `217, 219` (`הגנון של עלמון` vs `EDgames`)**: NOT FIXED — intentional branding note.

---

## Per-Game Report Items (All 57 Games)

- **1. `abc-big-small`**: OK — no issues in report.
- **2. `abc-caterpillar` — `games/abc-caterpillar.js:22-23, 65-67, 81` (2-gap prompt)**: NOT FIXED — deferred (12-game limit; also needs new voice recording).
- **2. `abc-caterpillar` — `assets/catalog.js:538` (`באמצע`)**: NOT FIXED — deferred (12-game limit).
- **3. `alefbet-dots` — `games/alefbet-dots.js:156` & `assets/voice-lines.js:92-93` (`וָאוּ! יָצָא סִירָה`)**: NOT FIXED — voice-only recording needed (`he/dots-wow-f` or gender-neutral `he/dots-wow`).
- **4. `animal-sounds` — `games/animal-sounds.js:72` (`צִיוּ צִיוּ`)**: NOT FIXED — deferred (12-game limit).
- **4. `animal-sounds` — `games/animal-sounds.js:61` (`מִיאָאוּ`)**: NOT FIXED — deferred (12-game limit).
- **4. `animal-sounds` — `games/animal-sounds.js:80, 47` (`קְוָואק`, `גַע גַע`)**: NOT FIXED — deferred (12-game limit).
- **4. `animal-sounds` — `games/animal-sounds.js:123` (`לא זאת החיה`)**: NOT FIXED — deferred (12-game limit).
- **4. `animal-sounds` — `games/animal-sounds.js:137` (`the call`)**: NOT FIXED — deferred (12-game limit).
- **5. `arrow-trail` — `games/arrow-trail.js:38, 52` (omits on-screen arrow pad)**: NOT FIXED — deferred (12-game limit).
- **5. `arrow-trail` — `games/arrow-trail.js:44` (`בכל הדרכים`)**: NOT FIXED — deferred (12-game limit).
- **6. `balance-scale` — `games/balance-scale.js:150` & `assets/voice-lines.js:231` (`מָצְאוּ` nikud)**: NOT FIXED — voice-only recording needed (`he/bal-again`: `מָצְאוּ` -> `מִצְאוּ`; on-screen text is already correct).
- **7. `birthday-candles` — `games/birthday-candles.js:25, 27, 35, 37, 154, 159` (singular/plural when `want === 1`)**: FIXED (on-screen) — added `moreOne` (`צריך לשים נר!` / `Put a candle on the cake!`) and `blowOne` (`מכבים את הנר — לוחצים על הנר` / `Blow out the candle — tap the candle`) for `want === 1`; voice recordings `candles-more`/`candles-blow` singular variants still to do.
- **7. `birthday-candles` — `games/birthday-candles.js:27, 37` (`להבה` / `flame`)**: FIXED (on-screen) — changed plural blow-out text to `מכבים את הנרות — לוחצים על כל נר` / `Blow out the candles — tap each candle`; voice recordings `he/candles-blow` and `en/candles-blow` still to do.
- **8. `bubble-count`**: OK — no issues in report.
- **9. `build-a-word`**: OK — no issues in report.
- **10. `castle-builder`**: OK — no issues in report.
- **11. `castle-shadows` — `games/castle-shadows.js:86` (English `aria-label`)**: NOT FIXED — deferred (12-game limit).
- **11. `castle-shadows` — `games/castle-shadows.js:24` (`יותר לבחור`)**: NOT FIXED — deferred (12-game limit).
- **12. `circuit-lab` — all 8 items (`games/circuit-lab.js` & `assets/voice-lines.js`)**: SKIPPED — already fixed on main and excluded by instruction.
- **13. `click-catch` — `games/click-catch.js:66, 317` (`Slowing them down`)**: NOT FIXED — deferred (12-game limit).
- **13. `click-catch` — `games/click-catch.js:57` (`תפסתם את כולם!`)**: NOT FIXED — deferred (12-game limit).
- **13. `click-catch` — `games/click-catch.js:304` (`count === 1` vs remaining targets)**: NOT FIXED — deferred (12-game limit).
- **14. `color-lab`**: OK — no issues in report.
- **15. `color-pop` — `games/color-pop.js:17, 51` (`הורוד`)**: NOT FIXED — deferred (12-game limit).
- **16. `cookie-share` — `games/cookie-share.js:29` (HE `1 עוגיות לכל חבר!`)**: FIXED — renders `עוגייה אחת לכל חבר!` when `n === 1`.
- **16. `cookie-share` — `games/cookie-share.js:38` (EN `1 cookies for each friend!`)**: FIXED — renders `1 cookie for each friend!` when `n === 1`.
- **16. `cookie-share` — `games/cookie-share.js:28` (`לצלחת אחת יש יותר!`)**: FIXED — changed to `בצלחת אחת יש יותר! העבירו עוגייה לחבר שיש לו פחות`.
- **16. `cookie-share` — `assets/voice-lines.js:242` (`עֻגִיּוֹת` nikud)**: NOT FIXED — voice-only recording still to do (`he/share-howmany`: `עֻגִיּוֹת` -> `עוּגִיּוֹת`).
- **17. `count-the-ducks`**: OK — no issues in report.
- **18. `english-words` — `games/english-words.js:69-70` (quiet mode says Listen)**: NOT FIXED — deferred (12-game limit).
- **19. `final-letters` — `games/final-letters.js:33` (`איזו היא?`)**: NOT FIXED — deferred (12-game limit).
- **20. `first-letter` — `games/first-letter.js:58` (wrong Hebrew gender/number agreement)**: FIXED — changed to `` `נכון! המילה ${word} מתחילה ב־${letter}` `` so all 47 Hebrew words agree grammatically.
- **21. `frog-hops`**: OK — no issues in report.
- **22. `keyboard-keys` — `games/keyboard-keys.js:32` (`מקש השיפט`)**: NOT FIXED — deferred (12-game limit).
- **23. `ladybug-spots` — `games/ladybug-spots.js:26` (`שימו 1 נקודות`)**: NOT FIXED — deferred (12-game limit).
- **24. `letter-balloons` — `games/letter-balloons.js:20-21, 149` (`עוד 0` / `0 to go`)**: NOT FIXED — deferred (12-game limit).
- **25. `letter-hunt` — `games/letter-hunt.js:51` (`2 פעמים`)**: NOT FIXED — deferred (12-game limit).
- **25. `letter-hunt` — `games/letter-hunt.js:52` (`נמצאו 1 מתוך 2`)**: NOT FIXED — deferred (12-game limit).
- **26. `letter-listen`**: OK — no issues in report.
- **27. `letter-trace`**: OK — no issues in report.
- **28. `make-ten`**: OK — no issues in report.
- **29. `memory-pairs` — `games/memory-pairs.js:44` (`נמצאו 1 זוגות`)**: NOT FIXED — deferred (12-game limit).
- **30. `mini-sudoku` — `games/mini-sudoku.js:31, 35` (mentions non-existent boxes in 3×3)**: FIXED (on-screen) — added `askNoBox` (`בכל שורה ועמודה - כל תמונה פעם אחת` / `In every row and column - each picture once`) and `clashNoBox` when `set.box === null`; box-free 3×3 voice variants still to do.
- **30. `mini-sudoku` — `assets/voice-lines.js:235` (`חִפְשׂוּ` / `לַחוּקִים` nikud)**: NOT FIXED — voice-only recording still to do (`he/sudoku-notyet`).
- **30. `mini-sudoku` — `assets/catalog.js:728` & `assets/voice-lines.js:232-233` (`תמונה אחת בכל שורה...` / `וְתֵּיבָה`)**: FIXED (catalog) — updated `assets/catalog.js` to `כל תמונה פעם אחת בכל שורה, עמודה ותיבה.`; voice recordings `he/sudoku-ask` and `he/sudoku-again` still to do.
- **30. `mini-sudoku` — `games/mini-sudoku.js:314-330` (hidden-single hint wording)**: FIXED (on-screen) — shows `hintHidden` (`תמונה אחת מתאימה רק למשבצת המסומנת` / `One picture can only go in the marked square`) when the hint picks a hidden single; hidden-single voice recording still to do.
- **31. `more-or-less` — `assets/catalog.js:430-431` (`שני סלים` vs 3 baskets)**: NOT FIXED — deferred (12-game limit).
- **32. `mouse-moves`**: OK — no issues in report.
- **33. `number-line` — `games/number-line.js:113-115` (target past 20 drops spoken number)**: FIXED — picks `hops = between(3, 9)` then `from = between(0, 20 - hops)` so `from + hops` is always `<= 20` and `numKey(from + hops)` is never dropped.
- **33. `number-line` — `games/number-line.js:149` (hardcoded `aria-label="frog"`)**: FIXED — localized to `צפרדע` in Hebrew and `frog` in English.
- **33. `number-line` — `games/number-line.js:27, 31, 156` (undo button labeled `אחורה`/`Back` in subtraction mode)**: FIXED — changed to `חזרה` / `Undo`.
- **33. `number-line` — `games/number-line.js:141` (`dir="ltr"` breaks Hebrew `?` in `skip`/`gap`)**: FIXED — applies `<span dir="ltr">` only to numeric `add`/`sub` equations, leaving Hebrew `skip`/`gap` headings in RTL.
- **34. `number-rods` — `games/number-rods.js:212` (broken spoken sentence appending standalone number after question)**: FIXED — plays `voiceKey` directly without appending `EDVoiceLines.num(p.goal)` (no new voice recording needed).
- **34. `number-rods` — `games/number-rods.js:31, 43` (`מורידים קובייה 1−` / `Take 1 off −1`)**: FIXED — changed to `מורידים קובייה` / `Take 1 off`.
- **35. `odd-one-out` — `games/odd-one-out.js:35`, `assets/voice-lines.js:188`, `assets/catalog.js:560` (`Who does not belong?`)**: NOT FIXED — deferred (12-game limit).
- **36. `piano-pets` — `games/piano-pets.js:61` (`הכרתם 1 חיות`)**: NOT FIXED — deferred (12-game limit).
- **36. `piano-pets` — `games/piano-pets.js:62` (`ומנגנים אותו בחזרה`)**: NOT FIXED — deferred (12-game limit).
- **37. `pizza-shop` — `games/pizza-shop.js:31, 35, 139-144` (unordered topping says `Too many`)**: NOT FIXED — deferred (12-game limit).
- **37. `pizza-shop` — `games/pizza-shop.js:31` (`חסר עוד`)**: NOT FIXED — deferred (12-game limit).
- **38. `plus-minus` — `games/plus-minus.js:41, 53, 229` (subtraction hint counts eaten cookies)**: NOT FIXED — deferred (12-game limit).
- **39. `potion-lab` — `games/potion-lab.js:61, 79, 1801` (duplicate `כל הכבוד!` / `Well done!` end heading)**: FIXED — stripped duplicate heading prefix from `done` in both HE and EN.
- **39. `potion-lab` — `assets/voice-lines.js:312` (`הֵמְּם` nikud)**: NOT FIXED — voice-only recording still to do (`he/pl-too-much`: `הֵמְּם` -> `אוֹפְּס`).
- **39. `potion-lab` — `games/potion-lab.js:47` & `assets/voice-lines.js` (`מוקו רעב` / `Feed Moko`)**: FIXED (on-screen) — changed step chip to `מוקו צמא` / `Moko is Thirsty`; voice recording `en/pl-feed` (`Feed it to Moko` -> `Give it to Moko to drink`) still to do.
- **39. `potion-lab` — `games/potion-lab.js:53` & `assets/voice-lines.js:305-306` (`חותכים פירות עד ${n} חתיכות!`)**: FIXED (on-screen) — uses `חותכים את הפרי ל-${n} חתיכות!` for `n <= 4` and `חותכים פירות ל-${n} חתיכות!` for `n > 4`; voice recordings `he/pl-cut-6` and `he/pl-cut-8` still to do.
- **39. `potion-lab` — `games/potion-lab.js:58, 76, 1750` (`tipFeed` never displayed)**: FIXED — wired `tipEl.textContent = t.tipFeed` in `enterReadyToFeed()`.
- **40. `princess-dress`**: OK — no issues in report.
- **41. `puzzle-park` — `games/puzzle-park.js:84, 99, 290, 308, 315` (claims covered while uncovered)**: NOT FIXED — deferred (12-game limit).
- **42. `rhythm-tap` — `games/rhythm-tap.js:68` (`מחאתם את כל הקצבים!`)**: FIXED — changed to `חזרתם על כל המקצבים!`.
- **42. `rhythm-tap` — `games/rhythm-tap.js:53` (`מקשיבים לקצב ומוחאים אותו בחזרה`)**: FIXED — changed to `מקשיבים לקצב וחוזרים עליו`.
- **42. `rhythm-tap` — `games/rhythm-tap.js:45` (`קצבים ארוכים`)**: FIXED — changed to `מקצבים ארוכים`.
- **42. `rhythm-tap` — `games/rhythm-tap.js:63, 84` (`🎤 מחיאות כפיים כבויות`)**: FIXED — changed to `🎤 המיקרופון כבוי` (and aligned EN to `🎤 Microphone off`).
- **42. `rhythm-tap` — `games/rhythm-tap.js:57` (`נשמע עוד פעם ומנסים לאט`)**: FIXED — changed to `קצת מהר מדי. נשמע עוד פעם וננסה לאט`.
- **43. `robot-code` — `games/robot-code.js:32` (`חיצים`)**: NOT FIXED — deferred (12-game limit).
- **44. `sentence-train` — `games/sentence-train.js:24` (`Middle sentences`)**: NOT FIXED — deferred (12-game limit).
- **44. `sentence-train` — `games/sentence-train.js:162` (Hebrew gloss in EN mode)**: NOT FIXED — deferred (12-game limit).
- **45. `shape-match` — `games/shape-match.js:22, 60, 208` (`מתאים האליפסה`)**: NOT FIXED — deferred (12-game limit).
- **46. `sort-baskets` — `assets/catalog.js:578` (`מה הוא בכלל`)**: NOT FIXED — deferred (12-game limit).
- **47. `spell-it` — `assets/catalog.js:673` (`ומאיתים אותה`)**: FIXED — corrected spelling to `ומאייתים אותה`.
- **47. `spell-it` — `games/spell-it.js:31-32, 88` (singular end screen after 5 words)**: FIXED — changed to `כתבתם את כל המילים!` / `You spelled all the words!`.
- **47. `spell-it` — `games/spell-it.js:31` & `assets/voice-lines.js:228` (`מאייתים` hard for age 5)**: FIXED (on-screen) — changed HE heading to `שומעים וכותבים את המילה אות אחרי אות`; voice recording `he/spell-ask` still to do.
- **47. `spell-it` — `games/spell-it.js:154` (Hebrew gloss in EN mode)**: FIXED — renders `<span>${he}</span>` only when `lang === 'he'`.
- **48. `star-factory` — `games/star-factory.js:65, 72, 75-76`, `assets/catalog.js:122` & `assets/voice-lines.js:322-326` (`חוצים`/`חצו` vs cutting with scissors)**: FIXED (on-screen & catalog) — replaced `חוצים`/`חצו`/`לחצות` with `חותכים`/`חתכו`/`לחתוך`; voice recordings `he/sf-split-3..7` still to do.
- **48. `star-factory` — `games/star-factory.js:80, 98, 1605` (duplicate `כל הכבוד!` / `Well done!` end heading)**: FIXED — stripped duplicate heading prefix from `done` in both HE and EN.
- **48. `star-factory` — `games/star-factory.js:71` & `assets/voice-lines.js:321` (`השלימו את הגשר עד 10!`)**: FIXED (on-screen) — changed to `בנו גשר באורך 10!` (and aligned `tipAll`); voice recording `he/sf-build-10` still to do.
- **49. `story-order` — `games/story-order.js:71` (`דוקרת אצבע בכישור` / `A prick from a spindle`)**: FIXED — changed to `נדקרת באצבע ממחט` / `Pricks her finger on a needle`.
- **49. `story-order` — `games/story-order.js:116` (`1 תמונות מתוך ...`)**: FIXED — renders `תמונה אחת מתוך ${of} בסדר הנכון` when `n === 1`.
- **49. `story-order` — `games/story-order.js:96` (`גלגל טווייה` / `A spinning wheel`)**: FIXED — changed to `גלגל חוטים קסום` / `A magic thread wheel`.
- **49. `story-order` — `games/story-order.js:129` (`what came first`)**: FIXED — changed to `what came earlier` to match Hebrew `מה קרה קודם`.
- **50. `stream-crossing` — `games/stream-crossing.js:37, 48, 794-797` (`2 stone` / `אבן 2`)**: NOT FIXED — deferred (12-game limit).
- **50. `stream-crossing` — `games/stream-crossing.js:30` vs `41` (`שימו` vs `Find`)**: NOT FIXED — deferred (12-game limit).
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:55, 72, 1713` & `assets/voice-lines.js:296` (`העמק כולו מאיר!` + duplicate end heading)**: FIXED (on-screen) — changed to `העמק כולו זוהר!` / `The whole valley is glowing!`; voice recording `he/smv-yay` still to do.
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:49, 66` & `assets/voice-lines.js:294, 406` (`פצלו`/`Split` vs turning the crystal)**: FIXED (on-screen) — changed to `סובבו את הגביש כדי להאיר גם את החממה וגם את טחנת המים!` / `Turn the crystal so both the greenhouse and the watermill light up!`; voice recordings `he/smv-split-both` and `en/smv-split-both` still to do.
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:38` (`שני יעדים`)**: FIXED — changed to `שני מקומות`.
- **52. `tower-steps`**: OK — no issues in report.
- **53. `unicorn-rainbow` — `games/unicorn-rainbow.js:103` (English colour `aria-label`)**: NOT FIXED — deferred (12-game limit).
- **53. `unicorn-rainbow` — `games/unicorn-rainbow.js:30-31` & `assets/catalog.js:454-455` (`התוכנית` / `The plan`)**: NOT FIXED — deferred (12-game limit).
- **54. `weather-day` — `games/weather-day.js:44` (`גרביים חמות`)**: NOT FIXED — deferred (12-game limit).
- **54. `weather-day` — `games/weather-day.js:64` (`מתלבשים לגמרי`)**: NOT FIXED — deferred (12-game limit).
- **54. `weather-day` — `games/weather-day.js:22, 31, 40, 232` (lowercase `a sunny day` caption)**: NOT FIXED — deferred (12-game limit).
- **55. `what-next` — `games/what-next.js:17` (`הלוח החסר`)**: NOT FIXED — deferred (12-game limit).
- **55. `what-next` — `assets/catalog.js:660` (`חסר בו משבצת`)**: NOT FIXED — deferred (12-game limit).
- **55. `what-next` — `games/what-next.js:76, 114, 141` (English shape `aria-label`)**: NOT FIXED — deferred (12-game limit).
- **56. `whispering-woods` — `assets/catalog.js:47` & `games/whispering-woods.js:1` (`פנס היער הלוחץ`)**: SKIPPED — already fixed on main (`פנס היער הלוחש`).
- **56. `whispering-woods` — `games/whispering-woods.js:30, 774` (`מצאתם את כולם!` on frog rounds)**: NOT FIXED — deferred (12-game limit).
- **56. `whispering-woods` — `games/whispering-woods.js:29, 44` (omits desktop mouse)**: NOT FIXED — deferred (12-game limit).
- **57. `wizard-spell` — `games/wizard-spell.js:31` (`פיה` -> `פייה`)**: NOT FIXED — deferred (12-game limit).

---

## Voice Recordings Still To Do

- **`star-factory`**: `he/sf-build-10` (`בְּנוּ גֶּשֶׁר בְּאֹרֶךְ עֶשֶׂר!`), `he/sf-split-3..7` (`חִתְכוּ אֶת הַקֻּבִּיָּה...` instead of `חֲצוּ...`)
- **`mini-sudoku`**: `he/sudoku-ask` & `he/sudoku-again` (`כָּל תְּמוּנָה פַּעַם אַחַת...` + remove invalid dagesh in `וְתֵיבָה`), `he/sudoku-notyet` (`לַחֻקִּים`, `חַפְּשׂוּ`), plus box-free 3×3 variants (`sudoku-ask-nobox`, `sudoku-again-nobox`, `sudoku-clash-nobox`) and hidden-single hint (`sudoku-hint-hidden`) in HE & EN
- **`balance-scale`**: `he/bal-again` (`מִצְאוּ` instead of past-tense `מָצְאוּ`)
- **`cookie-share`**: `he/share-howmany` (`עוּגִיּוֹת` instead of `עֻגִיּוֹת`)
- **`potion-lab`**: `he/pl-too-much` (`אוֹפְּס` instead of `הֵמְּם`), `he/pl-cut-6` & `he/pl-cut-8` (`לְשֵׁשׁ`/`לִשְׁמוֹנֶה` instead of `עַד`), `en/pl-feed` (`Give it to Moko to drink` instead of `Feed it to Moko`)
- **`sun-mirror-valley`**: `he/smv-yay` (`זוֹהֵר` instead of `מֵאִיר`), `he/smv-split-both` (`סוֹבְבוּ אֶת הַגָּבִישׁ...`), `en/smv-split-both` (`Turn the crystal...`)
- **`birthday-candles`**: `he/candles-blow` & `en/candles-blow` (`נֵר`/`candle` instead of `לֶהָבָה`/`flame`), plus singular `want === 1` variants (`candles-more-1`, `candles-blow-1`) in HE & EN
- **`spell-it`**: `he/spell-ask` (`וְכוֹתְבִים אוֹתָהּ אוֹת אַחֲרֵי אוֹת` instead of `וּמְאַיְּתִים אוֹתָהּ`)
- **`alefbet-dots`**: `he/dots-wow-f` (or neutral `he/dots-wow`) for feminine `סִירָה`
