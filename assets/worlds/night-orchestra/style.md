# The Night Orchestra — Visual Style Reference (`style.md`)

**Game:** The Night Orchestra / תזמורת הלילה (`night-orchestra`)
**Reference image:** `assets/worlds/night-orchestra/bg.jpg` (warm dusk woodland pond diorama with four empty sculpted clay lily pads, lantern-lit mossy left shore, reeds, and low crescent moon in the Marble Play house clay-diorama aesthetic).
**Status (2026-12-19):** Partial Hand-over 1 — paused cleanly when image generation hit `RESOURCE_EXHAUSTED` (HTTP 429, resets ~01:38 UTC / 03:38 IL 2026-12-20). **7 files complete** (`bg.jpg` + all 6 dancer poses); **20 files missing** (listed below). Zero code-drawn substitutes and zero placeholders on the mock-up page.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay and carved wood diorama (*Arise: A Simple Story* tactile miniature aesthetic matching Whispering Woods and Stream Crossing). Matte hand-sculpted polymer-clay surfaces with subtle organic hand-molded facets, chunky cozy toy proportions, and glossy dark espresso bead eyes with warm amber catchlights. Seen from a **gentle elevated 3/4 stage camera (~22° downward angle)** looking across a small round enchanted woodland pond at dusk. Evening dusk lighting: deep blue-violet twilight sky with soft stars and a warm pale-gold crescent moon low behind silhouetted pines and weeping willows, combined with **warm golden-amber candlelight glowing from hanging woodland lanterns on both pond banks**, casting warm amber rim light along upper/side edges and gentle dusk shadow depth while keeping every character's true rich color (mossy green, warm honey-caramel, robin-blue, chestnut-brown, cinnamon-fawn — never washed navy blue). Soft contact and cast shadows on moss or waterline ripples in water; no black outlines, no flat 2D vector art, and no text anywhere in the art.

## Painted Landmarks in `bg.jpg` (% of 2560×1440 frame)

- **Left bank hanging lantern:** center `(20.3%, 37.5%)` — casts warm golden light down-right over the mossy shore.
- **Right bank hanging lantern:** center `(80.8%, 35.5%)` — casts warm golden light down-left over the right pads.
- **Left mossy grassy shore (dancers stage):** clear flat mossy shelf `x 6%..29%`, `y 56%..73%` (Hare anchor ~`cx 14%`, `bottom 66.5%`; Snail anchor ~`cx 24%`, `bottom 71.5%`).
- **Four empty sculpted lily pads:**
  - Pad 1 (left): center `(40.8%, 60.0%)`, span `x 33.4%..48.2%`, `y 56.5%..63.6%`.
  - Pad 2 (center-back): center `(55.0%, 55.2%)`, span `x 48.8%..61.4%`, `y 52.0%..58.6%`.
  - Pad 3 (mid-right): center `(67.3%, 59.6%)`, span `x 60.4%..74.2%`, `y 56.2%..63.2%`.
  - Pad 4 (front-right, large): center `(78.8%, 71.8%)`, span `x 70.0%..87.8%`, `y 66.8%..77.2%`.
- **Reed nooks (for Step 1 big leaf):** back-left `x 31%..42%`, `y 33%..54%`; back-right `x 62%..72%`, `y 33%..53%`.
- **Open calm foreground pond water (for Step 2 drum & Step 4 pattern stones):** `x 24%..70%`, `y 74%..95%`.
- **Open dusk sky (for code-effect fireflies):** `x 26%..72%`, `y 6%..34%` (crescent moon at `(62%, 13%)`).

## Completed Asset Inventory (`assets/worlds/night-orchestra/`)

### Background
- **`bg.jpg`** — 2560×1440 JPEG (497 KB, under 800 KB). Empty dusk woodland pond stage with four broad flat-topped empty lily pads, mossy grassy left shore, cattails and reeds on both sides, two warm glowing bank lanterns, silhouetted trees, and a low crescent moon. **Zero animals, zero fireflies, zero props painted in.**

### Dancers — 2 Characters × 3 Poses (full 24-bit RGBA transparent PNGs, dusk-lantern graded, all < 150 KB, ≥ 2× display size)
- **Cozy Pond Snail** (caramel-cinnamon spiral shell, warm oat-cream body, glossy espresso bead eyes):
  - **`snail-idle.png`** — 368×308 (130 KB). Resting calmly facing 3/4 right with gentle smile.
  - **`snail-dance1.png`** — 363×368 (142 KB). Slow rhythmic sway pose leaning cheerfully with lifted head.
  - **`snail-dance2.png`** — 354×368 (137 KB). Joyful upward bounce pose with wide happy smile.
- **Cozy Woodland Hare** (cinnamon-fawn sculpted clay fur, creamy tummy, sage-green neckerchief):
  - **`hare-idle.png`** — 209×430 (111 KB). Standing calmly upright with perked ears and paws tucked in front.
  - **`hare-dance1.png`** — 301×430 (130 KB). Energetic mid-hop fast dance pose leaning forward with lifted foot.
  - **`hare-dance2.png`** — 338×430 (127 KB). Celebratory high dance leap with raised arms and happy crescent eyes.

## Missing Assets (Paused on Image Quota 2026-12-19 — Next Pass)

Generate these in 4 sheets referencing `assets/worlds/night-orchestra/bg.jpg` (one image call per sheet, pure `#FFFFFF` background, same ~22° angle & warm amber dusk lantern light):
1. **Sheet 1 (3×2 = 6):** Big Frog (`frog-idle.png`, `frog-singing.png`, `frog-happy.png`) + Medium Duck (`duck-idle.png`, `duck-singing.png`, `duck-happy.png`).
2. **Sheet 2 (3+2 = 5):** Hedgehog Conductor (`hedgehog-waiting.png`, `hedgehog-baton-up.png`, `hedgehog-conducting.png`, `hedgehog-cheering.png`, `hedgehog-hmm.png`).
3. **Sheet 3 (2×2 = 4):** Little Bird (`bird-idle.png`, `bird-singing.png`, `bird-happy.png`) + Blank Pattern Stone (`stone-blank.png`).
4. **Sheet 4 (2×2 = 4):** Big Reed Leaf (`leaf-down.png`, `leaf-lifted.png`) + Lily-Pad Drum (`drum-idle.png`, `drum-hit.png`).
5. **Derived / Composed (no extra image calls):**
   - `head-frog.png`, `head-duck.png`, `head-bird.png` — cropped head medallions from the 3 musicians for Step 4 pattern stones.
   - `cover.jpg` (800×800 JPEG < 150 KB, no text) — composed directly from `bg.jpg`, `hedgehog-conducting.png`, `frog-singing.png`, `duck-singing.png`, and `bird-singing.png`.

## Code Effects Only

Code draws only dynamic effects, never objects: warm lantern shimmer, glowing fireflies rising from the reeds and hovering in the sky, floating music-note sparkles when an animal sings or dances, soft concentric water ripples under lily pads/drum/stones, progressive dusk sky darkening across the 4 rounds, and soft contact + cast shadows underneath placed cut-outs.
