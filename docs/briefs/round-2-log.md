# Bigger-pass round 2 — communications log (Pizza Shop, Code the Robot)

Every message between Almon, Claude and Gemini for this round, newest at the bottom.
Full Gemini prompts and raw replies: `project-tracker/agents/gemini-queue/done/<nn>-edgames-*.md` / `.log`.

## 2026-12-11 08:30 IL — Almon → Claude
1. What are the next two games we want to redesign? Start the process.
2. Move the work to Gemini and review it before bringing it to me.
3. Log all communications.

## 2026-12-11 — Claude: choice of games
- The 4 games of the 26 Nov sort (Sun-Mirror, Potion Lab, Star Factory, Circuit Lab) are all rebuilt and live, so there was no queued "next".
- Picked the paid games that still have the old flat look. **Pizza Shop** and **Code the Robot** are 2 of the 3 games in the first paid plan (Explorers, "bigger games, with more to do") and still look like the free ones. Each has an easy place and character to paint (a shop with customers; a robot on a garden board).
- Colour Lab, the third Explorers game, is left out because it overlaps Potion Lab (both are about mixing).
- Briefs: `docs/briefs/pizza-shop.md`, `docs/briefs/robot-code.md` (de61486).

## 2026-12-11 08:38 IL — Claude → Gemini (queue 64, 65)
- 64 `pizza-shop` hand-over 1 (art + mock-up), branch `gemini/pizza-shop`.
- 65 `robot-code` hand-over 1 (art + mock-up), branch `gemini/robot-code`.
- Both: no game code, no catalog change, never push main, screenshots at 1280x800 and 390x844, section 8 self-check, stop if the image quota runs out.
