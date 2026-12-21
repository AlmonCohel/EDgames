# The Clock Tower Village — Visual Style Reference (`style.md`)

**Game:** The Clock Tower Village / מגדל השעון (`clock-tower`)
**Reference image:** `assets/worlds/clock-tower/bg.jpg` (landscape 2560×1440, 535 KB — sunlit hillside village square with stone-and-timber clock tower, empty round clock recess, closed wooden cuckoo door, bakery with chimney, oak tree, schoolhouse with brass bell cupola, shuttered cottage, and wide open cobblestone plaza).
**Status (2026-12-21):** Partial Hand-over 1 — paused cleanly when image generation hit `RESOURCE_EXHAUSTED` (HTTP 429, resets ~11:22 UTC / 13:22 IL 2026-12-21). **1 art file complete** (`bg.jpg`); **38 art files + `cover.jpg` missing** (listed below). Zero code-drawn object substitutes and zero placeholder boxes on the mock-up page.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay, carved warm honey-oak wood, weathered hand-molded cobblestone, matte terracotta clay roof tiles, and antique brushed-brass hillside village diorama (*Arise: A Simple Story* tactile stop-motion miniature aesthetic matching Whispering Woods, Stream Crossing, Word Garden, and Night Orchestra). Matte hand-sculpted polymer-clay surfaces with subtle organic thumb-work facets, chunky friendly child-recognizable proportions, and glossy dark espresso bead eyes with warm sunlit catchlights on characters. Seen from a **gentle elevated 3/4 view (~18° slightly downward angle)** across a wide level cobblestone hilltop village square toward a tall stone-and-timber clock tower flanked by a bakery cottage on the left, a leafy oak tree, a schoolhouse with a tiny brass bell cupola, and a shuttered cottage on the right. Bathed in **plain warm late-morning sunlight streaming from the upper-left**, casting soft warm shadows toward the lower-right, with warm honey-ochre bounce light on shadowed sides (never cool grey shading). No black outlines, no flat 2D vector art, and no stray text anywhere in the art (only clean hand-painted numbers 1–12 on `clock-face.png`).

## Painted Landmarks in `bg.jpg` (% of 2560×1440 frame)

- **Clock Tower overall:** `x 29.0%..48.6%`, `y 5.8%..73.4%` (stone base meets cobbles at `y 72.5%`).
- **Empty round clock face recess (overlay anchor for `clock-face.png`):** center `(41.0%, 35.1%)`, inner blank circle `x 37.3%..44.7%` (~7.4% width × 13.2% height), carved honey-oak outer ring `x 36.8%..45.2%`, `y 27.6%..42.4%`. **Completely empty: no numbers, no hands.**
- **Closed arched wooden cuckoo door (above clock recess):** center `(41.3%, 20.6%)`, span `x 39.6%..43.0%`, `y 16.5%..24.4%`.
- **Tower base wooden door:** center `(41.2%, 65.4%)`, span `x 39.5%..43.0%`, `y 59.5%..71.2%`.
- **Tower left-wall arched window (gear nook):** center `(33.3%, 34.8%)`, span `x 32.0%..34.6%`, `y 30.2%..39.5%`.
- **Bakery cottage (left):** `x 1.4%..31.6%`, `y 42.2%..84.0%`; **chimney top (code smoke origin):** `(7.2%, 42.4%)`, span `x 4.6%..9.8%`; striped awning & door `x 19.2%..26.5%`, `y 62.8%..80.0%`.
- **Sculpted oak tree (center-right):** canopy `x 52.5%..70.2%`, `y 29.0%..55.0%`; trunk base `(61.5%, 67.2%)`.
- **Schoolhouse (right):** `x 66.2%..92.8%`, `y 28.4%..78.5%`; **brass roof bell cupola:** center `(76.8%, 34.4%)`, span `x 73.7%..79.9%`, `y 28.4%..39.4%`.
- **Shuttered bedroom cottage (far right):** `x 82.8%..100%`, `y 49.0%..87.8%`; **bedroom window:** center `(90.2%, 73.8%)`, span `x 86.5%..93.8%`, `y 68.8%..79.0%`.
- **Open cobblestone village square (character & prop floor):** level uncluttered cobbles across `x 15%..85%`, `y 72%..98%` and center-back plaza `x 45%..68%`, `y 67%..78%`.

## Completed Asset Inventory (`assets/worlds/clock-tower/`)

