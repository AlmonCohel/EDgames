# The Night Orchestra — Visual Style Reference (`style.md`)

**Game:** The Night Orchestra / תזמורת הלילה (`night-orchestra`)
**Reference image:** `assets/worlds/night-orchestra/bg.jpg` (landscape 2560×1440) and matching portrait `assets/worlds/night-orchestra/bg-phone.jpg` (1440×2560, same dusk pond diorama composed for upright phones).
**Status (2026-12-20):** Hand-over 1 + fix round 1 complete — all **31 art files** ready (`bg.jpg`, `bg-phone.jpg`, `cover.jpg`, 3 musicians × 3 poses, hedgehog conductor × 5 poses, 2 dancers × 3 poses, big reed leaf × 2 states, lily-pad drum × 2 states, blank pattern stone, and 3 musician head cut-outs). Zero code-drawn objects and zero placeholders.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay and carved wood diorama (*Arise: A Simple Story* tactile miniature aesthetic matching Whispering Woods and Stream Crossing). Matte hand-sculpted polymer-clay surfaces with subtle organic hand-molded facets, chunky cozy toy proportions, and glossy dark espresso bead eyes with warm amber catchlights. Seen from a **gentle elevated 3/4 stage camera (~22° downward angle)** looking across a small round enchanted woodland pond at dusk. Evening dusk lighting: deep blue-violet twilight sky with soft stars and a warm pale-gold crescent moon low behind silhouetted pines and weeping willows, combined with **warm golden-amber candlelight glowing from hanging woodland lanterns on both pond banks**, casting warm amber rim light along upper/side edges and gentle dusk shadow depth while keeping every character's true rich color (mossy green, warm honey-caramel, robin-blue, chestnut-brown, cinnamon-fawn — never washed navy blue). Soft contact and cast shadows on moss or waterline ripples in water; no black outlines, no flat 2D vector art, and no text anywhere in the art.

## Painted Landmarks in `bg.jpg` (% of 2560×1440 frame)

- **Left bank hanging lantern:** center `(20.3%, 37.5%)` — casts warm golden light down-right over the mossy shore.
- **Right bank hanging lantern:** center `(80.8%, 35.5%)` — casts warm golden light down-left over the right pads.
- **Left mossy grassy shore (conductor & dancers stage):** clear flat mossy shelf `x 6%..29%`, `y 56%..73%`.
- **Right mossy bank:** `x 76%..91%`, `y 48%..59%`.
- **Four empty sculpted lily pads:**
  - Pad 1 (left): center `(40.8%, 60.0%)`, span `x 33.4%..48.2%`, `y 56.5%..63.6%`.
  - Pad 2 (center-back): center `(55.0%, 55.2%)`, span `x 48.8%..61.4%`, `y 52.0%..58.6%`.
  - Pad 3 (mid-right): center `(67.3%, 59.6%)`, span `x 60.4%..74.2%`, `y 56.2%..63.2%`.
  - Pad 4 (front-right, large): center `(78.8%, 71.8%)`, span `x 70.0%..87.8%`, `y 66.8%..77.2%`.
- **Reed clumps (for Step 1 big hiding leaf):** back-left `x 31%..42%`, `y 33%..55%`; back-right `x 62%..72%`, `y 33%..54%`.
- **Open calm foreground pond water (for Step 2 drum & Step 4 pattern stones):** `x 24%..72%`, `y 74%..95%`.
- **Open dusk sky (for code-effect fireflies):** `x 26%..72%`, `y 6%..34%` (crescent moon at `(62%, 13%)`).

## Painted Landmarks in `bg-phone.jpg` (% of 1440×2560 portrait frame)

- **Compact dusk sky + crescent moon:** `y 0%..22%`, crescent moon at `(65%, 11.5%)`.
- **Left & right bank hanging lanterns:** `(18%, 31.5%)` and `(84%, 33.5%)`.
- **Upper-left mossy bank (conductor & Step 2 dancers):** clear flat shelf `x 9%..43%`, `y 41%..49%`.
- **Upper-right mossy bank (Step 2 conductor):** `x 72%..86%`, `y 39%..45%`.
- **Back reed clumps (Step 1 hiding leaf):** left `x 29%..40%`, `y 28%..40.5%`; right `x 62%..74%`, `y 28%..40.5%`.
- **Three large empty sculpted lily pads (staggered middle triangle):**
  - Pad 1 (middle-left): span `x 10.5%..41.0%`, `y 55.2%..62.4%`.
  - Pad 2 (upper-center): span `x 41.2%..68.0%`, `y 49.8%..55.4%`.
  - Pad 3 (middle-right): span `x 60.0%..91.0%`, `y 56.8%..64.8%`.
