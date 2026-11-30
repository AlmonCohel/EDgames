# EDgames — Words & Text Fixes Status (`gemini/words-fixes-2`)

Compares every item in `review-shots/words-check/REPORT.md` (on `origin/gemini/words-check`) against `origin/main` (including `bf979bd`, `ecd4f46`, and `8dec196`/`6e8cc60`) and fixes every remaining on-screen text issue, including shared UI strings in `assets/i18n.js` and catalog blurbs in `assets/catalog.js`.

One line per REPORT item: **fixed now** / **already fixed on main** / **not fixed and why**.
Spoken lines needing new/updated recordings are listed in `VOICES-TODO.md`.

---

## Shared UI (`assets/i18n.js`)

- **`assets/i18n.js:82` (`ED-DECK · קונסולת משחקים`)**: fixed now — changed Hebrew `console.kicker` (and static fallbacks in `play.html`, `game.html`) to `קונסולת משחקים`.
- **`assets/i18n.js:53-56` (`results.lineOne` / `fitOne` Hebrew singular)**: fixed now — changed to `משחק אחד{fit} · {ready} מוכן לשחק` and ` מתאים`.
- **`assets/i18n.js:86, 280` (`{count} קלטות` / `{count} cartridges`)**: fixed now — changed to `{count} משחקים` / `{count} games` with singular `console.cartridgesOne` (`משחק אחד` / `1 game`) wired in `assets/app.js`.
- **`assets/i18n.js:76` (`לגילאי 4–8`)**: fixed now — corrected Hebrew construct plural to `לגילי 4–8`.
- **`assets/i18n.js:123` (`תשובה לא נכונה פשוט מנסים שוב...`)**: fixed now — changed to `טעיתם? פשוט מנסים שוב, בלי ניקוד ובלי מפסידים.`.
- **`assets/i18n.js:106-107, 300-301` (`מהדורת נסיכות/ספיידרמן` / `Princess/Spider-Man Edition`)**: fixed now — changed to `👑 עיצוב נסיכות` / `🕷️ עיצוב ספיידרמן` and `👑 Princess Look` / `🕷️ Spider-Man Look` (plus static fallbacks in `play.html`, `game.html`).
- **`assets/i18n.js:31` vs `228` (`search.placeholder` HE/EN diff)**: fixed now — aligned English placeholder to `Which game are you looking for?` to match Hebrew `איזה משחק מחפשים?`.
- **`assets/i18n.js:97, 101` vs `291, 295` (theme subtitles HE/EN diff + adult vocab)**: fixed now — aligned to `כהה ונקי` / `Dark and clean` and `קורי עכביש וגיבורי־על` / `Webs and superheroes` (plus static fallback in `play.html`).
- **`assets/i18n.js:252` (`We found no game like that`)**: fixed now — changed to `We didn't find a game like that`.
- **`assets/i18n.js:20, 22` vs `217, 219` (`הגנון של עלמון` vs `EDgames`)**: not fixed — intentional bilingual site branding (`REPORT.md` marked it as a note to keep if intentional).

---

## Per-Game Report Items (All 57 Games)

