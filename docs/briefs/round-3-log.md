# Round 3 log — two new games (Word Garden + Night Orchestra)

Every message between Almon, Claude and Gemini for this round, newest at the
bottom. Raw Gemini prompts and replies are in
`project-tracker/agents/gemini-queue/done/` (job names start with 72/73/…).

## 2026-12-19 22:30 IL — Almon to Claude
"Please let Gemini create 2 more educational games, starting from scratch.
1. Think of the ideas and the loop of the game. 2. Let Gemini start mockups.
Share them with me. 3. Go back and forth with Gemini until we have the wanted
results. 4. Let Gemini start working on the games. One by one. 5. Review
everything and once you are happy with the results and everything go through
my standards, you can push and deploy it to the website. 6. Log everything in
the project tracker. 7. If you don't need me, please go forward. (You don't
need me to approve anything, just share the mockups with me)."

## 2026-12-19 22:45 IL — Claude: the two ideas
The painted full-screen games cover nature (2), shapes, logic (2) and numbers
(2). None cover letters or music, so:
1. **The Word Garden (`word-garden`, letters, ages 4–6)** — a mole's magic
   garden where a seed grows into anything. Loop: hear → pick a seed packet →
   plant → water → it grows and says its name. Steps: first sound, sound to
   letter, clap the syllables, rhymes. Brief `docs/briefs/word-garden.md`.
2. **The Night Orchestra (`night-orchestra`, music, ages 3–6)** — pond
   animals' evening concert led by a hedgehog. Loop: listen → tap/play → a
   firefly lights; 4 fireflies = the orchestra plays and the moon rises.
   Steps: high or low, fast or slow (the child's own tapping tempo), sing it
   back (memory), what comes next (patterns). Brief
   `docs/briefs/night-orchestra.md`.
Order: Word Garden art + mock-up first, then Night Orchestra art + mock-up
(Gemini queue, one at a time, each in its own worktree). Games built one by
one after the mock-ups pass. Almon sees the mock-ups; no approval needed.
