/* מעבדת החשמל והמכונות / Circuit Lab
   Full-screen 3D sculpted polymer-clay & honey-walnut workbench game (ages 4–8).

   Matches docs/briefs/circuit-lab.md and docs/GAME-STANDARD.md:
   - Clean 2560x1429 cozy workshop background (assets/worlds/circuit-lab/bg.jpg)
     with a completely bare wooden workbench — no battery, wires, switches,
     machines, or character painted in
   - Transparent 2x cut-outs in one sculpted clay-diorama style:
     Little Inventor (waiting, pointing, cheering, hmm), countable 1/2/3-cell
     battery trays, big friendly lever switches (open/closed), light bulb
     (off/on), wind fan (still/spinning), water tray & sailboat, magnet crane
     (off/holding box) & wooden cargo box
   - Zero volts, zero meters, zero switch codes, zero adult jargon
   - 4 simple steps x 4 randomized rounds (Light, Fan, Switches, Whole Workshop),
     one pure idea per round, exact spoken task in plain Hebrew & English
   - Full-screen responsive layout for 360/390/430 upright phones, sideways
     phones (844x390, 800x310), tablets, laptops, and wide screens with >=64px
     touch & mouse targets (drag OR tap wires, flip switches, count batteries) */

(function () {
  const ART = {
    bg: 'assets/worlds/circuit-lab/bg.jpg',
    invWaiting: 'assets/worlds/circuit-lab/inventor-waiting.png',
    invPointing: 'assets/worlds/circuit-lab/inventor-pointing.png',
    invCheering: 'assets/worlds/circuit-lab/inventor-cheering.png',
    invHmm: 'assets/worlds/circuit-lab/inventor-hmm.png',
    bat1: 'assets/worlds/circuit-lab/battery-1.png',
    bat2: 'assets/worlds/circuit-lab/battery-2.png',
    bat3: 'assets/worlds/circuit-lab/battery-3.png',
    swOpen: 'assets/worlds/circuit-lab/switch-open.png',
    swClosed: 'assets/worlds/circuit-lab/switch-closed.png',
    bulbOff: 'assets/worlds/circuit-lab/bulb-off.png',
    bulbOn: 'assets/worlds/circuit-lab/bulb-on.png',
    fanStill: 'assets/worlds/circuit-lab/fan-still.png',
    fanSpin: 'assets/worlds/circuit-lab/fan-spin.png',
    waterTray: 'assets/worlds/circuit-lab/water-tray.png',
    boat: 'assets/worlds/circuit-lab/boat.png',
    craneOff: 'assets/worlds/circuit-lab/crane-off.png',
    craneHold: 'assets/worlds/circuit-lab/crane-hold.png',
    box: 'assets/worlds/circuit-lab/box.png',
    bat(n) {
      if (n <= 1) return this.bat1;
      if (n === 2) return this.bat2;
      return this.bat3;
    },
  };

  const SETS = [
    { id: 'light',    emoji: '💡', label: { he: 'נורה',      en: 'Light'    }, mode: 'light'    },
    { id: 'fan',      emoji: '⛵', label: { he: 'מאוורר',    en: 'Fan'      }, mode: 'fan'      },
    { id: 'switches', emoji: '🔀', label: { he: 'מפסקים',    en: 'Switches' }, mode: 'switches' },
    { id: 'workshop', emoji: '⚡', label: { he: 'כל הסדנה',  en: 'All'      }, mode: 'workshop' },
  ];

  const TEXT = {
    he: {
      tasks: {
        'cl-light-bulb': 'הדליקו את הנורה! חברו את החוט וסגרו את המפסק.',
        'cl-blow-boat': 'הפעילו את המאוורר כדי שהסירה תשוט!',
        'cl-lift-box': 'הפעילו את המגנט כדי להרים את הקופסה!',
        'cl-only-bulb': 'הדליקו רק את הנורה!',
        'cl-only-fan': 'הפעילו רק את המאוורר והסירה!',
        'cl-only-crane': 'הפעילו רק את המנוף עם המגנט!',
        'cl-cells-2-bulb': 'שימו שתי סוללות כדי להדליק את הנורה חזק!',
        'cl-cells-3-bulb': 'שימו שלוש סוללות כדי שהנורה תאיר באור גדול!',
        'cl-cells-2-fan': 'שימו שתי סוללות כדי שהמאוורר ישיט את הסירה!',
        'cl-cells-3-crane': 'הקופסה כבדה! שימו שלוש סוללות כדי להרים אותה!',
      },
      tips: {
        light: 'גררו או לחצו על קצה החוט כדי לחבר אותו, ולחצו על המפסק האדום כדי לסגור את המעגל ולהדליק את הנורה.',
        fan: 'חברו את החוט וסגרו את המפסק כדי שהמאוורר יסתובב וישיט את הסירה אל הדגל.',
        switches: 'סגרו רק את המפסק שמחובר למכונה שביקשנו. אם מכונה אחרת נדלקה, לחצו שוב כדי לכבות אותה.',
        workshop: 'בכל סיבוב משימה אחת בסדנה: לחבר חוט, לבחור מפסק, או לשים 2 או 3 סוללות בסלסילה.',
      },
      infoLabel: 'הוראות להורים',
      hearAgain: 'לשמוע שוב',
      resetLabel: 'החזרה להתחלה',
      done: 'כל הכבוד! כל המכונות בסדנה עובדות!',
      playAgain: 'שוב',
      switchOpenAria: 'סגירת המפסק',
      switchClosedAria: 'פתיחת המפסק',
      wireAria: 'חיבור החוט',
      batteryAria: (n) => `סוללות במתקן: ${n}. לחצו כדי להוסיף סוללה`,
      inventorAria: 'הממציאה של הסדנה',
      machineAria: { bulb: 'נורה', fan: 'מאוורר וסירה', crane: 'מנוף עם מגנט' },
    },
    en: {
      tasks: {
        'cl-light-bulb': 'Make the bulb light up! Join the wire and close the switch.',
        'cl-blow-boat': 'Turn on the fan to blow the boat across!',
        'cl-lift-box': 'Turn on the magnet to lift the box!',
        'cl-only-bulb': 'Turn on only the bulb!',
        'cl-only-fan': 'Turn on only the fan and boat!',
        'cl-only-crane': 'Turn on only the magnet crane!',
        'cl-cells-2-bulb': 'Put in two batteries to make the bulb glow bright!',
        'cl-cells-3-bulb': 'Put in three batteries to make the bulb shine super bright!',
        'cl-cells-2-fan': 'Put in two batteries so the fan blows the boat across!',
        'cl-cells-3-crane': 'The box is heavy! Put in three batteries to lift it!',
      },
      tips: {
        light: 'Drag or tap the loose wire end to connect it, then press the red switch to light up the bulb.',
        fan: 'Join the wire and close the switch so the fan spins and blows the sailboat to the flag.',
        switches: 'Close only the switch connected to the machine asked for. Tap any switch again to open it.',
        workshop: 'One workshop puzzle each round: join a wire, pick the right switch, or put in 2 or 3 batteries.',
      },
      infoLabel: 'Parent note',
      hearAgain: 'Hear again',
      resetLabel: 'Reset bench',
      done: 'Well done! The whole workshop is humming!',
      playAgain: 'Play again',
      switchOpenAria: 'Close switch',
      switchClosedAria: 'Open switch',
      wireAria: 'Connect wire',
      batteryAria: (n) => `Batteries in tray: ${n}. Tap to add a battery`,
      inventorAria: 'The workshop inventor',
      machineAria: { bulb: 'Light bulb', fan: 'Wind fan and boat', crane: 'Magnet crane' },
    },
  };

  const ROUNDS_PER_STEP = 4;
  const BRANCH_COLORS = [
    { stroke: '#d93829', hi: '#ff9688' }, // warm clay red
    { stroke: '#2563eb', hi: '#7dd3fc' }, // bright sky blue
    { stroke: '#d97706', hi: '#fde047' }, // golden amber
  ];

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

  /* ---- Round Generators (one pure idea per round, randomized every round) ---- */
  function makeLoopRound(machine, gapSlot, startClosed = false) {
    const voiceByMachine = {
      bulb: 'cl-light-bulb',
      fan: 'cl-blow-boat',
      crane: 'cl-lift-box',
    };
    return {
      kind: 'loop',
      machine,
      machines: [machine],
      targetMachine: machine,
      gapSlot, // 0 = battery->switch, 1 = switch->machine, 2 = machine->battery
      startClosed,
      startCells: machine === 'bulb' ? 1 : 2,
      needCells: machine === 'bulb' ? 1 : 2,
      voiceKey: voiceByMachine[machine],
    };
  }

  function makeSwitchRound(count, forceTarget) {
    const all = shuffle(['bulb', 'fan', 'crane']);
    let machines = all.slice(0, count);
    if (forceTarget && !machines.includes(forceTarget)) {
      machines[0] = forceTarget;
      machines = shuffle(machines);
    }
    const targetMachine = forceTarget || pick(machines);
    const voiceByTarget = {
      bulb: 'cl-only-bulb',
      fan: 'cl-only-fan',
      crane: 'cl-only-crane',
    };
    return {
      kind: 'switches',
      machine: targetMachine,
      machines,
      targetMachine,
      gapSlot: -1, // wires already complete; pure switch choice
      startClosed: false,
      startCells: 2,
      needCells: 2,
      voiceKey: voiceByTarget[targetMachine],
    };
  }

  function makeCellsRound(spec) {
    return {
      kind: 'cells',
      machine: spec.machine,
      machines: [spec.machine],
      targetMachine: spec.machine,
      gapSlot: -1, // wires & switch already closed; pure countable 1/2/3 battery cells
      startClosed: true,
      startCells: 1,
      needCells: spec.need,
      voiceKey: spec.voiceKey,
    };
  }

  function buildRounds(mode) {
    if (mode === 'light') {
      /* Step 1: Light — 4 rounds with randomized wire gap positions (0, 1, 2) */
      const gaps = shuffle([0, 1, 2]);
      gaps.push(pick([0, 1, 2]));
      return gaps.map((g) => makeLoopRound('bulb', g, false));
    }
    if (mode === 'fan') {
      /* Step 2: Fan & Boat — 4 rounds with randomized wire gap positions */
      const gaps = shuffle([0, 1, 2]);
      gaps.push(pick([0, 1, 2]));
      return gaps.map((g) => makeLoopRound('fan', g, false));
    }
    if (mode === 'switches') {
      /* Step 3: Switches — rounds 1-2 have 2 branches, rounds 3-4 have 3 branches;
         every machine gets asked for, and positions are shuffled every round! */
      const targets = shuffle(['bulb', 'fan', 'crane']);
      targets.push(pick(['bulb', 'fan', 'crane']));
      return [
        makeSwitchRound(2, targets[0]),
        makeSwitchRound(2, targets[1]),
        makeSwitchRound(3, targets[2]),
        makeSwitchRound(3, targets[3]),
      ];
    }
    /* Step 4: Whole Workshop — 4 randomized rounds, ONE pure idea per round:
       crane loop, countable 2/3 battery cells, switch choice, and bulb/fan loop */
    const cellSpecs = [
      { machine: 'crane', need: 3, voiceKey: 'cl-cells-3-crane' },
      { machine: 'bulb',  need: 2, voiceKey: 'cl-cells-2-bulb' },
      { machine: 'fan',   need: 2, voiceKey: 'cl-cells-2-fan' },
      { machine: 'bulb',  need: 3, voiceKey: 'cl-cells-3-bulb' },
    ];
    const loopOther = Math.random() < 0.5 ? 'bulb' : 'fan';
    const rounds = [
      makeLoopRound('crane', pick([0, 1, 2]), false),
      makeCellsRound(pick(cellSpecs)),
      makeSwitchRound(3, pick(['bulb', 'fan', 'crane'])),
      makeLoopRound(loopOther, pick([0, 1, 2]), false),
    ];
    return shuffle(rounds);
  }

  /* ---- Gentle Tactile WebAudio Feedback (respects EDSound.quiet(), zero buzzers) ---- */
  function playNote(freq, opts) {
    if (typeof EDSound === 'undefined' || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note(freq, opts);
  }
  function sfxSwitch(closed) {
    if (closed) {
      playNote(320, { seconds: 0.07, wave: 'triangle', gain: 0.16 });
      playNote(520, { seconds: 0.11, wave: 'sine', gain: 0.15, delay: 0.04 });
      playNote(660, { seconds: 0.12, wave: 'sine', gain: 0.11, delay: 0.08 });
    } else {
      playNote(460, { seconds: 0.07, wave: 'triangle', gain: 0.14 });
      playNote(300, { seconds: 0.10, wave: 'sine', gain: 0.12, delay: 0.04 });
    }
  }
  function sfxWirePickup() {
    playNote([360, 480], { seconds: 0.08, wave: 'sine', gain: 0.12 });
  }
  function sfxWireSnap() {
    playNote(440, { seconds: 0.09, wave: 'triangle', gain: 0.16 });
    playNote(659.25, { seconds: 0.14, wave: 'sine', gain: 0.16, delay: 0.05 });
  }
  function sfxBatteryCell(n) {
    const notes = [330, 440, 587.33];
    playNote(notes[Math.max(0, Math.min(2, n - 1))], { seconds: 0.16, wave: 'triangle', gain: 0.17 });
  }
  function sfxGapSpark() {
    /* Soft curious wooden marimba dip — gentle, never harsh */
    playNote(392, { seconds: 0.13, wave: 'sine', gain: 0.12 });
    playNote(330, { seconds: 0.18, wave: 'sine', gain: 0.11, delay: 0.10 });
  }
  function sfxFanWhoosh() {
    playNote([260, 390, 520], { seconds: 0.34, wave: 'sine', gain: 0.13 });
  }
  function sfxMagnetLift() {
    playNote([280, 420, 630], { seconds: 0.32, wave: 'triangle', gain: 0.15 });
  }
  function sfxCelebrate() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playNote(f, { seconds: 0.25, wave: 'sine', gain: 0.15, delay: i * 0.08 });
    });
  }
  function sfxInventorGiggle() {
    if (typeof EDSound === 'undefined' || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note(EDSound.wobble(640, 120, 3), { seconds: 0.22, wave: 'sine', gain: 0.14 });
  }

  const CSS = `
    .cl-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #24140a;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: Fredoka, Heebo, system-ui, sans-serif;
    }

    .cl-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 46%;
      display: block;
      pointer-events: none;
      z-index: 0;
    }
    .cl-stage.is-portrait .cl-bg {
      object-position: center 40%;
    }

    /* Warm room light wash when the bulb glows (effect only) */
    .cl-room-glow {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
      opacity: 0;
      transition: opacity 0.45s ease;
    }
    .cl-stage.is-bulb-lit .cl-room-glow {
      opacity: 1;
    }

    /* Thick soft coloured wires, glowing drag plugs, wind ribbons & water ripples (effects only) */
    .cl-wire-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4;
      overflow: visible;
    }

    /* Soft grounded contact shadows beneath every clay prop */
    .cl-prop-shadow {
      position: absolute;
      left: 50%;
      bottom: 2%;
      width: 78%;
      height: 15%;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(22, 10, 3, 0.62) 0%, transparent 74%);
      pointer-events: none;
    }

    /* Little Inventor character (4 preloaded PNG poses, zero-flash swap) */
    .cl-inv-btn {
      position: absolute;
      z-index: 5;
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      transform: translate(-50%, -100%);
      transform-origin: 50% 100%;
    }
    .cl-inv-btn img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
      opacity: 0;
    }
    .cl-inv-btn[data-pose="waiting"] .pose-waiting,
    .cl-inv-btn[data-pose="pointing"] .pose-pointing,
    .cl-inv-btn[data-pose="cheering"] .pose-cheering,
    .cl-inv-btn[data-pose="hmm"] .pose-hmm {
      opacity: 1;
    }
    .cl-inv-btn[data-pose="waiting"] .pose-waiting {
      animation: cl-breathe 2.6s ease-in-out infinite;
    }
    .cl-inv-btn[data-pose="cheering"] .pose-cheering {
      animation: cl-hop 0.58s ease-in-out infinite;
    }
    @keyframes cl-breathe {
      0%, 100% { transform: translateY(0) scaleY(1); }
      50% { transform: translateY(-2px) scaleY(1.02); }
    }
    @keyframes cl-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      45% { transform: translateY(-10px) scale(1.03, 0.97); }
    }

    /* Workbench props layer */
    .cl-props-layer {
      position: absolute;
      inset: 0;
      z-index: 6;
      pointer-events: none;
    }

    .cl-prop {
      position: absolute;
      transform: translate(-50%, -100%);
      pointer-events: none;
    }
    button.cl-prop,
    .cl-prop.is-interactive {
      appearance: none;
      -webkit-appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      pointer-events: auto;
      cursor: pointer;
      touch-action: manipulation;
      min-width: 64px;
      min-height: 64px;
    }
    .cl-prop.is-interactive {
      transition: transform 0.14s ease;
    }
    .cl-prop.is-interactive:active {
      transform: translate(-50%, -98%) scale(0.96);
    }
    .cl-prop img.cl-state-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      pointer-events: none;
      opacity: 0;
    }
    .cl-prop img.cl-state-img.is-active {
      opacity: 1;
    }

    /* Bulb radial warm glow behind bulb-on.png */
    .cl-bulb-aura {
      position: absolute;
      left: 50%;
      top: 34%;
      width: 190%;
      height: 130%;
      transform: translate(-50%, -50%) scale(0.8);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 236, 138, 0.88) 0%, rgba(255, 192, 62, 0.34) 48%, transparent 74%);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.32s ease, transform 0.35s ease;
    }
    .cl-bulb-wrap.is-dim .cl-bulb-aura {
      opacity: 0.36;
      transform: translate(-50%, -50%) scale(0.75);
    }
    .cl-bulb-wrap.is-on .cl-bulb-aura {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1.08);
    }

    /* Fan gentle vibration while spinning */
    .cl-fan-wrap.is-on img.cl-state-img.is-active {
      animation: cl-fan-hum 0.14s linear infinite;
    }
    @keyframes cl-fan-hum {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(1px, -0.8px); }
    }

    /* Water tray & sailing clay boat */
    .cl-boat-img {
      position: absolute;
      object-fit: contain;
      pointer-events: none;
      transform: translate(-50%, -86%);
      filter: drop-shadow(0 5px 4px rgba(10, 48, 56, 0.45));
      will-change: left, top, transform;
    }
    .cl-water-ripple {
      position: absolute;
      border-radius: 50%;
      border: 2px solid rgba(224, 252, 255, 0.72);
      transform: translate(-50%, -50%) scale(0.4);
      pointer-events: none;
      animation: cl-ripple 0.9s ease-out forwards;
    }
    @keyframes cl-ripple {
      0% { opacity: 0.85; transform: translate(-50%, -50%) scale(0.35); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
    }

    /* Standalone wooden box sitting beneath the magnet crane when off */
    .cl-crane-box {
      position: absolute;
      object-fit: contain;
      pointer-events: none;
      transform: translate(-50%, -100%);
      filter: drop-shadow(0 5px 5px rgba(20, 10, 3, 0.55));
      transition: top 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.12s ease;
    }
    .cl-crane-box.is-hidden {
      opacity: 0;
    }
    .cl-crane-box.is-wiggle {
      animation: cl-box-wiggle 0.45s ease;
    }
    @keyframes cl-box-wiggle {
      25% { transform: translate(-50%, -106%) rotate(-3deg); }
      60% { transform: translate(-50%, -104%) rotate(3deg); }
    }

    /* Countable battery dots badge (only shown during battery-cell counting rounds) */
    .cl-bat-dots {
      position: absolute;
      left: 50%;
      bottom: -14px;
      transform: translateX(-50%);
      display: flex;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 99px;
      background: rgba(20, 11, 5, 0.86);
      border: 1.5px solid rgba(246, 196, 83, 0.75);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .cl-bat-dots[hidden] { display: none; }
    .cl-bat-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.22);
      border: 1px solid rgba(255, 255, 255, 0.35);
    }
    .cl-bat-dot.is-filled {
      background: #38bdf8;
      border-color: #fde047;
      box-shadow: 0 0 8px rgba(56, 189, 248, 0.85);
    }

    /* Gentle wobble on wrong switch or gentle hint (never red) */
    .cl-wobble {
      animation: cl-wobble 0.44s ease;
    }
    @keyframes cl-wobble {
      20% { transform: translate(-54%, -100%) rotate(-3deg); }
      55% { transform: translate(-46%, -100%) rotate(3deg); }
      80% { transform: translate(-52%, -100%) rotate(-1.5deg); }
    }

    /* Draggable / tappable loose wire plug & matching open socket (>=68px touch target!) */
    .cl-wire-hit {
      position: absolute;
      z-index: 12;
      width: 72px;
      height: 72px;
      transform: translate(-50%, -50%);
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: grab;
      touch-action: none;
      display: grid;
      place-items: center;
    }
    .cl-wire-hit[hidden] { display: none; }
    .cl-wire-hit.is-dragging { cursor: grabbing; z-index: 25; }
    .cl-plug-knob {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #fff4b8, #f59e0b 65%, #9a5b04 100%);
      border: 3px solid #fffbeb;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.52), 0 0 18px rgba(253, 224, 71, 0.85);
      pointer-events: none;
      animation: cl-plug-pulse 1.25s ease-in-out infinite;
    }
    .cl-wire-hit.is-dragging .cl-plug-knob {
      transform: scale(1.22);
      animation: none;
    }
    @keyframes cl-plug-pulse {
      0%, 100% { transform: scale(1); box-shadow: 0 4px 10px rgba(0, 0, 0, 0.52), 0 0 12px rgba(253, 224, 71, 0.72); }
      50% { transform: scale(1.13); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.52), 0 0 24px 4px rgba(253, 224, 71, 0.96); }
    }

    .cl-target-ring {
      position: absolute;
      z-index: 11;
      width: 68px;
      height: 68px;
      transform: translate(-50%, -50%);
      appearance: none;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .cl-target-ring[hidden] { display: none; }
    .cl-target-dot {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 3px dashed #fde047;
      background: rgba(253, 224, 71, 0.22);
      box-shadow: 0 0 14px rgba(253, 224, 71, 0.55);
      pointer-events: none;
      transition: transform 0.14s ease, background 0.14s ease;
    }
    .cl-target-ring.is-hover .cl-target-dot {
      transform: scale(1.28);
      background: rgba(253, 224, 71, 0.55);
      border-style: solid;
    }

    /* Spark & particle effects layer */
    .cl-fx-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 15;
      overflow: hidden;
    }
    .cl-spark {
      position: absolute;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      animation: cl-spark-fly 0.85s ease-out forwards;
    }
    @keyframes cl-spark-fly {
      0% { transform: translate(-50%, -50%) scale(0.45); opacity: 1; }
      100% { transform: translate(calc(-50% + var(--sx)), calc(-50% + var(--sy))) scale(1.15); opacity: 0; }
    }

    /* Minimal floating HUD (speaker, dots, reset, parent ? note) */
    .cl-hud-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      z-index: 18;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
    }
    .cl-hud-left {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .cl-say-btn {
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
    .cl-say-btn:active { transform: translateY(2px); box-shadow: 0 2px 0 #8a4c04; }
    .cl-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .cl-dots-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 8px 12px;
      border-radius: 99px;
      background: rgba(24, 13, 6, 0.78);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(246, 196, 83, 0.36);
    }
    .cl-dots-pill .kit-dots { gap: 7px; }
    .cl-dots-pill .kit-dot { width: 11px; height: 11px; background: rgba(255, 255, 255, 0.26); }
    .cl-dots-pill .kit-dot.done { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.78); }

    .cl-hud-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      pointer-events: auto;
    }
    .cl-hud-right-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .cl-icon-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 196, 83, 0.44);
      background: rgba(24, 13, 6, 0.82);
      backdrop-filter: blur(6px);
      color: #fef3c7;
      font: 700 18px Fredoka, sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .cl-icon-btn:active { transform: scale(0.94); }

    .cl-parent-note {
      max-width: min(320px, 76vw);
      padding: 10px 14px;
      border-radius: 16px;
      background: rgba(24, 13, 6, 0.94);
      backdrop-filter: blur(8px);
      border: 1.5px solid rgba(246, 196, 83, 0.52);
      color: #fef9e7;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52);
      text-align: start;
    }
    .cl-parent-note[hidden] { display: none; }
    .cl-parent-note h2 { margin: 0 0 4px; font-size: 1rem; color: #fde68a; }
    .cl-parent-note p { margin: 0; font-size: 0.85rem; color: #e8d5bc; line-height: 1.38; }

    /* End-of-Step Overlay */
    .cl-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(18, 10, 4, 0.82);
      backdrop-filter: blur(8px);
      z-index: 30;
      padding: 20px;
      direction: rtl;
    }
    .cl-end-overlay[dir="ltr"] { direction: ltr; }
    .cl-end-overlay[hidden] { display: none; }
    .cl-end-overlay .kit-end {
      background: rgba(34, 20, 10, 0.96);
      border: 2px solid rgba(246, 196, 83, 0.65);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fef9e7;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
      max-width: 400px;
      width: 100%;
    }
    .cl-end-overlay .kit-end p { color: #e8d5bc; }
    .cl-end-overlay .btn--ghost {
      color: #fef9e7;
      background: rgba(255, 255, 255, 0.09);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    @media (max-height: 430px) {
      .cl-hud-top { top: 6px; left: 8px; right: 8px; }
      .cl-say-btn { width: 48px; height: 48px; font-size: 22px; }
      .cl-icon-btn { width: 48px; height: 48px; font-size: 18px; }
      .cl-end-overlay { padding: 10px; }
      .cl-end-overlay .kit-end { padding: 14px 18px; }
      .cl-end-overlay .kit-stars { font-size: 32px; }
      .cl-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 4px 0; }
      .cl-end-overlay .kit-end p { margin: 0 0 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .cl-inv-btn img, .cl-plug-knob, .cl-spark, .cl-fan-wrap.is-on img, .cl-water-ripple { animation: none !important; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('cl-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'light';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      EDVoice.warm([
        'cl-light-bulb', 'cl-blow-boat', 'cl-lift-box',
        'cl-only-bulb', 'cl-only-fan', 'cl-only-crane',
        'cl-cells-2-bulb', 'cl-cells-3-bulb', 'cl-cells-2-fan', 'cl-cells-3-crane',
        'cl-gap-hint', 'cl-wrong-switch', 'cl-need-more-cells', 'cl-yay',
        'num-1', 'num-2', 'num-3',
      ], lang);
    }

    root.innerHTML = `
      <div class="cl-stage" id="cl-stage">
        <img class="cl-bg" src="${ART.bg}" alt="" draggable="false">
        <div class="cl-room-glow" id="cl-room-glow" aria-hidden="true"></div>
        <svg class="cl-wire-svg" id="cl-wire-svg" aria-hidden="true"></svg>

        <button type="button" class="cl-inv-btn" id="cl-inv-btn" data-pose="waiting" aria-label="${t.inventorAria}">
          <span class="cl-prop-shadow" aria-hidden="true"></span>
          <img class="pose-waiting" src="${ART.invWaiting}" alt="" draggable="false">
          <img class="pose-pointing" src="${ART.invPointing}" alt="" draggable="false">
          <img class="pose-cheering" src="${ART.invCheering}" alt="" draggable="false">
          <img class="pose-hmm" src="${ART.invHmm}" alt="" draggable="false">
        </button>

        <div class="cl-props-layer" id="cl-props-layer"></div>

        <button type="button" class="cl-target-ring" id="cl-target-ring" hidden aria-label="${t.wireAria}">
          <span class="cl-target-dot" aria-hidden="true"></span>
        </button>
        <button type="button" class="cl-wire-hit" id="cl-wire-hit" hidden aria-label="${t.wireAria}">
          <span class="cl-plug-knob" aria-hidden="true"></span>
        </button>

        <div class="cl-fx-layer" id="cl-fx-layer" aria-hidden="true"></div>

        <div class="cl-hud-top" dir="${dir}">
          <div class="cl-hud-left">
            <button type="button" class="cl-say-btn" id="cl-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="cl-dots-pill"><div class="kit-dots" id="cl-dots"></div></div>
          </div>
          <div class="cl-hud-right">
            <div class="cl-hud-right-row">
              <button type="button" class="cl-icon-btn" id="cl-reset-btn" aria-label="${t.resetLabel}" title="${t.resetLabel}">↺</button>
              <button type="button" class="cl-icon-btn" id="cl-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            </div>
            <div class="cl-parent-note" id="cl-parent-note" hidden>
              <h2 id="cl-ask"></h2>
              <p id="cl-tip"></p>
            </div>
          </div>
        </div>

        <div class="cl-end-overlay" id="cl-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#cl-stage');
    const roomGlowEl = root.querySelector('#cl-room-glow');
    const wireSvg = root.querySelector('#cl-wire-svg');
    const invBtn = root.querySelector('#cl-inv-btn');
    const propsLayer = root.querySelector('#cl-props-layer');
    const wireHitBtn = root.querySelector('#cl-wire-hit');
    const targetRingBtn = root.querySelector('#cl-target-ring');
    const fxLayer = root.querySelector('#cl-fx-layer');
    const sayBtn = root.querySelector('#cl-say');
    const dotsEl = root.querySelector('#cl-dots');
    const resetBtn = root.querySelector('#cl-reset-btn');
    const infoBtn = root.querySelector('#cl-info-btn');
    const parentNoteEl = root.querySelector('#cl-parent-note');
    const askEl = root.querySelector('#cl-ask');
    const tipEl = root.querySelector('#cl-tip');
    const endOverlay = root.querySelector('#cl-end');

    const rounds = buildRounds(mode);
    let roundIdx = 0;
    let round = rounds[0];

    /* Live round state */
    let phase = 'play'; // 'play' | 'animating' | 'celebrate' | 'end'
    let wireConnected = true;
    let switchStates = []; // boolean per branch
    let cells = 1;
    let dragWire = null; // { pointerId, startX, startY, curX, curY, moved }

    /* DOM references for current round's props */
    let dom = {
      battery: null,
      switches: [],
      machines: [], // { type, wrap, boatImg, trayWrap, boxImg, powered, boatProgress, liftProgress, lastRipple }
    };

    /* Computed responsive layout coordinates */
    let geom = {
      vw: 1280,
      vh: 720,
      isPortrait: false,
      isShort: false,
      inv: { x: 180, y: 400, w: 140, h: 196 },
      battery: { x: 260, y: 620, w: 200, h: 118, leftPost: { x: 0, y: 0 }, rightPost: { x: 0, y: 0 } },
      switches: [],
      machines: [],
      wires: [], // { from, to, color, hi, isGap, loosePos, targetPos }
    };

    let rafId = 0;
    let lastFrameAt = 0;
    let pulseClock = 0;

    let poseVersion = 0;
    function setInventorPose(pose) {
      poseVersion += 1;
      invBtn.setAttribute('data-pose', pose);
    }

    function spawnSparks(x, y, count = 14, colors = ['#fde047', '#fffbeb', '#38bdf8', '#fb923c']) {
      for (let i = 0; i < count; i += 1) {
        const sp = document.createElement('span');
        sp.className = 'cl-spark';
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = 22 + Math.random() * 48;
        sp.style.left = `${x.toFixed(1)}px`;
        sp.style.top = `${y.toFixed(1)}px`;
        sp.style.background = colors[i % colors.length];
        sp.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
        sp.style.setProperty('--sx', `${(Math.cos(a) * dist).toFixed(1)}px`);
        sp.style.setProperty('--sy', `${(Math.sin(a) * dist - 14).toFixed(1)}px`);
        fxLayer.appendChild(sp);
        tm.later(() => sp.remove(), 900);
      }
    }

    function spawnWaterRipple(x, y, size = 26) {
      const el = document.createElement('span');
      el.className = 'cl-water-ripple';
      el.style.left = `${x.toFixed(1)}px`;
      el.style.top = `${y.toFixed(1)}px`;
      el.style.width = `${size}px`;
      el.style.height = `${Math.round(size * 0.45)}px`;
      fxLayer.appendChild(el);
      tm.later(() => el.remove(), 950);
    }

    /* ---- Build Prop DOM Elements for Current Round ---- */
    function buildPropDom() {
      propsLayer.innerHTML = '';
      dom = { battery: null, switches: [], machines: [] };

      /* 1. Battery Holder (interactive in 'cells' rounds, decorative with soft wiggle otherwise) */
      const batInteractive = round.kind === 'cells';
      const batEl = document.createElement(batInteractive ? 'button' : 'div');
      if (batInteractive) batEl.type = 'button';
      batEl.className = `cl-prop cl-bat-wrap${batInteractive ? ' is-interactive' : ''}`;
      batEl.id = 'cl-battery';
      batEl.dataset.cells = String(cells);
      if (batInteractive) batEl.setAttribute('aria-label', t.batteryAria(cells));
      batEl.innerHTML = `
        <span class="cl-prop-shadow" aria-hidden="true"></span>
        <img class="cl-state-img bat-1" src="${ART.bat1}" alt="" draggable="false">
        <img class="cl-state-img bat-2" src="${ART.bat2}" alt="" draggable="false">
        <img class="cl-state-img bat-3" src="${ART.bat3}" alt="" draggable="false">
        <div class="cl-bat-dots" id="cl-bat-dots" ${batInteractive ? '' : 'hidden'}>
          <span class="cl-bat-dot"></span>
          <span class="cl-bat-dot"></span>
          <span class="cl-bat-dot"></span>
        </div>
      `;
      if (batInteractive) {
        batEl.addEventListener('click', () => {
          if (phase !== 'play') return;
          cycleBatteryCells();
        });
      }
      propsLayer.appendChild(batEl);
      dom.battery = batEl;

      /* 2. Machines (1 in loop/cells rounds, 2 or 3 in switches rounds) */
      round.machines.forEach((mType, idx) => {
        const entry = {
          type: mType,
          idx,
          wrap: null,
          trayWrap: null,
          boatImg: null,
          boxImg: null,
          powered: false,
          boatProgress: 0,
          liftProgress: 0,
          lastRipple: 0,
        };

        if (mType === 'bulb') {
          const el = document.createElement('div');
          el.className = 'cl-prop cl-bulb-wrap';
          el.dataset.machine = 'bulb';
          el.dataset.branch = String(idx);
          el.setAttribute('aria-label', t.machineAria.bulb);
          el.innerHTML = `
            <span class="cl-prop-shadow" aria-hidden="true"></span>
            <span class="cl-bulb-aura" aria-hidden="true"></span>
            <img class="cl-state-img state-off is-active" src="${ART.bulbOff}" alt="" draggable="false">
            <img class="cl-state-img state-on" src="${ART.bulbOn}" alt="" draggable="false">
          `;
          propsLayer.appendChild(el);
          entry.wrap = el;
        } else if (mType === 'fan') {
          /* Water tray behind/next to fan, plus clay boat floating inside */
          const tray = document.createElement('div');
          tray.className = 'cl-prop cl-tray-wrap';
          tray.dataset.machine = 'tray';
          tray.dataset.branch = String(idx);
          tray.innerHTML = `
            <span class="cl-prop-shadow" aria-hidden="true"></span>
            <img class="cl-state-img is-active" src="${ART.waterTray}" alt="" draggable="false">
            <img class="cl-boat-img" src="${ART.boat}" alt="" draggable="false">
          `;
          propsLayer.appendChild(tray);
          entry.trayWrap = tray;
          entry.boatImg = tray.querySelector('.cl-boat-img');

          const fan = document.createElement('div');
          fan.className = 'cl-prop cl-fan-wrap';
          fan.dataset.machine = 'fan';
          fan.dataset.branch = String(idx);
          fan.setAttribute('aria-label', t.machineAria.fan);
          fan.innerHTML = `
            <span class="cl-prop-shadow" aria-hidden="true"></span>
            <img class="cl-state-img state-off is-active" src="${ART.fanStill}" alt="" draggable="false">
            <img class="cl-state-img state-on" src="${ART.fanSpin}" alt="" draggable="false">
          `;
          propsLayer.appendChild(fan);
          entry.wrap = fan;
        } else if (mType === 'crane') {
          const crane = document.createElement('div');
          crane.className = 'cl-prop cl-crane-wrap';
          crane.dataset.machine = 'crane';
          crane.dataset.branch = String(idx);
          crane.setAttribute('aria-label', t.machineAria.crane);
          crane.innerHTML = `
            <span class="cl-prop-shadow" aria-hidden="true"></span>
            <img class="cl-state-img state-off is-active" src="${ART.craneOff}" alt="" draggable="false">
            <img class="cl-state-img state-on" src="${ART.craneHold}" alt="" draggable="false">
            <img class="cl-crane-box" src="${ART.box}" alt="" draggable="false">
          `;
          propsLayer.appendChild(crane);
          entry.wrap = crane;
          entry.boxImg = crane.querySelector('.cl-crane-box');
        }

        dom.machines.push(entry);
      });

      /* 3. Switches (1 in loop/cells rounds, 1 per branch in switches rounds) */
      round.machines.forEach((mType, idx) => {
        const swInteractive = round.kind !== 'cells';
        const swBtn = document.createElement('button');
        swBtn.type = 'button';
        swBtn.className = `cl-prop cl-sw-btn${swInteractive ? ' is-interactive' : ''}`;
        swBtn.id = `cl-sw-${idx}`;
        swBtn.dataset.switchIdx = String(idx);
        swBtn.dataset.machine = mType;
        swBtn.setAttribute('aria-pressed', String(Boolean(switchStates[idx])));
        swBtn.setAttribute('aria-label', switchStates[idx] ? t.switchClosedAria : t.switchOpenAria);
        swBtn.innerHTML = `
          <span class="cl-prop-shadow" aria-hidden="true"></span>
          <img class="cl-state-img state-open" src="${ART.swOpen}" alt="" draggable="false">
          <img class="cl-state-img state-closed" src="${ART.swClosed}" alt="" draggable="false">
        `;
        swBtn.addEventListener('click', () => {
          if (phase !== 'play') return;
          if (!swInteractive) {
            /* In battery-cell counting rounds, tapping the closed switch gently reminds to add batteries */
            sfxGapSpark();
            wobbleEl(dom.battery);
            if (window.EDVoice) EDVoice.say('cl-need-more-cells', lang);
            return;
          }
          toggleSwitch(idx);
        });
        propsLayer.appendChild(swBtn);
        dom.switches.push(swBtn);
      });
    }

    function wobbleEl(el) {
      if (!el) return;
      el.classList.remove('cl-wobble');
      void el.offsetWidth;
      el.classList.add('cl-wobble');
    }

    /* ---- Responsive Diorama Geometry Calculator (360..1460 & Sideways Phones!) ---- */
    function computeGeom() {
      const r = stageEl.getBoundingClientRect();
      const vw = Math.max(300, r.width);
      const vh = Math.max(200, r.height);
      const isPortrait = vw / vh < 0.96;
      const isShort = vh <= 430;
      stageEl.classList.toggle('is-portrait', isPortrait);

      const n = round.machines.length;
      const single = n === 1;

      /* Inventor placement: perched cozily on the left back edge of the wooden bench */
      let invH, invW, invX, invY;
      if (isPortrait) {
        invH = single
          ? Math.round(Math.min(168, Math.max(108, vh * 0.21)))
          : Math.round(Math.min(146, Math.max(100, vh * 0.185)));
        invW = Math.round(invH * (300 / 420));
        invX = Math.round(Math.max(invW * 0.58 + 8, vw * 0.17));
        invY = Math.round(vh * (single ? 0.43 : 0.37));
      } else if (isShort) {
        invH = Math.round(Math.min(126, Math.max(82, vh * 0.36)));
        invW = Math.round(invH * (300 / 420));
        invX = Math.round(Math.max(invW * 0.58 + 10, vw * 0.11));
        invY = Math.round(vh * 0.56);
      } else {
        invH = Math.round(Math.min(230, Math.max(142, vh * 0.31)));
        invW = Math.round(invH * (300 / 420));
        invX = Math.round(Math.max(invW * 0.62 + 16, vw * 0.13));
        invY = Math.round(vh * 0.57);
      }

      /* Battery placement */
      let batW, batH, batX, batY;
      if (single) {
        if (isPortrait) {
          batW = Math.round(Math.min(166, Math.max(118, vw * 0.39)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.25);
          batY = Math.round(vh * 0.91);
        } else if (isShort) {
          batW = Math.round(Math.min(138, Math.max(110, vh * 0.42)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.19);
          batY = Math.round(vh * 0.92);
        } else {
          batW = Math.round(Math.min(220, Math.max(150, vw * 0.175)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.22);
          batY = Math.round(vh * 0.89);
        }
      } else {
        /* Multi-branch switch step */
        if (isPortrait) {
          batW = Math.round(Math.min(148, Math.max(110, vw * 0.36)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.50);
          batY = Math.round(vh * 0.96);
        } else if (isShort) {
          batW = Math.round(Math.min(126, Math.max(110, vh * 0.36)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.13);
          batY = Math.round(vh * 0.92);
        } else {
          batW = Math.round(Math.min(194, Math.max(138, vw * 0.155)));
          batH = Math.round(batW * (246 / 418));
          batX = Math.round(vw * 0.16);
          batY = Math.round(vh * 0.89);
        }
      }

      const battery = {
        x: batX,
        y: batY,
        w: batW,
        h: batH,
        leftPost: { x: batX - batW * 0.46, y: batY - batH * 0.33 },
        rightPost: { x: batX + batW * 0.46, y: batY - batH * 0.33 },
      };

      /* Switches & Machines geometry */
      const switches = [];
      const machines = [];

      if (single) {
        const mType = round.machines[0];
        let swH, swW, swX, swY;
        if (isPortrait) {
          swH = Math.round(Math.min(138, Math.max(96, vh * 0.165)));
          swW = Math.round(swH * (338 / 380));
          swX = Math.round(vw * 0.76);
          swY = Math.round(vh * 0.92);
        } else if (isShort) {
          swH = Math.round(Math.min(108, Math.max(76, vh * 0.31)));
          swW = Math.round(swH * (338 / 380));
          swX = Math.round(vw * (mType === 'fan' ? 0.40 : 0.48));
          swY = Math.round(vh * 0.93);
        } else {
          swH = Math.round(Math.min(186, Math.max(126, vh * 0.255)));
          swW = Math.round(swH * (338 / 380));
          swX = Math.round(vw * (mType === 'fan' ? 0.43 : 0.50));
          swY = Math.round(vh * 0.91);
        }
        switches.push({
          x: swX,
          y: swY,
          w: swW,
          h: swH,
          leftPost: { x: swX - swW * 0.38, y: swY - swH * 0.22 },
          rightPost: { x: swX + swW * 0.36, y: swY - swH * 0.26 },
        });

        /* Machine placement */
        if (mType === 'bulb') {
          const h = isPortrait
            ? Math.round(Math.min(200, Math.max(146, vh * 0.245)))
            : (isShort ? Math.round(Math.min(148, vh * 0.44)) : Math.round(Math.min(278, vh * 0.39)));
          const w = Math.round(h * (244 / 400));
          const x = Math.round(isPortrait ? vw * 0.68 : vw * 0.78);
          const y = Math.round(isPortrait ? vh * 0.61 : (isShort ? vh * 0.80 : vh * 0.78));
          machines.push({
            type: 'bulb', x, y, w, h,
            leftPost: { x: x - w * 0.43, y: y - h * 0.23 },
            rightPost: { x: x + w * 0.44, y: y - h * 0.25 },
          });
        } else if (mType === 'fan') {
          const fanH = isPortrait
            ? Math.round(Math.min(162, Math.max(116, vh * 0.20)))
            : (isShort ? Math.round(Math.min(130, vh * 0.40)) : Math.round(Math.min(238, vh * 0.33)));
          const fanW = Math.round(fanH * (275 / 400));
          const trayW = isPortrait
            ? Math.round(Math.min(198, Math.max(146, vw * 0.49)))
            : (isShort ? Math.round(Math.min(200, vw * 0.25)) : Math.round(Math.min(310, vw * 0.245)));
          const trayH = Math.round(trayW * (316 / 520));
          const fanX = Math.round(isPortrait ? vw * 0.27 : vw * 0.61);
          const fanY = Math.round(isPortrait ? vh * 0.66 : (isShort ? vh * 0.78 : vh * 0.76));
          const trayX = Math.round(isPortrait ? vw * 0.68 : Math.min(vw - trayW * 0.54, fanX + fanW * 0.52 + trayW * 0.52));
          const trayY = Math.round(isPortrait ? vh * 0.66 : (isShort ? vh * 0.81 : vh * 0.79));
          machines.push({
            type: 'fan', x: fanX, y: fanY, w: fanW, h: fanH,
            trayX, trayY, trayW, trayH,
            leftPost: { x: fanX - fanW * 0.04, y: fanY - fanH * 0.19 },
            rightPost: { x: fanX + fanW * 0.19, y: fanY - fanH * 0.22 },
          });
        } else {
          /* Magnet Crane */
          const h = isPortrait
            ? Math.round(Math.min(212, Math.max(150, vh * 0.26)))
            : (isShort ? Math.round(Math.min(156, vh * 0.48)) : Math.round(Math.min(295, vh * 0.41)));
          const w = Math.round(h * (329 / 440));
          const x = Math.round(isPortrait ? vw * 0.68 : vw * 0.78);
          const y = Math.round(isPortrait ? vh * 0.63 : (isShort ? vh * 0.82 : vh * 0.80));
          machines.push({
            type: 'crane', x, y, w, h,
            leftPost: { x: x + w * 0.10, y: y - h * 0.18 },
            rightPost: { x: x + w * 0.32, y: y - h * 0.24 },
          });
        }
      } else {
        /* 2 or 3 parallel branches for Switches step */
        const colLeft = isPortrait ? vw * (n === 2 ? 0.27 : 0.19) : vw * (n === 2 ? 0.44 : 0.36);
        const colRight = isPortrait ? vw * (n === 2 ? 0.73 : 0.81) : vw * (n === 2 ? 0.80 : 0.85);
        const stepX = n > 1 ? (colRight - colLeft) / (n - 1) : 0;

        const swH = isPortrait
          ? Math.round(Math.min(112, Math.max(82, vh * 0.135)))
          : (isShort ? Math.round(Math.min(92, Math.max(72, vh * 0.27))) : Math.round(Math.min(146, vh * 0.20)));
        const swW = Math.round(swH * (338 / 380));
        const swY = Math.round(isPortrait ? vh * 0.81 : (isShort ? vh * 0.94 : vh * 0.91));

        const baseMchH = isPortrait
          ? Math.round(Math.min(144, Math.max(106, vh * (n === 3 ? 0.155 : 0.185))))
          : (isShort ? Math.round(Math.min(118, vh * 0.35)) : Math.round(Math.min(212, vh * (n === 3 ? 0.27 : 0.31))));
        const mchY = Math.round(isPortrait ? vh * 0.61 : (isShort ? vh * 0.64 : vh * 0.64));

        round.machines.forEach((mType, idx) => {
          const cx = Math.round(colLeft + idx * stepX);
          switches.push({
            x: cx, y: swY, w: swW, h: swH,
            leftPost: { x: cx - swW * 0.38, y: swY - swH * 0.22 },
            rightPost: { x: cx + swW * 0.36, y: swY - swH * 0.26 },
          });

          if (mType === 'bulb') {
            const h = baseMchH;
            const w = Math.round(h * (244 / 400));
            machines.push({
              type: 'bulb', x: cx, y: mchY, w, h,
              leftPost: { x: cx - w * 0.43, y: mchY - h * 0.23 },
              rightPost: { x: cx + w * 0.44, y: mchY - h * 0.25 },
            });
          } else if (mType === 'fan') {
            const fanH = Math.round(baseMchH * 0.86);
            const fanW = Math.round(fanH * (275 / 400));
            const trayW = Math.round(Math.min(isPortrait ? (n === 3 ? 88 : 118) : 148, fanW * 1.15));
            const trayH = Math.round(trayW * (316 / 520));
            const fx = Math.round(cx - trayW * 0.24);
            const tx = Math.round(cx + fanW * 0.34);
            machines.push({
              type: 'fan', x: fx, y: mchY, w: fanW, h: fanH,
              trayX: tx, trayY: mchY + 4, trayW, trayH,
              leftPost: { x: fx - fanW * 0.04, y: mchY - fanH * 0.19 },
              rightPost: { x: fx + fanW * 0.19, y: mchY - fanH * 0.22 },
            });
          } else {
            const h = Math.round(baseMchH * 1.06);
            const w = Math.round(h * (329 / 440));
            machines.push({
              type: 'crane', x: cx, y: mchY + 4, w, h,
              leftPost: { x: cx + w * 0.10, y: mchY + 4 - h * 0.18 },
              rightPost: { x: cx + w * 0.32, y: mchY + 4 - h * 0.24 },
            });
          }
        });
      }

      /* Build wire segment descriptors */
      const wires = [];
      if (single) {
        const sw = switches[0];
        const mc = machines[0];
        const topReturnBow = isPortrait ? -26 : (isShort ? -58 : -88);
        const segDefs = [
          { from: battery.rightPost, to: sw.leftPost, color: '#d93829', hi: '#ff9688', bow: 24 },
          { from: sw.rightPost, to: mc.rightPost, color: '#d97706', hi: '#fde047', bow: 28 },
          { from: mc.leftPost, to: battery.leftPost, color: '#2563eb', hi: '#7dd3fc', bow: topReturnBow },
        ];
        segDefs.forEach((seg, sIdx) => {
          const isGap = round.gapSlot === sIdx;
          const dx = seg.to.x - seg.from.x;
          const dy = seg.to.y - seg.from.y;
          /* Loose plug rests cleanly along the wire, well clear of the switch hitbox and target ring */
          const spanLen = Math.hypot(dx, dy);
          let looseX;
          let looseY;
          if (sIdx === 2 && !isPortrait) {
            /* Keep the upper blue return wire plug well above the switch lever on sideways phones & desktops */
            looseX = Math.max(44, Math.min(vw - 44, seg.from.x + dx * 0.34));
            const arcY = (seg.from.y + seg.to.y) * 0.5 + topReturnBow * 0.55;
            looseY = Math.max(76, Math.min(sw.y - sw.h - 42, arcY));
          } else if (sIdx === 1 && isPortrait) {
            /* Keep the vertical right wire plug cleanly above the red switch lever tip on upright phones */
            looseX = Math.max(44, Math.min(vw - 44, seg.from.x + dx * 0.54));
            looseY = Math.max(66, Math.min(sw.y - sw.h - 40, seg.from.y + dy * 0.54));
          } else {
            const liftY = spanLen < 115 ? -44 : (sIdx === 2 ? -12 : 12);
            looseX = Math.max(44, Math.min(vw - 44, seg.from.x + dx * 0.42));
            looseY = Math.max(66, Math.min(vh - 44, seg.from.y + dy * 0.42 + liftY));
          }
          const targetX = Math.max(44, Math.min(vw - 44, seg.to.x));
          const targetY = Math.max(66, Math.min(vh - 44, seg.to.y));
          wires.push({
            ...seg,
            branchIdx: 0,
            isGap,
            loosePos: { x: looseX, y: looseY },
            targetPos: { x: targetX, y: targetY },
          });
        });
      } else {
        /* Parallel branches from Battery -> Switch[i] -> Machine[i] -> Battery */
        switches.forEach((sw, idx) => {
          const mc = machines[idx];
          const pal = BRANCH_COLORS[idx % BRANCH_COLORS.length];
          wires.push({
            from: battery.rightPost,
            to: sw.leftPost,
            color: pal.stroke,
            hi: pal.hi,
            bow: 18 + idx * 10,
            branchIdx: idx,
            isGap: false,
          });
          wires.push({
            from: sw.rightPost,
            to: mc.rightPost,
            color: pal.stroke,
            hi: pal.hi,
            bow: 14,
            branchIdx: idx,
            isGap: false,
          });
          wires.push({
            from: mc.leftPost,
            to: battery.leftPost,
            color: pal.stroke,
            hi: pal.hi,
            bow: -18 - idx * 8,
            branchIdx: idx,
            isGap: false,
          });
        });
      }

      geom = {
        vw, vh, isPortrait, isShort,
        inv: { x: invX, y: invY, w: invW, h: invH },
        battery,
        switches,
        machines,
        wires,
      };
    }

    function applyLayout() {
      computeGeom();

      /* Inventor */
      invBtn.style.left = `${geom.inv.x}px`;
      invBtn.style.top = `${geom.inv.y}px`;
      invBtn.style.width = `${geom.inv.w}px`;
      invBtn.style.height = `${geom.inv.h}px`;

      /* Battery */
      if (dom.battery) {
        dom.battery.style.left = `${geom.battery.x}px`;
        dom.battery.style.top = `${geom.battery.y}px`;
        dom.battery.style.width = `${geom.battery.w}px`;
        dom.battery.style.height = `${geom.battery.h}px`;
      }

      /* Switches */
      dom.switches.forEach((swEl, idx) => {
        const g = geom.switches[idx];
        swEl.style.left = `${g.x}px`;
        swEl.style.top = `${g.y}px`;
        swEl.style.width = `${g.w}px`;
        swEl.style.height = `${g.h}px`;
      });

      /* Machines */
      dom.machines.forEach((m, idx) => {
        const g = geom.machines[idx];
        m.wrap.style.left = `${g.x}px`;
        m.wrap.style.top = `${g.y}px`;
        m.wrap.style.width = `${g.w}px`;
        m.wrap.style.height = `${g.h}px`;

        if (m.type === 'bulb') {
          roomGlowEl.style.background = `radial-gradient(circle at ${g.x}px ${g.y - g.h * 0.55}px, rgba(255, 224, 108, 0.34) 0%, rgba(255, 186, 56, 0.10) 45%, transparent 72%)`;
        }
        if (m.type === 'fan' && m.trayWrap) {
          m.trayWrap.style.left = `${g.trayX}px`;
          m.trayWrap.style.top = `${g.trayY}px`;
          m.trayWrap.style.width = `${g.trayW}px`;
          m.trayWrap.style.height = `${g.trayH}px`;
          positionBoat(m, g);
        }
        if (m.type === 'crane' && m.boxImg) {
          positionCraneBox(m, g);
        }
      });

      /* Loose wire plug & open socket hit targets */
      const gapWire = geom.wires.find((w) => w.isGap);
      if (gapWire && !wireConnected && phase === 'play') {
        const lx = dragWire ? dragWire.curX : gapWire.loosePos.x;
        const ly = dragWire ? dragWire.curY : gapWire.loosePos.y;
        wireHitBtn.hidden = false;
        wireHitBtn.style.left = `${lx}px`;
        wireHitBtn.style.top = `${ly}px`;
        targetRingBtn.hidden = false;
        targetRingBtn.style.left = `${gapWire.targetPos.x}px`;
        targetRingBtn.style.top = `${gapWire.targetPos.y}px`;
      } else {
        wireHitBtn.hidden = true;
        targetRingBtn.hidden = true;
      }

      drawWires();
    }

    function positionBoat(m, g) {
      if (!m.boatImg || !g) return;
      /* Sail cleanly inside the turquoise water channel of water-tray.png (left -> right yellow flag) */
      const p = m.boatProgress;
      const bxPct = 28 + p * 43; // 28% -> 71% across water surface
      const byPct = 55 - p * 12; // matches tray perspective slope!
      const bob = m.powered ? Math.sin(pulseClock * 9) * 2.5 : Math.sin(pulseClock * 2.2) * 1.2;
      const tilt = m.powered ? 4 + Math.sin(pulseClock * 7) * 2.5 : Math.sin(pulseClock * 2) * 1.2;
      m.boatImg.style.left = `${bxPct.toFixed(1)}%`;
      m.boatImg.style.top = `calc(${byPct.toFixed(1)}% + ${bob.toFixed(1)}px)`;
      m.boatImg.style.width = `${Math.round(g.trayW * 0.36)}px`;
      m.boatImg.style.height = `${Math.round(g.trayW * 0.39)}px`;
      m.boatImg.style.transform = `translate(-50%, -84%) rotate(${tilt.toFixed(1)}deg)`;
    }

    function positionCraneBox(m, g) {
      if (!m.boxImg || !g) return;
      const boxW = Math.round(g.w * 0.36);
      const boxH = Math.round(boxW * (260 / 257));
      /* Rests cleanly on the crane walnut base under the magnet (y=80%), rises smoothly into magnet (y=58%) */
      const topPct = 80 - m.liftProgress * 21;
      m.boxImg.style.left = '66%';
      m.boxImg.style.top = `${topPct.toFixed(1)}%`;
      m.boxImg.style.width = `${boxW}px`;
      m.boxImg.style.height = `${boxH}px`;
      m.boxImg.classList.toggle('is-hidden', m.powered && m.liftProgress >= 0.96);
    }

    /* ---- Draw Thick Friendly Coloured Cloth Wires & Live Energy Pulses (SVG Effects) ---- */
    function isBranchLive(branchIdx) {
      if (!wireConnected) return false;
      if (!switchStates[branchIdx]) return false;
      return cells >= round.needCells;
    }

    function isBranchWeakLive(branchIdx) {
      if (!wireConnected) return false;
      if (!switchStates[branchIdx]) return false;
      return cells < round.needCells;
    }

    function drawWires() {
      const parts = [];
      const strokeW = geom.isShort ? 7.5 : (geom.isPortrait ? 8.5 : 10.5);

      geom.wires.forEach((w) => {
        const live = isBranchLive(w.branchIdx);
        const weak = isBranchWeakLive(w.branchIdx);

        if (w.isGap && !wireConnected) {
          /* Draw broken wire from start post to loose draggable plug */
          const endX = dragWire ? dragWire.curX : w.loosePos.x;
          const endY = dragWire ? dragWire.curY : w.loosePos.y;
          const mx = (w.from.x + endX) * 0.5;
          const my = (w.from.y + endY) * 0.5 + 18;
          const d = `M ${w.from.x.toFixed(1)} ${w.from.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          parts.push(`<path d="${d}" fill="none" stroke="rgba(18,8,2,0.45)" stroke-width="${strokeW + 2.5}" stroke-linecap="round" transform="translate(0,5)"/>`);
          parts.push(`<path d="${d}" fill="none" stroke="${w.color}" stroke-width="${strokeW}" stroke-linecap="round"/>`);
          parts.push(`<path d="${d}" fill="none" stroke="${w.hi}" stroke-width="${strokeW * 0.3}" stroke-linecap="round" opacity="0.65" transform="translate(0,-1.5)"/>`);
          /* Subtle dotted guide between plug and target only while actively dragging near target */
          if (dragWire) {
            parts.push(`<line x1="${endX.toFixed(1)}" y1="${endY.toFixed(1)}" x2="${w.targetPos.x.toFixed(1)}" y2="${w.targetPos.y.toFixed(1)}" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.72"/>`);
          }
          return;
        }

        const mx = (w.from.x + w.to.x) * 0.5;
        const my = (w.from.y + w.to.y) * 0.5 + w.bow;
        const d = `M ${w.from.x.toFixed(1)} ${w.from.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${w.to.x.toFixed(1)} ${w.to.y.toFixed(1)}`;

        parts.push(`<path d="${d}" fill="none" stroke="rgba(18,8,2,0.45)" stroke-width="${strokeW + 2.5}" stroke-linecap="round" transform="translate(0,5)"/>`);
        parts.push(`<path d="${d}" fill="none" stroke="${w.color}" stroke-width="${strokeW}" stroke-linecap="round"/>`);
        parts.push(`<path d="${d}" fill="none" stroke="${w.hi}" stroke-width="${strokeW * 0.3}" stroke-linecap="round" opacity="0.6" transform="translate(0,-1.5)"/>`);

        if (live || weak) {
          const dashOffset = -(pulseClock * (live ? 58 : 22));
          parts.push(`<path d="${d}" fill="none" stroke="#fef08a" stroke-width="${live ? strokeW * 0.48 : strokeW * 0.28}" stroke-linecap="round" stroke-dasharray="${live ? '12 22' : '6 26'}" stroke-dashoffset="${dashOffset.toFixed(1)}" opacity="${live ? 0.92 : 0.45}"/>`);
        }
      });

      /* Soft wind ribbons streaming from any spinning fan across the water tray */
      dom.machines.forEach((m, idx) => {
        if (m.type !== 'fan' || !m.powered) return;
        const g = geom.machines[idx];
        const fx = g.x + g.w * 0.34;
        const fy = g.y - g.h * 0.58;
        const tx = g.trayX + g.trayW * 0.25;
        for (let r = 0; r < 3; r += 1) {
          const yOff = (r - 1) * (g.h * 0.14);
          const wave = Math.sin(pulseClock * 8 + r * 1.8) * 6;
          const dashOff = -(pulseClock * 95 + r * 24);
          parts.push(`<path d="M ${fx.toFixed(1)} ${(fy + yOff).toFixed(1)} Q ${((fx + tx) * 0.5).toFixed(1)} ${(fy + yOff + wave).toFixed(1)} ${tx.toFixed(1)} ${(fy + yOff * 0.7).toFixed(1)}" fill="none" stroke="rgba(224,250,255,0.72)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="18 20" stroke-dashoffset="${dashOff.toFixed(1)}"/>`);
        }
      });

      wireSvg.innerHTML = parts.join('');
    }

    /* ---- Visual State Sync (Battery, Switches, Machines) ---- */
    function syncPropsVisual() {
      /* Battery visual */
      if (dom.battery) {
        dom.battery.dataset.cells = String(cells);
        if (round.kind === 'cells') dom.battery.setAttribute('aria-label', t.batteryAria(cells));
        dom.battery.querySelector('.bat-1').classList.toggle('is-active', cells === 1);
        dom.battery.querySelector('.bat-2').classList.toggle('is-active', cells === 2);
        dom.battery.querySelector('.bat-3').classList.toggle('is-active', cells >= 3);
        const dotNodes = dom.battery.querySelectorAll('.cl-bat-dot');
        dotNodes.forEach((d, i) => d.classList.toggle('is-filled', i < cells));
      }

      /* Switches */
      dom.switches.forEach((swEl, idx) => {
        const closed = Boolean(switchStates[idx]);
        swEl.setAttribute('aria-pressed', String(closed));
        swEl.setAttribute('aria-label', closed ? t.switchClosedAria : t.switchOpenAria);
        swEl.querySelector('.state-open').classList.toggle('is-active', !closed);
        swEl.querySelector('.state-closed').classList.toggle('is-active', closed);
      });

      /* Machines */
      let anyBulbLit = false;
      dom.machines.forEach((m, idx) => {
        const live = isBranchLive(idx);
        const weak = isBranchWeakLive(idx);
        const wasPowered = m.powered;
        m.powered = live;

        if (m.type === 'bulb') {
          if (live) anyBulbLit = true;
          m.wrap.classList.toggle('is-on', live);
          m.wrap.classList.toggle('is-dim', !live && weak);
          m.wrap.querySelector('.state-off').classList.toggle('is-active', !live);
          m.wrap.querySelector('.state-on').classList.toggle('is-active', live);
        } else if (m.type === 'fan') {
          m.wrap.classList.toggle('is-on', live);
          m.wrap.querySelector('.state-off').classList.toggle('is-active', !live);
          m.wrap.querySelector('.state-on').classList.toggle('is-active', live);
          if (live && !wasPowered) sfxFanWhoosh();
        } else if (m.type === 'crane') {
          m.wrap.classList.toggle('is-on', live);
          if (live && !wasPowered) sfxMagnetLift();
          if (!live) {
            m.liftProgress = 0;
            m.wrap.querySelector('.state-off').classList.add('is-active');
            m.wrap.querySelector('.state-on').classList.remove('is-active');
            positionCraneBox(m, geom.machines[idx]);
          }
        }
      });

      stageEl.classList.toggle('is-bulb-lit', anyBulbLit);
      applyLayout();
    }

    /* ---- Game Interactions ---- */
    function connectLooseWire() {
      if (phase !== 'play' || wireConnected) return;
      wireConnected = true;
      dragWire = null;
      wireHitBtn.classList.remove('is-dragging');
      targetRingBtn.classList.remove('is-hover');
      sfxWireSnap();
      const gapWire = geom.wires.find((w) => w.isGap);
      if (gapWire) {
        spawnSparks(gapWire.targetPos.x, gapWire.targetPos.y, 16, ['#fde047', '#fffbeb', '#38bdf8']);
      }
      setInventorPose('pointing');
      syncPropsVisual();
      evaluateCircuit();
    }

    function toggleSwitch(idx) {
      if (phase !== 'play') return;
      switchStates[idx] = !switchStates[idx];
      sfxSwitch(switchStates[idx]);
      syncPropsVisual();

      if (switchStates[idx] && !wireConnected) {
        /* Gap in the loop: gentle amber spark right at the open gap + inventor "hmm" (no buzzer!) */
        const gapWire = geom.wires.find((w) => w.isGap);
        if (gapWire) {
          spawnSparks(gapWire.loosePos.x, gapWire.loosePos.y, 10, ['#fde047', '#fb923c']);
          spawnSparks(gapWire.targetPos.x, gapWire.targetPos.y, 8, ['#fde047', '#fffbeb']);
        }
        sfxGapSpark();
        setInventorPose('hmm');
        if (window.EDVoice) EDVoice.say('cl-gap-hint', lang);
        return;
      }

      evaluateCircuit();
    }

    function cycleBatteryCells() {
      if (phase !== 'play' || round.kind !== 'cells') return;
      cells = cells >= 3 ? 1 : cells + 1;
      sfxBatteryCell(cells);
      spawnSparks(geom.battery.x, geom.battery.y - geom.battery.h * 0.65, 12, ['#38bdf8', '#fde047', '#ffffff']);
      /* Speak the count on every tap ("one... two... three!") per Game Standard §4 */
      if (window.EDVoice && window.EDVoiceLines) {
        EDVoice.say(EDVoiceLines.num(cells), lang);
      }
      setInventorPose('pointing');
      syncPropsVisual();

      if (cells < round.needCells) {
        /* Cute light twitch on the machine so child sees it needs just a bit more power */
        const m = dom.machines[0];
        if (m && m.boxImg) {
          m.boxImg.classList.remove('is-wiggle');
          void m.boxImg.offsetWidth;
          m.boxImg.classList.add('is-wiggle');
        }
        return;
      }
      evaluateCircuit();
    }

    function evaluateCircuit() {
      if (phase !== 'play') return;

      if (round.kind === 'loop') {
        if (wireConnected && switchStates[0]) {
          triggerRoundWin();
        }
        return;
      }

      if (round.kind === 'cells') {
        if (cells === round.needCells) {
          triggerRoundWin();
        }
        return;
      }

      if (round.kind === 'switches') {
        const targetIdx = round.machines.indexOf(round.targetMachine);
        const onIndices = switchStates.map((on, i) => (on ? i : -1)).filter((i) => i >= 0);

        if (onIndices.length === 1 && onIndices[0] === targetIdx) {
          triggerRoundWin();
        } else if (onIndices.some((i) => i !== targetIdx)) {
          /* Wrong machine turned on (or extra machine turned on): friendly "hmm" + gentle hint */
          setInventorPose('hmm');
          sfxGapSpark();
          const wrongIdx = onIndices.find((i) => i !== targetIdx);
          if (wrongIdx !== undefined) wobbleEl(dom.switches[wrongIdx]);
          if (window.EDVoice) EDVoice.say('cl-wrong-switch', lang);
        } else {
          setInventorPose('waiting');
        }
      }
    }

    function triggerRoundWin() {
      phase = 'celebrate';
      wireHitBtn.hidden = true;
      targetRingBtn.hidden = true;
      setInventorPose('cheering');
      sfxCelebrate();

      const targetIdx = round.machines.indexOf(round.targetMachine);
      const mg = geom.machines[targetIdx] || geom.machines[0];
      if (mg) {
        spawnSparks(mg.x, mg.y - mg.h * 0.62, 22, ['#fde047', '#fffbeb', '#38bdf8', '#fb923c']);
      }
      spawnSparks(geom.inv.x, geom.inv.y - geom.inv.h * 0.65, 16, ['#fde047', '#fb7185', '#38bdf8']);

      updateHud(roundIdx + 1);

      tm.later(() => {
        if (window.EDVoice) EDVoice.say('cl-yay', lang);
      }, 240);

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

    /* ---- Pointer Drag + Tap on Loose Wire Plug ---- */
    wireHitBtn.addEventListener('pointerdown', (e) => {
      if (phase !== 'play' || wireConnected || e.button > 0 || dragWire) return;
      if (typeof EDSound !== 'undefined') EDSound.wake();
      const sRect = stageEl.getBoundingClientRect();
      const px = e.clientX - sRect.left;
      const py = e.clientY - sRect.top;
      dragWire = { pointerId: e.pointerId, startX: px, startY: py, curX: px, curY: py, moved: false };
      try { wireHitBtn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });

    wireHitBtn.addEventListener('pointermove', (e) => {
      if (!dragWire || e.pointerId !== dragWire.pointerId) return;
      const sRect = stageEl.getBoundingClientRect();
      const px = Math.max(24, Math.min(geom.vw - 24, e.clientX - sRect.left));
      const py = Math.max(44, Math.min(geom.vh - 24, e.clientY - sRect.top));

      if (!dragWire.moved && Math.hypot(px - dragWire.startX, py - dragWire.startY) >= 9) {
        dragWire.moved = true;
        wireHitBtn.classList.add('is-dragging');
        sfxWirePickup();
        setInventorPose('pointing');
      }
      if (!dragWire.moved) return;

      dragWire.curX = px;
      dragWire.curY = py;
      wireHitBtn.style.left = `${px}px`;
      wireHitBtn.style.top = `${py}px`;

      const gapWire = geom.wires.find((w) => w.isGap);
      if (gapWire) {
        const dist = Math.hypot(px - gapWire.targetPos.x, py - gapWire.targetPos.y);
        targetRingBtn.classList.toggle('is-hover', dist < 76);
      }
      drawWires();
    });

    function endWireDrag(e, cancelled) {
      if (!dragWire || e.pointerId !== dragWire.pointerId) return;
      const st = dragWire;
      dragWire = null;
      wireHitBtn.classList.remove('is-dragging');
      targetRingBtn.classList.remove('is-hover');

      if (cancelled || phase !== 'play') {
        applyLayout();
        return;
      }

      if (!st.moved) {
        /* Tap on loose wire plug snaps it right in (kid-friendly!) */
        connectLooseWire();
        return;
      }

      const gapWire = geom.wires.find((w) => w.isGap);
      if (gapWire && Math.hypot(st.curX - gapWire.targetPos.x, st.curY - gapWire.targetPos.y) < 88) {
        connectLooseWire();
      } else {
        /* Dropped off-post: smoothly return plug to loose position */
        applyLayout();
      }
    }

    wireHitBtn.addEventListener('pointerup', (e) => endWireDrag(e, false));
    wireHitBtn.addEventListener('pointercancel', (e) => endWireDrag(e, true));
    wireHitBtn.addEventListener('lostpointercapture', (e) => endWireDrag(e, true));
    wireHitBtn.addEventListener('keydown', (e) => {
      if (phase !== 'play' || wireConnected) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        connectLooseWire();
      }
    });

    /* Tapping the glowing open socket also snaps the loose wire right in */
    targetRingBtn.addEventListener('click', () => {
      if (phase === 'play' && !wireConnected) connectLooseWire();
    });

    /* ---- HUD, Speaker, Inventor & Reset Controls ---- */
    function updateHud(doneCount) {
      dotsEl.innerHTML = '';
      for (let i = 0; i < rounds.length; i += 1) {
        const d = document.createElement('span');
        d.className = 'kit-dot' + (i < doneCount ? ' done' : '');
        dotsEl.appendChild(d);
      }
      askEl.textContent = t.tasks[round.voiceKey] || '';
      tipEl.textContent = t.tips[mode] || t.tips.light;
    }

    function speakTask() {
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice || !round) return;
      EDVoice.say(round.voiceKey, lang).then((heard) => {
        if (!heard) sayBtn.classList.add('nudge');
      });
    }

    function resetCurrentRound() {
      if (phase !== 'play') return;
      dragWire = null;
      wireHitBtn.classList.remove('is-dragging');
      targetRingBtn.classList.remove('is-hover');
      wireConnected = round.gapSlot === -1;
      switchStates = round.machines.map(() => round.startClosed);
      cells = round.startCells;
      dom.machines.forEach((m) => {
        m.powered = false;
        m.boatProgress = 0;
        m.liftProgress = 0;
      });
      setInventorPose('waiting');
      syncPropsVisual();
    }

    function startRound(idx) {
      tm.clear();
      roundIdx = idx;
      round = rounds[idx];
      phase = 'play';
      dragWire = null;
      wireConnected = round.gapSlot === -1;
      switchStates = round.machines.map(() => round.startClosed);
      cells = round.startCells;

      stageEl.classList.remove('is-bulb-lit');
      setInventorPose('waiting');
      buildPropDom();
      updateHud(roundIdx);
      syncPropsVisual();
      speakTask();
    }

    invBtn.addEventListener('click', () => {
      if (phase === 'end') return;
      sfxInventorGiggle();
      const prev = invBtn.getAttribute('data-pose') || 'waiting';
      if (prev !== 'cheering') setInventorPose('cheering');
      spawnSparks(geom.inv.x, geom.inv.y - geom.inv.h * 0.65, 10, ['#fde047', '#38bdf8', '#fb7185']);
      if (phase === 'play' && prev !== 'cheering') {
        const version = poseVersion;
        tm.later(() => {
          if (phase === 'play' && version === poseVersion) setInventorPose(prev);
        }, 850);
      }
    });

    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      speakTask();
    });

    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetCurrentRound();
      sfxSwitch(false);
    });

    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = parentNoteEl.hidden;
      parentNoteEl.hidden = !open;
      infoBtn.setAttribute('aria-expanded', String(open));
    });

    /* ---- 60fps World Motion Loop (Wire Pulse, Boat Sailing + Ripples, Magnet Lift) ---- */
    function tick(now) {
      if (!lastFrameAt) lastFrameAt = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
      lastFrameAt = now;
      pulseClock += dt;

      let needsWireRedraw = false;

      dom.machines.forEach((m, idx) => {
        const g = geom.machines[idx];
        if (!g) return;

        if (isBranchLive(idx) || isBranchWeakLive(idx)) {
          needsWireRedraw = true;
        }

        if (m.type === 'fan' && m.boatImg) {
          const targetP = m.powered ? 1 : 0;
          const speed = m.powered ? 0.72 : 0.95;
          if (Math.abs(m.boatProgress - targetP) > 0.004) {
            m.boatProgress += Math.sign(targetP - m.boatProgress) * Math.min(Math.abs(targetP - m.boatProgress), dt * speed);
          }
          positionBoat(m, g);

          if (m.powered && pulseClock - m.lastRipple > 0.36) {
            m.lastRipple = pulseClock;
            const bx = g.trayX - g.trayW * 0.5 + g.trayW * ((28 + m.boatProgress * 43) / 100);
            const by = g.trayY - g.trayH + g.trayH * ((55 - m.boatProgress * 12) / 100);
            spawnWaterRipple(bx - 10, by + 4, Math.round(g.trayW * 0.14));
          }
        }

        if (m.type === 'crane' && m.boxImg) {
          if (m.powered && m.liftProgress < 1) {
            m.liftProgress = Math.min(1, m.liftProgress + dt * 2.8);
            positionCraneBox(m, g);
            if (m.liftProgress >= 0.96) {
              /* Zero-flash handoff: reveal glowing crane-hold.png in the exact frame box.png hides! */
              m.wrap.querySelector('.state-off').classList.remove('is-active');
              m.wrap.querySelector('.state-on').classList.add('is-active');
              spawnSparks(g.x + g.w * 0.14, g.y - g.h * 0.56, 12, ['#fde047', '#fffbeb']);
            }
          }
        }
      });

      if (needsWireRedraw) drawWires();
      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => {
      const r = stageEl.getBoundingClientRect();
      if (dragWire && (Math.abs(r.width - geom.vw) > 16 || Math.abs(r.height - geom.vh) > 16)) {
        dragWire = null;
        wireHitBtn.classList.remove('is-dragging');
        targetRingBtn.classList.remove('is-hover');
      }
      applyLayout();
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageEl);
    window.addEventListener('resize', onResize);

    startRound(0);
    rafId = requestAnimationFrame(tick);

    /* Read-only debug hook for automated tests */
    stageEl._clDebug = {
      getState: () => ({
        mode,
        roundIdx,
        totalRounds: rounds.length,
        phase,
        kind: round.kind,
        machines: round.machines.slice(),
        targetMachine: round.targetMachine,
        gapSlot: round.gapSlot,
        wireConnected,
        switchStates: switchStates.slice(),
        cells,
        needCells: round.needCells,
        geom: {
          vw: geom.vw,
          vh: geom.vh,
          isPortrait: geom.isPortrait,
          isShort: geom.isShort,
        },
      }),
    };

    cleanupFn = () => {
      cancelAnimationFrame(rafId);
      tm.clear();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      if (window.EDVoice) EDVoice.stop();
      if (typeof EDSound !== 'undefined') EDSound.hush();
    };
  }

  function unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  }

  EDGames.register('circuit-lab', { sets: SETS, mount, unmount });
})();
