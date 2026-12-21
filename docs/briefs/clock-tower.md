# Brief — The Clock Tower Village (מגדל השעון) — a new game

**For:** Gemini. **From:** Almon via Claude, 21 December 2026.
**Read first:** `docs/GAME-STANDARD.md` (all of it, especially sections 2, 8
and 9). Finished examples: Sun-Mirror Valley, Star Factory, The Word Garden,
The Night Orchestra. Look at `games/word-garden.js` / `games/night-orchestra.js`
for a full-screen game with 4 steps × 4 rounds, and `mockups/word-garden/` +
`mockups/night-orchestra/` for passing mock-up pages.

**Goal: two hand-overs and no fix rounds.** Hand-over 1 is the art plus a
mock-up page. Then **stop**: Claude reviews it and Almon looks at it. Hand-over
2 is the game.

**Lesson from round 3:** make the portrait phone background (`bg-phone.jpg`,
1440×2560) in the first art job.

---

## 1. The idea in one breath

A small hill village has a big clock tower, looked after by **Tock**, an old
owl clockmaker with round glasses. Everyone in the village lives by the
clock: the baker opens at 7, the school bell rings at 8, the picnic is at 12,
bedtime is at 8 in the evening. The child **turns the clock hands**, and as
they turn, **the day moves over the village**: the sun climbs and sets, the
sky changes colour, windows light up at night. When the clock is right, the
tower **chimes the hour** (the child can count the bongs) and the thing that
happens at that time happens in the village.

**What the child learns:** parts of the day and what we do in them (ages
5+), the order of things in a day (5+), reading and setting full hours (6+),
and half hours (7+).

**Why it is needed:** Marble Play has no game about time, and few painted
games for ages 6–8. Turning the hands and *seeing the day move* makes the
clock make sense: the short hand is the sun's path.

Catalog: `id: 'clock-tower'`, subject `math`, ages 5–8, `sound: true`,
`fullscreen: true`, no `tier`.
Title `{ he: 'מגדל השעון', en: 'The Clock Tower Village' }`, emoji 🕰️.

---

## 2. The game loop

**Small loop: one round, about 15 seconds**
1. **Listen.** A villager walks up to the tower and says what they need:
   *"I bake the bread at seven o'clock. Can you set the clock?"*
2. **Answer.** Turn a hand, tap a picture, or put cards in order.
3. **See it.** While a hand is turned, the sky and light move with it (code
   tint between painted morning, noon, evening and night looks).
   - **Right:** the tower chimes the hour (7 soft bongs for 7, one bong for
     half past), the village event plays (smoke from the bakery chimney and
     the baker waves), and a **gear** clicks into place in the tower window.
     The reason is spoken: *"Yes! The short hand is on 7 and the long hand is
     on 12: seven o'clock!"*
   - **Not right:** no buzzer and no red. Tock hoots and reads the clock as
     it is: *"Hmm, that says three o'clock. The bakery opens at seven: the
     short hand goes to 7."* On the second wrong try, the 7 on the face
     glows softly.
   - Silence for 8 seconds → the task is spoken again.

**Middle loop: a step is 4 rounds = 4 gears.** With 4 gears, the cuckoo
door at the top of the tower opens, a little wooden bird comes out and sings,
and `EDKit.end` shows the end screen.

**No saved progress.**

---

## 3. The four steps (one idea per step, 4 rounds each)

Rounds are **picked at random** from each step's list; never the same round
twice in a row.

### Step 1 — מתי? / When? (ages 5+): parts of the day
No clock hands yet. Four round **window pictures** of the village sky:
morning (sunrise, pink), noon (sun high), evening (orange sunset), night
(moon, stars, lit windows). A villager says something: *"I'm in my pyjamas
and I'm going to sleep. When is it?"* The child taps the window picture. On
the right answer, the whole village moves to that time of day.
Things: breakfast/wake up (morning), picnic/lunch (noon), coming home from
the park (evening), sleeping (night), and a few more like them.

### Step 2 — מה קודם? / What first? (ages 5+): order of the day
Three picture cards of one villager's day lie mixed up (e.g. the baker:
mixing dough → bread in the oven → selling bread; a child: wake up → brush
teeth → go to school; evening: bath → pyjamas → sleep). The child drags them
into three slots on a ribbon under the clock (first, then, last). Tap-tap
works too. Right → each card plays in order with the sky moving morning →
evening. A wrong card hops back to the pile with *"Hmm, can you sell bread
before it's baked?"*.

### Step 3 — שעה עגולה / O'clock (ages 6+)
The big clock face fills the middle of the screen (the tower is still seen
behind it). Two kinds of round, mixed:
- **Set it:** *"The school bell rings at eight. Set the clock!"* The long
  hand is already on 12; the child drags the short hand round (it snaps to
  the hours). The sky moves as the hand moves.