- **1. `abc-big-small`**: already clean — no issues in report.
- **2. `abc-caterpillar` — `games/abc-caterpillar.js:22-23, 65-67, 81` (2-gap prompt & active gap highlight)**: fixed now (on-screen) — shows `איזו אות חסרה קודם בזחל?` / `Which missing letter comes first?` and highlights the active leftmost gap while 2 gaps remain, switching to the single-gap prompt after the first is filled; new voice lines `cat-ask-first` listed in `VOICES-TODO.md`.
- **2. `abc-caterpillar` — `assets/catalog.js:539` (`באמצע`)**: fixed now — changed Hebrew blurb to `לזחל חסרה אות. איזו אות באנגלית באה שם?`.
- **3. `alefbet-dots` — `games/alefbet-dots.js:170` & `assets/voice-lines.js:92-93` (`וָאוּ! יָצָא סִירָה`)**: not fixed — voice-only recording needed (on-screen text already displays `סירה! 🎉` cleanly); listed in `VOICES-TODO.md`.
- **4. `animal-sounds` — `games/animal-sounds.js:72` (`צִיוּ צִיוּ`)**: fixed now — corrected to `צִיץ צִיץ`.
- **4. `animal-sounds` — `games/animal-sounds.js:61` (`מִיאָאוּ`)**: fixed now — corrected to `מִיָּאוּ`.
- **4. `animal-sounds` — `games/animal-sounds.js:80, 47` (`קְוָואק`, `גַע גַע`)**: fixed now — corrected to `קְוָאק` and `גַּע גַּע`.
- **4. `animal-sounds` — `games/animal-sounds.js:123` (`לא זאת החיה`)**: fixed now — changed to `זאת לא החיה. שומעים עוד פעם?`.
- **4. `animal-sounds` — `games/animal-sounds.js:137` (`the call`)**: fixed now — changed to `This device has no sound — the sound is written under the speaker.`.
- **5. `arrow-trail` — `games/arrow-trail.js:38, 52` (omits on-screen arrow pad)**: fixed now — changed to `לוחצים על החצים במקלדת או על המסך` / `Press the arrow keys on the keyboard or on the screen`.
- **5. `arrow-trail` — `games/arrow-trail.js:44` (`הגעתם הביתה בכל הדרכים!`)**: fixed now — changed to `מצאתם את הדרך הביתה בכל פעם!` matching English `You found your way home every time!`.
- **6. `balance-scale` — `games/balance-scale.js:162` & `assets/voice-lines.js:231` (`מָצְאוּ` nikud)**: not fixed — voice-only recording needed (on-screen text `איזה מספר יאזן את המאזניים?` is already correct); listed in `VOICES-TODO.md`.
- **7. `birthday-candles` — `games/birthday-candles.js:25, 27, 35, 37, 154, 159` (singular/plural when `want === 1`)**: already fixed on main (`bf979bd`, on-screen) — singular voice variants listed in `VOICES-TODO.md`.
- **7. `birthday-candles` — `games/birthday-candles.js:27, 37` (`להבה` / `flame`)**: already fixed on main (`bf979bd`, on-screen) — updated `candles-blow` voice lines listed in `VOICES-TODO.md`.
- **8. `bubble-count`**: already clean — no issues in report.
- **9. `build-a-word`**: already clean — no issues in report.
- **10. `castle-builder`**: already clean — no issues in report.
- **11. `castle-shadows` — `games/castle-shadows.js:97` (English `aria-label`)**: fixed now — added localized Hebrew and English `ITEM_NAMES` (`כתר` / `crown`, `יהלום` / `jewel`, `פייה` / `fairy`, etc.) for all 18 choice buttons.
- **11. `castle-shadows` — `games/castle-shadows.js:24` (`יותר לבחור`)**: fixed now — changed set label to `יותר אפשרויות`.
- **12. `circuit-lab` — `games/circuit-lab.js:22-109` (adult electrical jargon)**: already fixed on main (`ecd4f46` rebuild removed all jargon).
- **12. `circuit-lab` — `games/circuit-lab.js:28, 32-33, 42, 62, 2034-2078` (English `SW1`/`SW2`/`A/B/AB`/`DC`/`VOLTS` in Hebrew UI)**: already fixed on main (`ecd4f46` rebuild removed all English labels from Hebrew UI).
- **12. `circuit-lab` — `games/circuit-lab.js` (`A/B` diverter instruction vs `AB` round)**: already fixed on main (`ecd4f46` rebuild removed diverter).
- **12. `circuit-lab` — `games/circuit-lab.js` (switch already closed / plural switches)**: already fixed on main (`ecd4f46` rebuild).
- **12. `circuit-lab` — `games/circuit-lab.js` (pier/buoy Hebrew, nested `(6V)`, `ווסת`, `הפעל!`, voice `cl-all`)**: already fixed on main (`ecd4f46` rebuild).
- **12. `circuit-lab` — `games/circuit-lab.js` (`cargoNames` vs anchor icon)**: already fixed on main (`ecd4f46` rebuild).
- **12. `circuit-lab` — `games/circuit-lab.js` (`heat the Edison bulb`, `cl-motor` buoy mismatch)**: already fixed on main (`ecd4f46` rebuild).
- **12. `circuit-lab` — `games/circuit-lab.js` (`Circuit Stable — Engage!` auto-completes)**: already fixed on main (`ecd4f46` rebuild).
- **13. `click-catch` — `games/click-catch.js:66, 326` (`Slowing them down a little`)**: fixed now — changed to `Slowing down a little`.
- **13. `click-catch` — `games/click-catch.js:57` (`תפסתם את כולם!` on feminine sets)**: fixed now — renders feminine `תפסתם את כולן!` for `חיפושיות` and `בועות`, and masculine `תפסתם את כולם!` for `דגים`.
- **13. `click-catch` — `games/click-catch.js:313` (`count === 1` vs remaining targets)**: fixed now — checks remaining `things.length === 1` instead of initial `count === 1`.
- **14. `color-lab`**: already clean — no issues in report.
- **15. `color-pop` — `games/color-pop.js:17, 51` (`הבלון הורוד`)**: fixed now — doubles `ו` after `ה` so pink renders `מצאו את הבלון הוורוד`.
- **16. `cookie-share` — `games/cookie-share.js:29` (HE `1 עוגיות לכל חבר!`)**: already fixed on main (`bf979bd`).
- **16. `cookie-share` — `games/cookie-share.js:38` (EN `1 cookies for each friend!`)**: already fixed on main (`bf979bd`).
- **16. `cookie-share` — `games/cookie-share.js:28` (`לצלחת אחת יש יותר!`)**: already fixed on main (`bf979bd`).
- **16. `cookie-share` — `assets/voice-lines.js:242` (`עֻגִיּוֹת` nikud)**: not fixed — voice-only recording needed (`he/share-howmany`); listed in `VOICES-TODO.md`.
- **17. `count-the-ducks`**: already clean — no issues in report.
- **18. `english-words` — `games/english-words.js:30-31, 81` (quiet mode says Listen)**: fixed now — shows `קוראים ומוצאים את התמונה` / `Read and find the picture` when `quiet` is true.
- **19. `final-letters` — `games/final-letters.js:33` (`איזו היא?`)**: fixed now — changed to `לאות ${l} יש צורה סופית. איזו מהן?`.
- **20. `first-letter` — `games/first-letter.js:58` (Hebrew gender/number agreement)**: already fixed on main (`bf979bd`).
- **21. `frog-hops`**: already clean — no issues in report.
- **22. `keyboard-keys` — `games/keyboard-keys.js:32` (`מקש השיפט`)**: fixed now — changed to `מקש שיפט` matching `מקש אנטר`.
- **23. `ladybug-spots` — `games/ladybug-spots.js:26` (`שימו 1 נקודות`)**: already fixed on main (`8dec196` / `bf979bd`+ already renders `שימו נקודה אחת גם על הכנף השנייה` when `n === 1`).
- **24. `letter-balloons` — `games/letter-balloons.js:20-21, 149` (`עוד 0` / `0 to go`)**: fixed now — shows `כל הכבוד!` / `Well done!` when `n <= 0`.
- **25. `letter-hunt` — `games/letter-hunt.js:51` (`2 פעמים`)**: fixed now — renders Hebrew dual `מצאו את האות ${letter} — היא מסתתרת פעמיים` when `n === 2`.
- **25. `letter-hunt` — `games/letter-hunt.js:52` (`נמצאו 1 מתוך 2`)**: fixed now — changed to `מצאתם ${n} מתוך ${of}`.
- **26. `letter-listen`**: already clean — no issues in report.
- **27. `letter-trace`**: already clean — no issues in report.
- **28. `make-ten`**: already clean — no issues in report.
- **29. `memory-pairs` — `games/memory-pairs.js:44` (`נמצאו 1 זוגות מתוך ...`)**: fixed now — renders `נמצא זוג אחד מתוך ${of}` when `n === 1`.
- **30. `mini-sudoku` — `games/mini-sudoku.js:31, 35` (mentions non-existent boxes in 3×3)**: already fixed on main (`bf979bd`, on-screen) — box-free voice variants listed in `VOICES-TODO.md`.
- **30. `mini-sudoku` — `assets/voice-lines.js:235` (`חִפְשׂוּ` / `לַחוּקִים` nikud)**: not fixed — voice-only recording needed (`he/sudoku-notyet`); listed in `VOICES-TODO.md`.
- **30. `mini-sudoku` — `assets/catalog.js:728` & `assets/voice-lines.js:232-233` (`תמונה אחת בכל שורה...` / `וְתֵּיבָה`)**: already fixed on main (`bf979bd`, catalog) — updated `he/sudoku-ask` and `he/sudoku-again` listed in `VOICES-TODO.md`.
- **30. `mini-sudoku` — `games/mini-sudoku.js:314-330` (hidden-single hint wording)**: already fixed on main (`bf979bd`, on-screen) — hidden-single voice variants listed in `VOICES-TODO.md`.
- **31. `more-or-less` — `assets/catalog.js:431-432` (`שני סלים` / `Two baskets` vs 3 baskets)**: fixed now — changed catalog blurb to `סלים של פירות — ...` / `Baskets of fruit — ...`.
- **32. `mouse-moves`**: already clean — no issues in report.
- **33. `number-line` — `games/number-line.js:113-115` (target past 20 drops spoken number)**: already fixed on main (`bf979bd`).
- **33. `number-line` — `games/number-line.js:149` (hardcoded `aria-label="frog"`)**: already fixed on main (`bf979bd`).
- **33. `number-line` — `games/number-line.js:27, 31, 156` (undo button labeled `אחורה`/`Back`)**: already fixed on main (`bf979bd`).
- **33. `number-line` — `games/number-line.js:141` (`dir="ltr"` breaks Hebrew `?` in `skip`/`gap`)**: already fixed on main (`bf979bd`).
- **34. `number-rods` — `games/number-rods.js:212` (broken spoken sentence appending standalone number)**: already fixed on main (`bf979bd`).
- **34. `number-rods` — `games/number-rods.js:31, 43` (`מורידים קובייה 1−` / `Take 1 off −1`)**: already fixed on main (`bf979bd`).
- **35. `odd-one-out` — `games/odd-one-out.js:35`, `assets/catalog.js:561`, `assets/voice-lines.js:188` (`Who does not belong?`)**: fixed now (on-screen & catalog) — changed to `Which one does not belong?` / `Which One Does Not Belong?`; `en/odd-ask` listed in `VOICES-TODO.md`.
- **36. `piano-pets` — `games/piano-pets.js:61` (`הכרתם 1 חיות`)**: fixed now — renders `הכרתם חיה אחת מתוך ${of}` when `n === 1`.
- **36. `piano-pets` — `games/piano-pets.js:62` (`ומנגנים אותו בחזרה`)**: fixed now — changed to `מקשיבים למנגינה ומנגנים אותה שוב`.
- **37. `pizza-shop` — `games/pizza-shop.js:31, 35, 156-161` (unordered topping says `Too many`)**: fixed now (on-screen) — added `לא הזמינו ${e}` / `No ${e} on this order` for unordered toppings; new `pizza-extra` voice lines listed in `VOICES-TODO.md`.
- **37. `pizza-shop` — `games/pizza-shop.js:31` (`חסר עוד`)**: fixed now — changed to gender/number-neutral `צריך עוד ${e}`.
- **38. `plus-minus` — `games/plus-minus.js:41, 53, 229` (subtraction hint counts eaten cookies)**: fixed now — shows `אפשר לספור רק את העוגיות שנשארו` / `You can count only the cookies that are left` on subtraction rounds.
- **39. `potion-lab` — `games/potion-lab.js:61, 79, 1801` (duplicate end-screen heading)**: already fixed on main (`bf979bd`).
- **39. `potion-lab` — `assets/voice-lines.js:312` (`הֵמְּם` nikud)**: not fixed — voice-only recording needed (`he/pl-too-much`); listed in `VOICES-TODO.md`.
- **39. `potion-lab` — `games/potion-lab.js:47` & `assets/voice-lines.js:377` (`מוקו רעב` / `Feed Moko`)**: already fixed on main (`bf979bd`, on-screen) — updated `en/pl-feed` listed in `VOICES-TODO.md`.
- **39. `potion-lab` — `games/potion-lab.js:53` & `assets/voice-lines.js:305-306` (`חותכים פירות עד ${n} חתיכות!`)**: already fixed on main (`bf979bd`, on-screen) — updated `he/pl-cut-6`, `he/pl-cut-8` listed in `VOICES-TODO.md`.
- **39. `potion-lab` — `games/potion-lab.js:58, 76, 1750` (`tipFeed` never displayed)**: already fixed on main (`bf979bd`).
- **40. `princess-dress`**: already clean — no issues in report.
- **41. `puzzle-park` — `games/puzzle-park.js:84, 99, 321-348` (claims covered while uncovered)**: fixed now — shows `תסתכלו טוב — עוד רגע התמונה מתכסה` / `Look closely — the picture is about to hide` while the cover is lifted, then switches to `text.covered` when it closes.
- **42. `rhythm-tap` — `games/rhythm-tap.js:68` (`מחאתם את כל הקצבים!`)**: already fixed on main (`bf979bd`).
- **42. `rhythm-tap` — `games/rhythm-tap.js:53` (`מקשיבים לקצב ומוחאים אותו בחזרה`)**: already fixed on main (`bf979bd`).
- **42. `rhythm-tap` — `games/rhythm-tap.js:45` (`קצבים ארוכים`)**: already fixed on main (`bf979bd`).
- **42. `rhythm-tap` — `games/rhythm-tap.js:63` (`🎤 מחיאות כפיים כבויות`)**: already fixed on main (`bf979bd`).
- **42. `rhythm-tap` — `games/rhythm-tap.js:57` (`נשמע עוד פעם ומנסים לאט`)**: already fixed on main (`bf979bd`).
- **43. `robot-code` — `games/robot-code.js:32` (`חיצים`)**: fixed now — corrected spelling and definite article to `התוכנית ריקה. לוחצים על החצים`.
- **44. `sentence-train` — `games/sentence-train.js:24` (`Middle sentences`)**: fixed now — changed to `Medium sentences`.
- **44. `sentence-train` — `games/sentence-train.js:181` (Hebrew gloss in EN mode)**: fixed now — renders `<span>${he}</span>` only when `lang === 'he'`.
- **45. `shape-match` — `games/shape-match.js:22, 60, 228` (`איפה מתאים האליפסה?`)**: fixed now — tracks feminine gender on `oval` so it renders `איפה מתאימה האליפסה?`.
- **46. `sort-baskets` — `assets/catalog.js:579` (`ולפי מה הוא בכלל.`)**: fixed now — changed catalog blurb to `ולפי מה שהוא.`.
- **47. `spell-it` — `assets/catalog.js:673` (`ומאיתים אותה`)**: already fixed on main (`bf979bd`).
- **47. `spell-it` — `games/spell-it.js:31-32, 88` (singular end screen after 5 words)**: already fixed on main (`bf979bd`).
- **47. `spell-it` — `games/spell-it.js:31` & `assets/voice-lines.js:228` (`מאייתים` hard for age 5)**: already fixed on main (`bf979bd`, on-screen) — updated `he/spell-ask` listed in `VOICES-TODO.md`.
- **47. `spell-it` — `games/spell-it.js:154` (Hebrew gloss in EN mode)**: already fixed on main (`bf979bd`).
- **48. `star-factory` — `games/star-factory.js:65, 72, 75-76`, `assets/catalog.js:122`, `assets/voice-lines.js:322-326` (`חוצים`/`חצו`)**: already fixed on main (`bf979bd`, on-screen & catalog) — updated `he/sf-split-3..7` listed in `VOICES-TODO.md`.
- **48. `star-factory` — `games/star-factory.js:80, 98, 1605` (duplicate end-screen heading)**: already fixed on main (`bf979bd`).
- **48. `star-factory` — `games/star-factory.js:71` & `assets/voice-lines.js:321` (`השלימו את הגשר עד 10!`)**: already fixed on main (`bf979bd`, on-screen) — updated `he/sf-build-10` listed in `VOICES-TODO.md`.
- **49. `story-order` — `games/story-order.js:71` (`דוקרת אצבע בכישור` / `A prick from a spindle`)**: already fixed on main (`bf979bd`).
- **49. `story-order` — `games/story-order.js:116` (`1 תמונות מתוך ...`)**: already fixed on main (`bf979bd`).
- **49. `story-order` — `games/story-order.js:96` (`גלגל טווייה` / `A spinning wheel`)**: already fixed on main (`bf979bd`).
- **49. `story-order` — `games/story-order.js:129` (`what came first`)**: already fixed on main (`bf979bd`).
- **50. `stream-crossing` — `games/stream-crossing.js:37, 48, 815` (`2 stone` / `אבן 2`)**: fixed now — added `countStoneAria` rendering `אבן עם נקודה אחת` / `אבן עם ${n} נקודות` and `stone with 1 dot` / `stone with ${n} dots`.
- **50. `stream-crossing` — `games/stream-crossing.js:30` vs `41` (`שימו` vs `Find`)**: fixed now (on-screen) — aligned Hebrew `countAsk` to `מצאו את האבן עם נקודה אחת!`..`ארבע נקודות!` matching English `Find the stone with ...` and Hebrew `shapeAsk`; updated `he/sc-count-1..4` listed in `VOICES-TODO.md`.
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:55, 72, 1713` & `assets/voice-lines.js:296` (`העמק כולו מאיר!` + duplicate heading)**: already fixed on main (`bf979bd`, on-screen) — updated `he/smv-yay` listed in `VOICES-TODO.md`.
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:49, 66` & `assets/voice-lines.js:294, 412` (`פצלו`/`Split` vs turning the crystal)**: already fixed on main (`bf979bd`, on-screen) — updated `he/smv-split-both` & `en/smv-split-both` listed in `VOICES-TODO.md`.
- **51. `sun-mirror-valley` — `games/sun-mirror-valley.js:38` (`שני יעדים`)**: already fixed on main (`bf979bd`).
- **52. `tower-steps`**: already clean — no issues in report.
- **53. `unicorn-rainbow` — `games/unicorn-rainbow.js:123` (English colour `aria-label`)**: fixed now — added localized `COLOR_NAMES` (`אדום`/`red`, `כתום`/`orange`, etc.) for paint-pot `aria-label`s.
- **53. `unicorn-rainbow` — `games/unicorn-rainbow.js:33-34` & `assets/catalog.js:455-456` (`התוכנית` / `The plan`)**: fixed now — changed to `התמונה` / `The picture` (and catalog `לפי התמונה` / `to match the picture`).
- **54. `weather-day` — `games/weather-day.js:44` (`גרביים חמות`)**: fixed now — corrected masculine plural adjective to `גרביים חמים`.
- **54. `weather-day` — `games/weather-day.js:64` (`מתלבשים לגמרי`)**: fixed now — changed set label to `מתלבשים לכל יום`.
- **54. `weather-day` — `games/weather-day.js:22, 31, 40, 232` (lowercase `a sunny day` caption)**: fixed now — added title-case `caption` (`Sunny day` / `Rainy day` / `Snowy day`) for `.wd-day` while keeping `a sunny day` inside `text.ask`.
- **55. `what-next` — `games/what-next.js:17` (`הלוח החסר`)**: fixed now — changed set label to `המשבצת החסרה`.
- **55. `what-next` — `assets/catalog.js:660` (`חסר בו משבצת`)**: fixed now — corrected feminine verb agreement to `ולוח שחסרה בו משבצת.`.
- **55. `what-next` — `games/what-next.js:76, 114, 144` (English shape `aria-label`)**: fixed now — added localized `SHAPE_NAMES` (`עיגול`, `ריבוע`, `משולש`, `כוכב`, `מעוין`) for Hebrew mode.
- **56. `whispering-woods` — `assets/catalog.js:47` & `games/whispering-woods.js:1` (`פנס היער הלוחץ`)**: already fixed on main (`פנס היער הלוחש`).
- **56. `whispering-woods` — `games/whispering-woods.js:30, 774` (`מצאתם את כולם!` on frog rounds)**: fixed now — changed to `כל הכבוד! מצאתם את כל החיות!`.
- **56. `whispering-woods` — `games/whispering-woods.js:29, 44` (omits desktop mouse)**: fixed now — changed to `הזיזו את האצבע או העכבר להאיר בפנס ולחצו על כל חיה שמצאתם` / `Move your finger or mouse to shine the lantern, then tap each animal you find`.
- **57. `wizard-spell` — `games/wizard-spell.js:31` (`פיה` -> `פייה`)**: fixed now — corrected unvocalized spelling to `פייה`.
