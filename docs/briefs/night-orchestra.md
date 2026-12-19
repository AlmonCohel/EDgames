# Brief — The Night Orchestra (תזמורת הלילה) — a new game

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

Every evening, the animals of the pond put on a little concert on the lily
pads, led by a small hedgehog conductor with a twig baton. Each animal has its
own voice: the **big frog sings low** ("bom"), the **duck sings in the middle**,
the **little bird sings high** ("tweet"). The child **listens**, **answers by
tapping or playing**, and every right answer **lights a firefly** over the
pond. When 4 fireflies are lit, the whole orchestra plays a short song together
and the moon rises.

**What the child learns** (gan music and listening):
- high and low sounds,
- fast and slow (keeping a tempo with their own taps),
- listening and remembering a short tune in order,
- patterns: what comes next.

**Why it is needed:** Marble Play has no painted music game; Piano Pets and
Rhythm Tap are the old flat look. This is listening-first: the sound is the
puzzle, so it also works for children who can't read at all.

Catalog: `id: 'night-orchestra'`, subject `music`, ages 3–6, `sound: true`,
`fullscreen: true`, no `tier` (Almon decides that later).
Title `{ he: 'תזמורת הלילה', en: 'The Night Orchestra' }`, emoji 🐸.

---

## 2. The game loop

**Small loop: one round, about 10–15 seconds**
1. **Listen.** The hedgehog raises the baton (everyone goes quiet), and the
   task is spoken. Then the sound plays.
2. **Answer.** The child taps an animal or plays (see the steps). Any animal
   tapped at any time sings its own note, so the child can compare.
3. **See it.** The animal sings with its mouth open, little music notes float
   up (code effect), the water ripples under it.
   - **Right:** the animal does a happy bounce, a firefly flies out of the
     reeds and stays glowing in the sky. The reason is spoken: *"Yes! The
     little bird sings high!"*
   - **Not right:** no buzzer and no red. The tapped animal sings its own note,
     the hedgehog tilts its head: *"That was the frog's low song. Listen
     again…"*, and the sound plays again.
   - Silence for 6 seconds → the sound plays again by itself.

**Middle loop: a step is 4 rounds = one evening.** The sky gets darker over
the 4 rounds (code tint only), and 4 fireflies light up. After the 4th round,
all the animals play a short 4–6 note tune together (made from that step's
answers), the moon rises, and `EDKit.end` shows the end screen.

**No saved progress.**

---

## 3. The four steps (one idea per step, 4 rounds each)

Each round is **picked at random** from the step's list, with **the animals in
random places on the lily pads**. Never the same round twice in a row.

### Step 1 — גבוה או נמוך? / High or low? (ages 3+)
The idea: **pitch.** A note plays from **behind a big leaf** in the reeds (so
nothing on screen gives the answer away, section 8 item 1). "Someone sang
behind the leaf. Who was it?" Rounds 1–2: only the frog and the bird (very low
vs very high). Rounds 3–4: frog, duck and bird. On the right answer, the leaf
lifts and that animal is peeking behind it.

### Step 2 — מהר או לאט? / Fast or slow? (ages 3+)
The idea: **tempo, played by the child.** Two dancers stand on the shore: a
**snail** (slow) and a **hare** (fast). "The snail wants to dance. Play the
drum slowly!" The child taps a **big lily-pad drum**. The game measures the
time between taps (after 4 taps, the average): slow = more than about 0.7 s,
fast = less than about 0.4 s. Be generous; a 3-year-old is not exact.
- The matching dancer dances **to the child's taps** from the first tap (each
  tap = one dance move), so the child feels it.
- Right tempo after 4 taps → the dancer does a big spin, firefly.
- Wrong tempo → the other dancer starts to dance instead, the hedgehog laughs
  softly: *"Oh, that's fast! That's the hare's dance. The snail likes it
  slow… boom… boom…"*, and the hedgehog shows the slow beat with the baton.
Rounds ask for slow or fast at random (both at least once per step).

### Step 3 — שירו אחריי / Sing it back (ages 4+)
The idea: **remember a tune in order.** The animals (frog, duck, bird) sing
a short tune, one at a time, each lighting up while it sings. The child taps
the animals in the same order. Length grows: 2, 3, 3, 4 notes. Each correct
tap sings and glows; a wrong tap → that animal sings its own note, the
hedgehog says *"Almost! Listen again"*, and the tune replays from the start.
No timer.