- **Open calm foreground pond water (Step 2 drum & Step 4 pattern stones):** `y 66%..100%`.

## Complete Asset Inventory (`assets/worlds/night-orchestra/`)

All cut-outs are full 24-bit RGBA transparent PNGs, ≥ 2× display size, warm-dusk graded, and under 150 KB; `bg.jpg` is 497 KB (< 800 KB); `cover.jpg` is 121 KB (< 150 KB).

### Background & Cover
- **`bg.jpg`** — 2560×1440 JPEG (497 KB). Empty dusk pond stage with 4 empty lily pads, mossy left bank, reeds, two bank lanterns, silhouetted trees, low crescent moon. Zero animals or props painted in.
- **`bg-phone.jpg`** — 1440×2560 portrait JPEG (463 KB). Same dusk pond diorama composed for upright phones: compact starry sky + moon at top, mossy upper-left bank, two hanging lanterns, reeds, 3 large empty lily pads across the middle, and open calm water in the lower third. Zero animals or props painted in.
- **`cover.jpg`** — 800×800 JPEG (121 KB, no text). Composed from `bg.jpg`, `hedgehog-conducting.png`, `frog-singing.png`, `duck-singing.png`, and `bird-singing.png` with shadows, water ripples, and glowing fireflies.

### Musicians — 3 Animals × 3 Poses (fixed relative sizes: Frog biggest > Duck medium > Bird smallest)
- **Big Pond Frog** (low bassoon/plucked-bass voice, C3): `frog-idle.png` (315×305, 122 KB), `frog-singing.png` (319×321, 129 KB), `frog-happy.png` (347×335, 130 KB).
- **Medium Woodland Duck** (middle clarinet voice, G4): `duck-idle.png` (240×346, 88 KB), `duck-singing.png` (281×364, 108 KB), `duck-happy.png` (286×364, 110 KB).
- **Little Songbird** (high flute whistle, C6): `bird-idle.png` (334×339, 121 KB), `bird-singing.png` (329×344, 130 KB), `bird-happy.png` (373×348, 136 KB).

### Conductor — 5 Poses (all consistently facing 3/4 right toward the pond)
- **Hedgehog Conductor** (warm chestnut quills, forest-green bowtie, carved twig baton): `hedgehog-waiting.png` (265×355, 130 KB), `hedgehog-baton-up.png` (281×356, 136 KB), `hedgehog-conducting.png` (346×354, 139 KB), `hedgehog-cheering.png` (323×362, 138 KB), `hedgehog-hmm.png` (252×356, 132 KB — head tilted gently).

### Dancers — 2 Characters × 3 Poses (Step 2)
- **Cozy Pond Snail** (slow beat): `snail-idle.png` (368×308, 130 KB), `snail-dance1.png` (363×368, 142 KB), `snail-dance2.png` (354×368, 137 KB).
- **Cozy Woodland Hare** (fast beat): `hare-idle.png` (209×430, 111 KB), `hare-dance1.png` (301×430, 130 KB), `hare-dance2.png` (338×430, 127 KB).

### Interactive Props & Stone Heads
- **Big Reed Leaf** (Step 1 hiding screen, rooted reed-blade stalk fits into `bg.jpg` reeds): `leaf-down.png` (374×335, 119 KB), `leaf-lifted.png` (395×345, 85 KB).
- **Lily-Pad Drum** (Step 2 wooden drum): `drum-idle.png` (406×311, 143 KB), `drum-hit.png` (419×298, 147 KB).
- **Pattern Stone & Musician Heads** (Step 4): `stone-blank.png` (400×266, 143 KB), `head-frog.png` (192×152, 47 KB), `head-duck.png` (157×173, 37 KB), `head-bird.png` (220×179, 57 KB).

## Code Effects Only

Code draws only dynamic effects, never objects: warm lantern shimmer, glowing fireflies rising from the reeds and hovering in the sky, floating music-note sparkles when an animal sings or dances, soft concentric water ripples under lily pads/drum/stones, progressive dusk sky darkening across the 4 rounds, and soft contact + cast shadows underneath placed cut-outs.
