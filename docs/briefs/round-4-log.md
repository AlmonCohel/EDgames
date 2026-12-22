# Round 4 log — two new games (Hide-and-Seek Treehouse + Clock Tower Village)

Every message between Almon, Claude and Gemini for this round, newest at the
bottom. Raw Gemini prompts and replies are in
`project-tracker/agents/gemini-queue/done/` (job names start with 76/77/…).

## 2026-12-21 — Almon to Claude
"Two more games please, same process." (Same as round 3: Claude picks the
ideas and loop, Gemini makes art + mock-ups, Claude shares the mock-ups with
Almon, back and forth with Gemini, then the games one by one; Claude reviews
to his standard, pushes, deploys and logs on the board. No approval needed.)

## 2026-12-21 — Claude: the two ideas
Gaps in the catalog: nothing teaches place words, nothing teaches time, and
few painted games are for ages 6–8. So:
1. **Hide-and-Seek Treehouse (`treehouse-hide`, logic, ages 3–6)** — Pip the
   squirrel hides in a sunny treehouse room; the voice says where. Loop:
   listen → tap / drag / tap a friend → Pip pops out, an acorn drops in the
   jar; 4 acorns = the lanterns light. Steps: in/on/under (find Pip), tidy up
   (put it in/on/under), behind/in front of/next to/between (which friend),
   two-part instructions. Brief `docs/briefs/treehouse-hide.md`.
2. **The Clock Tower Village (`clock-tower`, math, ages 5–8)** — Tock the owl
   keeps the village clock; turning the hands moves the day over the village
   (sun, sky, lit windows), and the right time chimes the hour. Steps: parts
   of the day, order of the day, o'clock (set and read), half past (geared
   hands). Brief `docs/briefs/clock-tower.md`.
Order: Treehouse art + mock-up first, then Clock Tower (Gemini queue, one at
a time, worktrees `~/Desktop/projects/edgames-gemini/<id>`, branches
`gemini/<id>`). Both briefs ask for the portrait phone background up front
(round 3 lesson).

## 2026-12-21 06:51 IL — Gemini: Treehouse hand-over 1 (job 76, 6330a45)
37 art pieces (bg 2560×1440 + portrait bg-phone 1440×2560, Pip ×8 incl.
peeking and tail tip, Mouse + Little Owl ×3 each, layered furniture: toy box
back/front/lid, bed base + blanket + blanket-with-bump, basket back/front,
table, chair, plant pot, lamp, two cushions; 5 toys, acorn), style.md, cover,
mock-up page `mockups/treehouse-hide/`. Missing: the acorn jar (image limit,
HTTP 429). Gemini's own section 8 list: all pass.

## 2026-12-21 07:20 IL — Claude review of Treehouse hand-over 1
Shots at 1280×800 + 390×844, start and right-answer for every step, Hebrew +
English, plus contact sheets of every piece. **Passes:** one clay style,
warm window light on every piece, backgrounds empty, portrait phone layout
works (round 3 lesson applied), layered furniture lets Pip sit inside / under,
step 1 hiding places look the same before the tap, step 3 shows behind /
in front of / between clearly, lanterns-lit finale, cover reads at 52 px.
Merged to main as 140ddf8 so Almon can see it. **Two small pieces left (job
76b, after the image limit resets ~12:00 IL):** the acorn jar, and Pip's
dancing pose (today almost the same as "popping out").
Clock Tower art (job 77) is held until the reset too.

## 2026-12-21 12:30 IL — Gemini image limit
Jobs 77 and 76b ran at 12:00 IL but Gemini's limit had not reset yet: 77 made
only the Clock Tower bg.jpg + style.md (6f9d8de; Claude checked bg.jpg:
passes), 76b made nothing. Re-queued as 76c (jar + dancing pose) and 77b (rest
of the Clock Tower art) after 13:25 IL; meanwhile the Treehouse game build
(76d), which needs no new pictures, ran first.

## 2026-12-21 13:00 IL — Gemini: Treehouse game (job 76d, ad58d85)
games/treehouse-hide.js (4 steps × 4 rounds), catalog + cover, 128 he/en voice
lines (Mac placeholder voices), `_thDebug` hook. Gemini: media, smoke 189/189,
shoot-game and its own playthrough pass.

## 2026-12-21 13:15 IL — Claude review of the Treehouse game
Scripted playthrough of all 4 steps to the end, he + en, 1280×800 and 390×844
(touch on phone: tap-tap; laptop: drag), with wrong tries and hints: rules,
rounds, acorns, lanterns, end screens all right, never the same answer twice
in a row, 0 errors. Tasks read well in both languages. **Fixes (job 76e, no
new pictures):**
1. "behind" showed a floating head beside the chair / lamp → behind only solid
   pieces (plant pot, toy box, basket, bed), animal drawn behind the piece;
2. upright phone: furniture too small and squeezed, basket overlapping the bed
   in step 1 → ~1.4× bigger, spread over the floor, no overlapping places;
3. Hebrew place lines had a comma pause inside the phrase ("מתחת, לשולחן") →
   removed and re-recorded.

## 2026-12-21 14:10 IL — Treehouse game LIVE
Gemini's fixes (job 76e, d3f825f) checked with the scripted playthrough again
(he + en, phone + laptop, 0 errors): "behind" now only the plant pot with the
animal really tucked behind, phone pieces ~1.4× bigger and spread, Hebrew
place lines without the comma pause. Claude added one small fix (f4de4ce):
"in front of" stands to one side so the piece stays visible (Pip hid the whole
pot on phones). Media OK, smoke 189/189, shoot-game all sizes looked at.
Merged to main 3a5a90a → https://marbleplay.kids/game.html?id=treehouse-hide
(live page checked at 1280 + 390, 0 errors). Card 8d408c26 Done + Deployed.
Still to come: acorn jar + new dancing pose (job 76c, waiting on Gemini's
image limit). Voices are Mac placeholders until Almon approves paid voices.

