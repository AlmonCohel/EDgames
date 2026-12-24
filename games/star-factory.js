/* מפעל הכוכבים / The Star Factory
   Full-screen 3D sculpted clay-and-brass diorama number-bridge game (ages 4–8).

   Matches docs/briefs/star-factory.md and docs/GAME-STANDARD.md:
   - Clean 2560x1440 night star-workshop background (assets/worlds/star-factory/bg.jpg)
     with two ledges, open starry chasm, and empty walnut workbench — no blocks,
     star orb, or Lumi painted in
   - Transparent 2x cut-outs: Lumi the Star-Bot (waiting, pointing, cheering, hmm),
     Golden Star Orb, glowing brass-and-starlight bridge gap slots, and sculpted
     clay number blocks 1–10 as one family with countable golden star pips
   - 4 simple steps x 4 randomized rounds (Join, Make Ten, Split, The Whole Factory),
     one pure idea per step/round, exact spoken task in plain words every round
   - Full-screen responsive layout for 360/390/430 upright phones, sideways phones,
     tablets, laptops, and wide screens with >=64px draggable touch targets
   - Tactile world reactions: blocks click together and speak their count, golden
     star orb rolls across the finished bridge into Lumi's cheering arms, and a
     too-short or too-long bridge makes the star stop gently at the edge and roll
     back while Lumi tilts her head ("hmm"), with zero buzzers or red errors. */

