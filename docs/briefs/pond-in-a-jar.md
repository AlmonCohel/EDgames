# Brief — Pond in a Jar (בריכה בצנצנת) — a new game

**For:** Gemini. **From:** Almon via Claude, 6 December 2026.
**Read first:** `docs/GAME-STANDARD.md` (all of it, especially sections 2, 8
and 9). Whispering Woods, Stream Crossing and Sun-Mirror Valley are the
finished examples. Look at `games/sun-mirror-valley.js` for how a full-screen
game with 4 steps × 4 rounds is put together.

**Goal: two hand-overs and no fix rounds.** Hand-over 1 is the art plus a
mock-up page. Then **stop and wait for Almon's OK.** Hand-over 2 is the game.

---

## 1. The idea in one breath

A glass jar of water sits on a sunny windowsill. At first it is empty and a bit
murky. The child keeps it alive and makes it grow into a little pond with
plants, a snail, fish and a frog that hatches from eggs and grows **over real
days**. Something in the jar always needs help. The child **looks** at what is
wrong, **picks** what might help, **drops it in**, and **sees why** it worked
or why it didn't.

**What the child learns** (gan to grade 2 science):
- Living things need food, light, clean water and air.
- Who eats what.
- How a frog grows: egg → tadpole → tadpole with legs → small frog → frog.
- How a scientist thinks: look → guess → try → see why. That loop is the game.

**What makes it different from every other Marble Play game:** the jar
**stays**. What the child put in is still there on the next visit, and the frog
keeps growing between visits. It is the first game a child comes back to see.

Catalog: `id: 'pond-in-a-jar'`, subject `nature`, ages 3–8, `sound: true`,
`fullscreen: true`, no `tier` (Almon decides that later).
Title `{ he: 'בריכה בצנצנת', en: 'Pond in a Jar' }`, emoji 🫙.

---

## 2. The game loop

**Small loop: one round, about 15–20 seconds**
1. **Look.** The jar shows a sign, with no text. A fish gasps at the top, the
   glass turns green, the plant droops, or the frog stares at empty air.
2. **Guess.** A tray holds 3 things (4 in step 4). Only one of them helps.
3. **Try.** The child drags one thing into the jar (a tap also works on the
   tray: it flies in).
4. **See why.**
   - **Right:** the world fixes itself slowly and beautifully. The plant
     unfurls and gives off bubbles, the fish swims down and does a happy loop.
     Then the fact is spoken: *"Plants make air for fish!"* It goes into the
     Pond Diary (section 4).
   - **Not right:** no buzzer and no red. The creature shows why: the frog
     sniffs the snail and turns away, the fish ignores the flies. Then the
     reason is spoken (*"Frogs eat bugs that fly"*), the thing floats back to
     the tray, and the child tries again.

**Middle loop: a step is 4 rounds = one day in the jar.** Light moves from
morning to sunset across the 4 rounds (a code tint only). The jar gets clearer
and fuller after each right answer. At the end of the step the jar glows at
dusk, and `EDKit.end` shows the end screen.

**Big loop: the jar is kept.**
- Saved in `localStorage` under `edgames-pond-v1`, with each read and write in
  `try/catch`. If saving fails, the game still works with a fresh jar.
- What is saved: the creatures and plants living in the jar, the frog's stage,
  the day of the last visit and the diary facts found.
- **First time:** the jar is empty (sand and pebbles only). Finishing step 1
  for the first time puts **frog eggs on a leaf** into the jar as a gift.
- **The frog grows between real days:** eggs → tadpole → tadpole with legs →
  small frog → frog on the lily pad. It moves up **one stage per new calendar
  day** with a visit, never more than one stage per day. When the game opens on
  a day the frog grew, a 3-second moment plays first: the jar zooms in on it
  and a line is spoken, *"Look! The tadpole grew legs!"* Then play starts.
- The things a child adds in a round stay in the jar, up to a cap (2 fish,
  1 snail, 2 plants), so the jar never turns into a mess.
- The rounds still work whatever the jar holds: a round brings in the creature
  it needs if it isn't there yet ("A fish came to live in the jar!").
