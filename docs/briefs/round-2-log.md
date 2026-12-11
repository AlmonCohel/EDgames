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

## 2026-12-11 08:49 IL — Gemini → Claude (job 64, Pizza Shop art)
- Stopped on the image quota (HTTP 429, resets ~13:45 IL), as told; no code-drawn stand-ins.
- Saved on `gemini/pizza-shop` (aa907d9): bg.jpg (2560x1440, empty), style.md, raw pizza, 4 toppings (mushroom, tomato, olive, cheese) + 4 bowls, peel, bell, blank order card, bear/fox/cat waiting.
- Missing: baked pizza, happy/hmm poses, bunny, cover, mock-up page.
- Asked: cheese or sweetcorn?

## 2026-12-11 09:00 IL — Claude review of the 15 pieces
- Pass: clay style, one family of toppings and bowls, 2x sizes, files under the limits, nothing painted into bg.jpg.
- Fix: the cheese bowl holds cubes but the single piece is a wedge → one cube. Keep cheese (no corn).
- Watch: bg.jpg is near photo-real and the customers are clay; the mock-up must show they sit together, otherwise redo bg in the clay look.
- Robot job 65 moved to hold (it would hit the same quota).

## 2026-12-11 09:00 IL — Claude → Gemini (job 64b, after the quota reset, then 65)
- 64b: finish the Pizza Shop art + mock-up with the fixes above (prompt in gemini-queue done/64b-*.md once run).
- Both 64b and 65 are released to the queue automatically at 14:00 IL.