(function () {
  const ART = {
    bg: 'assets/worlds/star-factory/bg.jpg',
    lumiWaiting: 'assets/worlds/star-factory/lumi-waiting.png',
    lumiPointing: 'assets/worlds/star-factory/lumi-pointing.png',
    lumiCheering: 'assets/worlds/star-factory/lumi-cheering.png',
    lumiHmm: 'assets/worlds/star-factory/lumi-hmm.png',
    starOrb: 'assets/worlds/star-factory/star-orb.png',
    gapSlot: 'assets/worlds/star-factory/gap-slot.png',
    blocks: {
      1: 'assets/worlds/star-factory/block-1.png',
      2: 'assets/worlds/star-factory/block-2.png',
      3: 'assets/worlds/star-factory/block-3.png',
      4: 'assets/worlds/star-factory/block-4.png',
      5: 'assets/worlds/star-factory/block-5.png',
      6: 'assets/worlds/star-factory/block-6.png',
      7: 'assets/worlds/star-factory/block-7.png',
      8: 'assets/worlds/star-factory/block-8.png',
      9: 'assets/worlds/star-factory/block-9.png',
      10: 'assets/worlds/star-factory/block-10.png',
    },
    block(n) { return this.blocks[Math.max(1, Math.min(10, n))]; },
  };

  const BUILD_VOICES = {
    3: 'sf-build-3',
    4: 'sf-build-4',
    5: 'sf-build-5',
    6: 'sf-build-6',
    7: 'sf-build-7',
    8: 'sf-build-8',
    9: 'sf-build-9',
    10: 'sf-build-10',
  };
  const SPLIT_VOICES = {
    3: 'sf-split-3',
    4: 'sf-split-4',
    5: 'sf-split-5',
    6: 'sf-split-6',
    7: 'sf-split-7',
  };

  const SETS = [
    { id: 'join',  emoji: '🧱', label: { he: 'מחברים',    en: 'Join'              }, mode: 'join'  },
    { id: 'ten',   emoji: '🔟', label: { he: 'עד עשר',    en: 'Make Ten'          }, mode: 'ten'   },
    { id: 'split', emoji: '✂️', label: { he: 'חותכים',    en: 'Split'             }, mode: 'split' },
    { id: 'all',   emoji: '🌟', label: { he: 'כל המפעל',  en: 'The Whole Factory' }, mode: 'all'   },
  ];

  const TEXT = {
    he: {
      askBuild: (n) => `בנו גשר באורך ${n}!`,
      askSplit: (n) => `חתכו את הקובייה כדי לבנות גשר באורך ${n}!`,
      tipJoin: 'גררו או לחצו על קוביות כדי למלא את הגשר. אפשר גם לגרור שתי קוביות זו אל זו כדי לחבר אותן.',
      tipTen: 'בחרו קוביות שמשלימות יחד לגשר באורך 10 בשביל כדור הכוכב של לומי.',
      tipSplit: 'לחצו על סימן החיתוך ✂️ שבין הכוכבים בקובייה כדי לחתוך אותה לשתי קוביות, ואז הניחו את החלק המתאים בגשר.',
      tipAll: 'בכל סיבוב משימה אחת: מחברים, בונים גשר באורך 10 או חותכים קובייה כדי לעזור ללומי.',
      infoLabel: 'הוראות להורים',
      hearAgain: 'לשמוע שוב',
      resetLabel: 'החזרת קוביות',
      done: 'הכוכבים הגיעו ללומי!',
      playAgain: 'שוב',
      blockAria: (n) => `קובייה באורך ${n}`,
      placedAria: (n) => `החזרת קובייה ${n} לשולחן`,
      splitAria: (a, b) => `חיתוך ל-${a} ול-${b}`,
      orbAria: 'בדיקת הגשר עם כדור הכוכב',
      lumiAria: 'לומי הרובוט',
    },
    en: {
      askBuild: (n) => (n === 10 ? 'Make the bridge 10 long!' : `Build a bridge ${n} long!`),
      askSplit: (n) => `Split the block to build a bridge ${n} long!`,
      tipJoin: 'Drag or tap blocks to fill the bridge. You can also drag two blocks together on the bench to join them.',
      tipTen: 'Pick blocks that add up to 10 so Lumi’s star can roll all the way across.',
      tipSplit: 'Tap a glowing ✂️ seam on the block to split it in two, then place the matching piece on the bridge.',
      tipAll: 'One idea each round: join blocks, make ten, or split a big block to help Lumi.',
      infoLabel: 'Parent note',
      hearAgain: 'Hear again',
      resetLabel: 'Reset blocks',
      done: 'The stars rolled all the way to Lumi!',
      playAgain: 'Play again',
      blockAria: (n) => `Block of length ${n}`,
      placedAria: (n) => `Return block ${n} to workbench`,
      splitAria: (a, b) => `Split into ${a} and ${b}`,
      orbAria: 'Test the bridge with the star orb',
      lumiAria: 'Lumi the robot',
    },
  };

  const ROUNDS_PER_STEP = 4;
  const PENTA = [262, 294, 330, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ---- Randomized Round Generators (one pure idea per step/round) ---- */
  function makeJoinRound(target) {
    const combos = {
      3: [[1, 2, 2], [1, 1, 1, 2], [2, 1, 3]],
      4: [[2, 2, 1], [1, 3, 2], [2, 1, 1, 3]],
      5: [[2, 3, 1], [1, 4, 2], [2, 2, 1, 3]],
      6: [[4, 2, 3], [3, 3, 2], [5, 1, 2], [2, 2, 2, 3]],
      7: [[4, 3, 2], [5, 2, 3], [3, 2, 2, 4]],
      8: [[5, 3, 2], [4, 4, 3], [6, 2, 3]],
    };
    /* Never offer a single block equal to target so joining is genuinely practiced. */
    const raw = pick(combos[target] || [[Math.floor(target / 2), target - Math.floor(target / 2), 1]])
      .filter((v) => v < target);
    return {
      kind: 'join',
      target,
      blocks: shuffle(raw),
      voiceKey: BUILD_VOICES[target] || 'sf-build-5',
      allowSplit: false,
    };
  }

  function makeTenRound(variantIdx) {
    const pool = [
      [6, 4, 3],
      [7, 3, 5],
      [8, 2, 4],
      [5, 5, 3],
      [9, 1, 4],
      [4, 3, 3, 2],
      [6, 2, 2, 5],
    ];
    const spec = pool[variantIdx % pool.length];
    return {
      kind: 'ten',
      target: 10,
      blocks: shuffle(spec),
      voiceKey: BUILD_VOICES[10],
      allowSplit: false,
    };
  }

  function makeSplitRound(target) {
    const extras = [];
    for (let e = 2; e <= 4; e += 1) {
      if (target + e <= 10) extras.push(e);
    }
    const big = target + (extras.length ? pick(extras) : 1);
    return {
      kind: 'split',
      target,
      blocks: [big],
      voiceKey: SPLIT_VOICES[target] || 'sf-split-4',
      allowSplit: true,
    };
  }

  function buildRounds(mode) {
    if (mode === 'join') {
      return shuffle([3, 4, 5, 6]).map(makeJoinRound);
    }
    if (mode === 'ten') {
      const picks = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, ROUNDS_PER_STEP);
      return picks.map(makeTenRound);
    }
    if (mode === 'split') {
      return shuffle([3, 4, 5, 6, 7]).slice(0, ROUNDS_PER_STEP).map(makeSplitRound);
    }
    /* Step 4 — The Whole Factory: mix join, make ten, and split (one idea per round) */
    const joinTargets = shuffle([4, 5, 6, 7, 8]);
    const splitTargets = shuffle([3, 4, 5, 6]);
    const tenIdx = Math.floor(Math.random() * 7);
    const rounds = [
      makeJoinRound(joinTargets[0]),
      makeTenRound(tenIdx),
      makeSplitRound(splitTargets[0]),
      Math.random() < 0.5 ? makeJoinRound(joinTargets[1]) : makeSplitRound(splitTargets[1]),
    ];
    return shuffle(rounds);
  }

  /* ---- Gentle Tactile WebAudio Feedback (no buzzers, ever!) ---- */
  function playNote(freq, opts) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note(freq, opts);
  }
  function sfxPickup() {
    playNote([330, 495], { seconds: 0.08, wave: 'sine', gain: 0.12 });
  }
  function sfxPlace(units) {
    const f = PENTA[Math.min(Math.max(0, units - 1), PENTA.length - 1)];
    playNote(f, { seconds: 0.18, wave: 'triangle', gain: 0.17 });
  }
  function sfxReturn() {
    playNote([420, 310], { seconds: 0.11, wave: 'sine', gain: 0.11 });
  }
  function sfxFuse(sum) {
    const f = PENTA[Math.min(Math.max(0, sum - 1), PENTA.length - 1)];
    playNote([f * 0.75, f], { seconds: 0.22, wave: 'triangle', gain: 0.17 });
    playNote(f * 1.25, { seconds: 0.24, wave: 'sine', gain: 0.13, delay: 0.06 });
  }
  function sfxSplit() {
    playNote([740, 520], { seconds: 0.12, wave: 'triangle', gain: 0.14 });
    playNote(880, { seconds: 0.12, wave: 'sine', gain: 0.12, delay: 0.05 });
  }
  function sfxGentleOops() {
    /* Soft curious wooden marimba dip — never a harsh buzzer! */
    playNote(370, { seconds: 0.15, wave: 'sine', gain: 0.12 });
    playNote(311, { seconds: 0.20, wave: 'sine', gain: 0.11, delay: 0.12 });
  }
  function sfxRollStep(idx) {
    const f = PENTA[idx % PENTA.length];
    playNote(f, { seconds: 0.16, wave: 'triangle', gain: 0.16 });
  }
  function sfxCelebrate() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playNote(f, { seconds: 0.26, wave: 'sine', gain: 0.15, delay: i * 0.08 });
    });
  }
  function sfxLumiGiggle() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note(EDSound.wobble(680, 140, 3), { seconds: 0.24, wave: 'sine', gain: 0.14 });
  }

  const CSS = `
    .sf-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #071226;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: Fredoka, Heebo, system-ui, sans-serif;
    }

    .sf-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 48%;
      display: block;
      pointer-events: none;
      z-index: 0;
    }
    .sf-stage.is-portrait .sf-bg {
      object-position: center 42%;
    }

    /* Subtle ambient starlight glow over the gap & ledges (effect only) */
    .sf-gap-aura {
      position: absolute;
      pointer-events: none;
      z-index: 2;
      border-radius: 24px;
      background: radial-gradient(ellipse at center, rgba(103, 232, 249, 0.22) 0%, rgba(246, 196, 83, 0.10) 52%, transparent 78%);
      transition: opacity 0.35s ease, transform 0.35s ease;
    }
    .sf-stage.is-solved .sf-gap-aura {
      background: radial-gradient(ellipse at center, rgba(255, 214, 78, 0.48) 0%, rgba(255, 190, 55, 0.20) 55%, transparent 80%);
      transform: scale(1.06);
    }

    /* Sculpted stone-and-walnut ledge extensions matching bg.jpg so every gap length connects ledge-to-ledge */
    .sf-ledge-cap {
      display: block;
      position: absolute;
      z-index: 2;
      pointer-events: none;
      background: linear-gradient(180deg, #744827 0%, #4d2d17 30%, #24334d 33%, #172338 100%);
      border-top: 3px solid #d4a64a;
      box-shadow: 0 10px 18px rgba(0, 0, 0, 0.50);
    }
    .sf-ledge-cap[hidden] { display: none; }
    .sf-ledge-cap.is-left { border-radius: 0 10px 10px 0; border-right: 4px solid #c99a3e; }
    .sf-ledge-cap.is-right { border-radius: 10px 0 0 10px; border-left: 4px solid #c99a3e; }

    /* Glowing bridge target slots (art cut-out gap-slot.png repeated N times) */
    .sf-gap-wrap {
      position: absolute;
      z-index: 3;
      display: flex;
      align-items: center;
      pointer-events: none;
    }
    .sf-gap-slot {
      flex: none;
      display: block;
      object-fit: fill;
      filter: drop-shadow(0 0 7px rgba(103, 232, 249, 0.45));
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
    .sf-gap-slot.is-preview {
      filter: drop-shadow(0 0 12px rgba(255, 214, 78, 0.95));
      transform: scale(1.06);
    }

    /* Soft floating count badge above the gap (e.g. "5" or "2 + ? = 5") */
    .sf-gap-badge {
      position: absolute;
      z-index: 6;
      transform: translate(-50%, -100%);
      padding: 4px 14px;
      border-radius: 99px;
      background: rgba(7, 18, 38, 0.80);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      color: #fde68a;
      font: 700 1.05rem/1.15 Fredoka, Heebo, sans-serif;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.42);
      pointer-events: none;
      white-space: nowrap;
      transition: transform 0.2s ease, border-color 0.25s ease;
    }
    .sf-gap-badge.is-done {
      border-color: #fde047;
      color: #fffbeb;
      background: rgba(20, 72, 48, 0.88);
      transform: translate(-50%, -100%) scale(1.08);
    }

    /* Placed clay blocks inside the bridge */
    .sf-placed-layer {
      position: absolute;
      inset: 0;
      z-index: 5;
      pointer-events: none;
    }
    .sf-placed-block {
      position: absolute;
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      pointer-events: auto;
      display: block;
      transition: left 0.22s cubic-bezier(0.22, 1, 0.36, 1), top 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.16s ease;
      filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.55));
    }
    .sf-placed-block:hover { transform: translateY(-2px); }
    .sf-placed-block img {
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }
    .sf-placed-block.is-overhang {
      filter: drop-shadow(0 0 12px rgba(255, 214, 78, 0.72)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.55));
    }
    .sf-placed-block.is-wobble {
      animation: sf-wobble 0.44s ease;
    }
    @keyframes sf-wobble {
      20% { transform: translateX(-6px) rotate(-2deg); }
      55% { transform: translateX(6px) rotate(2deg); }
      80% { transform: translateX(-3px) rotate(-1deg); }
    }

    /* Big glowing tap-to-split handle on overhang bridge edge (>=64px) */
    .sf-overhang-cut {
      position: absolute;
      z-index: 9;
      width: 64px;
      height: 64px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 2.5px solid #fffbeb;
      background: radial-gradient(circle at 35% 30%, #ffe066, #f59e0b);
      color: #1c1002;
      font: 700 26px/1 Fredoka, sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 5px 0 #9a5b04, 0 0 22px rgba(255, 214, 78, 0.9);
      animation: sf-cut-pulse 1.05s ease-in-out infinite;
    }
    .sf-overhang-cut[hidden] { display: none; }
    .sf-overhang-cut:active { transform: translate(-50%, -46%) scale(0.95); }
    @keyframes sf-cut-pulse {
      0%, 100% { box-shadow: 0 5px 0 #9a5b04, 0 0 16px rgba(255, 214, 78, 0.75); }
      50% { box-shadow: 0 5px 0 #9a5b04, 0 0 30px 6px rgba(255, 232, 125, 1); }
    }

    /* Golden Star Orb (art cut-out star-orb.png) */
    .sf-orb-btn {
      position: absolute;
      z-index: 7;
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      transform: translate(-50%, -50%);
      display: grid;
      place-items: center;
      min-width: 64px;
      min-height: 64px;
    }
    .sf-orb-glow {
      position: absolute;
      inset: -10%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 214, 78, 0.55) 0%, rgba(255, 180, 40, 0.16) 55%, transparent 75%);
      pointer-events: none;
    }
    .sf-orb-img {
      position: relative;
      display: block;
      object-fit: contain;
      pointer-events: none;
      filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.5));
      will-change: transform;
    }

    /* Lumi the Star-Bot (4 preloaded PNG poses, zero-flash swap) */
    .sf-lumi-btn {
      position: absolute;
      z-index: 6;
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      transform: translate(-50%, -100%);
      transform-origin: 50% 100%;
    }
    .sf-lumi-shadow {
      position: absolute;
      left: 50%;
      bottom: 1%;
      width: 66%;
      height: 11%;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(4, 10, 20, 0.75) 0%, transparent 75%);
      pointer-events: none;
    }
    .sf-lumi-btn img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
      opacity: 0;
    }
    .sf-lumi-btn[data-pose="waiting"] .pose-waiting,
    .sf-lumi-btn[data-pose="pointing"] .pose-pointing,
    .sf-lumi-btn[data-pose="cheering"] .pose-cheering,
    .sf-lumi-btn[data-pose="hmm"] .pose-hmm {
      opacity: 1;
    }
    .sf-lumi-btn[data-pose="waiting"] .pose-waiting {
      animation: sf-lumi-breathe 2.6s ease-in-out infinite;
    }
    .sf-lumi-btn[data-pose="cheering"] .pose-cheering {
      animation: sf-lumi-hop 0.62s ease-in-out infinite;
    }
    @keyframes sf-lumi-breathe {
      0%, 100% { transform: translateY(0) scaleY(1); }
      50% { transform: translateY(-2px) scaleY(1.02); }
    }
    @keyframes sf-lumi-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      45% { transform: translateY(-10px) scale(1.04, 0.97); }
    }

    /* Workbench draggable sculpted clay blocks (>=64px hit area guaranteed) */
    .sf-bench-layer {
      position: absolute;
      inset: 0;
      z-index: 8;
      pointer-events: none;
    }
    .sf-block-wrap {
      position: absolute;
      pointer-events: auto;
      touch-action: none;
      cursor: grab;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 64px;
      min-height: 64px;
      transition: left 0.26s cubic-bezier(0.22, 1, 0.36, 1), top 0.26s cubic-bezier(0.22, 1, 0.36, 1), transform 0.16s ease;
    }
    .sf-block-wrap:active,
    .sf-block-wrap.is-dragging {
      cursor: grabbing;
      transition: none;
      z-index: 25;
    }
    .sf-block-wrap.is-dragging .sf-block-body {
      transform: scale(1.07);
      filter: drop-shadow(0 16px 18px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 12px rgba(255, 214, 78, 0.55));
    }
    .sf-block-wrap.is-fuse-target .sf-block-body {
      transform: scale(1.06);
      filter: drop-shadow(0 0 16px rgba(103, 232, 249, 0.95));
    }
    .sf-block-shadow {
      position: absolute;
      left: 6%;
      right: 6%;
      bottom: 4px;
      height: 14px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(4, 3, 2, 0.65) 0%, transparent 75%);
      pointer-events: none;
    }
    .sf-block-body {
      position: relative;
      display: block;
      filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.52));
      transition: transform 0.14s ease, filter 0.14s ease;
    }
    .sf-block-img {
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }
    .sf-block-num {
      position: absolute;
      left: 50%;
      bottom: -9px;
      transform: translateX(-50%);
      min-width: 24px;
      height: 22px;
      padding: 0 7px;
      border-radius: 99px;
      background: rgba(12, 22, 42, 0.92);
      border: 1.5px solid rgba(246, 196, 83, 0.85);
      color: #fffbeb;
      font: 700 13px/19px Fredoka, sans-serif;
      text-align: center;
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }

    .sf-block-body.has-seams .sf-block-num {
      left: 4px;
      transform: none;
      bottom: -14px;
    }

    /* Glowing tappable seam markers perched cleanly ABOVE (or staggered below) splittable blocks */
    .sf-seam-btn {
      position: absolute;
      top: -50px;
      transform: translateX(-50%);
      width: 48px;
      height: 48px;
      border: 0;
      background: transparent;
      cursor: pointer;
      padding: 0;
      display: grid;
      place-items: center;
      z-index: 4;
    }
    .sf-seam-btn.is-below {
      top: auto;
      bottom: -50px;
    }
    .sf-seam-line {
      position: absolute;
      top: 0;
      bottom: 0;
      transform: translateX(-50%);
      width: 3px;
      border-radius: 99px;
      background: repeating-linear-gradient(to bottom, #fffbeb 0 5px, transparent 5px 9px);
      box-shadow: 0 0 10px #67e8f9;
      pointer-events: none;
      z-index: 3;
    }
    .sf-seam-pill {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, #fde047, #f59e0b);
      border: 1.5px solid #fffbeb;
      color: #1c1002;
      font: 700 15px/31px Fredoka, sans-serif;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.52), 0 0 12px rgba(253, 224, 71, 0.78);
      pointer-events: none;
      transition: transform 0.12s ease;
    }
    .sf-seam-btn:hover .sf-seam-pill { transform: scale(1.16); }

    /* Sparkle / celebration particle layer (effects only) */
    .sf-fx-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 14;
      overflow: hidden;
    }
    .sf-spark {
      position: absolute;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      animation: sf-spark-fly 0.95s ease-out forwards;
    }
    @keyframes sf-spark-fly {
      0% { transform: translate(-50%, -50%) scale(0.45); opacity: 1; }
      100% { transform: translate(calc(-50% + var(--sx)), calc(-50% + var(--sy))) scale(1.2); opacity: 0; }
    }
    .sf-pop-num {
      position: absolute;
      transform: translate(-50%, -50%);
      color: #fde047;
      font: 700 1.25rem/1 Fredoka, Heebo, sans-serif;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
      animation: sf-float-up 1.05s ease-out forwards;
      white-space: nowrap;
    }
    @keyframes sf-float-up {
      0% { opacity: 0; transform: translate(-50%, -20%) scale(0.8); }
      20% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); }
      100% { opacity: 0; transform: translate(-50%, -150%) scale(1); }
    }

    /* Minimal floating HUD (speaker, progress dots, undo, parent ? note) */
    .sf-hud-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      z-index: 16;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
    }
    .sf-hud-left {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .sf-say-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 2px solid #fffbeb;
      background: linear-gradient(135deg, #f6c453, #d98218);
      color: #160c02;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 0 #8a4c04, 0 8px 18px rgba(0, 0, 0, 0.45);
    }
    .sf-say-btn:active { transform: translateY(2px); box-shadow: 0 2px 0 #8a4c04; }
    .sf-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .sf-dots-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 8px 12px;
      border-radius: 99px;
      background: rgba(7, 18, 38, 0.78);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(246, 196, 83, 0.32);
    }
    .sf-dots-pill .kit-dots { gap: 7px; }
    .sf-dots-pill .kit-dot { width: 11px; height: 11px; background: rgba(255, 255, 255, 0.25); }
    .sf-dots-pill .kit-dot.done { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.75); }

    .sf-hud-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      pointer-events: auto;
    }
    .sf-hud-right-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sf-icon-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 196, 83, 0.42);
      background: rgba(7, 18, 38, 0.80);
      backdrop-filter: blur(6px);
      color: #fef3c7;
      font: 700 19px Fredoka, sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .sf-icon-btn:active { transform: scale(0.94); }

    .sf-parent-note {
      max-width: min(320px, 76vw);
      padding: 10px 14px;
      border-radius: 16px;
      background: rgba(7, 18, 38, 0.94);
      backdrop-filter: blur(8px);
      border: 1.5px solid rgba(246, 196, 83, 0.48);
      color: #fef9e7;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52);
      text-align: start;
    }
    .sf-parent-note[hidden] { display: none; }
    .sf-parent-note h2 { margin: 0 0 4px; font-size: 1rem; color: #fde68a; }
    .sf-parent-note p { margin: 0; font-size: 0.85rem; color: #d6e7f5; line-height: 1.38; }

    /* End-of-Step Overlay */
    .sf-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(5, 13, 28, 0.82);
      backdrop-filter: blur(8px);
      z-index: 30;
      padding: 20px;
      direction: rtl;
    }
    .sf-end-overlay[dir="ltr"] { direction: ltr; }
    .sf-end-overlay[hidden] { display: none; }
    .sf-end-overlay .kit-end {
      background: rgba(11, 24, 48, 0.96);
      border: 2px solid rgba(246, 196, 83, 0.62);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fef9e7;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
      max-width: 400px;
      width: 100%;
    }
    .sf-end-overlay .kit-end p { color: #cfe2f5; }
    .sf-end-overlay .btn--ghost {
      color: #fef9e7;
      background: rgba(255, 255, 255, 0.09);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    @media (max-height: 430px) {
      .sf-hud-top { top: 6px; left: 8px; right: 8px; }
      .sf-say-btn { width: 48px; height: 48px; font-size: 22px; }
      .sf-icon-btn { width: 48px; height: 48px; font-size: 18px; }
      .sf-gap-badge { font-size: 0.9rem; padding: 3px 10px; }
      .sf-seam-btn { top: -48px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .sf-lumi-btn img, .sf-overhang-cut, .sf-spark, .sf-pop-num { animation: none !important; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('sf-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'join';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      const warmList = ['sf-try-again', 'sf-yay'];
      for (let n = 3; n <= 10; n += 1) warmList.push(`sf-build-${n}`);
      for (let n = 3; n <= 7; n += 1) warmList.push(`sf-split-${n}`);
      EDVoice.warm(warmList, lang);
    }

    root.innerHTML = `
      <div class="sf-stage" id="sf-stage">
        <img class="sf-bg" id="sf-bg" src="${ART.bg}" alt="" draggable="false">
        <div class="sf-ledge-cap is-left" id="sf-ledge-left" aria-hidden="true"></div>
        <div class="sf-ledge-cap is-right" id="sf-ledge-right" aria-hidden="true"></div>
        <div class="sf-gap-aura" id="sf-gap-aura" aria-hidden="true"></div>
        <div class="sf-gap-wrap" id="sf-gap-wrap" aria-hidden="true"></div>
        <div class="sf-gap-badge" id="sf-gap-badge" aria-live="polite"></div>

        <div class="sf-placed-layer" id="sf-placed-layer"></div>
        <button type="button" class="sf-overhang-cut" id="sf-overhang-cut" hidden>✂️</button>

        <button type="button" class="sf-orb-btn" id="sf-orb-btn" aria-label="${t.orbAria}">
          <span class="sf-orb-glow" aria-hidden="true"></span>
          <img class="sf-orb-img" id="sf-orb-img" src="${ART.starOrb}" alt="" draggable="false">
        </button>

        <button type="button" class="sf-lumi-btn" id="sf-lumi-btn" data-pose="waiting" aria-label="${t.lumiAria}">
          <span class="sf-lumi-shadow" aria-hidden="true"></span>
          <img class="pose-waiting" src="${ART.lumiWaiting}" alt="" draggable="false">
          <img class="pose-pointing" src="${ART.lumiPointing}" alt="" draggable="false">
          <img class="pose-cheering" src="${ART.lumiCheering}" alt="" draggable="false">
          <img class="pose-hmm" src="${ART.lumiHmm}" alt="" draggable="false">
        </button>

        <div class="sf-bench-layer" id="sf-bench-layer"></div>
        <div class="sf-fx-layer" id="sf-fx-layer" aria-hidden="true"></div>

        <div class="sf-hud-top" dir="${dir}">
          <div class="sf-hud-left">
            <button type="button" class="sf-say-btn" id="sf-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="sf-dots-pill"><div class="kit-dots" id="sf-dots"></div></div>
          </div>
          <div class="sf-hud-right">
            <div class="sf-hud-right-row">
              <button type="button" class="sf-icon-btn" id="sf-reset-btn" aria-label="${t.resetLabel}" title="${t.resetLabel}">↺</button>
              <button type="button" class="sf-icon-btn" id="sf-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            </div>
            <div class="sf-parent-note" id="sf-parent-note" hidden>
              <h2 id="sf-ask"></h2>
              <p id="sf-tip"></p>
            </div>
          </div>
        </div>

        <div class="sf-end-overlay" id="sf-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#sf-stage');
    const ledgeLeftEl = root.querySelector('#sf-ledge-left');
    const ledgeRightEl = root.querySelector('#sf-ledge-right');
    const gapAuraEl = root.querySelector('#sf-gap-aura');
    const gapWrapEl = root.querySelector('#sf-gap-wrap');
    const gapBadgeEl = root.querySelector('#sf-gap-badge');
    const placedLayerEl = root.querySelector('#sf-placed-layer');
    const overhangCutBtn = root.querySelector('#sf-overhang-cut');
    const orbBtn = root.querySelector('#sf-orb-btn');
    const orbImg = root.querySelector('#sf-orb-img');
    const lumiBtn = root.querySelector('#sf-lumi-btn');
    const benchLayerEl = root.querySelector('#sf-bench-layer');
    const fxLayerEl = root.querySelector('#sf-fx-layer');
    const sayBtn = root.querySelector('#sf-say');
    const dotsEl = root.querySelector('#sf-dots');
    const resetBtn = root.querySelector('#sf-reset-btn');
    const infoBtn = root.querySelector('#sf-info-btn');
    const parentNoteEl = root.querySelector('#sf-parent-note');
    const askEl = root.querySelector('#sf-ask');
    const tipEl = root.querySelector('#sf-tip');
    const endOverlay = root.querySelector('#sf-end');

    const rounds = buildRounds(mode);
    let roundIdx = 0;
    let round = rounds[0];
    let blockSeq = 1;

    /* Round state */
    let phase = 'build'; // 'build' | 'testing' | 'rolling' | 'celebrate' | 'end'
    let benchBlocks = []; // { id, value, el, x, y, w, h }
    let placedBlocks = []; // { id, value }
    let overhang = null; // { id, value, keep, extra } | null
    let dragState = null; // { pointerId, block, el, startX, startY, offsetX, offsetY, moved, fuseTarget }

    /* Computed responsive layout metrics */
    let geom = {
      vw: 1280,
      vh: 720,
      isPortrait: false,
      isShort: false,
      trackY: 360,
      gapX: 280,
      gapW: 640,
      gapUnit: 64,
      orbHomeX: 160,
      orbSize: 64,
      lumiX: 1120,
      lumiW: 160,
      lumiH: 175,
      benchTop: 500,
      benchBottom: 700,
    };

    /* Orb animation state */
    let orbAnim = {
      x: 160,
      y: 320,
      rot: 0,
      mode: 'idle', // 'idle' | 'win' | 'bounce'
      t: 0,
      startX: 160,
      stopX: 400,
      endX: 1100,
      lastStep: -1,
      hopPhase: 0,
    };
    let rafId = 0;
    let lastFrameAt = 0;

    function filledUnits() {
      return placedBlocks.reduce((s, b) => s + b.value, 0);
    }

    function setLumiPose(pose) {
      lumiBtn.setAttribute('data-pose', pose);
    }

    function spawnSparks(x, y, count = 12, colors = ['#fde047', '#67e8f9', '#fb7185', '#ffffff']) {
      for (let i = 0; i < count; i += 1) {
        const sp = document.createElement('span');
        sp.className = 'sf-spark';
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = 24 + Math.random() * 52;
        sp.style.left = `${x.toFixed(1)}px`;
        sp.style.top = `${y.toFixed(1)}px`;
        sp.style.background = colors[i % colors.length];
        sp.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        sp.style.setProperty('--sx', `${(Math.cos(a) * dist).toFixed(1)}px`);
        sp.style.setProperty('--sy', `${(Math.sin(a) * dist - 18).toFixed(1)}px`);
        fxLayerEl.appendChild(sp);
        tm.later(() => sp.remove(), 1000);
      }
    }

    function spawnFloatNum(x, y, str) {
      const el = document.createElement('span');
      el.className = 'sf-pop-num';
      el.textContent = str;
      el.style.left = `${x.toFixed(1)}px`;
      el.style.top = `${y.toFixed(1)}px`;
      fxLayerEl.appendChild(el);
      tm.later(() => el.remove(), 1100);
    }

    /* ---- Responsive Diorama Geometry Calculator ---- */
    function computeGeom() {
      const r = stageEl.getBoundingClientRect();
      const vw = Math.max(300, r.width);
      const vh = Math.max(220, r.height);
      const isPortrait = vw / vh < 0.96;
      const isShort = vh <= 430;
      stageEl.classList.toggle('is-portrait', isPortrait);

      const target = round ? round.target : 5;
      let trackY, gapX, gapW, gapUnit, orbHomeX, orbSize, lumiX, lumiW, lumiH, benchTop, benchBottom;

      const bgAspect = 2560 / 1440;
      const stageAspect = vw / vh;
      let bgDrawW, bgDrawH, bgOffX, bgOffY;
      const objPosY = isPortrait ? 0.42 : 0.48;
      if (stageAspect >= bgAspect) {
        bgDrawW = vw;
        bgDrawH = vw / bgAspect;
        bgOffX = 0;
        bgOffY = (vh - bgDrawH) * objPosY;
      } else {
        bgDrawH = vh;
        bgDrawW = vh * bgAspect;
        bgOffX = (vw - bgDrawW) * 0.5;
        bgOffY = 0;
      }
      const paintedBenchRailY = bgOffY + bgDrawH * 0.695;

      if (isPortrait) {
        /* Upright phone (360x780, 390x844, 430x932):
           Keep left Star Orb, full glowing gap, Lumi on right ledge, AND spacious
           >=64px draggable workbench blocks resting cleanly ON the walnut tabletop! */
        trackY = Math.round(vh * 0.43);
        lumiW = Math.round(Math.min(106, Math.max(76, vw * 0.23)));
        lumiH = Math.round(lumiW * (480 / 440));
        lumiX = Math.round(vw - lumiW * 0.54);

        const leftPad = Math.round(Math.max(46, vw * 0.135));
        const rightPad = Math.round(Math.max(58, lumiW * 0.76));
        const maxGapW = Math.max(180, vw - leftPad - rightPad);
        const maxUnit = Math.min(52, Math.floor(maxGapW / target));
        gapUnit = Math.max(22, maxUnit);
        gapW = gapUnit * target;
        gapX = Math.round(leftPad + (maxGapW - gapW) * 0.5);

        orbSize = Math.round(Math.max(44, Math.min(56, gapUnit * 1.15)));
        orbHomeX = Math.max(34, Math.round(orbSize * 0.56), Math.round(gapX * 0.5));

        benchTop = Math.round(Math.max(trackY + gapUnit + 32, paintedBenchRailY + 14));
        benchBottom = Math.round(vh - 14);

        ledgeLeftEl.hidden = false;
        ledgeLeftEl.style.left = '0px';
        ledgeLeftEl.style.width = `${Math.max(36, gapX + 2)}px`;
        ledgeLeftEl.style.top = `${trackY}px`;
        ledgeLeftEl.style.height = `${Math.max(44, gapUnit + 10)}px`;

        ledgeRightEl.hidden = false;
        ledgeRightEl.style.left = `${Math.min(vw - 36, gapX + gapW - 2)}px`;
        ledgeRightEl.style.width = `${Math.max(36, vw - (gapX + gapW - 2))}px`;
        ledgeRightEl.style.top = `${trackY}px`;
        ledgeRightEl.style.height = `${Math.max(44, gapUnit + 10)}px`;
      } else {
        /* Landscape: tablet (1024x768), laptop (1280x800), wide (1460x640), sideways phone (844x390, 800x310).
           Align trackY pixel-for-pixel with bg.jpg's painted walnut ledges (v = 0.510),
           and extend carved ledges cleanly out to meet any gap length so Lumi & the Star Orb
           are ALWAYS solidly grounded on wood-and-stone ledges! */
        const paintedTrackY = bgOffY + bgDrawH * 0.510;
        const paintedLeftEnd = bgOffX + bgDrawW * 0.210;
        const paintedRightStart = bgOffX + bgDrawW * 0.790;

        const maxTrackY = vh <= 300 ? vh * 0.42 : vh * 0.54;
        trackY = Math.round(Math.max(isShort ? vh * 0.36 : vh * 0.45, Math.min(maxTrackY, paintedTrackY)));

        const sideReserve = Math.round(Math.max(isShort ? 92 : 140, vw * 0.17));
        const maxGapW = vw - sideReserve * 2;
        const idealUnit = isShort ? Math.min(vh <= 300 ? 36 : 46, Math.floor(vh * 0.145)) : Math.min(72, Math.floor(vh * 0.105));
        gapUnit = Math.max(28, Math.min(idealUnit, Math.floor(maxGapW / target)));
        gapW = gapUnit * target;
        gapX = Math.round((vw - gapW) / 2);

        orbSize = Math.round(Math.max(44, Math.min(72, gapUnit * 1.12)));
        orbHomeX = Math.max(orbSize * 0.62, Math.round(gapX - orbSize * 0.66));

        lumiH = Math.round(Math.max(vh <= 300 ? 74 : (isShort ? 88 : 124), Math.min(196, vh * 0.29)));
        lumiW = Math.round(lumiH * (440 / 480));
        lumiX = Math.min(vw - Math.round(lumiW * 0.54), Math.round(gapX + gapW + Math.max(lumiW * 0.46, 52)));

        const minBenchTop = trackY + gapUnit + (isShort ? 8 : 18);
        const idealBenchTop = Math.max(minBenchTop, paintedBenchRailY + (isShort ? 6 : 12));
        benchTop = Math.round(isShort ? Math.max(minBenchTop, Math.min(idealBenchTop, vh - 86)) : idealBenchTop);
        benchBottom = Math.round(vh - (isShort ? 12 : 14));

        /* Extend sculpted ledges seamlessly from painted cliff ends to exact gap edges */
        const ledgeH = Math.round(Math.max(gapUnit + 6, bgDrawH * 0.145));
        const leftStart = Math.max(0, Math.floor(paintedLeftEnd - 18));
        const leftW = Math.round(gapX + 2 - leftStart);
        if (leftW > 8) {
          ledgeLeftEl.hidden = false;
          ledgeLeftEl.style.left = `${leftStart}px`;
          ledgeLeftEl.style.width = `${leftW}px`;
          ledgeLeftEl.style.top = `${trackY}px`;
          ledgeLeftEl.style.height = `${ledgeH}px`;
        } else {
          ledgeLeftEl.hidden = true;
        }

        const rightStart = Math.round(gapX + gapW - 2);
        const rightEnd = Math.min(vw, Math.ceil(paintedRightStart + 18));
        const rightW = rightEnd - rightStart;
        if (rightW > 8) {
          ledgeRightEl.hidden = false;
          ledgeRightEl.style.left = `${rightStart}px`;
          ledgeRightEl.style.width = `${rightW}px`;
          ledgeRightEl.style.top = `${trackY}px`;
          ledgeRightEl.style.height = `${ledgeH}px`;
        } else {
          ledgeRightEl.hidden = true;
        }
      }

      geom = {
        vw, vh, isPortrait, isShort,
        trackY, gapX, gapW, gapUnit,
        orbHomeX, orbSize, lumiX, lumiW, lumiH,
        benchTop, benchBottom,
      };
    }

    function applyStaticLayout() {
      computeGeom();

      /* Gap slots & aura */
      gapWrapEl.style.left = `${geom.gapX}px`;
      gapWrapEl.style.top = `${geom.trackY}px`;
      gapWrapEl.style.width = `${geom.gapW}px`;
      gapWrapEl.style.height = `${geom.gapUnit}px`;
      gapWrapEl.querySelectorAll('.sf-gap-slot').forEach((img) => {
        img.style.width = `${geom.gapUnit}px`;
        img.style.height = `${geom.gapUnit}px`;
      });

      gapAuraEl.style.left = `${geom.gapX - 18}px`;
      gapAuraEl.style.top = `${geom.trackY - 14}px`;
      gapAuraEl.style.width = `${geom.gapW + 36}px`;
      gapAuraEl.style.height = `${geom.gapUnit + 28}px`;

      gapBadgeEl.style.left = `${geom.gapX + geom.gapW / 2}px`;
      gapBadgeEl.style.top = `${geom.trackY - 10}px`;

      /* Lumi resting firmly on the right ledge */
      lumiBtn.style.left = `${geom.lumiX}px`;
      lumiBtn.style.top = `${geom.trackY + Math.round(geom.lumiH * 0.08)}px`;
      lumiBtn.style.width = `${geom.lumiW}px`;
      lumiBtn.style.height = `${geom.lumiH}px`;

      /* Star Orb sizing & home position when idle */
      orbImg.style.width = `${geom.orbSize}px`;
      orbImg.style.height = `${geom.orbSize}px`;
      if (orbAnim.mode === 'idle') {
        orbAnim.x = geom.orbHomeX;
        orbAnim.y = geom.trackY - geom.orbSize * 0.44;
        orbBtn.style.left = `${orbAnim.x}px`;
        orbBtn.style.top = `${orbAnim.y}px`;
        orbImg.style.transform = `rotate(${orbAnim.rot.toFixed(1)}deg)`;
      }

      layoutPlacedBlocks();
      layoutBenchBlocks();
    }

    /* ---- Gap Badge Text ---- */
    function updateGapBadge() {
      const filled = filledUnits();
      if (overhang) {
        gapBadgeEl.textContent = `${overhang.value} → ${overhang.keep} + ${overhang.extra}`;
        gapBadgeEl.classList.remove('is-done');
        return;
      }
      if (filled === 0) {
        gapBadgeEl.textContent = `${round.target}`;
        gapBadgeEl.classList.remove('is-done');
      } else if (filled === round.target) {
        const expr = placedBlocks.length > 1
          ? `${placedBlocks.map((b) => b.value).join(' + ')} = ${round.target} ★`
          : `${round.target} ★`;
        gapBadgeEl.textContent = expr;
        gapBadgeEl.classList.add('is-done');
      } else {
        const expr = placedBlocks.map((b) => b.value).join(' + ');
        gapBadgeEl.textContent = `${expr} + ? = ${round.target}`;
        gapBadgeEl.classList.remove('is-done');
      }
    }

    /* ---- Render Placed Blocks in Bridge ---- */
    function layoutPlacedBlocks() {
      placedLayerEl.innerHTML = '';
      let cursor = 0;

      placedBlocks.forEach((blk) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sf-placed-block';
        btn.dataset.placedId = String(blk.id);
        btn.dataset.value = String(blk.value);
        btn.setAttribute('aria-label', t.placedAria(blk.value));
        btn.style.left = `${geom.gapX + cursor * geom.gapUnit}px`;
        btn.style.top = `${geom.trackY}px`;
        btn.style.width = `${blk.value * geom.gapUnit}px`;
        btn.style.height = `${geom.gapUnit}px`;

        const img = document.createElement('img');
        img.src = ART.block(blk.value);
        img.alt = '';
        img.draggable = false;
        btn.appendChild(img);

        btn.addEventListener('click', () => {
          if (phase !== 'build') return;
          returnPlacedBlock(blk.id);
        });
        placedLayerEl.appendChild(btn);
        cursor += blk.value;
      });

      if (overhang) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sf-placed-block is-overhang';
        btn.dataset.overhangId = String(overhang.id);
        btn.setAttribute('aria-label', t.placedAria(overhang.value));
        const x = geom.gapX + cursor * geom.gapUnit;
        btn.style.left = `${x}px`;
        btn.style.top = `${geom.trackY}px`;
        btn.style.width = `${overhang.value * geom.gapUnit}px`;
        btn.style.height = `${geom.gapUnit}px`;

        const img = document.createElement('img');
        img.src = ART.block(overhang.value);
        img.alt = '';
        img.draggable = false;
        btn.appendChild(img);

        btn.addEventListener('click', () => {
          if (phase !== 'build') return;
          returnOverhangToBench();
        });
        placedLayerEl.appendChild(btn);

        /* Position big >=64px glowing split handle right at the exact gap edge */
        const cutX = Math.min(geom.vw - 38, geom.gapX + round.target * geom.gapUnit);
        const cutY = geom.trackY + geom.gapUnit * 0.5;
        overhangCutBtn.hidden = false;
        overhangCutBtn.style.left = `${cutX}px`;
        overhangCutBtn.style.top = `${cutY}px`;
        overhangCutBtn.setAttribute('aria-label', t.splitAria(overhang.keep, overhang.extra));
      } else {
        overhangCutBtn.hidden = true;
      }

      updateGapBadge();
    }

    /* ---- Workbench Block Layout (spacious, >=64px touch targets, fits 360px..1460px) ---- */
    function computeBenchUnit() {
      const maxBlockVal = benchBlocks.reduce((m, b) => Math.max(m, b.value), 4);
      const availW = geom.vw - (geom.isPortrait ? 24 : 56);
      const availH = Math.max(76, geom.benchBottom - geom.benchTop);
      const maxByWidth = Math.floor((availW - 12) / Math.max(1, maxBlockVal));
      const baseMax = geom.isShort ? 48 : (geom.isPortrait ? 52 : 66);
      const maxByHeight = Math.floor(availH * (benchBlocks.length > 3 && geom.isPortrait ? 0.38 : 0.62));
      return Math.max(30, Math.min(baseMax, maxByWidth, maxByHeight));
    }

    function layoutBenchBlocks() {
      const count = benchBlocks.length;
      if (!count) return;

      const unit = computeBenchUnit();
      const padX = geom.isPortrait ? 14 : 22;
      const availW = geom.vw - (geom.isPortrait ? 20 : 48);
      const availH = Math.max(72, geom.benchBottom - geom.benchTop);

      const blockVisualW = (b) => b.value * unit;
      const blockHitW = (b) => Math.max(64, blockVisualW(b) + 8);
      const blockHitH = Math.max(64, unit + 16);

      /* Partition into 1 row if comfortable, otherwise 2 balanced rows */
      const rowW = (row) => row.reduce((s, b) => s + blockHitW(b), 0) + Math.max(0, row.length - 1) * padX;
      let rows = [benchBlocks];
      if (rowW(benchBlocks) > availW && count > 1) {
        let bestSplit = Math.ceil(count / 2);
        let bestMax = Infinity;
        for (let s = 1; s < count; s += 1) {
          const w = Math.max(rowW(benchBlocks.slice(0, s)), rowW(benchBlocks.slice(s)));
          if (w < bestMax) { bestMax = w; bestSplit = s; }
        }
        rows = [benchBlocks.slice(0, bestSplit), benchBlocks.slice(bestSplit)];
      }

      const rowGapY = geom.isShort ? 6 : 12;
      /* Sideways phone (30 Nov 2026): two rows of 64 px blocks did not fit under
         the bridge, so the second row fell off the bottom of the screen. When
         two rows cannot fit, keep one row and let the scale below shrink it. */
      if (!geom.isPortrait && rows.length > 1 && 2 * blockHitH + rowGapY > availH) rows = [benchBlocks];

      /* Compute ONE uniform unit scale across ALL rows so a 6-block is always genuinely
         wider than a 5-block (consistent proportions, Section 8 #5) */
      let uniformScale = 1;
      rows.forEach((row) => {
        const rw = rowW(row);
        if (rw > availW) uniformScale = Math.min(uniformScale, availW / rw);
      });
      const scaledUnit = Math.max(26, Math.floor(unit * uniformScale));
      const effPad = Math.max(8, Math.floor(padX * uniformScale));
      const hitH = Math.max(64, scaledUnit + 16);
      const totalH = rows.length * hitH + (rows.length - 1) * rowGapY;
      let curY = geom.benchTop + Math.max(4, Math.round((availH - totalH) / 2));
      /* Keep the number badges and any staggered lower split seams fully inside the frame. */
      const hasSeams = benchBlocks.some((b) => showSeamsForBlock(b));
      const allowStagger = !geom.isShort && rows.length === 1 && (geom.vh - geom.benchTop) >= hitH + 56;
      const hasStaggeredSeams = allowStagger && benchBlocks.some((b) => showSeamsForBlock(b) && b.value >= 5);
      const bottomMargin = hasStaggeredSeams ? 52 : (hasSeams ? 18 : 12);
      curY = Math.max(geom.benchTop, Math.min(curY, geom.vh - totalH - bottomMargin));

      rows.forEach((row) => {
        const effW = row.reduce((s, b) => s + Math.max(64, b.value * scaledUnit + 8), 0) + Math.max(0, row.length - 1) * effPad;
        let curX = Math.round((geom.vw - effW) / 2);

        row.forEach((b) => {
          const visW = b.value * scaledUnit;
          const visH = scaledUnit;
          const hitW = Math.max(64, visW + 8);
          b.x = curX;
          b.y = curY;
          b.w = hitW;
          b.h = hitH;
          b.visW = visW;
          b.visH = visH;
          b.unitPx = scaledUnit;

          if (b.el && (!dragState || dragState.block.id !== b.id)) {
            b.el.style.left = `${b.x}px`;
            b.el.style.top = `${b.y}px`;
            b.el.style.width = `${hitW}px`;
            b.el.style.height = `${hitH}px`;
            const body = b.el.querySelector('.sf-block-body');
            if (body) {
              body.style.width = `${visW}px`;
              body.style.height = `${visH}px`;
              const useStagger = allowStagger && b.value >= 5;
              body.querySelectorAll('.sf-seam-btn').forEach((seam) => {
                seam.classList.toggle('is-below', useStagger && Number(seam.dataset.seamCut) % 2 === 0);
              });
            }
          }
          curX += hitW + effPad;
        });
        curY += hitH + rowGapY;
      });
    }

    function showSeamsForBlock(blk) {
      if (phase !== 'build' || blk.value < 2) return false;
      const rem = round.target - filledUnits();
      return Boolean(round.allowSplit || blk.value > rem);
    }

    function renderBenchDom() {
      // Replacing a captured block can prevent its pointerup from reaching it.
      if (dragState) { clearDragVisuals(); dragState = null; }
      benchLayerEl.innerHTML = '';
      benchBlocks.forEach((blk) => {
        const wrap = document.createElement('div');
        wrap.className = 'sf-block-wrap';
        wrap.dataset.blockId = String(blk.id);
        wrap.dataset.value = String(blk.value);
        wrap.setAttribute('role', 'button');
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('aria-label', t.blockAria(blk.value));

        const shadow = document.createElement('span');
        shadow.className = 'sf-block-shadow';
        wrap.appendChild(shadow);

        const body = document.createElement('div');
        body.className = 'sf-block-body';

        const img = document.createElement('img');
        img.className = 'sf-block-img';
        img.src = ART.block(blk.value);
        img.alt = '';
        img.draggable = false;
        body.appendChild(img);

        const numTag = document.createElement('span');
        numTag.className = 'sf-block-num';
        numTag.textContent = String(blk.value);
        body.appendChild(numTag);

        /* Tappable golden split seams perched above (and staggered below when tight) splittable blocks */
        if (showSeamsForBlock(blk)) {
          body.classList.add('has-seams');
          const stagger = !geom.isShort && blk.value >= 5;
          for (let cut = 1; cut < blk.value; cut += 1) {
            const pct = `${(cut / blk.value) * 100}%`;
            const line = document.createElement('span');
            line.className = 'sf-seam-line';
            line.style.left = pct;
            body.appendChild(line);

            const seam = document.createElement('button');
            seam.type = 'button';
            seam.className = stagger && cut % 2 === 0 ? 'sf-seam-btn is-below' : 'sf-seam-btn';
            seam.dataset.seamCut = String(cut);
            seam.style.left = pct;
            seam.setAttribute('aria-label', t.splitAria(cut, blk.value - cut));
            seam.innerHTML = '<span class="sf-seam-pill">✂️</span>';
            seam.addEventListener('pointerdown', (e) => e.stopPropagation());
            seam.addEventListener('click', (e) => {
              e.stopPropagation();
              if (phase !== 'build') return;
              splitBenchBlock(blk, cut);
            });
            body.appendChild(seam);
          }
        }

        wrap.appendChild(body);
        blk.el = wrap;
        wireBenchBlockEvents(blk);
        benchLayerEl.appendChild(wrap);
      });

      layoutBenchBlocks();
    }

    /* ---- Core Mathematical Actions ---- */
    function makeBenchBlock(value) {
      const id = blockSeq;
      blockSeq += 1;
      return { id, value, el: null, x: 0, y: 0, w: 64, h: 64, visW: 48, visH: 48, unitPx: 48 };
    }

    function returnPlacedBlock(id) {
      const idx = placedBlocks.findIndex((b) => b.id === id);
      if (idx === -1) return;
      const [removed] = placedBlocks.splice(idx, 1);
      benchBlocks.push(makeBenchBlock(removed.value));

      /* Re-evaluate overhang if one was perched */
      if (overhang) {
        const rem = round.target - filledUnits();
        if (overhang.value <= rem) {
          const ovVal = overhang.value;
          overhang = null;
          benchBlocks.push(makeBenchBlock(ovVal));
        } else {
          overhang.keep = rem;
          overhang.extra = overhang.value - rem;
        }
      }

      sfxReturn();
      setLumiPose('waiting');
      layoutPlacedBlocks();
      renderBenchDom();
    }

    function returnOverhangToBench() {
      if (!overhang) return;
      const val = overhang.value;
      overhang = null;
      benchBlocks.push(makeBenchBlock(val));
      sfxReturn();
      setLumiPose('waiting');
      layoutPlacedBlocks();
      renderBenchDom();
    }

    function splitBenchBlock(blk, cutUnits) {
      if (phase !== 'build' || blk.value < 2) return false;
      const leftVal = Math.max(1, Math.min(blk.value - 1, cutUnits));
      const rightVal = blk.value - leftVal;
      const idx = benchBlocks.findIndex((b) => b.id === blk.id);
      if (idx === -1) return false;

      const cx = blk.x + (leftVal / blk.value) * blk.w;
      const cy = blk.y + blk.h * 0.5;

      benchBlocks.splice(idx, 1, makeBenchBlock(leftVal), makeBenchBlock(rightVal));
      sfxSplit();
      spawnSparks(cx, cy, 16, ['#fde047', '#67e8f9', '#ffffff']);
      spawnFloatNum(cx, cy - 26, `${leftVal} + ${rightVal}`);
      setLumiPose('pointing');
      if (window.EDVoice) {
        EDVoice.say([EDVoiceLines.num(leftVal), EDVoiceLines.num(rightVal)], lang);
      }
      renderBenchDom();
      return true;
    }

    function sliceOverhang() {
      if (phase !== 'build' || !overhang) return false;
      const { keep, extra, value } = overhang;
      const cutX = geom.gapX + (filledUnits() + keep) * geom.gapUnit;
      const cutY = geom.trackY + geom.gapUnit * 0.5;

      overhang = null;
      placedBlocks.push({ id: blockSeq++, value: keep });
      benchBlocks.push(makeBenchBlock(extra));

      sfxSplit();
      spawnSparks(cutX, cutY, 20, ['#fde047', '#67e8f9', '#ffffff']);
      spawnFloatNum(cutX, cutY - 28, `${value} → ${keep} + ${extra}`);

      layoutPlacedBlocks();
      renderBenchDom();
      checkBridgeAfterPlace(filledUnits());
      return true;
    }

    function fuseBenchBlocks(a, b) {
      if (phase !== 'build') return false;
      const sum = a.value + b.value;
      if (sum > 10) return false;

      const cx = (a.x + a.w * 0.5 + b.x + b.w * 0.5) * 0.5;
      const cy = (a.y + a.h * 0.5 + b.y + b.h * 0.5) * 0.5;
      benchBlocks = benchBlocks.filter((x) => x.id !== a.id && x.id !== b.id);
      benchBlocks.push(makeBenchBlock(sum));

      sfxFuse(sum);
      spawnSparks(cx, cy, 18, ['#fde047', '#67e8f9', '#ffffff']);
      spawnFloatNum(cx, cy - 24, `${a.value} + ${b.value} = ${sum}`);
      setLumiPose('pointing');
      if (window.EDVoice) EDVoice.say(EDVoiceLines.num(sum), lang);

      renderBenchDom();
      return true;
    }

    function placeBlockInGap(blk) {
      if (phase !== 'build') return false;
      const idx = benchBlocks.findIndex((b) => b.id === blk.id);
      if (idx === -1) return false;

      /* If an old overhang sits on the gap, return it cleanly first */
      if (overhang) {
        benchBlocks.push(makeBenchBlock(overhang.value));
        overhang = null;
      }

      const filled = filledUnits();
      const rem = round.target - filled;
      if (rem <= 0) return false;

      if (blk.value <= rem) {
        benchBlocks.splice(idx, 1);
        placedBlocks.push({ id: blk.id, value: blk.value });
        const nowFilled = filledUnits();

        const cx = geom.gapX + (filled + blk.value * 0.5) * geom.gapUnit;
        const cy = geom.trackY + geom.gapUnit * 0.5;
        sfxPlace(nowFilled);
        spawnSparks(cx, cy, 12, ['#fde047', '#ffffff']);
        spawnFloatNum(cx, geom.trackY - 22, `${nowFilled}`);

        layoutPlacedBlocks();
        renderBenchDom();
        checkBridgeAfterPlace(nowFilled);
        return true;
      }

      /* Block is TOO LONG for the remaining gap! */
      if (round.allowSplit) {
        /* Split round: perch the oversized block cleanly on the gap and pulse the big ✂️ handle! */
        benchBlocks.splice(idx, 1);
        overhang = { id: blk.id, value: blk.value, keep: rem, extra: blk.value - rem };
        sfxGentleOops();
        setLumiPose('hmm');
        layoutPlacedBlocks();
        renderBenchDom();
        return true;
      }

      /* Join / Make Ten round: gentle too-long reaction — star rolls out, stops gently & rolls back,
         Lumi shows "hmm", and the oversized block bounces softly back to the workbench (no buzzer!) */
      setLumiPose('hmm');
      sfxGentleOops();
      if (blk.el) {
        blk.el.classList.remove('is-wobble');
        void blk.el.offsetWidth;
        blk.el.classList.add('is-wobble');
      }
      startBounceTest(filled > 0 ? filled : 0.4, true);
      layoutBenchBlocks();
      return false;
    }

    function checkBridgeAfterPlace(nowFilled) {
      if (nowFilled === round.target) {
        startWinRoll();
      } else {
        setLumiPose('pointing');
        if (window.EDVoice) EDVoice.say(EDVoiceLines.num(nowFilled), lang);
      }
    }

    /* ---- Star Orb Rolling Animations (Victory Roll + Gentle Too-Short/Too-Long Rollback) ---- */
    function startBounceTest(filledCount, speakOops = false) {
      if (phase !== 'build') return;
      phase = 'testing';
      setLumiPose('hmm');
      sfxGentleOops();
      if (speakOops && window.EDVoice) EDVoice.say('sf-try-again', lang);

      const edgeX = geom.gapX + Math.max(0.25, filledCount) * geom.gapUnit - geom.orbSize * 0.15;
      orbAnim.mode = 'bounce';
      orbAnim.t = 0;
      orbAnim.startX = geom.orbHomeX;
      orbAnim.stopX = Math.max(geom.orbHomeX + 36, Math.min(geom.gapX + geom.gapW - 10, edgeX));
      orbAnim.lastStep = -1;
    }

    function startWinRoll() {
      phase = 'rolling';
      stageEl.classList.add('is-solved');
      setLumiPose('pointing');
      overhangCutBtn.hidden = true;
      /* Disable seam buttons while rolling */
      benchLayerEl.querySelectorAll('.sf-seam-btn').forEach((s) => { s.hidden = true; });

      orbAnim.mode = 'win';
      orbAnim.t = 0;
      orbAnim.startX = geom.orbHomeX;
      orbAnim.endX = geom.lumiX - geom.lumiW * 0.34;
      orbAnim.lastStep = -1;
      spawnSparks(geom.gapX + geom.gapW * 0.5, geom.trackY + geom.gapUnit * 0.5, 18, ['#fde047', '#ffffff', '#67e8f9']);
    }

    function finishRoundCelebration() {
      phase = 'celebrate';
      setLumiPose('cheering');
      sfxCelebrate();
      spawnSparks(geom.lumiX, geom.trackY - geom.lumiH * 0.55, 24, ['#fde047', '#fb7185', '#67e8f9', '#ffffff']);
      updateHud(roundIdx + 1);

      tm.later(() => {
        if (window.EDKit) EDKit.praise(lang);
      }, 220);

      tm.later(() => {
        if (roundIdx + 1 < rounds.length) {
          startRound(roundIdx + 1);
        } else {
          phase = 'end';
          endOverlay.hidden = false;
          EDKit.end(endOverlay, ctx, lang, t.done);
          if (SETS[SETS.length - 1].mode === mode) {
            const againBtn = endOverlay.querySelector('[data-again]');
            if (againBtn) againBtn.textContent = t.playAgain;
          }
        }
      }, 1750);
    }

    /* ---- Pointer Drag + Tap + Vertical Split-Swipe on Workbench Blocks ---- */
    function findFuseCandidate(dragBlk, cx, cy) {
      let best = null;
      let bestDist = Infinity;
      for (const other of benchBlocks) {
        if (other.id === dragBlk.id) continue;
        if (other.value + dragBlk.value > 10) continue;
        const ox = other.x + other.w * 0.5;
        const oy = other.y + other.h * 0.5;
        const dx = Math.abs(cx - ox);
        const dy = Math.abs(cy - oy);
        if (dx < (other.w + dragBlk.w) * 0.44 && dy < (other.h + dragBlk.h) * 0.58) {
          const d = Math.hypot(cx - ox, cy - oy);
          if (d < bestDist) { bestDist = d; best = other; }
        }
      }
      return best;
    }

    function clearDragVisuals() {
      benchBlocks.forEach((b) => b.el && b.el.classList.remove('is-fuse-target'));
      gapWrapEl.querySelectorAll('.sf-gap-slot').forEach((s) => s.classList.remove('is-preview'));
    }

    function wireBenchBlockEvents(blk) {
      const el = blk.el;

      el.addEventListener('pointerdown', (e) => {
        if (phase !== 'build' || e.button > 0 || dragState) return;
        if (e.target.closest('.sf-seam-btn')) return;
        if (window.EDSound) EDSound.wake();

        const sRect = stageEl.getBoundingClientRect();
        const px = e.clientX - sRect.left;
        const py = e.clientY - sRect.top;

        dragState = {
          pointerId: e.pointerId,
          block: blk,
          el,
          startX: px,
          startY: py,
          offsetX: px - blk.x,
          offsetY: py - blk.y,
          moved: false,
          fuseTarget: null,
        };
        try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      });

      el.addEventListener('pointermove', (e) => {
        if (!dragState || e.pointerId !== dragState.pointerId || dragState.block.id !== blk.id) return;
        const sRect = stageEl.getBoundingClientRect();
        const px = e.clientX - sRect.left;
        const py = e.clientY - sRect.top;

        if (!dragState.moved) {
          if (Math.hypot(px - dragState.startX, py - dragState.startY) < 9) return;
          dragState.moved = true;
          el.classList.add('is-dragging');
          sfxPickup();
          setLumiPose('pointing');
        }

        const nx = px - dragState.offsetX;
        const ny = py - dragState.offsetY;
        el.style.left = `${nx}px`;
        el.style.top = `${ny}px`;

        const cx = nx + blk.w * 0.5;
        const cy = ny + blk.h * 0.5;

        clearDragVisuals();
        const overGap = cy < geom.trackY + geom.gapUnit + 64 && cy > geom.trackY - 72
          && cx > geom.gapX - 48 && cx < geom.gapX + geom.gapW + 48;

        if (overGap) {
          dragState.fuseTarget = null;
          const filled = filledUnits();
          const slots = gapWrapEl.querySelectorAll('.sf-gap-slot');
          for (let i = filled; i < Math.min(round.target, filled + blk.value); i += 1) {
            if (slots[i]) slots[i].classList.add('is-preview');
          }
        } else {
          const cand = findFuseCandidate(blk, cx, cy);
          dragState.fuseTarget = cand;
          if (cand && cand.el) cand.el.classList.add('is-fuse-target');
        }
      });

      const finishPointer = (e, cancelled) => {
        if (!dragState || e.pointerId !== dragState.pointerId || dragState.block.id !== blk.id) return;
        const st = dragState;
        dragState = null;
        el.classList.remove('is-dragging');
        clearDragVisuals();

        if (cancelled || phase !== 'build') {
          layoutBenchBlocks();
          return;
        }

        if (!st.moved) {
          /* Simple tap on a block: send straight to the bridge! */
          placeBlockInGap(blk);
          return;
        }

        const sRect = stageEl.getBoundingClientRect();
        const cx = (e.clientX - sRect.left) - st.offsetX + blk.w * 0.5;
        const cy = (e.clientY - sRect.top) - st.offsetY + blk.h * 0.5;
        const overGap = cy < geom.trackY + geom.gapUnit + 64 && cy > geom.trackY - 72
          && cx > geom.gapX - 48 && cx < geom.gapX + geom.gapW + 48;

        if (overGap) {
          placeBlockInGap(blk);
        } else if (st.fuseTarget) {
          fuseBenchBlocks(blk, st.fuseTarget);
        } else {
          layoutBenchBlocks();
        }
      };

      el.addEventListener('pointerup', (e) => finishPointer(e, false));
      el.addEventListener('pointercancel', (e) => finishPointer(e, true));
      el.addEventListener('keydown', (e) => {
        if (phase !== 'build' || e.target !== el) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          placeBlockInGap(blk);
        }
      });
    }

    /* ---- HUD & Round Management ---- */
    function updateHud(doneCount) {
      dotsEl.innerHTML = '';
      for (let i = 0; i < rounds.length; i += 1) {
        const d = document.createElement('span');
        d.className = 'kit-dot' + (i < doneCount ? ' done' : '');
        dotsEl.appendChild(d);
      }
      askEl.textContent = round.kind === 'split'
        ? t.askSplit(round.target)
        : t.askBuild(round.target);
      tipEl.textContent = mode === 'ten'
        ? t.tipTen
        : (mode === 'split' ? t.tipSplit : (mode === 'all' ? t.tipAll : t.tipJoin));
    }

    function speakTask() {
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice || !round) return;
      EDVoice.say(round.voiceKey, lang).then((heard) => {
        if (!heard) sayBtn.classList.add('nudge');
      });
    }

    function resetCurrentRoundBlocks() {
      if (phase !== 'build') return;
      dragState = null;
      placedBlocks = [];
      overhang = null;
      benchBlocks = round.blocks.map(makeBenchBlock);
      setLumiPose('waiting');
      layoutPlacedBlocks();
      renderBenchDom();
    }

    function startRound(idx) {
      tm.clear();
      roundIdx = idx;
      round = rounds[idx];
      phase = 'build';
      dragState = null;
      placedBlocks = [];
      overhang = null;
      orbAnim.mode = 'idle';
      orbAnim.rot = 0;

      stageEl.classList.remove('is-solved');
      overhangCutBtn.hidden = true;
      setLumiPose('waiting');

      /* Build glowing bridge target slots for this round's target length */
      gapWrapEl.innerHTML = '';
      for (let i = 0; i < round.target; i += 1) {
        const slot = document.createElement('img');
        slot.className = 'sf-gap-slot';
        slot.src = ART.gapSlot;
        slot.alt = '';
        slot.draggable = false;
        gapWrapEl.appendChild(slot);
      }

      benchBlocks = round.blocks.map(makeBenchBlock);
      updateHud(roundIdx);
      applyStaticLayout();
      renderBenchDom();
      speakTask();
    }

    /* ---- Interactive Controls ---- */
    overhangCutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sliceOverhang();
    });

    orbBtn.addEventListener('click', () => {
      if (phase !== 'build') return;
      startBounceTest(filledUnits(), true);
    });

    lumiBtn.addEventListener('click', () => {
      if (phase === 'end') return;
      sfxLumiGiggle();
      const prev = lumiBtn.getAttribute('data-pose') || 'waiting';
      setLumiPose('cheering');
      spawnSparks(geom.lumiX, geom.trackY - geom.lumiH * 0.6, 12, ['#fb7185', '#fde047', '#67e8f9']);
      if (phase === 'build') {
        tm.later(() => {
          if (phase === 'build') setLumiPose(prev);
        }, 900);
      }
    });

    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      speakTask();
    });

    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetCurrentRoundBlocks();
      sfxReturn();
    });

    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = parentNoteEl.hidden;
      parentNoteEl.hidden = !open;
      infoBtn.setAttribute('aria-expanded', String(open));
    });

    /* ---- 60fps Animation Loop (Orb Roll & Gentle Bounce) ---- */
    function tick(now) {
      if (!lastFrameAt) lastFrameAt = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
      lastFrameAt = now;

      if (orbAnim.mode === 'win') {
        const dur = 1.25;
        orbAnim.t += dt;
        const p = Math.min(1, orbAnim.t / dur);
        /* Smooth ease-in-out roll across the bridge with a joyful tiny hop onto Lumi's ledge */
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const prevX = orbAnim.x;
        orbAnim.x = orbAnim.startX + (orbAnim.endX - orbAnim.startX) * ease;
        const dx = orbAnim.x - prevX;
        orbAnim.rot += (dx / Math.max(12, geom.orbSize * 0.5)) * (180 / Math.PI);

        const hopArc = p > 0.82 ? Math.sin(((p - 0.82) / 0.18) * Math.PI) * 26 : 0;
        orbAnim.y = geom.trackY - geom.orbSize * 0.44 - hopArc;

        /* Play ascending marimba chime & sparkle as orb crosses each bridge unit! */
        const unitIdx = Math.floor((orbAnim.x - geom.gapX) / Math.max(1, geom.gapUnit));
        if (unitIdx >= 0 && unitIdx < round.target && unitIdx > orbAnim.lastStep) {
          orbAnim.lastStep = unitIdx;
          sfxRollStep(unitIdx);
          spawnSparks(orbAnim.x, geom.trackY + 4, 6, ['#fde047', '#ffffff']);
        }

        orbBtn.style.left = `${orbAnim.x.toFixed(1)}px`;
        orbBtn.style.top = `${orbAnim.y.toFixed(1)}px`;
        orbImg.style.transform = `rotate(${orbAnim.rot.toFixed(1)}deg)`;

        if (p >= 1) {
          orbAnim.mode = 'idle';
          finishRoundCelebration();
        }
      } else if (orbAnim.mode === 'bounce') {
        /* Gentle roll out -> stop & curious wobble at gap edge -> roll smoothly back home */
        orbAnim.t += dt;
        const outDur = 0.42;
        const pauseDur = 0.32;
        const backDur = 0.46;
        const prevX = orbAnim.x;

        if (orbAnim.t < outDur) {
          const p = orbAnim.t / outDur;
          const ease = 1 - Math.pow(1 - p, 2);
          orbAnim.x = orbAnim.startX + (orbAnim.stopX - orbAnim.startX) * ease;
          orbAnim.y = geom.trackY - geom.orbSize * 0.44;
        } else if (orbAnim.t < outDur + pauseDur) {
          const wp = (orbAnim.t - outDur) / pauseDur;
          orbAnim.x = orbAnim.stopX + Math.sin(wp * Math.PI * 3) * 4;
          orbAnim.y = geom.trackY - geom.orbSize * 0.44 - Math.abs(Math.sin(wp * Math.PI * 2)) * 5;
        } else if (orbAnim.t < outDur + pauseDur + backDur) {
          const p = (orbAnim.t - outDur - pauseDur) / backDur;
          const ease = p * p * (3 - 2 * p);
          orbAnim.x = orbAnim.stopX + (orbAnim.startX - orbAnim.stopX) * ease;
          orbAnim.y = geom.trackY - geom.orbSize * 0.44;
        } else {
          orbAnim.mode = 'idle';
          orbAnim.x = geom.orbHomeX;
          orbAnim.y = geom.trackY - geom.orbSize * 0.44;
          orbAnim.rot = 0;
          phase = 'build';
          tm.later(() => {
            if (phase === 'build' && !overhang) setLumiPose('waiting');
          }, 550);
        }

        const dx = orbAnim.x - prevX;
        orbAnim.rot += (dx / Math.max(12, geom.orbSize * 0.5)) * (180 / Math.PI);
        orbBtn.style.left = `${orbAnim.x.toFixed(1)}px`;
        orbBtn.style.top = `${orbAnim.y.toFixed(1)}px`;
        orbImg.style.transform = `rotate(${orbAnim.rot.toFixed(1)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => applyStaticLayout();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageEl);
    window.addEventListener('resize', onResize);

    startRound(0);
    rafId = requestAnimationFrame(tick);

    /* Read-only debug hook for automated verification */
    stageEl._sfDebug = {
      getState: () => ({
        mode,
        roundIdx,
        totalRounds: rounds.length,
        phase,
        target: round.target,
        kind: round.kind,
        allowSplit: round.allowSplit,
        filled: filledUnits(),
        overhang: overhang ? { ...overhang } : null,
        placed: placedBlocks.map((b) => ({ id: b.id, value: b.value })),
        bench: benchBlocks.map((b) => ({ id: b.id, value: b.value, x: b.x, y: b.y, w: b.w, h: b.h })),
        geom: { ...geom },
      }),
    };

    cleanupFn = () => {
      cancelAnimationFrame(rafId);
      tm.clear();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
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

  EDGames.register('star-factory', { sets: SETS, mount, unmount });
})();
