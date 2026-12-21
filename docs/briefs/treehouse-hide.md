# Brief — Hide-and-Seek Treehouse (מחבואים בבית העץ) — a new game

**For:** Gemini. **From:** Almon via Claude, 21 December 2026.
**Read first:** `docs/GAME-STANDARD.md` (all of it, especially sections 2, 8
and 9). Finished examples: Whispering Woods, Pond in a Jar, The Word Garden,
The Night Orchestra. Look at `games/word-garden.js` / `games/night-orchestra.js`
for a full-screen game with 4 steps × 4 rounds, and `mockups/word-garden/` +
`mockups/night-orchestra/` for passing mock-up pages.

**Goal: two hand-overs and no fix rounds.** Hand-over 1 is the art plus a
mock-up page. Then **stop**: Claude reviews it and Almon looks at it. Hand-over
2 is the game.

**Lesson from round 3:** make the portrait phone background (`bg-phone.jpg`,
1440×2560) in the first art job. A wide background shrunk onto an upright
phone leaves empty sky and tiny pieces.

---

## 1. The idea in one breath

Pip, a little red squirrel, lives in a cosy treehouse room with a round
window, and loves hide-and-seek. Pip hides, and a friendly voice tells the
child **where** Pip is: *"Pip is hiding UNDER the bed!"* The child taps the
right place, and Pip pops out giggling. Later Pip asks the child to **put
things** in the right place (tidy-up time), then to find **which friend** is
behind, next to or between things. Every right answer drops a shiny **acorn
into Pip's jar** on the shelf; 4 acorns and Pip throws a little party: the
string of lanterns across the room lights up.

**What the child learns** (gan language and space): the place words
**in, on, under** (ages 3+), **behind, in front of, next to, between** (ages
4+), and following a **two-part instruction** (ages 5+).

**Why it is needed:** Marble Play has no game for place words, and they are
a core gan language goal. The answer is only in the spoken sentence, so the
child must listen to the place word itself.

Catalog: `id: 'treehouse-hide'`, subject `logic`, ages 3–6, `sound: true`,
`fullscreen: true`, no `tier` (Almon decides that later).
Title `{ he: 'מחבואים בבית העץ', en: 'Hide-and-Seek Treehouse' }`, emoji 🐿️.

---

## 2. The game loop

**Small loop: one round, about 10–15 seconds**
1. **Listen.** Pip covers his eyes or waves, and the task is spoken.
2. **Answer.** Tap a place, drag a toy, or tap a friend (see the steps).
3. **See it.**
   - **Right:** Pip pops out with a giggle (or the toy lands with a little
     bounce and sparkle), and an acorn rolls across the shelf into the jar.
     The reason is spoken with the place word stressed: *"Yes! Pip was
     UNDER the bed!"*
   - **Not right:** no buzzer and no red. The tapped place shows what is
     really there (a sock, a book, nothing), Pip giggles from his real spot
     (a tail tip wiggles there), and the voice says *"Not on the bed…
     listen: UNDER the bed."* On the second wrong try, the right place glows
     softly.
   - Silence for 6 seconds → the task is spoken again.

**Middle loop: a step is 4 rounds = 4 acorns.** After the 4th acorn the
lanterns light up, Pip dances, and `EDKit.end` shows the end screen.

**No saved progress.**

---

## 3. The four steps (one idea per step, 4 rounds each)

Each round is **picked at random** from the step's list. Never the same round
twice in a row, and the right answer is never in the same place twice in a
row. The furniture moves between rounds (2–3 pieces swap spots), so the child
can't learn the place by heart.

