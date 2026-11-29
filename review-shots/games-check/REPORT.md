# EDgames — Read-Only Check Against docs/GAME-STANDARD.md

Checked **57 games** (all `games/*.js`) in Hebrew and English at **390×844** (phone upright), **844×390** (phone sideways), and **1280×800** (laptop/desktop).
- **16 OK**, **41 with problems**
- Console / JavaScript / HTTP errors on load: **0** across all 57 games (`smoke-games.mjs` passed 177/177; `check-game-media.mjs` found 0 broken file refs).
- *Shared shell note (not counted per game):* the outer top hardware bar buttons (Back, Sound, Language, Fullscreen, Reset) are 30–40 px tall on phones across all games.

## Worst 10 Problems

1. **circuit-lab — Adult/technical jargon, cut-off workbench, tiny buttons, mixed Hebrew/English, and failed resize check.** Cuts off at the bottom on 390 upright (+124 px) and 1280 desktop (+148 px); uses forbidden adult/technical copy (`LAB DC POWER SUPPLY`, `SW1: OPEN`, `VOLTAGE DIAL`, `Edison Filament & Photometer`, `Grand Contraption`, plus `DC`/`SW1`/`6V` inside Hebrew); `3V/6V/9V` buttons are 34×25 px on phone (24×17 px sideways); and `smoke-games.mjs --circuit-lab` fails at 844×390 (loose cable loses coordinates on resize). (`circuit-lab--he-phone-step1.png`, `circuit-lab--en-desktop-step1.png`)
2. **mouse-moves — Cannot be finished on a touchscreen phone or tablet.** All three sets contain `point` (hover-800 ms) rounds; tapping cancels the timer via `pointerleave` and tells the child "No clicking — just rest the arrow there and wait", blocking completion on mobile. (`mouse-moves--he-phone-step1.png`)
3. **whispering-woods, stream-crossing, sun-mirror-valley, potion-lab, star-factory — All WebAudio sound effects are completely silent.** `assets/sound.js` declares `const EDSound` without attaching `window.EDSound`, so `if (!window.EDSound ...)` skips every sound effect in all 5 world games; `whispering-woods` and `stream-crossing` also call non-existent `EDSound.canPlay()` and `EDSound.tone()`. (`stream-crossing--he-phone-step1.png`, `whispering-woods--he-phone-step1.png`)
4. **stream-crossing — Little Bear is completely cropped off-screen on 390 upright phone.** Only the burrow and stones appear in portrait; the hero bear on the left bank is outside the frame. (`stream-crossing--he-phone-step1.png`)
5. **frog-hops — Lily pads collapse to 22×22 px on 390 upright phone (step 2).** Ten squashed ovals are crammed into one narrow row (the `10` overflows its pad), far below the 48 px minimum for small fingers. (`frog-hops--he-phone-step2.png`)
6. **star-factory — Scissor cut buttons are 34×34 px and crowded on 390 phone, and top Reset is cut off.** Step 3 (`חוצים`) puts 7–9 tiny 34×34 px scissor targets side-by-side with the `10` badge overlapping the center cut line; the top Reset button is half off-screen in Hebrew and fully off-screen in English. (`star-factory--he-phone-step3.png`, `star-factory--he-side-step1.png`)
7. **potion-lab & sun-mirror-valley — Top Reset button (and 4th step chip in English) pushed off-screen on 390 upright phone.** Fullscreen step chips stay expanded on narrow phones, pushing `#game-reset` 100% off-screen on `potion-lab` Hebrew (`left=-41..-3`) and clipping `"The Whole Valley"` + pushing `#game-reset` off-screen on `sun-mirror-valley` English (`left=447..485`). (`potion-lab--he-phone-step1.png`, `sun-mirror-valley--en-phone-step1.png`)
8. **whispering-woods — Girl with lantern cropped off-screen on 390 phone, plus Hebrew title typo.** Upright phone crops out the hero girl on the right bank; `assets/catalog.js` titles the game `"פנס היער הלוחץ"` ("pressing forest") instead of `"פנס היער הלוחש"` ("whispering forest"). (`whispering-woods--he-phone-step1.png`)
9. **mini-sudoku — Hint button and picker cut off at 1280×800, and buttons shrink to 25×25 px sideways.** 4×4 steps overflow 1280×800 by +195 px hiding the Hint button completely; sideways phone shrinks cells/speaker to 25×25 px and text to 7.4 px. (`mini-sudoku--he-desktop-step2.png`, `mini-sudoku--he-side-step2.png`)
10. **keyboard-keys, shape-match, letter-hunt — Severe button squeezing and cut-off rows.** `keyboard-keys` squeezes all 44 keys to 28×38 px on 390 phone and cuts off bottom arrows at 1280×800; `shape-match` step 3 overflows 390 phone by +198 px cutting off bottom shapes; `letter-hunt` step 2 overflows 1280×800 by +240–292 px cutting off bottom letter rows. (`keyboard-keys--he-phone-step1.png`, `shape-match--he-phone-step3.png`, `letter-hunt--he-desktop-step2.png`)

