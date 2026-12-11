# Brief — Code the Robot rebuild (מתכנתים רובוט)

**For:** Gemini. **From:** Almon via Claude, 11 December 2026.
**Order:** 2 of 2 in the second bigger-pass round (after `pizza-shop.md`).
**Read first:** `docs/GAME-STANDARD.md` (all, especially sections 2, 7, 8 and 9).
Finished examples: Whispering Woods, Stream Crossing, Sun-Mirror Valley, Pond in a Jar.

**Goal: one art hand-over and one game hand-over, with no fix rounds.**

## Why it is getting a bigger pass

It is one of the three games in the first paid plan (סקרנים / Explorers), yet it
is an empty grey grid with an emoji robot and an emoji battery, small arrow
buttons, and a program line that reads like a form field. There is no place,
no reason to go, and the plan the child writes is hard to see.

## Keep

- The idea: plan ALL the steps first (arrows), press Go, and watch the robot
  run the plan. This is the "first taste of coding" — do not turn it into
  step-by-step steering.
- The three levels: empty board → with walls → shortest way only. Add a fourth
  mixed step.
- Remove the last step, clear the plan, and a run that fails shows where.

## Hand-over 1 — the art (show Almon before writing code)

`assets/worlds/robot-code/` with `style.md`, in the house clay-diorama style.

- **`bg.jpg`** (≥2400 px): a garden or workshop floor seen from above at a
  slight angle, with a clear tiled area that the grid sits on (5×5 at most).
  **No robot, no goal, no walls painted in.**
- **Cut-outs** (2× display size, with a ground shadow): the robot facing
  each of the 4 directions + cheering + bumped ("oops"), the goal (something a
  child wants the robot to reach — e.g. a charging flower or a lost battery
  with a face), 2–3 kinds of walls/obstacles (crate, bush, puddle), and the
  arrow cards (left/up/down/right) as chunky physical tiles.
- **The plan strip**: a visible track/conveyor where the arrow cards sit in
  order, big enough to read on a phone; during the run the current card lights up.
- **`cover.jpg`** 800×800: the robot reaching the goal along a lit path.
- **Mock-up page** `mockups/robot-code/index.html`, one mock screen per step,
  laptop and phone upright, Hebrew first. Push the branch and stop.

## Hand-over 2 — the game

- **`fullscreen: true`**; the board fills the screen. On a phone held upright
  the whole grid, the plan strip and the 4 arrow cards are on screen (64 px+).
- **Simple step names**, e.g. דרך פתוחה / Open path, עם מכשולים / Obstacles,
  הדרך הקצרה / Shortest way, הכול ביחד / All together.
- **The world reacts**: the robot walks tile by tile with the current card lit;
  bumping a wall → robot wobbles and says "oops", the path so far stays drawn;
  reaching the goal → cheer + goal animation. No buzzer.
- **Speak each round's task** ("Help the robot reach the battery!").
- **Random every round**: robot start, goal and walls, always solvable; in the
  shortest-way step, show how many cards are allowed as empty slots.
- **Cover** via `assets/covers.js` → `cover.jpg`. Rewrite the blurb plainly.

Run `node scripts/shoot-game.mjs robot-code`, look at every shot, play every
step to the end, push the branch, and give the section 8 pass/fail list.
