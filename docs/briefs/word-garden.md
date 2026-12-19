# Brief — The Word Garden (גן המילים) — a new game

**For:** Gemini. **From:** Almon via Claude, 19 December 2026.
**Read first:** `docs/GAME-STANDARD.md` (all of it, especially sections 2, 8
and 9). Finished examples: Whispering Woods, Stream Crossing, Sun-Mirror Valley,
Pond in a Jar. Look at `games/pond-in-a-jar.js` for a full-screen game with
4 steps × 4 rounds, and `mockups/pond-in-a-jar/` for a passing mock-up page.

**Goal: two hand-overs and no fix rounds.** Hand-over 1 is the art plus a
mock-up page. Then **stop**: Claude reviews it and Almon looks at it. Hand-over
2 is the game.

---

## 1. The idea in one breath

A little mole has a **magic garden**: a seed can grow into *anything*: a ball,
a fish, a balloon, a cake. The mole asks for something by its **sound** ("Let's
grow something that starts with *mmm*"). The child **listens**, **picks** a seed
packet, **plants** it in the soil and **waters** it, and the thing grows out of
the ground and **says its own name**.

**What the child learns** (the gan pre-reading skills, מודעות פונולוגית):
- hearing the first sound of a word,
- matching a sound to its letter,
- breaking a word into syllables (clapping),
- hearing a rhyme.

**Why it is needed:** Marble Play has many letter games, but all of them are the
old flat look. This is the first painted, full-screen letters game.

Catalog: `id: 'word-garden'`, subject `letters`, ages 4–6, `sound: true`,
`fullscreen: true`, no `tier` (Almon decides that later).
Title `{ he: 'גן המילים', en: 'The Word Garden' }`, emoji 🌱.

---

## 2. The game loop

**Small loop: one round, about 15 seconds**
1. **Hear.** The mole says the task out loud (every round's exact task is
   spoken, section 1 of the standard).
2. **Pick.** Three seed packets lie on the wooden edge of the garden bed, in
   random places. Each packet shows a picture or a letter (see the steps).
   Tapping a packet says its word or letter sound again, so a child can
   listen before choosing.
3. **Plant.** The child drags the packet to the empty planting hole (a tap on
   a packet that was already listened to also flies it in: double tap = plant).
   Seeds drop into the hole with a soft puff of soil.
4. **Water and grow.** The watering can wiggles; the child taps it (or drags
   it over the hole). A sprout pushes up, a bud grows, and **the thing pops
   out** with a bounce and a sparkle and says its name ("בלון!").
   - **Right:** the mole cheers, then says why: *"בלון starts with ב!"*
   - **Not right:** no buzzer and no red. Before watering, the packet hops back
     out of the hole, the mole tilts its head and says the reason gently:
     *"דג starts with ד. We need מ… listen: מְ… מְ…"*. The child tries again.
     The second wrong try makes the right packet wiggle once (a hint).

**Middle loop: a step is 4 rounds = one garden bed.** The bed has 4 holes.
Each right answer leaves its grown thing standing in its hole. After the 4th,
the whole bed sways, a butterfly lands on it, and `EDKit.end` shows the end
screen.

**No saved progress** in this game (Pond in a Jar is the saving game). Keep it
simple.

---

## 3. The four steps (one idea per step, 4 rounds each)

Each round is **picked at random** from the step's list, with different wrong
answers each time and **random places for the packets**. Never the same round
twice in a row. Hebrew and English each have their own word lists (first
sounds and rhymes differ between the languages), but they should **reuse the
same pictures** wherever possible.

### Step 1 — מה מתחיל ב…? / What starts with…? (ages 4+)
The idea: **the first sound.** Packets show **pictures only, no letters.**
"Let's grow something that starts with *mmm*." Right = the picture whose word
starts with that sound. The two wrong ones start with clearly different sounds.

### Step 2 — איזו אות? / Which letter? (ages 5+)
The idea: **sound to letter.** First a thing grows by itself in the hole
(no answer needed): "Look, a balloon grew! Balloon starts with ב. Which seed
has the letter ב?" Packets show **one big letter each**. Right = that letter's
packet; then the letter appears on a little wooden sign next to the balloon.
Rules for the wrong letters: never two letters that look alike in one round
(ב/כ, ד/ר, ה/ח, ו/ז/ן, ס/ם) and never two that sound alike (כ/ק, ט/ת, א/ע,
ס/שׂ). English: never b/d/p/q together.

### Step 3 — מחיאות כפיים / Clap the word (ages 4+)
The idea: **syllables.** The thing is shown waiting under the soil (its top
peeks out). The mole says the word slowly and claps it (rounds 1–2), or just
says it (rounds 3–4). The child taps the **leaf drum** once per syllable; each
tap grows one leaf on the stem with a drum sound. Then the child rings the
**flower bell** for "done". Right number → the thing grows out, and the word is
said again syllable by syllable while each leaf glows in turn. Wrong number →
the leaves glow one by one with each syllable spoken, a missing leaf sprouts
or an extra leaf falls off, and the child tries again. Words of 1, 2 and 3
syllables (4 only in English, if at all).

### Step 4 — חרוזים / What rhymes? (ages 5+)
The idea: **rhyme.** One thing has already grown (for example a horse, סוס).
"What rhymes with סוס?" Packets show three pictures. Right (כוס) → it grows
next to the horse and the two say their names together, "סוס… כוס!" Wrong
answers must not rhyme at all.

### Word lists to start from (Gemini may change them, keeping the rules)
Pick about 24–30 pictures in total, so that most of them work in both
languages. Every word must be one a 4-year-old knows and can picture.

- **Hebrew first sounds:** ב בלון, בננה · ד דג, דובי · מ מטריה, מפתח · ש שמש,
  שעון · ת תפוח · ג גזר, גלידה · ל לימון · פ פרח, פיל · ח חתול · נ נעל ·
  ר רכבת · כ כדור, כלב · ס סוס.
- **Hebrew syllables:** 1 = דג, סוס, פיל · 2 = בלון, שמש, תפוח, כלב, חתול ·
  3 = בננה, מטריה, גלידה, רכבת.
- **Hebrew rhymes:** סוס–כוס · כלב–חלב · פרח–ירח · בלון–שעון–לימון.
- **English first sounds:** b ball, banana · d dog, duck · m moon, mouse ·
  s sun, sock · c cat, cake · f fish, frog · t train, tree.
- **English syllables:** 1 = cat, sun, fish · 2 = apple, rabbit, pencil ·
  3 = banana, umbrella, butterfly.
- **English rhymes:** cat–hat · moon–spoon · dog–frog · cake–snake · bee–tree.

---

## 4. The art (section 2 of the standard)

One style reference for the whole game: the same warm clay-and-wood diorama
look as Pond in a Jar and Pizza Shop, soft morning sun from the left.

- **`bg.jpg`** (≥2400 px wide): a sunny back garden seen from a child's height.
  A wooden raised garden bed across the lower middle with **4 empty planting
  holes** in dark soil, a wooden edge in front wide enough for 3 seed packets,
  a fence, a small shed, flowers far behind. **No mole, no grown things, no
  packets, no watering can painted in.**
- **The mole** (hero): a cut-out with poses: *waiting* (looking at the child),
  *asking* (hand to ear, listening), *cheering*, *hmm* (head tilted, gentle),
  *clapping*. Wears little gardening gloves.
- **Seed packet:** a paper packet with a blank light front (the game puts the
  picture or letter on it). Two or three colours so the packets differ.
- **Watering can** (idle + pouring), **leaf drum**, **flower bell** (idle +
  ringing), **sprout stages** (soil mound, sprout, bud), **leaf** (for the
  syllable stem), **wooden letter sign** (blank), **butterfly** (wings open +
  closed).
- **The grown things:** one cut-out per word (about 24–30). They should look
  like they just grew out of the soil (a little leaf or stem at the bottom),
  same light and clay style. **To save the image limit, make them in sheets of
  4–6 on a plain background and cut them out**, rather than one call each.
- Cover: `cover.jpg` 800×800 from the garden + the mole + two grown things.

Sizes and weights as in the standard (cut-outs 2× display size, bg < 800 KB,
cut-outs < 150 KB). Save everything in `assets/worlds/word-garden/` with
`style.md` (the reference prompt).

---

## 5. The mock-up page (section 9 of the standard)

`mockups/word-garden/index.html`, Hebrew first with an English toggle, like
`mockups/pond-in-a-jar/`. It shows:
- every art piece,
- one mock screen per step, at laptop size and phone upright, each at the
  **start of a round** and at the **right-answer moment**,
- under each screen, the line the child hears,
- the cover at card size.

Phone held upright: the bed is wide, so zoom in on the bed and the 3 packets;
the mole can stand at the side, smaller. Every packet at least 64 px, apart
enough for a small finger. Nothing at the cut edges.

---

## 6. When you build the game (hand-over 2, later)

- 4 steps × 4 rounds, full screen, step chips like the other painted games.
- Voices: `assets/voice-lines.js` lines in Hebrew and English for every task,
  every word, every letter sound and every syllable, made with
  `node scripts/make-voice.mjs` (Mac voices are the placeholder, section 5).
- The game must work with the text hidden.
- Code draws only effects (soil puffs, water drops, sparkles, glow, the leaf
  glow while syllables are spoken). Letters on packets/signs are text in a big
  round font, which is fine.
- Play every step to the end, run `node scripts/shoot-game.mjs word-garden`,
  look at every picture, and write the section 8 list with screenshot names.
