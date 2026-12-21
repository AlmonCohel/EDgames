# The Clock Tower Village — Visual Style Reference (`style.md`)

**Game:** The Clock Tower Village / מגדל השעון (`clock-tower`)
**Reference images:** `assets/worlds/clock-tower/bg.jpg` (landscape 2560×1440, 535 KB) and matching portrait `assets/worlds/clock-tower/bg-phone.jpg` (1440×2560, 498 KB), plus direct pixel-aligned nighttime edits `bg-night.jpg` (2560×1440, 532 KB) and `bg-phone-night.jpg` (1440×2560, 509 KB).
**Status (2026-12-21):** **24 of 39 art files complete** (all 4 backgrounds, `clock-face.png`, `hand-short.png`, `hand-long.png`, `gear.png`, both cuckoo poses, all 5 Tock poses, Baker standing/happy, School Child standing/happy, all 4 Step 1 time-of-day windows, and `cover.jpg`). Stopped cleanly on `RESOURCE_EXHAUSTED` (HTTP 429, ~32h reset) with **3 image calls remaining (15 cut-outs)** listed below. Zero code-drawn object substitutes and zero placeholder boxes on `mockups/clock-tower/index.html`.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay, carved warm honey-oak wood, weathered hand-molded cobblestone, matte terracotta clay roof tiles, and antique brushed-brass hillside village diorama (*Arise: A Simple Story* tactile stop-motion miniature aesthetic matching Whispering Woods, Stream Crossing, Word Garden, and Night Orchestra). Matte hand-sculpted polymer-clay surfaces with subtle organic thumb-work facets, chunky friendly child-recognizable proportions, and glossy dark espresso bead eyes with warm sunlit catchlights on characters. Seen from a **gentle elevated 3/4 view (~18° slightly downward angle)** across a wide level cobblestone hilltop village square toward a tall stone-and-timber clock tower flanked by a bakery cottage on the left, a leafy oak tree, a schoolhouse with a tiny brass bell cupola, and a shuttered cottage on the right. Bathed in **plain warm late-morning sunlight streaming from the upper-left**, casting soft warm shadows toward the lower-right, with warm honey-ochre bounce light on shadowed sides (never cool grey shading). No black outlines, no flat 2D vector art, and no stray text anywhere in the art (only clean hand-painted numbers 1–12 on `clock-face.png`).

## Painted Landmarks in `bg.jpg` & `bg-night.jpg` (% of 2560×1440 frame)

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

## Painted Landmarks in `bg-phone.jpg` & `bg-phone-night.jpg` (% of 1440×2560 portrait frame)

- **Compact sky + clouds / starry moonlit night:** `y 0%..33%`, crescent moon in `bg-phone-night.jpg` around `(74%, 11.5%)`.
- **Clock Tower overall:** `x 33.8%..66.8%`, `y 19.6%..65.4%` (base meets cobbles at `y 65.0%`).
- **Empty round clock face recess:** center `(50.0%, 39.7%)`, inner blank circle `x 42.6%..57.4%` (~14.8% width × 8.3% height), carved honey-oak outer ring `x 41.2%..58.8%`, `y 34.8%..44.5%`. **Completely empty: no numbers, no hands.**
- **Closed arched wooden cuckoo door:** center `(50.0%, 29.8%)`, span `x 45.6%..54.4%`, `y 26.8%..32.6%`.
- **Tower base wooden door:** center `(50.0%, 59.8%)`, span `x 45.8%..54.2%`, `y 56.0%..63.8%`.
- **Bakery cottage (left):** `x 0%..36.8%`, `y 46.5%..72.0%`; chimney top `(3.2%, 46.6%)`; striped awning & door `x 20.0%..31.5%`, `y 59.2%..69.8%`.
- **Oak tree (mid-right):** canopy `x 62.0%..85.5%`, `y 37.8%..52.5%`.
- **Schoolhouse (right):** `x 71.2%..100%`, `y 40.0%..72.0%`; brass roof bell cupola center `(90.6%, 43.8%)`, span `x 84.8%..96.4%`, `y 39.8%..47.4%`.
- **Open cobblestone village square (character & UI floor):** unobstructed level cobbles across `x 0%..100%`, `y 71%..100%` and central plaza up to `y 65%`.

## Clock Hand Rotation Pivots (for CSS `transform-origin` & Canvas Rotation)