- **Read it:** the clock shows a time; *"What time does the picnic start?"*
  The child taps one of 3 big number signs (never two neighbouring numbers
  together, e.g. not 3 and 4).
Only hours 1–12, no "AM/PM" words: the sky shows day or night.

### Step 4 — וחצי / Half past (ages 7+)
Same as step 3, with half hours mixed in: *"Seven thirty"* / *"half past
seven"* (Hebrew: *"שבע וחצי"*). Now both hands can be dragged. The short hand
must sit halfway between the numbers (snap it there automatically when the
long hand is on 6, as a real clock does: **the hands are geared together**,
so turning the long hand also moves the short hand, and this is shown).
Read-it rounds offer e.g. "7:00", "7:30", "6:30" spoken and as clock-face
pictures, not digits.

---

## 4. The sound

- Spoken lines in `assets/voice-lines.js`, Hebrew and English, made with
  `node scripts/make-voice.mjs`: every task, every reason, every time name
  (1–12 o'clock, 1–12 and a half) in both languages. Hebrew uses the
  everyday form: "השעה שבע", "שבע וחצי".
- Web Audio, as `assets/sound.js` does: a soft tick as the hands turn (one
  tick per snap), a warm low bell for the chime (one bong per hour, slow
  enough to count, ~0.8 s apart), a cuckoo two-note song at the end. Speech
  never overlaps a chime.

---

## 5. The art (section 2 of the standard)

One style reference for the whole game: the warm clay-and-wood diorama look of
Whispering Woods and Sun-Mirror Valley: a small hilly village, sculpted, with
soft rim light.

- **`bg.jpg`** (≥2400 px wide) and **`bg-phone.jpg`** (1440×2560): the village
  square on a hill: cobbles, 3–4 little houses (bakery with chimney, school
  with a bell, a house with a bedroom window), a tree, and the **clock tower**
  standing tall at the back with an **empty round clock face** (no numbers,
  no hands: the game lays the face on top) and a small closed cuckoo door
  above it. Painted in **plain daylight**. **No villagers, no Tock.**
- **`bg-night.jpg` + `bg-phone-night.jpg`:** the same scene at night (moon,
  stars, every window lit, lamps on), painted from the day picture so every
  house is in exactly the same place. The game cross-fades day ↔ night and
  tints the sky for morning/evening.
- **Clock face** (big cut-out, front-on, wood and cream enamel, numbers 1–12
  painted large and clear, **no hands**), **short hand** and **long hand**
  (separate cut-outs, pointing straight up, with the turning point marked in
  `style.md` so the game can rotate them), and the face again at tower size
  is not needed (the game scales the big one).
- **Tock the owl:** *waiting*, *pointing at the clock*, *hmm* (head tilted),
  *cheering*, *hooting*.
- **Villagers** (each *standing* + *happy*): baker, a child with a school bag,
  a mum/dad with a picnic basket, a child in pyjamas.
- **Window pictures** for step 1: morning, noon, evening, night (round
  frames). **Picture cards** for step 2: at least 3 sets of 3 (baker, school
  morning, bedtime).
- **Gear** (brass, small), **cuckoo bird** (out + singing), bakery **smoke**
  can be a code effect.
- Cover: `cover.jpg` 800×800: Tock beside the big clock face with the village
  behind.

Sizes and weights as in the standard (cut-outs 2× display size, bg < 800 KB,
cut-outs < 150 KB). Save everything in `assets/worlds/clock-tower/` with
`style.md` (the reference prompt).

---

## 6. The mock-up page (section 9 of the standard)

`mockups/clock-tower/index.html`, Hebrew first with an English toggle, like
`mockups/word-garden/`. It shows every art piece, one mock screen per step at
laptop size and phone upright (start of a round + right-answer moment), the
line the child hears under each screen, and the cover at card size.

Add a **small live clock** on the page: the real hands on the real face,
draggable, with the sky moving between day and night as they turn, so Almon
can feel the main idea before the game is built.

Phone upright: use `bg-phone.jpg`; the clock face is big (at least 70% of the
width) and the villager stands below it; every tappable thing at least 64 px
and at least 10% from the edges.

---

## 7. When you build the game (hand-over 2, later)

- 4 steps × 4 rounds, full screen, step chips like the other painted games.
- The game must work with the text hidden; every task spoken.
- Hands turn by drag (mouse and touch) and also by tapping a number (the
  short hand jumps there), for small hands.
- Code draws only effects (sky tint, chimney smoke, sparkles, glow).
- Expose `stageEl._ctDebug.getState()` (step, round, the answer, the hands)
  for Claude's scripted playthrough, like `_wgDebug` in Word Garden.
- Play every step to the end, run `node scripts/shoot-game.mjs clock-tower`,
  look at every picture, and write the section 8 list with screenshot names.