- A small **"Start a new jar"** button for the parent lives in the parent menu
  behind the small button, never on the play screen.

---

## 3. The four steps (one idea per step, 4 rounds each)

Each round is **picked at random** from the step's list, with a different
random set of wrong answers each time and **random places on the tray**. Never
the same round twice in a row.

### Step 1 — מה חסר? / What's missing? (ages 3+)
The idea: **what living things need.**

| Sign in the jar | Right | Wrong options to pick from | Spoken when right |
|---|---|---|---|
| Fish gasps at the top, no bubbles | water plant | snail, fish food, stone | Plants make air for fish! |
| Glass going green and spotty | snail | fish food, rainwater, stone | Snails eat the green off the glass! |
| Fish looks hungry, mouth open, swims to the top | fish food | plant, stone, snail | Yum! Fish need food. |
| Curtain closed, jar dark, plant droops | tug the curtain open (the curtain is the "tray item") | fish food, snail | Plants need sun to grow! |
| Water low and cloudy | rainwater can | fish food, stone | Fish need clean water! |

**Fish food is counted:** each tap or drag drops one flake, and the voice
counts *"one… two… three!"* while the fish eats each flake. The fish gets
round and happy after 3 and stops eating. There is no number target, so this is
still one idea.

### Step 2 — מי אוכל מה? / Who eats what? (ages 5+)
The idea: **food chains.** A creature is hungry, and the tray holds foods.