Both hands point **straight up (12 o'clock = `0°`)** and rotate clockwise (`+30°` per hour, `+6°` per minute):
- **`hand-short.png`** (130×420 px, 64.6 KB): center of brass mounting ring is at pixel **`(64.7, 352.2)`** = **`transform-origin: 49.74% 83.86%`**. Recommended display height inside `clock-face.png`: **~33% of clock diameter** (so tip points cleanly inside the 1–12 number ring without covering digits).
- **`hand-long.png`** (129×534 px, 67.8 KB): center of brass mounting ring is at pixel **`(63.6, 466.1)`** = **`transform-origin: 49.33% 87.29%`**. Recommended display height inside `clock-face.png`: **~43% of clock diameter** (reaching smoothly toward the brass hour tick dots).

## Fixed Relative Character & Prop Heights (Section 8 Item 5)

- **Adult villagers (Baker, Picnic Mum):** `1.00×` reference standing height (~178 px on 1280×800 laptop, ~160 px on 390×844 phone).
- **Child villagers (School Child, Pyjamas Child):** `0.86×` of adult height (~153 px laptop, ~140 px phone).
- **Tock the Owl Clockmaker:** `0.80×` of adult height (~144 px laptop, ~132 px phone — chunky cozy owl standing comfortably beside villagers).
- **Wooden Cuckoo Bird:** `0.36×` of adult height (~66 px laptop / tower door proportion, ~58 px phone — small carved bird emerging from the tower cuckoo door).

## Completed Asset Inventory (`assets/worlds/clock-tower/` — 24 Files)

All backgrounds are under 800 KB; every cut-out is a clean transparent RGBA PNG ≥ 2× display size and under 150 KB; `cover.jpg` is 800×800 and under 150 KB.

### Backgrounds & Cover (5 files)
- **`bg.jpg`** — 2560×1440 JPEG (535 KB). Master sunlit daylight village square.
- **`bg-night.jpg`** — 2560×1440 JPEG (532 KB). Direct pixel-aligned nighttime edit of `bg.jpg` with starry indigo sky, pale-gold crescent moon, and glowing candlelit cottage windows.
- **`bg-phone.jpg`** — 1440×2560 portrait JPEG (498 KB). Upright phone daylight composition of the same village.
- **`bg-phone-night.jpg`** — 1440×2560 portrait JPEG (509 KB). Direct pixel-aligned nighttime edit of `bg-phone.jpg`.
- **`cover.jpg`** — 800×800 JPEG (133 KB, no text). Composed from `bg.jpg`, `clock-face.png`, `hand-short.png`, `hand-long.png`, `gear.png`, and `tock-pointing.png`.

### Clock Mechanism & Cuckoo (6 files)
- **`clock-face.png`** — 736×736 RGBA PNG (135 KB). Front-on carved honey-oak & cream-enamel dial with numbers 1–12 and center brass boss, zero hands.
- **`hand-short.png`** — 130×420 RGBA PNG (65 KB). Terracotta-red carved wood & brass hour hand pointing straight up (pivot `49.74% 83.86%`).
- **`hand-long.png`** — 129×534 RGBA PNG (68 KB). Dark walnut & brass minute hand pointing straight up (pivot `49.33% 87.29%`).
- **`gear.png`** — 289×290 RGBA PNG (106 KB). Chunky 8-tooth antique brushed-brass clock gear.
- **`cuckoo-out.png`** — 232×266 RGBA PNG (70 KB). Carved blue-teal & cream wooden cuckoo bird perched.
- **`cuckoo-singing.png`** — 293×265 RGBA PNG (93 KB). Matching wooden cuckoo bird with wings raised and beak open singing.

### Tock the Owl Clockmaker — 5 Poses (5 files)
- **`tock-waiting.png`** — 213×319 RGBA PNG (98 KB).
- **`tock-pointing.png`** — 273×319 RGBA PNG (106 KB).
- **`tock-hmm.png`** — 207×330 RGBA PNG (95 KB).
- **`tock-cheering.png`** — 310×321 RGBA PNG (113 KB).
- **`tock-hooting.png`** — 276×320 RGBA PNG (102 KB).

### Villagers — Set 1 (4 files)
- **`villager-baker-standing.png`** — 207×379 RGBA PNG (86 KB).
- **`villager-baker-happy.png`** — 310×379 RGBA PNG (107 KB).
- **`villager-school-standing.png`** — 168×352 RGBA PNG (82 KB).
- **`villager-school-happy.png`** — 260×348 RGBA PNG (99 KB).

### Step 1 Time-of-Day Window Medallions (4 files)
- **`window-morning.png`** — 419×420 RGBA PNG (54 KB). Rosy-pink sunrise over village hills.
- **`window-noon.png`** — 419×420 RGBA PNG (55 KB). Clear sunny midday blue sky & high sun.
- **`window-evening.png`** — 419×420 RGBA PNG (53 KB). Warm tangerine sunset over village hills.
- **`window-night.png`** — 420×419 RGBA PNG (47 KB). Starry indigo night with crescent moon & candlelit windows.

## Remaining Missing Assets (Paused on HTTP 429 Quota — 3 Calls / 15 Cut-Outs)

Generate these in **3 single-shot image calls** (always pass `assets/worlds/clock-tower/bg.jpg` as style reference, flat `#FF00FF` chroma background, no retries) once image quota resets (~2026-12-22 20:00 UTC):

1. **Sheet D — Villagers Set 2 (1 call, 2×2 on `#FF00FF`):**
   - `villager-picnic-standing.png`, `villager-picnic-happy.png`, `villager-pyjamas-standing.png`, `villager-pyjamas-happy.png`.
2. **Sheet F — Step 2 Picture Cards Set 1 (1 call, 3×2 on `#FF00FF`):**
   - Baker sequence (`card-baker-1.png`, `card-baker-2.png`, `card-baker-3.png`) + School morning sequence (`card-school-1.png`, `card-school-2.png`, `card-school-3.png`).
3. **Sheet G — Step 2 Bedtime Cards & Wooden UI Props (1 call, 5 pieces on `#FF00FF`):**
   - Bedtime sequence (`card-bed-1.png`, `card-bed-2.png`, `card-bed-3.png`), blank carved wooden number sign (`sign-blank.png` for Step 3 Read-it), blank carved wooden card slot frame (`slot-frame.png` for Step 2 sequence ribbon).

## Code Effects Only

Code draws only dynamic effects (and crisp hour digits on `sign-blank.png` in Step 3), never objects: cross-fade between day and night backgrounds (`bg.jpg` ↔ `bg-night.jpg` and `bg-phone.jpg` ↔ `bg-phone-night.jpg`), morning-pink and sunset-orange sky tints, soft puffs of bakery chimney smoke, golden hour-chime sparkles, soft number highlight glow on second wrong try, and warm contact + lower-right cast shadows under Tock and every villager on the cobblestones.