### Step 1 — איפה פיפ? / Where's Pip? (ages 3+): in, on, under
Pip hides while the child watches the room (a quick "1, 2, 3!" with the room
dimmed, so the child can't see where he went). Three hiding places are open
in the room, each a different place word: **in** the toy box, **on** the bed
(under the blanket bump, or on top of the cushion pile), **under** the table.
Rounds 1–2 use two places, rounds 3–4 use three. **Nothing on screen gives
the answer away** (section 8 item 1): every hiding place looks the same
before the tap (each has a small bump or shadow, or none has).

### Step 2 — מסדרים! / Tidy up! (ages 3+): put it in, on, under
A toy lies on the rug (ball, teddy, book, acorn cup). *"Put the ball IN the
basket."* The child drags the toy; it drops where it is let go. Each piece
of furniture has three drop zones (in / on / under) that are big and
forgiving. A toy dropped in the wrong zone stays there a moment, Pip giggles,
*"That's ON the basket. Pip wants it IN the basket"*, and it hops back to the
rug. Tap-to-pick, tap-to-place must work too (for children who can't drag).

### Step 3 — מי איפה? / Who is where? (ages 4+): behind, in front of, next to, between
Pip's two friends come to play: **Mouse** and **Little Owl**. The three
animals stand in different places, e.g. Pip **behind** the plant pot, Mouse
**in front of** the lamp, Owl **between** the two cushions. *"Who is
BETWEEN the cushions?"* The child taps the animal. Each round, every animal
is at a different place word, so only the word decides.
Behind = partly hidden (only ears and tail show), in front = fully seen and
overlapping the thing, next to = beside it with a clear gap, between = with
a thing on each side.

### Step 4 — שתי משימות / Two jobs (ages 5+)
*"Put the teddy ON the bed, and then the ball UNDER the table."* Two toys on
the rug; the child does both, in any order (the order rule would be too hard
at 5). Both right → acorn. One wrong → that toy hops back, the voice says only
the missing half again. Uses all seven place words.

---

## 4. The sound

- Spoken lines in `assets/voice-lines.js`, Hebrew and English, made with
  `node scripts/make-voice.mjs`. **The place word is the whole puzzle,** so:
  it is said clearly, a little slower and louder in the sentence, and in the
  "right" line it is repeated. Hebrew place words: בתוך, על, מתחת ל־,
  מאחורי, לפני (מול), ליד, בין. English: in, on, under, behind, in front of,
  next to, between.
- Small sounds by Web Audio, as `assets/sound.js` does: a giggle-like chirp
  for Pip, a soft wooden "tock" when a toy lands, a little glass "ting" when
  an acorn drops in the jar. Speech never overlaps another line.

---

## 5. The art (section 2 of the standard)

One style reference for the whole game: the warm clay-and-wood diorama look of
Whispering Woods and Pond in a Jar, in **late-afternoon sunlight** through a
round window (warm, golden, cosy; a change from the night games).

- **`bg.jpg`** (≥2400 px wide) and **`bg-phone.jpg`** (1440×2560): the inside
  of a treehouse room: plank floor with a round rug in the middle, curved
  wooden walls with tree bark showing, a round window with leaves outside,
  a shelf high on one wall (for the acorn jar), and a string of unlit paper
  lanterns across the ceiling. **No furniture that is used in play, no
  animals, no toys painted in.** The open floor is the stage.
- **Furniture** (cut-outs, each where needed in **two layers**: a *back* and
  a *front* piece, so the game can put Pip or a toy **inside** or **behind**
  it): toy box (back, front, open lid), bed with blanket (base, blanket-top
  that can show a bump), little table, basket, chair, plant pot, lamp, two
  cushions. All at the same camera angle and floor level, with contact
  shadows painted on the piece.
- **Pip the squirrel:** *waving*, *eyes covered*, *peeking* (head and paws
  only, to show above or beside a thing), *popping out* (arms up), *giggling*,
  *hmm* (head tilted), *dancing*, and a **tail tip** alone (for the "he's
  here" wiggle).
- **Friends:** Mouse and Little Owl, each *standing*, *peeking* (ears/top only,
  for "behind"), *happy*.
- **Toys:** ball, teddy, book, sock, cup of acorns, all small and clear.
- **Acorn jar** (empty + glass front layer so acorns show inside) and a single
  **acorn** cut-out. Lanterns lit = code glow on the painted lanterns.
- Cover: `cover.jpg` 800×800: Pip peeking out of the toy box in the sunny
  room.

Sizes and weights as in the standard (cut-outs 2× display size, bg < 800 KB,
cut-outs < 150 KB). Save everything in `assets/worlds/treehouse-hide/` with
`style.md` (the reference prompt).

---

## 6. The mock-up page (section 9 of the standard)

`mockups/treehouse-hide/index.html`, Hebrew first with an English toggle,
like `mockups/word-garden/`. It shows every art piece, one mock screen per
step at laptop size and phone upright (start of a round + right-answer
moment), the line the child hears under each screen, and the cover at card
size.

Phone upright: use `bg-phone.jpg`; the furniture stands closer together and
bigger; everything tappable at least 64 px and at least 10% from the edges;
the acorn jar stays visible.

---

## 7. When you build the game (hand-over 2, later)

- 4 steps × 4 rounds, full screen, step chips like the other painted games.
- The game must work with the text hidden; every task spoken.
- Drag and tap-tap both work in steps 2 and 4.
- Code draws only effects (sparkles, acorn roll, lantern glow, room dim).
- Expose `stageEl._thDebug.getState()` (step, round, the answer, the places)
  for Claude's scripted playthrough, like `_wgDebug` in Word Garden.
- Play every step to the end, run `node scripts/shoot-game.mjs treehouse-hide`,
  look at every picture, and write the section 8 list with screenshot names.