### Step 4 — מה בא עכשיו? / What comes next? (ages 5+)
The idea: **patterns.** A pattern is sung *and* shown: little stones in the
water light up with the face of each animal that sang, frog–bird–frog–bird–?
The last stone is empty. The child taps the animal that comes next; it sings,
and its picture appears on the stone. Patterns: AB, AAB, ABC, ABB. The full
pattern is then played as a little song.

---

## 4. The sound (most important part of this game)

- Use Web Audio, as `assets/music.js` / `assets/sound.js` do. **No recorded
  animal noises**; each animal is an instrument with its own timbre:
  frog = round low tone (like a bassoon or plucked bass) around C3,
  duck = soft middle tone (like a clarinet) around G4,
  bird = bright high whistle (like a flute) around C6.
  The gaps must be wide so a 3-year-old hears them easily.
- Drum = a soft wooden thump. Snail and hare have no notes, only the drum.
- Notes are short (0.3–0.5 s), with a soft start and end (no clicks). Keep
  the volume even; never loud.
- Spoken lines (tasks and reasons) in `assets/voice-lines.js`, Hebrew and
  English, made with `node scripts/make-voice.mjs`. The spoken line and the
  note must never play at the same time: speak, short pause, then the note.

---

## 5. The art (section 2 of the standard)

One style reference for the whole game: the warm clay-and-wood diorama look of
Whispering Woods and Pond in a Jar, at dusk: deep blue-violet sky, a warm glow
from a few lanterns on the bank, soft rim light on everything.

- **`bg.jpg`** (≥2400 px wide): a small round pond at dusk seen from the bank.
  4–5 big **empty lily pads** in the middle as the stage, reeds on both sides,
  a big leaf in the reeds (for step 1: or make the leaf a cut-out so it can
  lift), a grassy shore on the left for the dancers, a low moon behind trees.
  **No animals, no fireflies, no hedgehog painted in.**
- **Musicians** (cut-outs, each *idle*, *singing* (mouth open), *happy*):
  big frog, duck, little bird. One fixed size each: frog biggest, bird smallest
  (that also helps: big = low, small = high).
- **Hedgehog conductor:** *waiting*, *baton up*, *conducting*, *cheering*,
  *hmm* (head tilted).
- **Dancers:** snail and hare, each *idle* + 2 *dance* poses.
- **Props:** big leaf (*down* + *lifted*), lily-pad drum (*idle* + *hit*),
  pattern stone in the water (blank top, the game puts a small animal face on
  it: use small head cut-outs of the three musicians), firefly can be a code
  glow (it is an effect).
- Cover: `cover.jpg` 800×800 from the pond, the hedgehog and the three
  musicians singing.

Sizes and weights as in the standard (cut-outs 2× display size, bg < 800 KB,
cut-outs < 150 KB). Save everything in `assets/worlds/night-orchestra/` with
`style.md` (the reference prompt).

---

## 6. The mock-up page (section 9 of the standard)

`mockups/night-orchestra/index.html`, Hebrew first with an English toggle,
like `mockups/pond-in-a-jar/`. It shows every art piece, one mock screen per
step at laptop size and phone upright (start of a round + right-answer moment),
the line the child hears under each screen, and the cover at card size.

Phone held upright: zoom in on the lily pads; the hedgehog stands smaller at
the side; the dancers and drum (step 2) and the pattern stones (step 4) must
fit on screen, at least 10% from the edges. Every tappable animal at least
64 px.

Add a **"Listen" button under each step's mock screen** that plays a sample of
that step's sound (the three animal notes; slow and fast drum; a 3-note tune;
a pattern) with a tiny Web Audio script, so Almon can hear the instruments
before the game is built.

---

## 7. When you build the game (hand-over 2, later)

- 4 steps × 4 rounds, full screen, step chips like the other painted games.
- The game must work with the text hidden; every task spoken.
- Code draws only effects (music notes, ripples, firefly glow, dusk tint).
- Play every step to the end, run
  `node scripts/shoot-game.mjs night-orchestra`, look at every picture, and
  write the section 8 list with screenshot names.
