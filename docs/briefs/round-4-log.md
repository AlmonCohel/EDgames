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