## Per-Game Results (57 Games)

- **abc-big-small**: Speaker button shrinks to 46×46 px on sideways phone steps 2–4 (abc-big-small--he-side-step2.png)
- **abc-caterpillar**: OK
- **alefbet-dots**: Clickable letter dots are under 48 px: 41–45 px on 390 phone and 31–36 px on sideways phone (alefbet-dots--he-phone-step1.png, alefbet-dots--he-side-step1.png)
- **animal-sounds**: OK
- **arrow-trail**: Bottom arrow buttons cut off at 1280×800 (arrow-trail--he-desktop-step1.png); arrow buttons 47×47 px on 390 phone and 30×30 px with 7.8 px hint text sideways (arrow-trail--he-side-step1.png)
- **balance-scale**: Answer buttons shrink to 31×31 px and speaker to 29×29 px on sideways phone (balance-scale--he-side-step1.png); 1280×800 scrolls +49 px
- **birthday-candles**: Sideways phone shrinks "Done" button to 61×29 px, speaker to 32×32 px, and hint text to 9.1 px (birthday-candles--he-side-step1.png)
- **bubble-count**: Speaker button shrinks to 44×44 px on sideways phone steps 2–3 (bubble-count--he-side-step2.png)
- **build-a-word**: OK
- **castle-builder**: Bottom shape buttons cut off at 1280×800 in English (castle-builder--en-desktop-step1.png); speaker button shrinks to 36×36 px sideways (castle-builder--he-side-step2.png)
- **castle-shadows**: Speaker button shrinks to 38×38 px on sideways phone steps 2–3 (castle-shadows--he-side-step2.png); English 1280×800 scrolls +61 px
- **circuit-lab**: Cut off at bottom on 390 phone (+124 px) and 1280 desktop (+148 px), adult/technical jargon ("LAB DC POWER SUPPLY", "SW1: OPEN", "VOLTAGE DIAL", "Edison Filament & Photometer", "Grand Contraption") with English DC/SW1/6V mixed into Hebrew, 3V/6V/9V buttons 34×25 px on phone and 24×17 px sideways, and fails check-circuit-lab.mjs at 844×390 resize (circuit-lab--he-phone-step1.png, circuit-lab--en-desktop-step1.png)
- **click-catch**: Moving target is under 48 px: 45×45 px on 390 phone step 3 and 34×34 px on sideways phone step 3 (click-catch--he-phone-step3.png, click-catch--he-side-step3.png)
- **color-lab**: Speaker button shrinks to 38×38 px on sideways phone steps 2–3 (color-lab--he-side-step2.png)
- **color-pop**: OK
- **cookie-share**: Cookie tap targets shrink to 31×31 px, speaker to 40×40 px, and hint text to 9.9 px on sideways phone (cookie-share--he-side-step1.png)
- **count-the-ducks**: OK
- **english-words**: Speaker button shrinks to 37×37 px on sideways phone steps 2–3 (english-words--he-side-step2.png)
- **final-letters**: OK
- **first-letter**: OK
- **frog-hops**: Step 2 ("up to 10") crams 10 lily pads into 22×22 px ovals on 390 upright phone (number 10 overflows its pad); step 1 pads are 45×45 px (frog-hops--he-phone-step2.png)
- **keyboard-keys**: All 44 keys squeezed to 28×38 px on 390 phone (keyboard-keys--he-phone-step1.png); bottom arrow keys cut off at 1280×800 (keyboard-keys--he-desktop-step1.png); 8.2 px text sideways
- **ladybug-spots**: Hebrew grammar bug on step 1 ("שימו 1 נקודות"); sideways phone shrinks speaker/answer buttons to 31×31 px and hint text to 8.8 px; 1280×800 scrolls +48 px (ladybug-spots--he-phone-step1.png, ladybug-spots--he-side-step2.png)
- **letter-balloons**: OK
- **letter-hunt**: Bottom rows of letter tiles cut off at 1280×800 (+107 px step 1, +240–292 px step 2) (letter-hunt--he-desktop-step2.png); sideways phone zooms counter text down to 6.8 px (letter-hunt--he-side-step2.png)
- **letter-listen**: OK
- **letter-trace**: Clear ("מחיקה") button cut in half at bottom of 1280×800 (letter-trace--he-desktop-step1.png); sideways phone shrinks Clear button to 50×28 px and hint text to 8.1 px (letter-trace--he-side-step1.png)
- **make-ten**: Speaker button shrinks to 42×42 px on sideways phone steps 2–3 (make-ten--he-side-step2.png)
- **memory-pairs**: Card-size +/- buttons are 46×46 px on 390 phone and 33×33 px sideways (memory-pairs--he-side-step2.png); 1280×800 scrolls +41 px
- **mini-sudoku**: Hint button and instruction pushed completely off-screen at 1280×800 (+109 px step 1, +195 px step 2) (mini-sudoku--he-desktop-step2.png); sideways phone step 2 shrinks speaker/cells to 25×25 px and text to 7.4 px (mini-sudoku--he-side-step2.png)
- **more-or-less**: Speaker button shrinks to 42×42 px on sideways phone step 3 (more-or-less--he-side-step3.png)
- **mouse-moves**: Steps 1–3 cannot be finished by tapping on touch phones/tablets because "point" rounds require an 800 ms hover (tapping cancels the timer and shows "No clicking"); sprite target also 45×46 px sideways (mouse-moves--he-phone-step1.png)
- **number-line**: Speaker and jump buttons shrink to 39–40 px on sideways phone steps 2–4 (number-line--he-side-step2.png)
- **number-rods**: Bottom block choices cut off at 1280×800 in English (number-rods--en-desktop-step2.png); 390 phone step 2 scrolls +97 px with 34 px tall unit blocks (number-rods--he-phone-step2.png); sideways phone shrinks blocks to 18 px tall and labels to 7.5 px
- **odd-one-out**: Speaker button shrinks to 43×43 px on sideways phone steps 2–3 (odd-one-out--he-side-step2.png)
- **piano-pets**: Sideways phone steps 2–3 shrink "Hear the song" button to 40.5 px tall (piano-pets--he-side-step2.png)
- **pizza-shop**: "Serve it!" button cut off at bottom of 1280×800 in English (pizza-shop--en-desktop-step1.png) and shrinks to 35 px tall sideways (pizza-shop--he-side-step1.png)
- **plus-minus**: OK
- **potion-lab**: Top Reset button pushed 100% off-screen on 390 phone in Hebrew (left=-41..-3) and clipped in English, parent "?" button is 40×40 px (34×34 sideways), and all WebAudio sound effects are silent because window.EDSound is undefined (potion-lab--he-phone-step1.png)
- **princess-dress**: Bottom dress choices cut off at 1280×800 (+83 px) and on 390 phone step 3 (+57 px) (princess-dress--he-desktop-step1.png); speaker shrinks to 38×38 px sideways
- **puzzle-park**: Sideways phone step 2 cuts off the 4th puzzle piece at the bottom, shrinks pieces to 38×38 px (step 3 "See again" to 46×29 px), and shrinks guide caption to 5.4 px (puzzle-park--he-side-step2.png)
- **rhythm-tap**: "Hear the beat" button shrinks to 34 px tall on sideways phone (rhythm-tap--he-side-step1.png)
- **robot-code**: OK
- **sentence-train**: Word cards shrink to 29×32 px ("I"/"a") and speaker to 34–37 px on sideways phone (sentence-train--en-side-step3.png)
- **shape-match**: Step 3 ("Big and small") overflows 390 phone by +198 px cutting off bottom shapes (shape-match--he-phone-step3.png) and scrolls +76 px at 1280×800; sideways step 3 shrinks holes to 42×39 px and text to 8.4 px
- **sort-baskets**: OK
- **spell-it**: Sideways phone shrinks speaker and letter tiles to 28–32 px (spell-it--he-side-step2.png); step 3 scrolls +64 px at 1280×800
- **star-factory**: Step 3 scissor cut buttons are 34×34 px and crowded together on 390 phone with the "10" badge overlapping the cut line, top Reset button is cut off on 390 phone (left=-19 Hebrew, completely off-screen English), "?" / reset icons are 44×44 px (38×38 sideways), and all WebAudio sound effects are silent because window.EDSound is undefined (star-factory--he-phone-step3.png, star-factory--he-side-step1.png)
- **story-order**: OK
- **stream-crossing**: Little Bear is completely cropped off-screen on 390 upright phone (only burrow and stones show), parent "?" button is 40×40 px, and all WebAudio sound effects are broken/silent (window.EDSound is undefined and code calls non-existent EDSound.canPlay() / EDSound.tone()) (stream-crossing--he-phone-step1.png)
- **sun-mirror-valley**: 4th step chip ("The Whole Valley") is clipped and top Reset button pushed 100% off-screen on 390 phone in English (clipped in Hebrew), parent "?" button is 40×40 px, and all WebAudio sound effects are silent because window.EDSound is undefined (sun-mirror-valley--en-phone-step1.png)
- **tower-steps**: OK
- **unicorn-rainbow**: Bottom colour buttons cut off at 1280×800 (+79 px) (unicorn-rainbow--he-desktop-step1.png); sideways phone shrinks speaker to 43×43 px and "The plan" label to 9.2 px
- **weather-day**: OK
- **what-next**: Speaker button shrinks to 40×40 px on sideways phone step 3 (what-next--he-side-step3.png)
- **whispering-woods**: Girl with lantern is cropped off-screen on 390 upright phone, Hebrew catalog title has a typo ("פנס היער הלוחץ" instead of "פנס היער הלוחש"), parent "?" button is 40×40 px, and all WebAudio sound effects are broken/silent (window.EDSound is undefined and code calls non-existent EDSound.canPlay() / EDSound.tone()) (whispering-woods--he-phone-step1.png)
- **wizard-spell**: OK