| Hungry | Right | Wrong options | Spoken when right |
|---|---|---|---|
| Frog (sitting on the lily pad, looking up) | flies (they buzz above the jar, and the frog's tongue catches one) | fish food, leaf | Frogs eat flies! |
| Fish | fish food | flies, stone | Fish eat little bits of food! |
| Snail | green film on the glass (the child drags the snail to it) | flies, fish food | Snails eat the green! |
| Tadpole | soft green plant | flies, fish food | Tadpoles eat soft green plants! |

**Reverse round** (1 of the 4 rounds, at random): one food is shown, the tray
holds creatures. *"Who eats the flies?"* → the child drags the frog.

### Step 3 — גדלים / Growing up (ages 5+)
The idea: **how a frog grows.** This step uses its own pieces, separate from the
frog that grows in the saved jar.

- **"What comes next?"** (2 rounds): one stage sits on a leaf, and the tray
  holds 3 stages. The child drags the next one. The right answer plays a short
  grow animation from one stage into the next.
- **"Put them in order"** (1 round): 4 stages are mixed on the tray, and there
  are 4 empty spots along a reed. Each correct drop is spoken (*"First the egg…
  then the tadpole…"*).
- **"The small frog is tired of swimming"** (1 round): right = a stone or lily
  pad to climb out on, wrong = fish food or the snail. Spoken: *"A small frog
  needs a stone to climb out of the water!"*

### Step 4 — מה יקרה? / What will happen? (ages 7–8)
The idea: **guess first, then test.** Each round has 3 parts.
1. **The change:** something is done to the jar, shown with art and spoken.
   *"What if we put in 5 more fish?"*
2. **Guess:** the child picks one of 3 **picture cards** (made by layering the
   real cut-outs in a small card frame, never text): fish gasping / green glass
   / cloudy water / everyone happy.
3. **Watch:** the jar plays it in fast-forward (2–3 seconds), whatever the child
   guessed. If the guess was right: *"You guessed it!"* If not: *"Let's see…
   oh! The fish need more air."* Then **the child fixes it** with the tray, using
   the step 1 items.

| Change | What happens | Fix |
|---|---|---|
| 5 more fish | fish gasp at the top | add a plant |
| The snail goes on a trip | glass turns green | bring the snail back |
| The whole food pot is tipped in | water goes cloudy | rainwater |
| Curtain closed for many days | plant droops, fish gasp | open the curtain |
| One more plant | everyone happy (**no problem!**) | nothing to fix: the child taps "all good" |
| The small frog has no stone | it swims, tired | add a stone |

The "everyone happy" scenario matters: not every change is bad, so the child
has to think instead of always guessing "something goes wrong".

---

## 4. The Pond Diary (יומן הבריכה)

A small book button in the corner. It opens a page with 12 sticker spots. Each
fact the child finds turns its spot into a picture (made from the cut-outs),
and tapping it speaks the fact again. Spots not found yet are soft outlines.
The parent can see at a glance what the child has learned.

| # | Hebrew | English |
|---|---|---|
| 1 | צמחים עושים אוויר לדגים. | Plants make air for fish. |
| 2 | חלזונות אוכלים את הירוק שעל הזכוכית. | Snails eat the green off the glass. |
| 3 | צמחים צריכים שמש כדי לגדול. | Plants need sun to grow. |
| 4 | דגים צריכים מים נקיים. | Fish need clean water. |
| 5 | דגים צריכים אוכל. | Fish need food. |
| 6 | צפרדעים אוכלות זבובים. | Frogs eat flies. |
| 7 | ראשנים אוכלים צמחים ירוקים ורכים. | Tadpoles eat soft green plants. |
| 8 | צפרדע מתחילה כביצה קטנה. | A frog starts as a tiny egg. |
| 9 | לראשן צומחות רגליים. | A tadpole grows legs. |
| 10 | צפרדע קטנה צריכה אבן כדי לצאת מהמים. | A small frog needs a stone to climb out. |
| 11 | כשיש יותר מדי דגים, אין מספיק אוויר. | Too many fish means not enough air. |
| 12 | יותר מדי אוכל מלכלך את המים. | Too much food makes the water dirty. |

---

## 5. Words and voice

- Every round's exact task is spoken (`assets/voice-lines.js`, both
  languages, `node scripts/make-voice.mjs`). Examples:
  - *"The fish needs help. What's missing?"* / *"הדג צריך עזרה. מה חסר?"*
  - *"The frog is hungry. What does a frog eat?"* / *"הצפרדע רעבה. מה צפרדע אוכלת?"*
  - *"What comes next?"* / *"מה בא אחר כך?"*
  - *"What if we put in 5 more fish? What will happen?"* / *"מה יקרה אם נכניס עוד 5 דגים?"*
- Wrong-answer lines explain, never judge: *"Frogs eat bugs that fly. Try
  again!"* / *"צפרדעים אוכלות חרקים שעפים. ננסה שוב!"*
- **Words a 4-year-old uses.** Never "oxygen", "algae", "ecosystem",
  "metamorphosis", "habitat" or "photosynthesis". Use air, the green, home,
  grow, sun.
- Hebrew: צמח מים, חילזון, דג, צפרדע, ראשן, ביצים, זבובים, אוכל לדגים, מי
  גשם, וילון, אבן, עלה של שושנת מים.

---

## 6. Hand-over 1 — the art and the mock-up (then STOP)

Put everything in `assets/worlds/pond-in-a-jar/` with `style.md`, in the house
clay-diorama style (the warm Whispering Woods material, but **afternoon
sunlight from the window**, soft and golden).

**`bg.jpg`** (≥2400 px wide): a wooden windowsill and a garden blurred through
the window. In the middle is **one big, round glass jar** of clear water with
sand and a few pebbles on the bottom and a little air above the water.
**Nothing living is painted in**: no plants, animals, lily pad, eggs or
curtain. The jar is tall, so it also fills a phone held upright.

**Cut-outs** (transparent PNG, ≥2× display size, same light from the window
side, each with a soft contact shadow where it touches sand or glass):

| Thing | States |
|---|---|
| fish | swimming, gasping (at the top, mouth open), hungry, happy (round belly), sleeping |
| snail | crawling, eating (on the glass), tucked in |
| frog | sitting, hungry (looking up), catching (tongue out), happy |
| frog life cycle | egg clump on a leaf, tadpole, tadpole with legs, small frog (tail stub) |
| water plant | drooping, healthy (tall, leafy) |
| lily pad | one |
| stone | one stone to climb on (2 sizes are fine) |
| fly | 2 wing frames (tiny; code makes it hover) |
| fish food | pot (closed / tipped), single flake |
| rainwater can | standing, pouring |
| curtain | open, closed (it hangs in front of the window and must line up with the painted window frame) |
| green film | an overlay of green spots for the inside of the glass, faded in and out by code |
| tray | the wooden tray the 3–4 choices sit on |
| diary | closed book (the button), an open page background |

**Code draws only effects:** bubbles, the water tint (clear / cloudy / green),
light rays through the water, ripples where things drop in, the day-to-sunset
tint and sparkles.

**`cover.jpg`** 800×800: the jar on the sill with a happy fish, the plant and
the frog on the lily pad, in warm light, with no text.

**Mock-up page** `mockups/pond-in-a-jar/index.html` (section 9 of the
standard). Hebrew first, with an English toggle. It shows:
- every art piece in every state,
- for **each of the 4 steps**, a round's start and its "right answer" moment at
  **laptop size and phone held upright**, built from the real files layered
  with HTML/CSS, with the spoken line under each,
- the "the tadpole grew legs!" opening moment,
- the diary page with some stickers found and some still outlines,
- the cover at card size.

**Layout to show in the mock-up:** on a laptop the jar is in the middle and the
tray is beside it on the windowsill. On a phone held upright the jar fills the
top ~70% and the tray is a row along the bottom. Every tray item is a target of
at least 64 px.

Branch `gemini/pond-in-a-jar`, commit, push and hand over with a link to the
mock-up page on the branch (the mock-up becomes live on marbleplay.kids only
after Claude merges it). **Do not write game code yet.**

## 7. Hand-over 2 — the game (only after Almon's OK)

- `games/pond-in-a-jar.js` plus the catalog entry from section 1, `fullscreen:
  true`, steps as `SETS` with the 4 steps above.
- The cover goes through `assets/covers.js` → `cover.jpg`.
- Everything in sections 2–5, with random rounds, random tray places and spoken
  counting for the fish food.
- **Test the saved jar:** a fresh jar, a jar after step 1 (eggs arrive), and a
  jar with the saved day set to yesterday (the frog grows and the opening moment
  plays). Also test with `localStorage` blocked: the game still runs.
- Run `node scripts/shoot-game.mjs pond-in-a-jar`, look at every picture, play
  every step to the end at phone and laptop size, and write the section 8
  pass/fail list with a screenshot name for each item.
- Push the branch and hand over with the 5-line note.

---

## 8. Almon's notes on the mock-up (7 December 2026), to fix before the game

He said "overall looks good", so the game is built right after these fixes,
with no separate review round in between.

1. **The window shows through the jar when the curtain is closed.** The
   window cross is painted into `bg.jpg`, so it stays visible through the
   glass while the closed curtain hides the window. Make a second background,
   **`bg-curtain-closed.jpg`**, from the same painting with the curtain closed
   (same camera, jar, sill and sand): the window is hidden, the room is dimmer,
   and only soft cloth light shows through the jar, with no window cross and no
   garden. The game cross-fades `bg-curtain-closed.jpg` → `bg.jpg` (~1 s) when
   the child opens the curtain. Remove the vertical pole that shows in the
   middle of the closed curtain. In every "curtain closed" screen, nothing seen
   through the jar may belong to the window.
2. **The tray looks cheap.** It was code-rendered and looks like flat beige
   plastic pasted on top. Redraw it with image generation as real art: a
   carved wooden tray in the **same wood and light as the windowsill**, with
   a soft contact shadow, sitting **on** the sill (not hanging over its front
   edge). On a laptop it rests on the sill next to the jar.
3. **Redraw the other code-rendered props as real art** too, now that the image
   quota has reset: curtain open/closed, rainwater can, food pot and flake,
   flies, diary, green film. Use the same style reference as the creatures.
4. **Step 4:** the tray items are too small (the two curtain icons are tiny),
   so make every tray item about the same size as the snail. Make the
   "green glass" guess card readable at a glance (a small jar with green glass
   and the snail away, not a pale blur).

Update `mockups/pond-in-a-jar/index.html` with the new art and show the
closed-curtain screen and the moment the curtain opens.
