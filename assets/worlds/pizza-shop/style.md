# Pizza Shop — Visual Style Reference (`style.md`)

**Game:** The Pizza Shop / הפיצרייה (`pizza-shop`)
**Reference image:** `assets/worlds/pizza-shop/bg.jpg` (warm sunlit village pizza shop seen from behind the honey-oak counter in the Marble Play house clay-diorama aesthetic).
**Status:** WIP checkpoint — image generation hit HTTP 429 quota exhaustion mid-batch (resets ~4h55m from 2026-12-11 08:46 local time). Completed pieces are saved below; remaining pieces will be generated once quota resets without using code-drawn substitutes.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay, carved warm honey-oak wood, rustic terracotta brick, cream-apricot stucco plaster, glazed terracotta stoneware, and antique brushed brass village pizza shop diorama (*Arise: A Simple Story* tactile miniature aesthetic matching Whispering Woods, Stream Crossing, Circuit Lab, and Pond in a Jar). Matte hand-sculpted polymer-clay surfaces with subtle organic thumb-work texture, chunky cozy toy proportions, and glossy dark espresso bead eyes with warm sunlit catchlights on animal customers. Seen straight-on from behind a wide bare carved honey-oak prep counter looking gently down (~35–42° on tabletop items) with a glowing wood-fired clay-brick oven on the left, an arched honey-oak serving hatch opening onto a softly blurred sunlit Mediterranean village street in the center-right, and a clean warm plaster wall on the far right. Bathed in **warm golden afternoon sunlight streaming from upper-right through the serving hatch**, balanced with warm amber firelight bounce from the left brick oven. Soft contact shadows underneath placed pieces; no black outlines, no flat 2D vector art, and no text anywhere in the art.

## Asset Inventory (`assets/worlds/pizza-shop/`)

### Completed
- **`bg.jpg`** — 2560×1440 JPEG (481 KB, under 800 KB). Cozy brick oven on the left with crackling fire, empty arched serving hatch in the center-right with blurred sunlit village street outside, clean plaster wall with high spice-jar shelf on the far right, and completely bare carved honey-oak prep counter across the foreground. **Zero pizza, toppings, bowls, tools, or customers painted in.**
- **`pizza-raw.png`** — 680×472 RGBA PNG (59 KB). Hand-kneaded pale cream clay dough rim with swirled rustic terracotta-red tomato sauce and tiny herb flecks, ~42° tabletop perspective.
- **4 Single Toppings (280 px wide, 78–119 KB, same ~42° tabletop family):**
  - `topping-mushroom.png` (280×265, 103 KB) — ivory-cream & caramel-taupe T-shaped mushroom slice.
  - `topping-tomato.png` (280×259, 119 KB) — bright glossy crimson-red tomato slice with pale seed pockets.
  - `topping-olive.png` (280×264, 100 KB) — glossy Mediterranean green olive ring with clean transparent center hole.
  - `topping-cheese.png` (280×256, 78 KB) — chunky sunny golden-yellow Swiss cheese wedge with dimples.
- **4 Matching Topping Bowls (372 px wide, 29–144 KB, ~38° counter perspective):**
  - `bowl-mushroom.png`, `bowl-tomato.png`, `bowl-olive.png`, `bowl-cheese.png` — identical matte cream-glazed terracotta clay pinch bowls brimming with each sculpted topping.
- **Counter & Order Props:**
  - `pizza-peel.png` (640×438, 52 KB) — carved honey-oak wooden pizza peel paddle matching `bg.jpg` wood grain.
  - `serve-bell.png` (400×386, 38 KB) — antique brushed-brass service bell on carved walnut/oak base.
  - `order-card.png` (680×511, 44 KB) — carved honey-oak speech-bubble plaque with left-pointing tail, twine hanger, and 100% blank warm cream parchment interior for real topping cut-outs + countable dots.
- **Animal Customers — Waiting Poses (chest-up portraits with paws resting along flat horizontal sill edge, 560 px tall, 64–76 KB):**
  - `customer-bear-waiting.png` (493×560, 76 KB) — cocoa-brown clay bear in terracotta-red neckerchief.
  - `customer-fox-waiting.png` (401×560, 64 KB) — russet-orange clay fox in forest-green neckerchief.
  - `customer-cat-waiting.png` (412×560, 70 KB) — honey-ginger tabby clay cat in sage-green collar scarf.

### Still Needed After Image-Gen Quota Resets
- `pizza-baked.png` — pixel-aligned golden-baked companion edited directly from `pizza-raw.png`.
- `customer-bear-happy.png`, `customer-bear-hmm.png` — edited from `customer-bear-waiting.png`.
- `customer-fox-happy.png`, `customer-fox-hmm.png` — edited from `customer-fox-waiting.png`.
- `customer-cat-happy.png`, `customer-cat-hmm.png` — edited from `customer-cat-waiting.png`.
- `customer-bunny-waiting.png`, `customer-bunny-happy.png`, `customer-bunny-hmm.png` — 4th animal customer (oat-cream clay bunny in berry-coral vest).
- `cover.jpg` (800×800 JPEG < 150 KB, no text) — composed from `bg.jpg`, happy customer at the hatch, baked pizza on peel with toppings.
- `mockups/pizza-shop/index.html` + Playwright screenshots in `review-shots/pizza-shop-mockup/`.

## Code Effects Only

Code draws only dynamic effects, never objects: warm contact shadows under pizza/peel/bowls/bell/customers, rising brick-oven steam wisps & golden heat glow, celebration sparkles, and gentle bounce/slide motion.
