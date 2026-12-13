# Pizza Shop — Visual Style Reference (`style.md`)

**Game:** The Pizza Shop / הפיצרייה (`pizza-shop`)
**Reference image:** `assets/worlds/pizza-shop/bg.jpg` (warm sunlit village pizza shop seen from behind the honey-oak counter in the Marble Play house clay-diorama aesthetic).
**Status (2026-12-13):** Counter props redrawn at the low ~20–25° counter camera angle with warm golden afternoon backlight from the arched window behind (`bowl-mushroom`, `bowl-tomato`, `bowl-olive`, `bowl-cheese`, `pizza-raw`, `pizza-peel`, `serve-bell`, `topping-olive`). Image generation hit HTTP 429 quota exhaustion mid-pass (resets ~5h from 2026-12-13 07:52 IL, ~12:50 IL). Remaining items await the next quota window; no code-drawn stand-ins or placeholders are shown.

## One Style Prompt

> Handcrafted miniature 3D sculpted polymer-clay, carved warm honey-oak wood, rustic terracotta brick, cream-apricot stucco plaster, speckled matte cream-glazed terracotta stoneware, and antique brushed brass village pizza shop diorama (*Arise: A Simple Story* tactile miniature aesthetic matching Whispering Woods, Stream Crossing, Circuit Lab, and Pond in a Jar). Matte hand-sculpted polymer-clay surfaces with subtle organic thumb-work texture, chunky cozy toy proportions, and glossy dark espresso bead eyes with warm sunlit catchlights on animal customers. Seen straight-on from behind a wide bare carved honey-oak prep counter at a **LOW ~20–25° counter angle** (foreshortened counter planks, low side-view bowls without seeing deep inside, foreshortened wide oval pizza/peel/toppings) with a glowing wood-fired clay-brick oven on the left, an arched honey-oak serving hatch opening onto a softly blurred sunlit Mediterranean village street in the center-right, and a clean warm plaster wall on the far right. Bathed in **warm golden afternoon backlight streaming from behind/upper-right through the serving hatch**: warm golden sunlit rim light on top/back edges, slightly darker warm caramel/honey-wood bounce shading on front-facing surfaces, ZERO cool grey or neutral white studio shading. Soft contact and cast shadows underneath placed pieces; no black outlines, no flat 2D vector art, and no text anywhere in the art.

## Asset Inventory (`assets/worlds/pizza-shop/`)

### Completed — Low ~20–25° Counter Angle + Warm Backlight (2026-12-13)
- **`bg.jpg`** — 2560×1440 JPEG (481 KB). Bare honey-oak prep counter, glowing brick oven on left, empty arched serving hatch center-right, plaster wall with spice shelf on right. **Zero playable objects or customers painted in.**
- **`pizza-raw.png`** — 680×256 RGBA PNG (55 KB). Foreshortened ~20–25° low-angle raw clay dough rim with swirled rustic terracotta-red tomato sauce and tiny oregano flecks, warm golden rear rim light and honey-caramel shaded front crust.
- **`bowl-mushroom.png`** (380×279, 33 KB), **`bowl-tomato.png`** (380×260, 29 KB), **`bowl-olive.png`** (380×251, 143 KB), **`bowl-cheese.png`** (380×258, 133 KB) — matching matte speckled cream-glazed stoneware pinch bowls with terracotta foot rings at low ~20–25° side angle (toppings mounded above rim, no deep view into bowl), warm golden backlight + warm caramel front shade.
- **`pizza-peel.png`** — 660×264 RGBA PNG (34 KB). Foreshortened ~20–25° carved honey-oak wooden pizza peel paddle matching `bg.jpg` planks, warm backlight rim + darker honey-walnut front bevel.
- **`serve-bell.png`** — 400×342 RGBA PNG (35 KB). Low ~20–25° antique hammered brushed-brass service bell on carved walnut base, warm golden highlight + burnished amber-bronze front shade.
- **`topping-olive.png`** — 280×170 RGBA PNG (71 KB). Low ~20–25° foreshortened green olive ring lying flat with clean transparent center hole and warm backlight.
- **`topping-cheese.png`** — 278×262 RGBA PNG (64 KB). Single sculpted golden Swiss cheese cube matching `bowl-cheese.png`.
- **`order-card.png`** — 680×510 RGBA PNG (100 KB). Carved honey-oak speech-bubble plaque with blank warm cream interior for real topping cut-outs + countable dots.

### Existing — Awaiting Low-Angle / Backlight Polish After Quota Reset (~12:50 IL)
- **`topping-mushroom.png`** (278×262, 103 KB) and **`topping-tomato.png`** (277×257, 119 KB) — older top-down angle; currently perspective-squashed in the mock-up until redrawn at ~20–25° low angle with warm backlight.
- **`customer-bear-waiting.png`** (492×559, 75 KB), **`customer-fox-waiting.png`** (399×558, 64 KB), **`customer-cat-waiting.png`** (412×559, 70 KB) — waiting poses, currently backlit-graded in CSS; keep consistent warm backlight across all poses when adding `happy`/`hmm`.

### Still Missing — Blocked on Image Quota Reset (~12:50 IL, 2026-12-13)
- `pizza-baked.png` — pixel-aligned golden-baked companion edited directly from the new 680×256 `pizza-raw.png`.
- `customer-bear-happy.png`, `customer-bear-hmm.png` — backlit with warm window rim light.
- `customer-fox-happy.png`, `customer-fox-hmm.png` — backlit with warm window rim light.
- `customer-cat-happy.png`, `customer-cat-hmm.png` — backlit with warm window rim light.
- `customer-bunny-waiting.png`, `customer-bunny-happy.png`, `customer-bunny-hmm.png` — 4th animal customer (oat-cream clay bunny in berry-coral scarf/vest), backlit.
- `cover.jpg` (800×800 JPEG < 150 KB, no text) — happy customer at the sunlit hatch taking a baked pizza on the peel.
- Re-enable the `hmm`, `serve` (baked pizza on peel + happy customer), bunny `step4`, and `cover` sections in `mockups/pizza-shop/index.html` once those files exist.

## Code Effects Only

Code draws only dynamic effects, never objects: warm contact and cast shadows under pizza/peel/bowls/bell/customers, subtle warm atmospheric grading, rising brick-oven steam wisps & golden heat glow, celebration sparkles, and gentle bounce/slide motion.
