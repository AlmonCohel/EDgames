# Brief — Pizza Shop rebuild (הפיצרייה)

**For:** Gemini. **From:** Almon via Claude, 11 December 2026.
**Order:** 1 of 2 in the second bigger-pass round (then `robot-code.md`).
**Read first:** `docs/GAME-STANDARD.md` (all, especially sections 2, 7, 8 and 9).
Finished examples: Whispering Woods, Stream Crossing, Sun-Mirror Valley, Pond in a Jar.

**Goal: one art hand-over and one game hand-over, with no fix rounds.**

## Why it is getting a bigger pass

It is one of the three games in the first paid plan (סקרנים / Explorers, "bigger
games, with more to do"), yet it looks like the free ones: a flat yellow circle
for the pizza, emoji toppings, an order note with tiny numbers, all in a white
card that fills about a third of a laptop screen. No shop, no customer, no oven.

## Keep

- The idea: a customer orders (e.g. 3 mushrooms + 2 tomatoes), the child puts
  exactly that on the pizza, serves it, and the customer reacts.
- Counting toppings, and tapping a topping on the pizza to take it off again.
- The three levels: one kind of topping → two kinds → three kinds.

## Hand-over 1 — the art (show Almon before writing code)

`assets/worlds/pizza-shop/` with `style.md`, in the house clay-diorama style.

- **`bg.jpg`** (≥2400 px): a small warm pizza shop seen from behind the counter:
  wooden counter in front, a brick oven behind, a serving hatch / window where
  customers appear. **No pizza, no toppings, no customers painted in.** Clear
  counter space for the pizza and the topping bowls.
- **Cut-outs** (2× display size, sitting on the counter with a soft shadow):
  - the pizza base (raw dough + sauce) and the same pizza baked;
  - 4 toppings, each a single piece the child places (mushroom slice, tomato
    slice, olive, cheese/corn — one family, same size and light), plus their
    4 bowls on the counter;
  - 4–5 customers (animals, house style) × waiting / happy / "hmm, not quite";
  - an order card / speech bubble showing the order as **pictures with big
    countable dots or numbers** (readable by a 4-year-old who can't read);
  - a pizza peel or "serve" bell for the serve action.
- **`cover.jpg`** 800×800: a happy customer taking a pizza at the hatch.
- **Mock-up page** `mockups/pizza-shop/index.html`, one mock screen per step,
  laptop and phone upright, Hebrew first. Push the branch and stop.

## Hand-over 2 — the game

- **`fullscreen: true`**; the shop fills the screen. On a phone held upright the
  customer, the pizza and the bowls are all on screen; toppings drag or tap
  (64 px+ targets). Drag from a bowl onto the pizza, or tap a bowl to add one.
- **Simple step names**, e.g. תוספת אחת / One topping, שתי תוספות / Two
  toppings, שלוש תוספות / Three toppings, כל המשמרת / The whole shift (mixed).
- **Toppings land where dropped** (inside the pizza), not on fixed spots, and
  never stack exactly on top of each other.
- **The world reacts**: serve → pizza slides into the oven, comes out baked,
  goes to the customer, who cheers and leaves; the next customer walks in.
  Wrong count → the customer looks at the pizza, says what is missing or extra
  ("I asked for 3 mushrooms, I see 2"), no buzzer, the child fixes it.
- **Speak each round's order** in the customer's line ("Two mushrooms and one
  tomato, please!").
- **Random every round**: customer, toppings and counts (counts 1–5, never all
  the same in step 3–4).
- **Cover** via `assets/covers.js` → `cover.jpg`. Rewrite the blurb plainly.

Run `node scripts/shoot-game.mjs pizza-shop`, look at every shot, play every
step to the end, push the branch, and give the section 8 pass/fail list.