- **`bg.jpg`** — 2560×1440 JPEG (535 KB, under 800 KB). Plain warm daylight hilltop village square with stone-and-timber clock tower (empty blank round clock face recess, closed arched cuckoo door), bakery with stone chimney, oak tree, schoolhouse with brass bell cupola, shuttered cottage, and wide open cobblestone foreground. **Zero villagers, zero Tock, zero clock numbers, zero hands painted in.**

## Missing Assets (Paused on Image Quota 2026-12-21 — Next Pass)

Generate these in **11 single-shot image calls** (no retries; always pass `assets/worlds/clock-tower/bg.jpg` as style reference, except `bg-phone-night.jpg` which edits `bg-phone.jpg`), then cut out sprites to crisp 2× RGBA PNGs (< 150 KB each) and compose `cover.jpg` in PIL:

1. **Portrait & Night Backgrounds (3 calls):**
   - `bg-phone.jpg` (1440×2560 portrait JPEG < 800 KB) — same village from `bg.jpg` framed for upright 390×844 phones (compact sky, centered tall clock tower with large empty round recess & closed cuckoo door, bakery left & schoolhouse right tucked beside tower, wide open cobble square in lower 42%).
   - `bg-night.jpg` (2560×1440 JPEG < 800 KB) — direct pixel-aligned night edit of `bg.jpg` (starry indigo-violet sky, pale-gold crescent moon, warm amber candlelit cottage windows & doorway lantern pools, empty blank clock recess, zero characters).
   - `bg-phone-night.jpg` (1440×2560 portrait JPEG < 800 KB) — direct pixel-aligned night edit of `bg-phone.jpg`.
2. **Big Clock Face (1 call):**
   - `clock-face.png` (~900×900 RGBA PNG < 150 KB) — front-on carved honey-oak & cream-enamel circular clock face with large, crisp, evenly spaced painted numbers 1–12 and center brass boss, **no hands**.
3. **Sheet A — Clock Hands, Gear & Cuckoo (1 call, 5 pieces on solid chroma `#FF00FF`):**
   - `hand-short.png`, `hand-long.png` (both pointing straight up at 12 o'clock, pivot point recorded here in `style.md` once cut), `gear.png` (chunky antique brass clock gear), `cuckoo-out.png`, `cuckoo-singing.png` (painted wooden cuckoo bird).
4. **Sheet B — Tock the Owl Clockmaker (1 call, 5 poses on solid `#FF00FF`):**
   - `tock-waiting.png`, `tock-pointing.png`, `tock-hmm.png`, `tock-cheering.png`, `tock-hooting.png` (tawny clay owl with round brass glasses and tiny clockmaker waistcoat).
5. **Sheet C — Villagers Set 1 (1 call, 4 pieces 2×2 on solid `#FF00FF`):**
   - `villager-baker-standing.png`, `villager-baker-happy.png`, `villager-school-standing.png`, `villager-school-happy.png`.
6. **Sheet D — Villagers Set 2 (1 call, 4 pieces 2×2 on solid `#FF00FF`):**
   - `villager-picnic-standing.png`, `villager-picnic-happy.png`, `villager-pyjamas-standing.png`, `villager-pyjamas-happy.png`.
7. **Sheet E — Step 1 Window Pictures (1 call, 4 round wooden frames 2×2 on solid `#FF00FF`):**
   - `window-morning.png`, `window-noon.png`, `window-evening.png`, `window-night.png`.
8. **Sheet F — Step 2 Picture Cards Set 1 (1 call, 6 rounded wooden picture cards 3×2 on solid `#FF00FF`):**
   - Baker (`card-baker-1.png`, `card-baker-2.png`, `card-baker-3.png`) + School morning (`card-school-1.png`, `card-school-2.png`, `card-school-3.png`).
9. **Sheet G — Step 2 Bedtime Cards & Wooden UI Props (1 call, 5 pieces on solid `#FF00FF`):**
   - Bedtime (`card-bed-1.png`, `card-bed-2.png`, `card-bed-3.png`), blank carved wooden number sign (`sign-blank.png` for Step 3), blank carved wooden card slot frame (`slot-frame.png` for Step 2 ribbon).
10. **Composed Cover (0 image calls — PIL composite from finished game art):**
    - `cover.jpg` (800×800 JPEG < 150 KB, no text): Tock beside the big clock face (with hands) and the sunlit village behind.

## Code Effects Only

Code draws only dynamic effects (and crisp hour digits on `sign-blank.png` in Step 3), never objects: cross-fade between day and night backgrounds, morning-pink and sunset-orange sky tints, soft puffs of bakery chimney smoke, golden hour-chime sparkles, soft number highlight glow on second wrong try, and warm contact + lower-right cast shadows under Tock and every villager on the cobblestones.
