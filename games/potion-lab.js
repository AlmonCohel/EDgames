/* מעבדת השיקויים של מוקו / Moko's Magic Potion Lab
   Full-screen sculpted clay-diorama potion & counting game for ages 4–8.

   - Clean 2560x1429 clay-diorama workshop background (assets/worlds/potion-lab/bg.jpg)
     with moonlit arched window, empty walnut shelf, cast-iron cauldron over hearth fire,
     and bare oak workbenches — zero painted bottles, fruit, or characters
   - Transparent 2x 3D cut-outs: 3 glowing blown-glass potion bottles (full & tilted pour),
     3 magic fruits (lemon, apple, star-fruit — whole, halves, quarters), oak chopping board,
     hammered brass drain tap, carved golden mug, and Moko in 7 clay poses (waiting, drinking,
     happy, hmm, fairy wings, golden star crown, pastel rainbow)
   - Code draws only light & liquid effects: 60fps shallow-water bubbling liquid inside the
     cauldron glass window, falling pour/drain droplet streams, ripples, sparkles, and shadows
   - 4 steps x 4 randomized rounds, strictly one idea per round, spoken task + spoken counting,
     dot + size visual cues alongside numbers for non-readers, touch drag/tap & keyboard play. */

(function () {
  const ART = {
    bg: 'assets/worlds/potion-lab/bg.jpg',
    bottles: {
      ruby:     { full: 'assets/worlds/potion-lab/bottle-ruby-full.png',     pour: 'assets/worlds/potion-lab/bottle-ruby-pour.png',     rgb: [232, 46, 102],  hex: '#f43f72', glow: '#ff90b3' },
      emerald:  { full: 'assets/worlds/potion-lab/bottle-emerald-full.png',  pour: 'assets/worlds/potion-lab/bottle-emerald-pour.png',  rgb: [24, 198, 134],  hex: '#10b981', glow: '#6ee7b7' },
      sapphire: { full: 'assets/worlds/potion-lab/bottle-sapphire-full.png', pour: 'assets/worlds/potion-lab/bottle-sapphire-pour.png', rgb: [42, 148, 246],  hex: '#3b82f6', glow: '#7dd3fc' },
    },
    fruits: {
      lemon:     { whole: 'assets/worlds/potion-lab/lemon-whole.png',     half: 'assets/worlds/potion-lab/lemon-half.png',     quarter: 'assets/worlds/potion-lab/lemon-quarter.png',     rgb: [250, 204, 21] },
      apple:     { whole: 'assets/worlds/potion-lab/apple-whole.png',     half: 'assets/worlds/potion-lab/apple-half.png',     quarter: 'assets/worlds/potion-lab/apple-quarter.png',     rgb: [239, 68, 68]  },
      starfruit: { whole: 'assets/worlds/potion-lab/starfruit-whole.png', half: 'assets/worlds/potion-lab/starfruit-half.png', quarter: 'assets/worlds/potion-lab/starfruit-quarter.png', rgb: [245, 185, 32] },
    },
    board: 'assets/worlds/potion-lab/board.png',
    tap:   'assets/worlds/potion-lab/drain-tap.png',
    mug:   'assets/worlds/potion-lab/mug.png',
    moko: {
      waiting:  'assets/worlds/potion-lab/moko-waiting.png',
      drinking: 'assets/worlds/potion-lab/moko-drinking.png',
      happy:    'assets/worlds/potion-lab/moko-happy.png',
      hmm:      'assets/worlds/potion-lab/moko-hmm.png',
      wings:    'assets/worlds/potion-lab/moko-wings.png',
      sparkles: 'assets/worlds/potion-lab/moko-sparkles.png',
      rainbow:  'assets/worlds/potion-lab/moko-rainbow.png',
    },
  };

  const SETS = [
    { id: 'pour',  emoji: '🧪', label: { he: 'מוזגים',       en: 'Pour'       }, mode: 'pour'  },
    { id: 'cut',   emoji: '🍋', label: { he: 'חותכים',       en: 'Cut'        }, mode: 'cut'   },
    { id: 'exact', emoji: '⚖️', label: { he: 'בדיוק עד הקו', en: 'Just Right' }, mode: 'exact' },
    { id: 'feed',  emoji: '✨', label: { he: 'מוקו צמא',     en: 'Moko is Thirsty' }, mode: 'feed'  },
  ];

  const TEXT = {
    he: {
      askPour:  (n) => `ממלאים שיקוי עד הקו של ${n}!`,
      askCut:   (n) => (n <= 4 ? `חותכים את הפרי ל-${n} חתיכות!` : `חותכים פירות ל-${n} חתיכות!`),
      askExact: (n) => `מגיעים בדיוק עד הקו של ${n}!`,
      tipPour:  'לוחצים או גוררים בקבוק מהמדף אל הקדרה כדי למזוג עד הקו הזהוב.',
      tipCut:   'לוחצים או מחליקים על הפרי שעל הקרש כדי לחתוך לחצאים או רבעים.',
      tipExact: 'מוזגים מהבקבוקים או פותחים את ברז הנחושת כדי להגיע בדיוק לקו.',
      tipFeed:  'כשהשיקוי מוכן, לוחצים על הספל הזהוב או על מוקו כדי לתת לו לשתות!',
      infoLabel: 'הוראות להורים',
      hearAgain: 'לשמוע שוב',
      done: 'מוקו שמח ומלא קסם!',
      playAgain: 'שוב',
      bottleAria: (n) => `בקבוק שיקוי של ${n}`,
      fruitAria: (n) => `לחתוך פרי ל-${n} חתיכות`,
      tapAria: 'ברז לרוקן טיפה אחת',
      mugAria: 'לתת למוקו לשתות',
      mokoAria: 'מוקו',
    },
    en: {
      askPour:  (n) => `Fill up to ${n}!`,
      askCut:   (n) => `Cut fruit to make ${n} pieces!`,
      askExact: (n) => `Bring the potion right to ${n}!`,
      tipPour:  'Tap or drag a bottle from the shelf to the cauldron to fill up to the gold line.',
      tipCut:   'Tap or swipe a fruit on the board to cut it into halves or quarters.',
      tipExact: 'Pour from the bottles or tap the brass tap to reach the exact gold line.',
      tipFeed:  'When the potion is ready, tap the golden mug or Moko to give him a drink!',
      infoLabel: 'Parent note',
      hearAgain: 'Hear again',
      done: 'Moko is full of magic!',
      playAgain: 'Play again',
      bottleAria: (n) => `Potion bottle of ${n}`,
      fruitAria: (n) => `Cut fruit into ${n} pieces`,
      tapAria: 'Brass tap to drain one',
      mugAria: 'Give Moko a drink',
      mokoAria: 'Moko',
    },
  };

  const WORLD_W = 2560;
  const WORLD_H = 1429;
  const MAX_VOL = 8;
  const ROUNDS_PER_STEP = 4;
  const TRANSFORMS = ['wings', 'sparkles', 'rainbow', 'happy'];
  const PENTA = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0];

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* Map numeric bottle amounts to the 3 colour/size tiers (small ruby, medium emerald, tall sapphire) */
  function bottlesForAmounts(amounts) {
    const sorted = amounts.slice().sort((a, b) => a - b);
    const colours = ['ruby', 'emerald', 'sapphire'];
    return sorted.map((val, i) => ({
      val,
      colour: colours[Math.min(i, colours.length - 1)],
      sizeClass: i === 0 ? 'sm' : (i === 1 ? 'md' : 'lg'),
    }));
  }

  /* Build 4 randomized rounds per step — strictly ONE idea per round */
  function buildRounds(mode) {
    const transforms = shuffle(TRANSFORMS);
    const fruitCycle = shuffle(['lemon', 'apple', 'starfruit', pick(['lemon', 'apple', 'starfruit'])]);

    function makePourRound(target, idx) {
      /* Pick 3 distinct bottle values that always solve target cleanly */
      const pools = {
        3: [[1, 2, 3], [1, 2, 4]],
        4: [[1, 2, 3], [1, 2, 4]],
        5: [[1, 2, 3], [1, 2, 4], [1, 3, 4]],
        6: [[1, 2, 3], [1, 2, 4], [2, 3, 4]],
        7: [[1, 2, 4], [1, 3, 4], [2, 3, 5]],
        8: [[1, 3, 4], [2, 3, 5], [1, 2, 5]],
      };
      const amounts = pick(pools[target] || [[1, 2, 3]]);
      return {
        kind: 'pour',
        startVol: 0,
        target,
        bottles: bottlesForAmounts(amounts),
        hasTap: false,
        hasBoard: false,
        fruit: null,
        cutOptions: [],
        voiceKey: `pl-pour-${target}`,
        transform: transforms[idx % transforms.length],
      };
    }

    function makeCutRound(target, idx) {
      const fruit = fruitCycle[idx % fruitCycle.length];
      /* Target 2 -> halves (2) only or halves+quarters; targets 4, 6, 8 -> both halves (2) and quarters (4) */
      const cutOptions = target === 2 ? [2] : [2, 4];
      return {
        kind: 'cut',
        startVol: 4, // Warm glowing base potion waiting for fruit!
        target,
        bottles: [],
        hasTap: false,
        hasBoard: true,
        fruit,
        cutOptions,
        voiceKey: `pl-cut-${target}`,
        transform: transforms[idx % transforms.length],
      };
    }

    function makeExactRound(spec, idx) {
      return {
        kind: 'exact',
        startVol: spec.startVol,
        target: spec.target,
        bottles: bottlesForAmounts(spec.amounts),
        hasTap: true,
        hasBoard: false,
        fruit: null,
        cutOptions: [],
        voiceKey: `pl-exact-${spec.target}`,
        transform: transforms[idx % transforms.length],
      };
    }

    if (mode === 'pour') {
      const targets = shuffle([3, 4, 5, 6, 7, 8]).slice(0, ROUNDS_PER_STEP).sort((a, b) => a - b);
      return targets.map((t, i) => makePourRound(t, i));
    }

    if (mode === 'cut') {
      const targets = [2, 4, 6, 8];
      /* Keep round 1 friendly (2 or 4), shuffle the rest */
      const first = Math.random() < 0.5 ? 2 : 4;
      const rest = shuffle(targets.filter((x) => x !== first));
      return [first, ...rest].map((t, i) => makeCutRound(t, i));
    }

    if (mode === 'exact') {
      /* Mix drain-from-high puzzles & pour-then-adjust puzzles, randomized every run */
      const pool = shuffle([
        { startVol: 6, target: 4, amounts: [1, 2, 3] },
        { startVol: 7, target: 5, amounts: [1, 2, 3] },
        { startVol: 7, target: 3, amounts: [1, 2, 3] },
        { startVol: 0, target: 4, amounts: [2, 3, 5] },
        { startVol: 0, target: 7, amounts: [2, 3, 5] },
        { startVol: 8, target: 6, amounts: [1, 2, 4] },
        { startVol: 2, target: 6, amounts: [2, 3, 5] },
        { startVol: 6, target: 3, amounts: [1, 2, 3] },
      ]).slice(0, ROUNDS_PER_STEP);
      return pool.map((s, i) => makeExactRound(s, i));
    }

    /* Step 4 — Feed Moko: mixes pour, cut, and exact — strictly ONE idea per round, shuffled */
    const kinds = shuffle(['pour', 'cut', 'exact', pick(['pour', 'cut', 'exact'])]);
    const pourTargets = shuffle([4, 5, 6, 7]);
    const cutTargets = shuffle([2, 4, 6, 8]);
    const exactSpecs = shuffle([
      { startVol: 7, target: 5, amounts: [1, 2, 3] },
      { startVol: 6, target: 4, amounts: [1, 2, 3] },
      { startVol: 0, target: 4, amounts: [2, 3, 5] },
      { startVol: 8, target: 6, amounts: [1, 2, 4] },
    ]);
    let pi = 0, ci = 0, ei = 0;
    return kinds.map((k, idx) => {
      if (k === 'pour') return makePourRound(pourTargets[pi++], idx);
      if (k === 'cut') return makeCutRound(cutTargets[ci++], idx);
      return makeExactRound(exactSpecs[ei++], idx);
    });
  }

  /* ---- Gentle tactile WebAudio feedback (zero buzzers!) ---- */
  function sfxPour(level) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const base = PENTA[Math.max(0, Math.min(PENTA.length - 1, level))];
    EDSound.note([base * 0.72, base, base * 1.15], { seconds: 0.24, wave: 'sine', gain: 0.13 });
  }

  function sfxChop() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([440, 210], { seconds: 0.09, wave: 'triangle', gain: 0.15 });
    EDSound.note(587.33, { seconds: 0.12, wave: 'sine', gain: 0.11, delay: 0.06 });
  }

  function sfxSplash(idx) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const f = PENTA[Math.max(0, Math.min(PENTA.length - 1, idx))];
    EDSound.note([f * 0.8, f * 1.1], { seconds: 0.14, wave: 'sine', gain: 0.10 });
  }

  function sfxDrain(level) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const f = PENTA[Math.max(0, Math.min(PENTA.length - 1, level + 1))];
    EDSound.note([f, f * 0.74], { seconds: 0.18, wave: 'sine', gain: 0.11 });
  }

  function sfxHmm() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    /* Soft gentle curious descending two-note hum — never a buzzer */
    EDSound.note(392.0, { seconds: 0.16, wave: 'sine', gain: 0.09 });
    EDSound.note(329.6, { seconds: 0.22, wave: 'sine', gain: 0.09, delay: 0.14 });
  }

  function sfxReady() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [523.25, 659.25, 783.99].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.22, wave: 'sine', gain: 0.12, delay: i * 0.06 });
    });
  }

  function sfxDrink() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [330, 440, 360, 494].forEach((f, i) => {
      EDSound.note([f * 0.85, f * 1.15], { seconds: 0.11, wave: 'sine', gain: 0.12, delay: i * 0.14 });
    });
  }

  function sfxTransform() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.28, wave: 'sine', gain: 0.14, delay: i * 0.075 });
    });
  }

  function renderDotsHtml(n, colorHex) {
    const dots = Array.from({ length: n }, () => `<span class="pl-dot" style="background:${colorHex};box-shadow:0 0 6px ${colorHex}"></span>`).join('');
    return `<span class="pl-badge-dots" data-n="${n}">${dots}</span>`;
  }

  const CSS = `
    .pl-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #140c07;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: Fredoka, Heebo, system-ui, sans-serif;
    }

    /* Ambient blurred wood backdrop for extreme aspect ratios (portrait & ultra-short landscape) */
    .pl-backdrop {
      position: absolute;
      inset: -12px;
      background-image: url('assets/worlds/potion-lab/bg.jpg');
      background-size: cover;
      background-position: 52% 45%;
      filter: brightness(0.42) blur(10px);
      z-index: 0;
      pointer-events: none;
    }

    /* Portrait-only warm carved oak top wall & front workbench continuation */
    .pl-port-top,
    .pl-port-counter {
      display: none;
      position: absolute;
      left: 0; right: 0;
      pointer-events: none;
      z-index: 1;
    }
    .pl-stage.is-portrait .pl-port-top {
      display: block;
      top: 0;
      height: 24%;
      background: linear-gradient(to bottom, #1b1008 0%, #2c190d 55%, rgba(44, 25, 13, 0) 100%);
    }
    .pl-stage.is-portrait .pl-port-counter {
      display: block;
      bottom: 0;
      height: 45%;
      background:
        radial-gradient(ellipse 68% 36% at 50% 16%, rgba(255, 168, 68, 0.24) 0%, transparent 72%),
        repeating-linear-gradient(
          -2deg,
          rgba(128, 74, 34, 0.22) 0px,
          rgba(128, 74, 34, 0.22) 2px,
          transparent 2px,
          transparent 18px
        ),
        linear-gradient(
          to bottom,
          rgba(42, 22, 10, 0) 0%,
          #4d2a13 18%,
          #5c3318 28%,
          #462511 66%,
          #2c1609 100%
        );
      box-shadow: inset 0 12px 24px rgba(255, 178, 84, 0.14), inset 0 -22px 36px rgba(10, 5, 2, 0.65);
    }

    /* Proportional 2560x1429 world camera */
    .pl-world {
      position: absolute;
      z-index: 2;
    }
    .pl-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }
    .pl-stage.is-side-fit .pl-bg {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%);
    }
    .pl-stage.is-portrait .pl-bg {
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 84%, transparent 100%);
      mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 84%, transparent 100%);
    }

    .pl-shadow {
      position: absolute;
      left: 50%;
      bottom: -4%;
      width: 86%;
      height: 18%;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(10, 5, 2, 0.72) 0%, rgba(10, 5, 2, 0.30) 58%, transparent 100%);
      pointer-events: none;
      z-index: 0;
    }

    /* ---- Cauldron Arched Glass Liquid Window (pixel-aligned to bg.jpg 47.4..55.5%, 51.8..69.5%) ---- */
    .pl-glass-wrap {
      position: absolute;
      left: 47.35%;
      top: 51.6%;
      width: 8.2%;
      height: 18.0%;
      border-radius: 50% 50% 7% 7% / 37% 37% 7% 7%;
      overflow: hidden;
      z-index: 4;
      pointer-events: none;
      box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.55);
    }
    .pl-liquid-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
    .pl-glass-sheen {
      position: absolute;
      inset: 0;
      background: linear-gradient(112deg, rgba(255, 248, 228, 0.24) 0%, rgba(255, 248, 228, 0.04) 36%, transparent 56%, rgba(255, 210, 125, 0.10) 100%);
      pointer-events: none;
    }

    /* ---- Cauldron Target Scale & Piece Counter Overlay ---- */
    .pl-scale {
      position: absolute;
      left: 46.8%;
      top: 51.6%;
      width: 14.5%;
      height: 18.0%;
      z-index: 6;
      pointer-events: none;
    }
    .pl-scale[hidden] { display: none; }
    .pl-tick {
      position: absolute;
      left: 58%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      gap: 3px;
      font-weight: 700;
      font-size: clamp(12px, 1.2vw, 13px);
      color: rgba(255, 232, 186, 0.62);
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
      line-height: 1;
    }
    .pl-tick::before {
      content: '';
      width: 8px;
      height: 2px;
      border-radius: 2px;
      background: rgba(255, 224, 160, 0.55);
    }
    .pl-tick.is-target {
      left: 4%;
      width: 96%;
      z-index: 2;
    }
    .pl-tick.is-target::before {
      display: none;
    }
    .pl-target-line {
      flex: 0 0 54%;
      height: 3px;
      border-radius: 3px;
      background: linear-gradient(90deg, #fde047, #fff7c2, #fde047);
      box-shadow: 0 0 10px rgba(253, 224, 71, 0.95), 0 0 4px #ffffff;
    }
    .pl-target-tag {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 8px;
      border-radius: 99px;
      background: linear-gradient(180deg, #fbbf24, #d97706);
      border: 2px solid #fef3c7;
      color: #1f1204;
      font-size: clamp(13px, 1.65vw, 20px);
      font-weight: 800;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55), 0 0 12px rgba(251, 191, 36, 0.55);
      white-space: nowrap;
    }
    .pl-stage.is-portrait .pl-target-tag {
      font-size: 16px;
      padding: 2px 9px;
    }
    .pl-stage.is-ready .pl-target-line {
      background: #4ade80;
      box-shadow: 0 0 12px #4ade80;
    }
    .pl-stage.is-ready .pl-target-tag {
      background: linear-gradient(180deg, #4ade80, #16a34a);
      border-color: #dcfce7;
      color: #052e16;
    }

    /* Fruit piece counter badge shown cleanly over the cauldron during Cut rounds */
    .pl-piece-counter {
      position: absolute;
      left: 51.4%;
      top: 46.5%;
      transform: translate(-50%, -50%);
      z-index: 7;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 99px;
      background: rgba(18, 10, 5, 0.84);
      border: 2px solid rgba(253, 224, 71, 0.72);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.55);
      pointer-events: none;
      white-space: nowrap;
    }
    .pl-piece-counter[hidden] { display: none; }
    .pl-piece-slots {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .pl-pslot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      border: 1.5px solid rgba(254, 240, 138, 0.65);
      background: rgba(255, 255, 255, 0.12);
      transition: transform 0.2s, background 0.2s;
    }
    .pl-pslot.filled {
      background: #fbbf24;
      border-color: #fef9c3;
      box-shadow: 0 0 8px rgba(251, 191, 36, 0.85);
      transform: scale(1.15);
    }
    .pl-piece-num {
      color: #fef3c7;
      font-size: 16px;
      font-weight: 800;
      margin-inline-start: 2px;
    }

    /* Soft cauldron top rim glow */
    .pl-rim-glow {
      position: absolute;
      left: 51.6%;
      top: 42.2%;
      width: 21.5%;
      height: 9.5%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 3;
      opacity: 0;
      transition: opacity 0.35s ease, background 0.35s ease;
    }
    .pl-rim-glow.is-lit { opacity: 1; }

    /* Cauldron drop-zone highlight when dragging a bottle */
    .pl-drop-ring {
      position: absolute;
      left: 51.6%;
      top: 49%;
      width: 24%;
      height: 36%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 3px dashed rgba(253, 224, 71, 0);
      pointer-events: none;
      z-index: 5;
      transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
    }
    .pl-stage.is-dragging-bottle .pl-drop-ring {
      border-color: rgba(253, 224, 71, 0.65);
      box-shadow: 0 0 24px rgba(253, 224, 71, 0.25);
    }
    .pl-stage.is-over-cauldron .pl-drop-ring {
      border-color: #fef08a;
      box-shadow: 0 0 34px rgba(253, 224, 71, 0.52);
      transform: translate(-50%, -50%) scale(1.06);
    }

    /* ---- Potion Bottles on the Painted Walnut Shelf ---- */
    .pl-shelf-layer {
      position: absolute;
      inset: 0;
      z-index: 9;
      pointer-events: none;
    }
    .pl-bottle {
      position: absolute;
      transform: translate(-50%, -100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      background: transparent;
      border: none;
      padding: 4px;
      margin: 0;
      cursor: grab;
      pointer-events: auto;
      touch-action: none;
      min-width: 68px;
      min-height: 76px;
      justify-content: flex-end;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s;
    }
    .pl-bottle:hover:not(:disabled) {
      transform: translate(-50%, -104%) scale(1.05);
    }
    .pl-bottle:active:not(:disabled) { cursor: grabbing; }
    .pl-bottle:focus-visible {
      outline: 3px solid #fde047;
      outline-offset: 4px;
      border-radius: 18px;
    }
    .pl-bottle.is-pouring {
      opacity: 0;
      pointer-events: none;
    }
    .pl-bottle.is-lifted {
      opacity: 0.28;
    }
    .pl-bottle-img {
      position: relative;
      z-index: 1;
      display: block;
      width: auto;
      height: var(--bh, 108px);
      filter: drop-shadow(0 6px 10px rgba(8, 4, 2, 0.55));
      pointer-events: none;
    }
    .pl-bottle-badge {
      position: relative;
      z-index: 2;
      margin-top: -10px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 99px;
      background: rgba(20, 11, 5, 0.90);
      border: 1.5px solid rgba(255, 224, 155, 0.52);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.55);
      pointer-events: none;
    }
    .pl-badge-dots {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 3px;
      max-width: 34px;
    }
    .pl-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      display: inline-block;
    }
    .pl-badge-num {
      color: #fef3c7;
      font-size: 14px;
      font-weight: 800;
      line-height: 1;
    }

    /* Animated pouring bottle flying above cauldron rim */
    .pl-pour-actor {
      position: absolute;
      z-index: 12;
      pointer-events: none;
      transform: translate(-50%, -50%);
      transition: left 0.22s ease-out, top 0.22s ease-out, opacity 0.16s ease;
    }
    .pl-pour-actor[hidden] { display: none; }
    .pl-pour-actor img {
      display: block;
      height: var(--ph, 110px);
      width: auto;
      filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.55));
    }

    /* Dragged bottle ghost following finger/mouse */
    .pl-drag-ghost {
      position: fixed;
      z-index: 60;
      pointer-events: none;
      transform: translate(-50%, -55%) scale(1.12);
      filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.58));
    }
    .pl-drag-ghost img {
      display: block;
      width: auto;
      height: 108px;
    }

    /* ---- Brass Drain Tap on Left Cauldron Belly ---- */
    .pl-tap-btn {
      position: absolute;
      left: 39.2%;
      top: 60.5%;
      width: 8.6%;
      min-width: 68px;
      min-height: 68px;
      transform: translate(-50%, -50%);
      background: transparent;
      border: none;
      padding: 4px;
      margin: 0;
      cursor: pointer;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      touch-action: none;
    }
    .pl-tap-btn[hidden] { display: none; }
    .pl-tap-btn:focus-visible {
      outline: 3px solid #fde047;
      border-radius: 16px;
    }
    .pl-tap-btn img {
      width: 100%;
      max-width: 96px;
      height: auto;
      display: block;
      filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.6));
      transition: transform 0.18s ease;
    }
    .pl-tap-btn.is-turning img {
      transform: rotate(-14deg) scale(1.06);
    }
    .pl-tap-btn.is-nudged img {
      filter: drop-shadow(0 0 14px rgba(253, 224, 71, 0.9)) drop-shadow(0 6px 10px rgba(0, 0, 0, 0.55));
      animation: pl-gentle-bob 1.2s ease-in-out infinite;
    }
    .pl-tap-pill {
      margin-top: -6px;
      padding: 2px 8px;
      border-radius: 99px;
      background: rgba(20, 11, 5, 0.88);
      border: 1.5px solid rgba(253, 224, 71, 0.55);
      color: #fde68a;
      font-size: 13px;
      font-weight: 800;
      pointer-events: none;
    }

    /* ---- Oak Chopping Board & Cuttable Magic Fruits ---- */
    .pl-board-zone {
      position: absolute;
      left: 21.5%;
      top: 74.0%;
      width: 24.5%;
      transform: translate(-50%, -50%);
      z-index: 9;
      pointer-events: none;
    }
    .pl-board-zone[hidden] { display: none; }
    .pl-board-img {
      display: block;
      width: 100%;
      height: auto;
      filter: drop-shadow(0 10px 14px rgba(8, 4, 2, 0.62));
      pointer-events: none;
    }
    .pl-fruit-row {
      position: absolute;
      left: 12%;
      right: 6%;
      bottom: 34%;
      display: flex;
      align-items: flex-end;
      justify-content: space-evenly;
      gap: 6px;
      pointer-events: none;
    }
    .pl-fruit-btn {
      position: relative;
      background: transparent;
      border: none;
      padding: 4px;
      margin: 0;
      min-width: 68px;
      min-height: 68px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      cursor: pointer;
      pointer-events: auto;
      touch-action: none;
      transition: transform 0.16s ease;
    }
    .pl-fruit-btn:hover:not(:disabled) { transform: scale(1.08) translateY(-4px); }
    .pl-fruit-btn:active:not(:disabled) { transform: scale(0.94); }
    .pl-fruit-btn:focus-visible {
      outline: 3px solid #fde047;
      border-radius: 16px;
    }
    .pl-fruit-btn img {
      width: clamp(54px, 6.2vw, 84px);
      height: auto;
      display: block;
      position: relative;
      z-index: 1;
      filter: drop-shadow(0 6px 8px rgba(8, 4, 2, 0.55));
      pointer-events: none;
    }
    .pl-fruit-split-preview {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      pointer-events: none;
      z-index: 3;
    }
    .pl-fruit-split-preview img {
      width: 38px;
      height: auto;
      animation: pl-slice-pop 0.34s ease-out forwards;
    }
    @keyframes pl-slice-pop {
      0% { transform: scale(0.7); opacity: 1; }
      50% { transform: scale(1.18) translateY(-10px); opacity: 1; }
      100% { transform: scale(0.95) translateY(-20px); opacity: 0; }
    }

    /* ---- Moko the Friendly Round Monster ---- */
    .pl-moko-btn {
      position: absolute;
      left: 78.2%;
      top: 79.5%;
      width: 16.5%;
      min-width: 84px;
      transform: translate(-50%, -100%);
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      z-index: 10;
      cursor: pointer;
      pointer-events: auto;
      touch-action: none;
    }
    .pl-moko-btn:focus-visible {
      outline: 3px solid #fde047;
      border-radius: 24px;
    }
    .pl-moko-btn img {
      display: none;
      position: relative;
      z-index: 1;
      width: 100%;
      height: auto;
      filter: drop-shadow(0 8px 14px rgba(8, 4, 2, 0.56));
      pointer-events: none;
    }
    .pl-moko-btn[data-pose="waiting"]  .m-waiting,
    .pl-moko-btn[data-pose="drinking"] .m-drinking,
    .pl-moko-btn[data-pose="happy"]    .m-happy,
    .pl-moko-btn[data-pose="hmm"]      .m-hmm,
    .pl-moko-btn[data-pose="wings"]    .m-wings,
    .pl-moko-btn[data-pose="sparkles"] .m-sparkles,
    .pl-moko-btn[data-pose="rainbow"]  .m-rainbow {
      display: block;
    }
    .pl-moko-btn.is-bouncing img {
      animation: pl-moko-hop 0.65s ease-in-out infinite;
    }
    .pl-moko-btn.is-drinking img {
      animation: pl-moko-gulp 0.36s ease-in-out infinite;
    }
    .pl-moko-btn.is-hmm img {
      animation: pl-moko-wobble 0.55s ease-in-out;
    }
    .pl-moko-aura {
      position: absolute;
      left: 50%; top: 52%;
      width: 165%; height: 145%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(253, 224, 71, 0.42) 0%, rgba(56, 232, 212, 0.16) 46%, transparent 74%);
      opacity: 0;
      transition: opacity 0.35s ease;
      pointer-events: none;
      z-index: 0;
    }
    .pl-moko-btn.is-glowing .pl-moko-aura { opacity: 1; }

    @keyframes pl-moko-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      45% { transform: translateY(-9%) scale(1.04); }
    }
    @keyframes pl-moko-gulp {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-3%) rotate(-3deg); }
    }
    @keyframes pl-moko-wobble {
      0%, 100% { transform: rotate(0deg); }
      30% { transform: rotate(-5deg); }
      70% { transform: rotate(4deg); }
    }
    @keyframes pl-gentle-bob {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-6px) scale(1.06); }
    }

    /* ---- Golden Potion Mug (Feed Moko button when exact target reached) ---- */
    .pl-mug-btn {
      position: absolute;
      left: 65.2%;
      top: 73.8%;
      width: 7.4%;
      min-width: 72px;
      min-height: 72px;
      transform: translate(-50%, -100%);
      background: transparent;
      border: none;
      padding: 4px;
      margin: 0;
      cursor: pointer;
      z-index: 13;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      touch-action: none;
    }
    .pl-mug-btn[hidden] { display: none; }
    .pl-mug-btn:focus-visible {
      outline: 3px solid #fde047;
      border-radius: 18px;
    }
    .pl-mug-btn img {
      width: 100%;
      max-width: 86px;
      height: auto;
      display: block;
      filter: drop-shadow(0 0 18px rgba(253, 224, 71, 0.85)) drop-shadow(0 8px 12px rgba(0, 0, 0, 0.55));
      animation: pl-gentle-bob 1.05s ease-in-out infinite;
    }

    /* ---- Full-stage FX canvas (pouring stream, droplets, splashes, bubbles, flying fruit slices) ---- */
    .pl-fx-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 11;
    }

    /* ---- Portrait Phone Overrides: everything on screen, grounded on shelf & front oak counter ---- */
    .pl-stage.is-portrait .pl-bottle {
      min-width: 76px;
      min-height: 82px;
    }
    .pl-stage.is-portrait .pl-board-zone {
      position: fixed;
      /* Positioned in stage coords by JS in portrait mode so it sits firmly on the front oak counter */
      width: 186px;
      z-index: 10;
    }
    .pl-stage.is-portrait .pl-fruit-btn {
      min-width: 72px;
      min-height: 74px;
    }
    .pl-stage.is-portrait .pl-fruit-btn img {
      width: 64px;
    }
    .pl-stage.is-portrait .pl-moko-btn {
      width: 152px;
      z-index: 10;
    }
    .pl-stage.is-portrait .pl-mug-btn {
      width: 82px;
      min-width: 78px;
      min-height: 78px;
    }
    .pl-stage.is-portrait .pl-tap-btn {
      width: 80px;
      min-width: 72px;
      min-height: 72px;
    }

    /* ---- Thin Full-Screen HUD (Speaker + Progress Dots + Collapsible Parent Note) ---- */
    .pl-hud-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
      z-index: 16;
    }
    .pl-hud-top[dir="rtl"] { direction: rtl; }
    .pl-hud-top[dir="ltr"] { direction: ltr; }
    .pl-hud-left {
      display: flex;
      align-items: center;
      gap: 10px;
      pointer-events: auto;
    }
    .pl-say-btn {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 2px solid #fde68a;
      background: linear-gradient(180deg, #f59e0b, #d97706);
      color: #1c1004;
      font-size: 26px;
      line-height: 1;
      display: grid;
      place-items: center;
      cursor: pointer;
      box-shadow: 0 5px 16px rgba(0, 0, 0, 0.45), 0 0 14px rgba(245, 158, 11, 0.35);
      transition: transform 0.12s;
    }
    .pl-say-btn:active { transform: scale(0.93); }
    .pl-say-btn.nudge { animation: kit-nudge 1s ease infinite; }
    .pl-dots-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 8px 12px;
      border-radius: 99px;
      background: rgba(16, 10, 5, 0.78);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255, 224, 150, 0.28);
    }
    .pl-dots-pill .kit-dots { gap: 7px; }
    .pl-dots-pill .kit-dot { width: 11px; height: 11px; background: rgba(255, 255, 255, 0.24); }
    .pl-dots-pill .kit-dot.done { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.65); }

    .pl-hud-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      pointer-events: auto;
    }
    .pl-info-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 224, 150, 0.35);
      background: rgba(16, 10, 5, 0.80);
      backdrop-filter: blur(6px);
      color: #fef3c7;
      font: 700 19px Fredoka, sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .pl-parent-note {
      max-width: min(320px, 76vw);
      padding: 10px 14px;
      border-radius: 16px;
      background: rgba(16, 10, 5, 0.94);
      backdrop-filter: blur(8px);
      border: 1.5px solid rgba(251, 191, 36, 0.45);
      color: #fef9e7;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
      text-align: start;
    }
    .pl-parent-note[hidden] { display: none; }
    .pl-parent-note h2 { margin: 0 0 4px; font-size: 1rem; color: #fde68a; }
    .pl-parent-note p { margin: 0; font-size: 0.85rem; color: #e8dcc8; line-height: 1.35; }

    /* ---- End-of-Step Overlay ---- */
    .pl-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(12, 7, 4, 0.82);
      backdrop-filter: blur(8px);
      z-index: 25;
      padding: 20px;
      direction: rtl;
    }
    .pl-end-overlay[dir="ltr"] { direction: ltr; }
    .pl-end-overlay[hidden] { display: none; }
    .pl-end-overlay .kit-end {
      background: rgba(24, 14, 8, 0.96);
      border: 2px solid rgba(251, 191, 36, 0.58);
      border-radius: 26px;
      padding: 24px 28px;
      color: #fef9e7;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
      max-width: 400px;
      width: 100%;
    }
    .pl-end-overlay .kit-end p { color: #e2d4be; }
    .pl-end-overlay .btn--ghost {
      color: #fef9e7;
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      box-shadow: none;
    }

    @media (max-width: 600px) {
      .pl-say-btn { width: 52px; height: 52px; font-size: 24px; }
    }
    @media (max-height: 400px) and (orientation: landscape) {
      .pl-say-btn { width: 48px; height: 48px; font-size: 22px; }
      .pl-info-btn { width: 48px; height: 48px; font-size: 18px; }
      .pl-hud-top { top: 6px; left: 8px; right: 8px; }
      .pl-end-overlay .kit-end { padding: 14px 20px; }
      .pl-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .pl-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 4px 0; }
      .pl-end-overlay .kit-end p { margin: 0 0 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .pl-moko-btn.is-bouncing img,
      .pl-moko-btn.is-drinking img,
      .pl-moko-btn.is-hmm img,
      .pl-mug-btn img,
      .pl-tap-btn.is-nudged img { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('pl-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'pour';
    const tm = EDKit.timers();

    /* Warm up voice lines for smooth zero-delay playback */
    if (window.EDVoice) {
      EDVoice.warm([
        'pl-pour-3', 'pl-pour-4', 'pl-pour-5', 'pl-pour-6', 'pl-pour-7', 'pl-pour-8',
        'pl-cut-2', 'pl-cut-4', 'pl-cut-6', 'pl-cut-8',
        'pl-exact-3', 'pl-exact-4', 'pl-exact-5', 'pl-exact-6', 'pl-exact-7',
        'pl-too-much', 'pl-high', 'pl-feed', 'pl-yay',
      ], lang);
    }

    root.innerHTML = `
      <div class="pl-stage" id="pl-stage">
        <canvas class="pl-fx-canvas" id="pl-fx-canvas" aria-hidden="true"></canvas>
        <div class="pl-backdrop" aria-hidden="true"></div>
        <div class="pl-port-top" aria-hidden="true"></div>
        <div class="pl-port-counter" aria-hidden="true"></div>

        <div class="pl-world" id="pl-world">
          <img class="pl-bg" id="pl-bg" src="${ART.bg}" alt="" draggable="false">

          <div class="pl-rim-glow" id="pl-rim-glow" aria-hidden="true"></div>
          <div class="pl-drop-ring" id="pl-drop-ring" aria-hidden="true"></div>

          <div class="pl-glass-wrap" id="pl-glass-wrap" aria-hidden="true">
            <canvas class="pl-liquid-canvas" id="pl-liquid-canvas"></canvas>
            <div class="pl-glass-sheen"></div>
          </div>

          <div class="pl-scale" id="pl-scale" aria-hidden="true"></div>

          <div class="pl-piece-counter" id="pl-piece-counter" hidden aria-hidden="true">
            <div class="pl-piece-slots" id="pl-piece-slots"></div>
            <span class="pl-piece-num" id="pl-piece-num">0/4</span>
          </div>

          <div class="pl-shelf-layer" id="pl-shelf-layer"></div>

          <button type="button" class="pl-tap-btn" id="pl-tap-btn" hidden aria-label="${t.tapAria}">
            <img src="${ART.tap}" alt="" draggable="false">
            <span class="pl-tap-pill">−1</span>
          </button>

          <div class="pl-pour-actor" id="pl-pour-actor" hidden aria-hidden="true">
            <img id="pl-pour-img" src="${ART.bottles.ruby.pour}" alt="" draggable="false">
          </div>
        </div>

        <!-- Interactive front props (live inside world in landscape, repositioned seamlessly onto front oak counter in portrait) -->
        <div class="pl-board-zone" id="pl-board-zone" hidden>
          <span class="pl-shadow"></span>
          <img class="pl-board-img" src="${ART.board}" alt="" draggable="false">
          <div class="pl-fruit-row" id="pl-fruit-row"></div>
        </div>

        <button type="button" class="pl-mug-btn" id="pl-mug-btn" hidden aria-label="${t.mugAria}">
          <span class="pl-shadow"></span>
          <img src="${ART.mug}" alt="" draggable="false">
        </button>

        <button type="button" class="pl-moko-btn" id="pl-moko-btn" data-pose="waiting" aria-label="${t.mokoAria}">
          <span class="pl-moko-aura" aria-hidden="true"></span>
          <span class="pl-shadow" aria-hidden="true"></span>
          <img class="m-waiting"  src="${ART.moko.waiting}"  alt="" draggable="false">
          <img class="m-drinking" src="${ART.moko.drinking}" alt="" draggable="false">
          <img class="m-happy"    src="${ART.moko.happy}"    alt="" draggable="false">
          <img class="m-hmm"      src="${ART.moko.hmm}"      alt="" draggable="false">
          <img class="m-wings"    src="${ART.moko.wings}"    alt="" draggable="false">
          <img class="m-sparkles" src="${ART.moko.sparkles}" alt="" draggable="false">
          <img class="m-rainbow"  src="${ART.moko.rainbow}"  alt="" draggable="false">
        </button>

        <div class="pl-hud-top" dir="${dir}">
          <div class="pl-hud-left">
            <button type="button" class="pl-say-btn" id="pl-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="pl-dots-pill"><div class="kit-dots" id="pl-dots"></div></div>
          </div>
          <div class="pl-hud-right">
            <button type="button" class="pl-info-btn" id="pl-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="pl-parent-note" id="pl-parent-note" hidden>
              <h2 id="pl-ask"></h2>
              <p id="pl-tip"></p>
            </div>
          </div>
        </div>

        <div class="pl-end-overlay" id="pl-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#pl-stage');
    const worldEl = root.querySelector('#pl-world');
    const glassWrap = root.querySelector('#pl-glass-wrap');
    const liqCanvas = root.querySelector('#pl-liquid-canvas');
    const liqCtx = liqCanvas.getContext('2d');
    const fxCanvas = root.querySelector('#pl-fx-canvas');
    const fxCtx = fxCanvas.getContext('2d');
    const scaleEl = root.querySelector('#pl-scale');
    const rimGlowEl = root.querySelector('#pl-rim-glow');
    const pieceCounterEl = root.querySelector('#pl-piece-counter');
    const pieceSlotsEl = root.querySelector('#pl-piece-slots');
    const pieceNumEl = root.querySelector('#pl-piece-num');
    const shelfLayer = root.querySelector('#pl-shelf-layer');
    const tapBtn = root.querySelector('#pl-tap-btn');
    const pourActor = root.querySelector('#pl-pour-actor');
    const pourImg = root.querySelector('#pl-pour-img');
    const boardZone = root.querySelector('#pl-board-zone');
    const fruitRow = root.querySelector('#pl-fruit-row');
    const mugBtn = root.querySelector('#pl-mug-btn');
    const mokoBtn = root.querySelector('#pl-moko-btn');
    const sayBtn = root.querySelector('#pl-say');
    const dotsEl = root.querySelector('#pl-dots');
    const infoBtn = root.querySelector('#pl-info-btn');
    const parentNoteEl = root.querySelector('#pl-parent-note');
    const askEl = root.querySelector('#pl-ask');
    const tipEl = root.querySelector('#pl-tip');
    const endOverlay = root.querySelector('#pl-end');

    /* Preload fruit slice images for 60fps leaping & bobbing FX */
    const sliceImgs = {};
    for (const [fk, fdata] of Object.entries(ART.fruits)) {
      for (const st of ['half', 'quarter']) {
        const im = new Image();
        im.src = fdata[st];
        sliceImgs[`${fk}-${st}`] = im;
      }
    }

    const rounds = buildRounds(mode);
    let roundIdx = 0;
    let round = rounds[0];

    /* Live gameplay state */
    let currentVol = 0;       // integer potion units (0..MAX_VOL)
    let displayVol = 0;       // smoothly interpolated visual liquid height
    let currentPieces = 0;    // integer fruit pieces in cauldron
    let liquidRGB = [36, 206, 184];
    let targetRGB = [36, 206, 184];
    let phase = 'play';       // 'play' | 'pouring' | 'ready' | 'drinking' | 'celebrate' | 'done'
    let busy = false;
    let isPortrait = false;
    let worldRect = { left: 0, top: 0, width: 1000, height: 560 };
    let stageRect = { width: 1000, height: 560 };
    let dragInfo = null;      // { pointerId, bottle, btn, startX, startY, moved, ghost }
    let rafId = 0;
    let lastFrameAt = 0;
    let clock = 0;

    /* 24-node coupled shallow-water wave simulation for the cauldron liquid */
    const WAVE_N = 24;
    const waveY = new Float32Array(WAVE_N);
    const waveV = new Float32Array(WAVE_N);

    /* Particles & animated effects (streams, bubbles, sparkles, leaping/bobbing fruit slices) */
    const droplets = [];
    const rimBubbles = [];
    const sparkles = [];
    const flyingSlices = [];
    const bobbingSlices = [];
    let activeStream = null;  // { fromX, fromY, toX, toY, rgb, until }
    let drainStreamUntil = 0;

    function splashWave(normX, force) {
      const idx = Math.max(1, Math.min(WAVE_N - 2, Math.round(normX * (WAVE_N - 1))));
      waveV[idx] += force;
      if (idx > 1) waveV[idx - 1] += force * 0.55;
      if (idx < WAVE_N - 2) waveV[idx + 1] += force * 0.55;
    }

    function worldToStage(u, v) {
      return {
        x: worldRect.left + u * worldRect.width,
        y: worldRect.top + v * worldRect.height,
      };
    }

    function setMokoPose(pose, extraClass = '') {
      mokoBtn.setAttribute('data-pose', pose);
      mokoBtn.classList.remove('is-bouncing', 'is-drinking', 'is-hmm', 'is-glowing');
      if (extraClass) {
        extraClass.split(' ').filter(Boolean).forEach((c) => mokoBtn.classList.add(c));
      }
    }

    function updateRimGlow() {
      const [r, g, b] = liquidRGB.map((x) => Math.round(x));
      const lit = displayVol > 0.25 || round.kind === 'cut';
      rimGlowEl.classList.toggle('is-lit', lit);
      rimGlowEl.style.background = `radial-gradient(ellipse at center, rgba(${r},${g},${b},0.65) 0%, rgba(${r},${g},${b},0.22) 48%, transparent 74%)`;
    }

    function blendPotionColor(addRGB, weight = 0.55) {
      targetRGB = [
        targetRGB[0] * (1 - weight) + addRGB[0] * weight,
        targetRGB[1] * (1 - weight) + addRGB[1] * weight,
        targetRGB[2] * (1 - weight) + addRGB[2] * weight,
      ];
    }

    function speakNumber(n) {
      if (!window.EDVoice || n < 0 || n > 20) return;
      EDVoice.say(`num-${n}`, lang);
    }

    function speakTask() {
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice) return;
      const key = phase === 'ready' ? 'pl-feed' : round.voiceKey;
      EDVoice.say(key, lang).then((heard) => {
        if (!heard) sayBtn.classList.add('nudge');
      });
    }

    function updateHud(doneCount) {
      dotsEl.innerHTML = '';
      for (let i = 0; i < rounds.length; i++) {
        const d = document.createElement('span');
        d.className = 'kit-dot' + (i < doneCount ? ' done' : '');
        dotsEl.appendChild(d);
      }
      if (round.kind === 'pour') {
        askEl.textContent = t.askPour(round.target);
        tipEl.textContent = t.tipPour;
      } else if (round.kind === 'cut') {
        askEl.textContent = t.askCut(round.target);
        tipEl.textContent = t.tipCut;
      } else {
        askEl.textContent = t.askExact(round.target);
        tipEl.textContent = t.tipExact;
      }
    }

    function buildScale() {
      if (round.kind === 'cut') {
        scaleEl.hidden = true;
        pieceCounterEl.hidden = false;
        renderPieceCounter();
        return;
      }
      scaleEl.hidden = false;
      pieceCounterEl.hidden = true;
      scaleEl.innerHTML = '';
      for (let lvl = 1; lvl <= MAX_VOL; lvl++) {
        const pctFromBottom = (lvl / (MAX_VOL + 0.6)) * 100;
        const topPct = 100 - pctFromBottom;
        const row = document.createElement('div');
        const isTgt = lvl === round.target;
        row.className = 'pl-tick' + (isTgt ? ' is-target' : '');
        row.style.top = `${topPct.toFixed(1)}%`;
        if (isTgt) {
          row.innerHTML = `<span class="pl-target-line"></span><span class="pl-target-tag">★ ${lvl}</span>`;
        } else if (lvl % 2 === 0 || lvl === 1) {
          row.textContent = String(lvl);
        }
        scaleEl.appendChild(row);
      }
    }

    function renderPieceCounter() {
      pieceSlotsEl.innerHTML = '';
      for (let i = 0; i < round.target; i++) {
        const s = document.createElement('span');
        s.className = 'pl-pslot' + (i < currentPieces ? ' filled' : '');
        pieceSlotsEl.appendChild(s);
      }
      pieceNumEl.textContent = `${currentPieces}/${round.target}`;
    }

    /* ---- Build Shelf Bottles (Pour & Exact rounds) ---- */
    function buildShelf() {
      shelfLayer.innerHTML = '';
      if (!round.bottles.length) return;
      const slotsU = [0.405, 0.520, 0.635];
      const baseHeights = { sm: 84, md: 96, lg: 110 };
      const scaleF = isPortrait
        ? Math.min(1.0, Math.max(0.76, stageRect.width / 410))
        : Math.min(1.12, Math.max(0.54, worldRect.height / 660));

      round.bottles.forEach((b, i) => {
        const st = ART.bottles[b.colour];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pl-bottle';
        btn.dataset.action = 'bottle';
        btn.dataset.val = String(b.val);
        btn.dataset.colour = b.colour;
        btn.setAttribute('aria-label', t.bottleAria(b.val));
        btn.style.left = `${(slotsU[i] * 100).toFixed(2)}%`;
        btn.style.top = '27.6%';
        const hPx = Math.round(baseHeights[b.sizeClass] * scaleF);
        btn.style.setProperty('--bh', `${hPx}px`);
        btn.innerHTML = `
          <span class="pl-shadow"></span>
          <img class="pl-bottle-img" src="${st.full}" alt="" draggable="false">
          <span class="pl-bottle-badge">${renderDotsHtml(b.val, st.glow)}<span class="pl-badge-num">${b.val}</span></span>
        `;

        /* Unified drag + tap + keyboard handler */
        btn.addEventListener('pointerdown', (e) => {
          if (phase !== 'play' || busy || e.button > 0) return;
          if (dragInfo) return;
          if (window.EDSound) EDSound.wake();
          dragInfo = {
            pointerId: e.pointerId,
            bottle: b,
            btn,
            startX: e.clientX,
            startY: e.clientY,
            moved: false,
            ghost: null,
          };
          try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        });

        btn.addEventListener('click', (e) => {
          /* Keyboard Enter/Space arrives as click with detail === 0 */
          if (e.detail === 0 && phase === 'play' && !busy) {
            pourBottle(b, btn);
          }
        });

        shelfLayer.appendChild(btn);
      });
    }

    /* ---- Build Oak Chopping Board Fruits (Cut rounds) ---- */
    function buildBoard() {
      fruitRow.innerHTML = '';
      boardZone.hidden = !round.hasBoard;
      if (!round.hasBoard || !round.fruit) return;
      const fArt = ART.fruits[round.fruit];
      const dotHex = round.fruit === 'apple' ? '#fb7185' : '#fde047';

      round.cutOptions.forEach((pieces) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pl-fruit-btn';
        btn.dataset.action = 'fruit';
        btn.dataset.pieces = String(pieces);
        btn.setAttribute('aria-label', t.fruitAria(pieces));
        btn.innerHTML = `
          <span class="pl-shadow"></span>
          <img src="${fArt.whole}" alt="" draggable="false">
          <span class="pl-bottle-badge">${renderDotsHtml(pieces, dotHex)}<span class="pl-badge-num">${pieces}</span></span>
        `;

        /* Works reliably with touch tap, mouse click, swipe, and keyboard Enter/Space */
        let swipePt = null;
        let swiped = false;
        btn.addEventListener('pointerdown', (e) => {
          if (phase !== 'play' || busy || e.button > 0) return;
          if (window.EDSound) EDSound.wake();
          swiped = false;
          swipePt = { id: e.pointerId, x: e.clientX, y: e.clientY };
        });
        btn.addEventListener('pointermove', (e) => {
          if (!swipePt || e.pointerId !== swipePt.id) return;
          if (!e.buttons) { swipePt = null; return; }
          if (Math.hypot(e.clientX - swipePt.x, e.clientY - swipePt.y) >= 18) {
            swipePt = null;
            swiped = true;
            if (phase === 'play' && !busy) cutFruit(pieces, btn);
          }
        });
        btn.addEventListener('pointercancel', () => { swipePt = null; });
        btn.addEventListener('click', (e) => {
          swipePt = null;
          if (swiped && e.detail) return;
          if (phase === 'play' && !busy) cutFruit(pieces, btn);
        });

        fruitRow.appendChild(btn);
      });
    }

    /* ---- Spawn Celebration Sparkles ---- */
    function spawnSparkles(cx, cy, count = 24, palette = ['#fde047', '#67e8f9', '#f472b6', '#ffffff']) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 55 + Math.random() * 140;
        sparkles.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 45,
          r: 2.5 + Math.random() * 4.5,
          color: palette[i % palette.length],
          life: 0,
          maxLife: 0.75 + Math.random() * 0.55,
        });
      }
    }

    /* ---- Pour a Bottle into the Cauldron ---- */
    function pourBottle(bottle, btnEl) {
      if (phase !== 'play' || busy) return;
      busy = true;
      phase = 'pouring';
      if (btnEl) btnEl.classList.add('is-pouring');

      const st = ART.bottles[bottle.colour];
      pourImg.src = st.pour;
      const pHeight = isPortrait ? 92 : Math.max(76, Math.round(worldRect.height * 0.165));
      pourActor.style.setProperty('--ph', `${pHeight}px`);
      pourActor.style.left = '56.2%';
      pourActor.style.top = '32.0%';
      pourActor.hidden = false;

      const rimPt = worldToStage(0.516, 0.425);
      const spoutPt = worldToStage(0.534, 0.345);
      activeStream = {
        fromX: spoutPt.x,
        fromY: spoutPt.y,
        toX: rimPt.x,
        toY: rimPt.y,
        rgb: st.rgb,
        until: performance.now() + 560,
      };

      const startV = currentVol;
      const added = bottle.val;
      const newVol = Math.min(MAX_VOL + 2, startV + added);

      blendPotionColor(st.rgb, startV === 0 ? 0.92 : 0.55);
      sfxPour(Math.min(MAX_VOL, newVol));

      /* Spawn splash droplets & wave pulse */
      for (let i = 0; i < 16; i++) {
        droplets.push({
          x: spoutPt.x + (Math.random() - 0.5) * 8,
          y: spoutPt.y + Math.random() * 16,
          vx: (rimPt.x - spoutPt.x) * 1.4 + (Math.random() - 0.5) * 32,
          vy: 120 + Math.random() * 110,
          r: 3 + Math.random() * 3.5,
          rgb: st.rgb,
          life: 0,
          maxLife: 0.52 + Math.random() * 0.22,
        });
      }

      /* Increment volume smoothly with wave splashes */
      tm.later(() => {
        currentVol = newVol;
        splashWave(0.5, 22);
        updateRimGlow();
        if (newVol <= MAX_VOL) speakNumber(newVol);
      }, 240);

      tm.later(() => {
        pourActor.hidden = true;
        if (btnEl) btnEl.classList.remove('is-pouring');
        busy = false;
        evaluateAfterAction(startV);
      }, 620);
    }

    /* ---- Cut a Fruit on the Oak Chopping Board ---- */
    function cutFruit(pieces, btnEl) {
      if (phase !== 'play' || busy) return;
      busy = true;
      sfxChop();

      const fArt = ART.fruits[round.fruit];
      const sliceKey = pieces === 4 ? 'quarter' : 'half';
      const sliceUrl = fArt[sliceKey];

      /* Brief visual split right on the board so the child sees halves / quarters */
      const preview = document.createElement('div');
      preview.className = 'pl-fruit-split-preview';
      const showN = Math.min(pieces, 4);
      for (let i = 0; i < showN; i++) {
        const im = document.createElement('img');
        im.src = sliceUrl;
        im.alt = '';
        preview.appendChild(im);
      }
      btnEl.appendChild(preview);
      tm.later(() => preview.remove(), 360);

      const sRect = stageEl.getBoundingClientRect();
      const bRect = btnEl.getBoundingClientRect();
      const fromX = bRect.left - sRect.left + bRect.width * 0.5;
      const fromY = bRect.top - sRect.top + bRect.height * 0.4;
      const rimPt = worldToStage(0.516, 0.425);

      const prevPieces = currentPieces;
      let remaining = pieces;

      /* Launch each real cut-out slice in a bouncy parabolic arc into the cauldron */
      for (let i = 0; i < pieces; i++) {
        tm.later(() => {
          flyingSlices.push({
            img: sliceImgs[`${round.fruit}-${sliceKey}`],
            x0: fromX + (Math.random() - 0.5) * 26,
            y0: fromY,
            x1: rimPt.x + (Math.random() - 0.5) * 44,
            y1: rimPt.y + 6,
            peak: Math.min(fromY, rimPt.y) - 68 - Math.random() * 34,
            rot: (Math.random() - 0.5) * 0.6,
            vrot: (Math.random() < 0.5 ? -1 : 1) * (3 + Math.random() * 2.5),
            size: isPortrait ? 32 : Math.max(28, Math.round(worldRect.height * 0.056)),
            t: 0,
            dur: 0.40,
            onLand: () => {
              currentPieces += 1;
              renderPieceCounter();
              splashWave(0.25 + Math.random() * 0.5, 16);
              sfxSplash(currentPieces);
              blendPotionColor(fArt.rgb, 0.25);
              updateRimGlow();
              bobbingSlices.push({
                img: sliceImgs[`${round.fruit}-${sliceKey}`],
                uOffset: (Math.random() - 0.5) * 0.095,
                phase: Math.random() * Math.PI * 2,
                rot: (Math.random() - 0.5) * 0.55,
                size: isPortrait ? 26 : Math.max(22, Math.round(worldRect.height * 0.044)),
              });
              if (bobbingSlices.length > 10) bobbingSlices.shift();
              remaining -= 1;
              if (remaining === 0) {
                if (currentPieces <= 10) speakNumber(currentPieces);
                busy = false;
                evaluateCutAfterAction(prevPieces);
              }
            },
          });
        }, i * 115);
      }
    }

    /* ---- Drain 1 Unit from Brass Tap (Exact / Just Right rounds) ---- */
    function drainOne() {
      if (phase !== 'play' || busy || !round.hasTap || currentVol <= 0) return;
      busy = true;
      tapBtn.classList.add('is-turning');
      tapBtn.classList.remove('is-nudged');
      drainStreamUntil = performance.now() + 340;
      currentVol = Math.max(0, currentVol - 1);
      sfxDrain(currentVol);
      splashWave(0.22, -14);
      speakNumber(currentVol);

      tm.later(() => {
        tapBtn.classList.remove('is-turning');
        busy = false;
        evaluateAfterAction(currentVol + 1);
      }, 360);
    }

    /* ---- Check Goal / Gentle Overfill Reaction ---- */
    function evaluateAfterAction(prevVol) {
      if (currentVol === round.target) {
        enterReadyToFeed();
        return;
      }
      if (currentVol > round.target) {
        if (round.hasTap) {
          /* In Just Right (Exact) step, gently cue Moko "hmm" + brass tap so child drains down! */
          phase = 'play';
          setMokoPose('hmm', 'is-hmm');
          tapBtn.classList.add('is-nudged');
          sfxHmm();
          if (window.EDVoice && prevVol <= round.target) {
            tm.later(() => EDVoice.say('pl-high', lang), 260);
          }
        } else {
          /* In Pour step, Moko goes "hmm" and potion softly drains back to start — no buzzer! */
          busy = true;
          phase = 'play';
          setMokoPose('hmm', 'is-hmm');
          sfxHmm();
          if (window.EDVoice) EDVoice.say('pl-too-much', lang);
          tm.later(() => {
            currentVol = round.startVol;
            splashWave(0.5, -18);
            sfxDrain(1);
            tm.later(() => {
              setMokoPose('waiting');
              busy = false;
            }, 520);
          }, 950);
        }
      } else {
        phase = 'play';
        tapBtn.classList.remove('is-nudged');
        setMokoPose('waiting');
      }
    }

    function evaluateCutAfterAction(prevPieces) {
      if (currentPieces === round.target) {
        enterReadyToFeed();
        return;
      }
      if (currentPieces > round.target) {
        /* Gentle "hmm" — extra pieces pop out softly in bubbles back to prevPieces! */
        busy = true;
        setMokoPose('hmm', 'is-hmm');
        sfxHmm();
        if (window.EDVoice) EDVoice.say('pl-too-much', lang);
        tm.later(() => {
          const drop = currentPieces - prevPieces;
          currentPieces = prevPieces;
          for (let i = 0; i < drop; i++) bobbingSlices.pop();
          renderPieceCounter();
          sfxDrain(1);
          tm.later(() => {
            setMokoPose('waiting');
            busy = false;
          }, 420);
        }, 900);
      } else {
        phase = 'play';
        setMokoPose('waiting');
      }
    }

    function enterReadyToFeed() {
      phase = 'ready';
      stageEl.classList.add('is-ready');
      tipEl.textContent = t.tipFeed;
      tapBtn.classList.remove('is-nudged');
      mugBtn.hidden = false;
      setMokoPose('happy', 'is-bouncing is-glowing');
      sfxReady();

      const rimPt = worldToStage(0.516, 0.42);
      spawnSparkles(rimPt.x, rimPt.y, 20);

      tm.later(() => {
        if (phase === 'ready' && window.EDVoice) EDVoice.say('pl-feed', lang);
      }, 320);
    }

    /* ---- Feed Moko -> Drink -> Transform -> Next Round / End Screen ---- */
    function feedMoko() {
      if (phase !== 'ready') return;
      phase = 'drinking';
      mugBtn.hidden = true;
      setMokoPose('drinking', 'is-drinking');
      sfxDrink();

      tm.later(() => {
        phase = 'celebrate';
        setMokoPose(round.transform, 'is-bouncing is-glowing');
        sfxTransform();

        const sRect = stageEl.getBoundingClientRect();
        const mRect = mokoBtn.getBoundingClientRect();
        spawnSparkles(
          mRect.left - sRect.left + mRect.width * 0.5,
          mRect.top - sRect.top + mRect.height * 0.45,
          36,
          ['#fde047', '#38bdf8', '#f472b6', '#4ade80', '#ffffff']
        );

        /* Fill progress dot immediately */
        updateHud(roundIdx + 1);

        tm.later(() => {
          if (window.EDVoice) EDVoice.say('pl-yay', lang);
        }, 220);

        tm.later(() => {
          if (roundIdx + 1 < rounds.length) {
            startRound(roundIdx + 1);
          } else {
            phase = 'done';
            endOverlay.hidden = false;
            EDKit.end(endOverlay, ctx, lang, t.done);
            if (SETS[SETS.length - 1].mode === mode) {
              const againBtn = endOverlay.querySelector('[data-again]');
              if (againBtn) againBtn.textContent = t.playAgain;
            }
          }
        }, 1950);
      }, 820);
    }

    /* ---- Start a Round ---- */
    function startRound(idx) {
      tm.clear();
      roundIdx = idx;
      round = rounds[idx];
      phase = 'play';
      busy = false;
      currentVol = round.startVol;
      displayVol = round.startVol;
      currentPieces = 0;
      bobbingSlices.length = 0;
      flyingSlices.length = 0;
      activeStream = null;
      drainStreamUntil = 0;

      if (round.kind === 'cut') {
        liquidRGB = [40, 210, 192];
        targetRGB = [40, 210, 192];
      } else if (round.startVol > 0) {
        liquidRGB = [120, 88, 232];
        targetRGB = [120, 88, 232];
      } else {
        liquidRGB = [36, 206, 184];
        targetRGB = [36, 206, 184];
      }

      stageEl.classList.remove('is-ready', 'is-dragging-bottle', 'is-over-cauldron');
      mugBtn.hidden = true;
      pourActor.hidden = true;
      tapBtn.hidden = !round.hasTap;
      tapBtn.classList.remove('is-turning', 'is-nudged');
      setMokoPose('waiting');

      applyLayout();
      buildScale();
      buildShelf();
      buildBoard();
      updateRimGlow();
      updateHud(roundIdx);
      speakTask();
    }

    /* ---- Responsive Camera & Layout (Portrait Phone 360/390/430, Sideways Phone 844/800, Tablet 1024, Laptop 1280, Wide 1460) ---- */
    function applyLayout() {
      const sRect = stageEl.getBoundingClientRect();
      const vw = Math.max(300, sRect.width);
      const vh = Math.max(240, sRect.height);
      stageRect = { width: vw, height: vh };
      const aspect = vw / vh;
      isPortrait = aspect < 0.92;
      stageEl.classList.toggle('is-portrait', isPortrait);

      if (isPortrait) {
        stageEl.classList.remove('is-side-fit');
        /* Portrait phone: zoom cleanly onto shelf + cauldron in upper/middle half,
           with seamless carved oak counter below holding chopping board & Moko! */
        const w = vw * 1.98;
        const h = w * (WORLD_H / WORLD_W);
        const top = Math.max(82, Math.min(vh * 0.135, vh * 0.56 - h));
        const left = vw * 0.50 - w * 0.515;
        worldEl.style.width = `${w.toFixed(1)}px`;
        worldEl.style.height = `${h.toFixed(1)}px`;
        worldEl.style.left = `${left.toFixed(1)}px`;
        worldEl.style.top = `${top.toFixed(1)}px`;
        worldRect = { left, top, width: w, height: h };

        /* Place Moko firmly on the right side of the front oak counter */
        const mokoW = Math.round(Math.min(162, vw * 0.40));
        const counterBottom = vh - Math.max(18, vh * 0.032);
        mokoBtn.style.position = 'absolute';
        mokoBtn.style.left = `${(vw * 0.72).toFixed(1)}px`;
        mokoBtn.style.top = `${counterBottom.toFixed(1)}px`;
        mokoBtn.style.width = `${mokoW}px`;

        /* Place chopping board firmly on the left side of the front oak counter */
        const boardW = Math.round(Math.min(198, vw * 0.49));
        boardZone.style.position = 'absolute';
        boardZone.style.left = `${(vw * 0.28).toFixed(1)}px`;
        boardZone.style.top = `${(counterBottom - 54).toFixed(1)}px`;
        boardZone.style.width = `${boardW}px`;

        /* Place golden potion mug between cauldron and Moko on the front counter */
        mugBtn.style.position = 'absolute';
        mugBtn.style.left = `${(vw * 0.34).toFixed(1)}px`;
        mugBtn.style.top = `${(counterBottom - 24).toFixed(1)}px`;
        mugBtn.style.width = '82px';
      } else {
        /* Landscape: cover cleanly on standard aspect ratios; on wide/short screens (aspect > 1.95)
           ensure the entire active vertical band (bottles on shelf through fire hearth) fits with zero cut-off! */
        const coverScale = Math.max(vw / WORLD_W, vh / WORLD_H);
        const maxActiveScale = vh / (WORLD_H * 0.87);
        const scale = aspect > 1.95 ? Math.min(coverScale, maxActiveScale) : coverScale;
        const drawW = WORLD_W * scale;
        const drawH = WORLD_H * scale;
        const left = (vw - drawW) * 0.5;
        const panY = aspect > 1.85 ? 0.30 : 0.46;
        const top = (vh - drawH) * panY;
        stageEl.classList.toggle('is-side-fit', drawW < vw - 2);

        worldEl.style.width = `${drawW.toFixed(1)}px`;
        worldEl.style.height = `${drawH.toFixed(1)}px`;
        worldEl.style.left = `${left.toFixed(1)}px`;
        worldEl.style.top = `${top.toFixed(1)}px`;
        worldRect = { left, top, width: drawW, height: drawH };

        /* Position Moko, chopping board, and mug firmly on bg.jpg's painted wooden benches! */
        const mPos = worldToStage(0.778, 0.790);
        mokoBtn.style.position = 'absolute';
        mokoBtn.style.left = `${mPos.x.toFixed(1)}px`;
        mokoBtn.style.top = `${mPos.y.toFixed(1)}px`;
        mokoBtn.style.width = `${(drawW * 0.162).toFixed(1)}px`;

        const bPos = worldToStage(0.205, 0.718);
        boardZone.style.position = 'absolute';
        boardZone.style.left = `${bPos.x.toFixed(1)}px`;
        boardZone.style.top = `${bPos.y.toFixed(1)}px`;
        boardZone.style.width = `${(drawW * 0.215).toFixed(1)}px`;

        const gPos = worldToStage(0.652, 0.745);
        mugBtn.style.position = 'absolute';
        mugBtn.style.left = `${gPos.x.toFixed(1)}px`;
        mugBtn.style.top = `${gPos.y.toFixed(1)}px`;
        mugBtn.style.width = `${Math.max(66, drawW * 0.072).toFixed(1)}px`;
      }

      /* Size high-DPI liquid & FX canvases cleanly */
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const gw = Math.max(24, Math.round(glassWrap.getBoundingClientRect().width));
      const gh = Math.max(24, Math.round(glassWrap.getBoundingClientRect().height));
      if (liqCanvas.width !== Math.round(gw * dpr) || liqCanvas.height !== Math.round(gh * dpr)) {
        liqCanvas.width = Math.round(gw * dpr);
        liqCanvas.height = Math.round(gh * dpr);
      }
      if (fxCanvas.width !== Math.round(vw * dpr) || fxCanvas.height !== Math.round(vh * dpr)) {
        fxCanvas.width = Math.round(vw * dpr);
        fxCanvas.height = Math.round(vh * dpr);
      }

      /* Rescale bottle heights cleanly if viewport changed */
      if (shelfLayer.children.length) {
        const baseHeights = { sm: 84, md: 96, lg: 110 };
        const scaleF = isPortrait
          ? Math.min(1.0, Math.max(0.76, vw / 410))
          : Math.min(1.12, Math.max(0.54, drawHFromWorld() / 660));
        Array.from(shelfLayer.children).forEach((el, idx) => {
          const b = round.bottles[idx];
          if (b) el.style.setProperty('--bh', `${Math.round(baseHeights[b.sizeClass] * scaleF)}px`);
        });
      }
    }

    function drawHFromWorld() {
      return worldRect.height || 560;
    }

    /* ---- Pointer Move / Up for Bottle Dragging ---- */
    function isOverCauldron(clientX, clientY) {
      const sRect = stageEl.getBoundingClientRect();
      const sx = clientX - sRect.left;
      const sy = clientY - sRect.top;
      const cPt = worldToStage(0.516, 0.56);
      const radX = Math.max(110, worldRect.width * 0.19);
      const radY = Math.max(130, worldRect.height * 0.28);
      return Math.abs(sx - cPt.x) <= radX && Math.abs(sy - cPt.y) <= radY;
    }

    function clearDrag() {
      if (!dragInfo) return;
      if (dragInfo.ghost) dragInfo.ghost.remove();
      dragInfo.btn.classList.remove('is-lifted');
      stageEl.classList.remove('is-dragging-bottle', 'is-over-cauldron');
      dragInfo = null;
    }

    function onWindowPointerMove(e) {
      if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
      if (!dragInfo.moved) {
        if (Math.hypot(e.clientX - dragInfo.startX, e.clientY - dragInfo.startY) < 10) return;
        dragInfo.moved = true;
        dragInfo.btn.classList.add('is-lifted');
        stageEl.classList.add('is-dragging-bottle');
        const g = document.createElement('div');
        g.className = 'pl-drag-ghost';
        g.innerHTML = `<img src="${ART.bottles[dragInfo.bottle.colour].full}" alt="">`;
        document.body.appendChild(g);
        dragInfo.ghost = g;
      }
      dragInfo.ghost.style.left = `${e.clientX}px`;
      dragInfo.ghost.style.top = `${e.clientY}px`;
      stageEl.classList.toggle('is-over-cauldron', isOverCauldron(e.clientX, e.clientY));
    }

    function onWindowPointerUp(e) {
      if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
      const { moved, bottle, btn } = dragInfo;
      const over = isOverCauldron(e.clientX, e.clientY);
      clearDrag();
      if (phase !== 'play' || busy) return;
      if (!moved || over) {
        pourBottle(bottle, btn);
      }
    }

    function onWindowPointerCancel(e) {
      if (dragInfo && e.pointerId === dragInfo.pointerId) clearDrag();
    }

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerCancel);

    tapBtn.addEventListener('click', () => drainOne());
    mugBtn.addEventListener('click', () => feedMoko());
    mokoBtn.addEventListener('click', () => {
      if (phase === 'ready') {
        feedMoko();
      } else if (phase === 'play') {
        /* Playful friendly wiggle if child taps Moko mid-round */
        mokoBtn.classList.remove('is-hmm');
        void mokoBtn.offsetWidth;
        mokoBtn.classList.add('is-hmm');
        sfxSplash(4);
      }
    });

    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      speakTask();
    });

    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = parentNoteEl.hidden;
      parentNoteEl.hidden = !open;
      infoBtn.setAttribute('aria-expanded', String(open));
    });

    const onResize = () => applyLayout();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageEl);
    window.addEventListener('resize', onResize);

    /* ---- 60fps Liquid Wave, Streams, Bubbles & Fruit Animation Loop ---- */
    function renderLiquid(dt) {
      const w = liqCanvas.width;
      const h = liqCanvas.height;
      if (w < 8 || h < 8) return;

      /* Smooth liquid level & RGB color interpolation */
      displayVol += (currentVol - displayVol) * Math.min(1, dt * 7.5);
      for (let c = 0; c < 3; c++) {
        liquidRGB[c] += (targetRGB[c] - liquidRGB[c]) * Math.min(1, dt * 5.0);
      }

      /* Coupled 1D shallow-water wave spring solver */
      for (let i = 0; i < WAVE_N; i++) {
        const left = i > 0 ? waveY[i - 1] : waveY[i];
        const right = i < WAVE_N - 1 ? waveY[i + 1] : waveY[i];
        const accel = (left + right - 2 * waveY[i]) * 26 - waveY[i] * 38 - waveV[i] * 3.8;
        waveV[i] += accel * dt;
      }
      for (let i = 0; i < WAVE_N; i++) {
        waveY[i] += waveV[i] * dt;
      }

      liqCtx.clearRect(0, 0, w, h);
      if (displayVol <= 0.03) return;

      const fillFrac = Math.min(0.97, displayVol / (MAX_VOL + 0.6));
      const baseSurfaceY = h * (1 - fillFrac);
      const [r, g, b] = liquidRGB.map((x) => Math.round(x));

      /* Rich glowing gradient body */
      const grad = liqCtx.createLinearGradient(0, baseSurfaceY, 0, h);
      grad.addColorStop(0, `rgba(${Math.min(255, r + 48)}, ${Math.min(255, g + 48)}, ${Math.min(255, b + 48)}, 0.94)`);
      grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.96)`);
      grad.addColorStop(1, `rgba(${Math.max(0, r - 42)}, ${Math.max(0, g - 42)}, ${Math.max(0, b - 42)}, 0.98)`);

      liqCtx.beginPath();
      liqCtx.moveTo(0, h);
      for (let i = 0; i < WAVE_N; i++) {
        const x = (i / (WAVE_N - 1)) * w;
        const ambientWave = Math.sin(clock * 3.4 + i * 0.55) * (h * 0.012);
        const y = baseSurfaceY + waveY[i] * (h * 0.008) + ambientWave;
        if (i === 0) liqCtx.lineTo(x, y);
        else liqCtx.lineTo(x, y);
      }
      liqCtx.lineTo(w, h);
      liqCtx.closePath();
      liqCtx.fillStyle = grad;
      liqCtx.fill();

      /* Luminous glowing meniscus crest */
      liqCtx.beginPath();
      for (let i = 0; i < WAVE_N; i++) {
        const x = (i / (WAVE_N - 1)) * w;
        const ambientWave = Math.sin(clock * 3.4 + i * 0.55) * (h * 0.012);
        const y = baseSurfaceY + waveY[i] * (h * 0.008) + ambientWave;
        if (i === 0) liqCtx.moveTo(x, y);
        else liqCtx.lineTo(x, y);
      }
      liqCtx.strokeStyle = `rgba(${Math.min(255, r + 125)}, ${Math.min(255, g + 125)}, ${Math.min(255, b + 125)}, 0.88)`;
      liqCtx.lineWidth = Math.max(2, h * 0.025);
      liqCtx.stroke();

      /* Subtle rising bubbles inside the liquid */
      liqCtx.fillStyle = 'rgba(255, 255, 255, 0.36)';
      for (let i = 0; i < 6; i++) {
        const bx = ((i * 0.19 + 0.12 + Math.sin(clock * 1.1 + i * 2) * 0.04) % 0.86 + 0.07) * w;
        const prog = (clock * (0.28 + (i % 3) * 0.1) + i * 0.37) % 1;
        const by = h - prog * (h - baseSurfaceY - h * 0.05);
        if (by > baseSurfaceY + 4) {
          const br = Math.max(2, (2.2 + (i % 3) * 1.4) * (w / 110));
          liqCtx.beginPath();
          liqCtx.arc(bx, by, br, 0, Math.PI * 2);
          liqCtx.fill();
        }
      }
    }

    function renderFX(dt, now) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = fxCanvas.width;
      const h = fxCanvas.height;
      fxCtx.clearRect(0, 0, w, h);
      fxCtx.save();
      fxCtx.scale(dpr, dpr);

      /* Ambient rising bubbles above cauldron rim when liquid is inside */
      if ((displayVol > 0.4 || round.kind === 'cut') && Math.random() < dt * 3.4) {
        const rim = worldToStage(0.516 + (Math.random() - 0.5) * 0.11, 0.415);
        rimBubbles.push({
          x: rim.x,
          y: rim.y,
          vx: (Math.random() - 0.5) * 14,
          vy: -28 - Math.random() * 26,
          r: 3.5 + Math.random() * 5.5,
          rgb: liquidRGB.slice(),
          life: 0,
          maxLife: 1.15 + Math.random() * 0.65,
        });
      }

      /* Bobbing real fruit slice cut-outs floating on the cauldron rim! */
      for (const bs of bobbingSlices) {
        if (!bs.img || !bs.img.complete || !bs.img.naturalWidth) continue;
        const pt = worldToStage(0.516 + bs.uOffset, 0.418);
        const bob = Math.sin(clock * 3.1 + bs.phase) * 3.5;
        const ratio = bs.img.naturalHeight / bs.img.naturalWidth;
        const sw = bs.size;
        const sh = sw * ratio;
        fxCtx.save();
        fxCtx.translate(pt.x, pt.y + bob);
        fxCtx.rotate(bs.rot + Math.sin(clock * 2.2 + bs.phase) * 0.09);
        fxCtx.drawImage(bs.img, -sw * 0.5, -sh * 0.5, sw, sh);
        fxCtx.restore();
      }

      /* Active glowing pouring stream from tilted bottle into cauldron */
      if (activeStream && now < activeStream.until) {
        const [r, g, b] = activeStream.rgb;
        fxCtx.save();
        fxCtx.lineCap = 'round';
        /* Soft outer glow */
        fxCtx.beginPath();
        fxCtx.moveTo(activeStream.fromX, activeStream.fromY);
        fxCtx.quadraticCurveTo(
          (activeStream.fromX + activeStream.toX) * 0.5 - 8,
          (activeStream.fromY + activeStream.toY) * 0.45,
          activeStream.toX,
          activeStream.toY
        );
        fxCtx.strokeStyle = `rgba(${r},${g},${b},0.42)`;
        fxCtx.lineWidth = 18;
        fxCtx.stroke();
        /* Inner bright liquid stream */
        fxCtx.strokeStyle = `rgba(${Math.min(255, r + 60)},${Math.min(255, g + 60)},${Math.min(255, b + 60)},0.92)`;
        fxCtx.lineWidth = 8;
        fxCtx.stroke();
        fxCtx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        fxCtx.lineWidth = 2.5;
        fxCtx.stroke();
        fxCtx.restore();
      } else if (activeStream && now >= activeStream.until) {
        activeStream = null;
      }

      /* Active drain stream from brass drain tap spout */
      if (now < drainStreamUntil && !tapBtn.hidden) {
        const sRect = stageEl.getBoundingClientRect();
        const tRect = tapBtn.getBoundingClientRect();
        const sx = tRect.left - sRect.left + tRect.width * 0.22;
        const sy = tRect.top - sRect.top + tRect.height * 0.70;
        const [r, g, b] = liquidRGB.map((x) => Math.round(x));
        fxCtx.save();
        fxCtx.lineCap = 'round';
        fxCtx.beginPath();
        fxCtx.moveTo(sx, sy);
        fxCtx.lineTo(sx - 4, sy + 54);
        fxCtx.strokeStyle = `rgba(${r},${g},${b},0.82)`;
        fxCtx.lineWidth = 7;
        fxCtx.stroke();
        fxCtx.restore();
      }

      /* Pouring splash droplets */
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += dt;
        if (d.life >= d.maxLife) { droplets.splice(i, 1); continue; }
        d.vy += 460 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        const a = 1 - d.life / d.maxLife;
        fxCtx.fillStyle = `rgba(${d.rgb[0]},${d.rgb[1]},${d.rgb[2]},${(a * 0.9).toFixed(2)})`;
        fxCtx.beginPath();
        fxCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        fxCtx.fill();
      }

      /* Rising cauldron rim bubbles */
      for (let i = rimBubbles.length - 1; i >= 0; i--) {
        const b = rimBubbles[i];
        b.life += dt;
        if (b.life >= b.maxLife) { rimBubbles.splice(i, 1); continue; }
        b.x += (b.vx + Math.sin(clock * 4 + i) * 8) * dt;
        b.y += b.vy * dt;
        const a = Math.sin((b.life / b.maxLife) * Math.PI) * 0.72;
        const [cr, cg, cb] = b.rgb.map((x) => Math.round(x));
        const bg = fxCtx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, 0.5, b.x, b.y, b.r);
        bg.addColorStop(0, `rgba(255,255,255,${(a * 0.95).toFixed(2)})`);
        bg.addColorStop(0.5, `rgba(${Math.min(255, cr + 70)},${Math.min(255, cg + 70)},${Math.min(255, cb + 70)},${(a * 0.55).toFixed(2)})`);
        bg.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        fxCtx.fillStyle = bg;
        fxCtx.beginPath();
        fxCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        fxCtx.fill();
      }

      /* Leaping real fruit slice cut-outs arcing into cauldron */
      for (let i = flyingSlices.length - 1; i >= 0; i--) {
        const f = flyingSlices[i];
        f.t += dt / f.dur;
        if (f.t >= 1) {
          flyingSlices.splice(i, 1);
          if (f.onLand) f.onLand();
          continue;
        }
        const u = f.t;
        const inv = 1 - u;
        const x = inv * inv * f.x0 + 2 * inv * u * ((f.x0 + f.x1) * 0.5) + u * u * f.x1;
        const y = inv * inv * f.y0 + 2 * inv * u * f.peak + u * u * f.y1;
        f.rot += f.vrot * dt;
        if (f.img && f.img.complete && f.img.naturalWidth) {
          const sw = f.size;
          const sh = sw * (f.img.naturalHeight / f.img.naturalWidth);
          fxCtx.save();
          fxCtx.translate(x, y);
          fxCtx.rotate(f.rot);
          fxCtx.drawImage(f.img, -sw * 0.5, -sh * 0.5, sw, sh);
          fxCtx.restore();
        }
      }

      /* Celebration stardust sparkles */
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += dt;
        if (s.life >= s.maxLife) { sparkles.splice(i, 1); continue; }
        s.vy += 120 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const a = 1 - s.life / s.maxLife;
        fxCtx.globalAlpha = a;
        fxCtx.fillStyle = s.color;
        fxCtx.beginPath();
        fxCtx.arc(s.x, s.y, s.r * (0.4 + 0.6 * a), 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.globalAlpha = 1;
      fxCtx.restore();
    }

    function tick(now) {
      if (!lastFrameAt) lastFrameAt = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
      lastFrameAt = now;
      clock += dt;

      renderLiquid(dt);
      renderFX(dt, now);
      rafId = requestAnimationFrame(tick);
    }

    startRound(0);
    rafId = requestAnimationFrame(tick);

    /* Read-only debug hook for automated playthrough tests */
    stageEl._plDebug = {
      getState: () => ({
        mode,
        roundIdx,
        totalRounds: rounds.length,
        round,
        currentVol,
        currentPieces,
        phase,
        busy,
        isPortrait,
      }),
    };

    cleanupFn = () => {
      cancelAnimationFrame(rafId);
      tm.clear();
      clearDrag();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerCancel);
      if (window.EDVoice) EDVoice.stop();
      if (window.EDSound) EDSound.hush();
    };
  }

  function unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  }

  EDGames.register('potion-lab', { sets: SETS, mount, unmount });
})();