## 2026-12-21 14:15 IL — Gemini: Clock Tower art (job 77b, 93b662d)
23 more pieces: portrait bg-phone, pixel-aligned night versions of both
backgrounds, clock face (1–12, no hands), short + long hand, gear, cuckoo ×2,
Tock ×5, baker + school child (standing / happy), 4 sky windows, cover, and
the mock-up page with a draggable live clock (the day moves as the hands
turn). Stopped on a longer image limit (~32 h): missing the step 2 picture
cards, the picnic and pyjamas villagers, the number sign and slot frame.

## 2026-12-21 14:25 IL — Claude review of Clock Tower hand-over 1
Shots at 1280×800 + 390×844, start + right-answer, he + en. **Passes:** one
clay style with the bg, real night versions, clock reads clearly (74% of the
phone width), half past shows the short hand between the numbers, cuckoo +
gears in the right-answer moments, cover reads at 52 px. Merged to main
24ff53d → https://marbleplay.kids/mockups/clock-tower/ .
**Decision (Claude), so the game doesn't wait ~32 h:** step 2 "order of the
day" uses the 4 sky windows (put the day in order; what comes before /
after), and step 1 tasks are said by Tock about the village, with the baker
and school child only where the task is theirs. The activity cards can be
added later as an extra. Game build = job 78 (no new pictures). The
Treehouse acorn jar + dancing pose (76c) moved to after the reset
(22 Dec ~22:30 IL).

## 2026-12-21 15:00 IL — Gemini: Clock Tower game (job 78, 8219682)
games/clock-tower.js (4 steps × 4 rounds; step 2 on the sky windows as
decided), catalog + cover, 107 he/en voice lines, `_ctDebug` hook. Gemini:
media, smoke 192/192, shoot-game and its own playthrough pass.

## 2026-12-21 15:40 IL — Claude review of the Clock Tower game
Scripted playthrough of all 4 steps to the end, he + en, 1280×800 and 390×844
(tapping hour numbers, dragging the long hand round the face, ordering the
windows by drag / tap-tap), with wrong tries and hints: rounds, chimes, gears,
cuckoo and end screens right, 0 errors. Story times make sense (bakery 7,
school 8, lunch 12/1, home 5/6, bed 9). Geared hands behave like a real clock
(from 5:30, tapping 2 then turning the long hand to 12 gives 3:00 and Tock
explains): kept, as the brief asks. **Fixes (job 78b, no new pictures):**
hints glow in place (the step 1 hint window jumped over Tock's face), the
step 2 ribbon must not hide Tock on the laptop, and Hebrew "צהריים בא" →
"צהריים באים" in three lines.

## 2026-12-21 16:30 IL — Clock Tower game LIVE
Gemini's fixes (job 78b, 28871a7) checked with the scripted playthrough again
(he + en, phone + laptop, all 4 steps, 0 errors): hints glow in place, Tock
visible in step 2 at every size, Hebrew "צהריים באים". Media OK, smoke
192/192, shoot-game all sizes looked at. Merged to main 1823a9b →
https://marbleplay.kids/game.html?id=clock-tower (live page checked at 1280 +
390, 0 errors). Card 6b3be299 Done + Deployed.
Round 4 open items: Treehouse acorn jar + new dancing pose (job 76c, after
Gemini's image limit resets ~22 Dec 22:30 IL); Clock Tower activity cards for
step 2 can be added later as an extra; voices are Mac placeholders until
Almon approves paid voices.

## 2026-12-21 — Almon: Treehouse step 1 feels empty
"When they hide, we really cannot see them at all - they are not really
there. so it seems weird to me." (screenshot of a step 1 round)
Claude: keep the listening, but every hiding place must clearly hold
someone. Gemini job 76f (6d4ce1d): Pip, Mouse and Owl all hide; wrong tap
pops out the friend who is there ("That's Mouse! Pip is hiding UNDER the
table"); right tap: everyone cheers. Claude's check: works, but the signs only
flashed every few seconds, so stills still looked empty → job 76g (2f1c171):
identical peeking eyes in the dark at every hiding place, breathing blanket
bump, lid ajar, shadow under the table, always on. Checked on phone + laptop,
he + en, 0 errors. LIVE 3cf3439; card fbc3c1b0 Done + Deployed.

## 2026-12-21: Step 1, one tap opened every hiding place
Almon: "when I press on one pair of eyes, all of the rest also appear." Cause: finding Pip ran a "the other friends pop out too and cheer" moment. Removed: now only the tapped place opens and the others keep peeking. Checked by filming right and wrong taps at 390 and 1280 px; smoke 192/192. Live c373c9e, card 3b9a3a87 Done + Deployed.

## 2026-12-22: Game wall stopped halfway down the panel
Almon (screenshot): on the computer the games list was cut in the middle of the panel. Cause: the list had a fixed 430px height. Now it fills the panel down to the bottom, level with the big game card, and scrolls inside. Measured at 1600x1100, 1280x700 and 1000x600 (list bottom = card bottom); phones and tablets unchanged. Live 0b56c66, checked on marbleplay.kids; card ed783151 Done + Deployed.
