/* תזמורת הלילה / The Night Orchestra
   Full-screen painted dusk pond music & listening game for ages 3–6.

   - 4 steps × 4 randomized rounds, no saved progress:
     1. High or low? (pitch): a note sings behind the reed leaf; child taps who sang
        (rounds 1–2 frog vs bird; rounds 3–4 frog, duck, bird; shuffled lily pads).
     2. Fast or slow? (tempo): child taps the big lily-pad drum 4 times;
        avg gap > 0.7 s = slow (snail dances), < 0.4 s = fast (hare dances),
        in between = gentle "a bit slower/faster" nudge.
     3. Sing it back (melody memory): animals sing tunes of length 2, 3, 3, 4;
        child taps musicians in order.
     4. What comes next? (patterns): AB, AAB, ABC, ABB sung & shown on pond stones;
        child taps the musician that fills the empty last stone, then all sing it.
   - Each right answer lights a firefly in the darkening dusk sky; 4 fireflies =
     the whole orchestra plays a concert and the moon rises, then EDKit.end.
   - Uses bg.jpg on landscape and dedicated portrait bg-phone.jpg on upright phones.
   - Warm Web Audio instruments (frog ~C3, duck ~G4, bird ~C6, wooden lily-pad drum);
     speech and musical notes never play at the same time.
   - Code draws only effects (shadows, water ripples, fireflies, music notes,
     dusk darkening, moonlight glow). */

(function () {
  const ART = {
    bg: 'assets/worlds/night-orchestra/bg.jpg',
    bgPhone: 'assets/worlds/night-orchestra/bg-phone.jpg',
    frogIdle: 'assets/worlds/night-orchestra/frog-idle.png',
    frogSinging: 'assets/worlds/night-orchestra/frog-singing.png',
    frogHappy: 'assets/worlds/night-orchestra/frog-happy.png',
    duckIdle: 'assets/worlds/night-orchestra/duck-idle.png',
    duckSinging: 'assets/worlds/night-orchestra/duck-singing.png',
    duckHappy: 'assets/worlds/night-orchestra/duck-happy.png',
    birdIdle: 'assets/worlds/night-orchestra/bird-idle.png',
    birdSinging: 'assets/worlds/night-orchestra/bird-singing.png',
    birdHappy: 'assets/worlds/night-orchestra/bird-happy.png',
    hedgehogWaiting: 'assets/worlds/night-orchestra/hedgehog-waiting.png',
    hedgehogBatonUp: 'assets/worlds/night-orchestra/hedgehog-baton-up.png',
    hedgehogConducting: 'assets/worlds/night-orchestra/hedgehog-conducting.png',
    hedgehogCheering: 'assets/worlds/night-orchestra/hedgehog-cheering.png',
    hedgehogHmm: 'assets/worlds/night-orchestra/hedgehog-hmm.png',
    snailIdle: 'assets/worlds/night-orchestra/snail-idle.png',
    snailDance1: 'assets/worlds/night-orchestra/snail-dance1.png',
    snailDance2: 'assets/worlds/night-orchestra/snail-dance2.png',
    hareIdle: 'assets/worlds/night-orchestra/hare-idle.png',
    hareDance1: 'assets/worlds/night-orchestra/hare-dance1.png',
    hareDance2: 'assets/worlds/night-orchestra/hare-dance2.png',
    leafDown: 'assets/worlds/night-orchestra/leaf-down.png',
    leafLifted: 'assets/worlds/night-orchestra/leaf-lifted.png',
    drumIdle: 'assets/worlds/night-orchestra/drum-idle.png',
    drumHit: 'assets/worlds/night-orchestra/drum-hit.png',
    stoneBlank: 'assets/worlds/night-orchestra/stone-blank.png',
    headFrog: 'assets/worlds/night-orchestra/head-frog.png',
    headDuck: 'assets/worlds/night-orchestra/head-duck.png',
    headBird: 'assets/worlds/night-orchestra/head-bird.png',
  };

  /* Natural pixel dimensions of all 28 cut-outs (exact aspect-ratio preservation). */
  const IMG_DIM = {
    [ART.frogIdle]: [315, 305],
    [ART.frogSinging]: [319, 321],
    [ART.frogHappy]: [347, 335],
    [ART.duckIdle]: [240, 346],
    [ART.duckSinging]: [281, 364],
    [ART.duckHappy]: [286, 364],
    [ART.birdIdle]: [334, 339],
    [ART.birdSinging]: [329, 344],
    [ART.birdHappy]: [373, 348],
    [ART.hedgehogWaiting]: [265, 355],
    [ART.hedgehogBatonUp]: [281, 356],
    [ART.hedgehogConducting]: [346, 354],
    [ART.hedgehogCheering]: [323, 362],
    [ART.hedgehogHmm]: [252, 356],
    [ART.snailIdle]: [368, 308],
    [ART.snailDance1]: [363, 368],
    [ART.snailDance2]: [354, 368],
    [ART.hareIdle]: [209, 430],
    [ART.hareDance1]: [301, 430],
    [ART.hareDance2]: [338, 430],
    [ART.leafDown]: [374, 335],
    [ART.leafLifted]: [395, 345],
    [ART.drumIdle]: [406, 311],
    [ART.drumHit]: [419, 298],
    [ART.stoneBlank]: [400, 266],
    [ART.headFrog]: [192, 152],
    [ART.headDuck]: [157, 173],
    [ART.headBird]: [220, 179],
  };

  const ANIMAL_ART = {
    frog: { idle: ART.frogIdle, singing: ART.frogSinging, happy: ART.frogHappy, head: ART.headFrog },
    duck: { idle: ART.duckIdle, singing: ART.duckSinging, happy: ART.duckHappy, head: ART.headDuck },
    bird: { idle: ART.birdIdle, singing: ART.birdSinging, happy: ART.birdHappy, head: ART.headBird },
  };

  const HEDGEHOG_ART = {
    waiting: ART.hedgehogWaiting,
    'baton-up': ART.hedgehogBatonUp,
    conducting: ART.hedgehogConducting,
    cheering: ART.hedgehogCheering,
    hmm: ART.hedgehogHmm,
  };

  const DANCER_ART = {
    snail: { idle: ART.snailIdle, dance1: ART.snailDance1, dance2: ART.snailDance2 },
    hare: { idle: ART.hareIdle, dance1: ART.hareDance1, dance2: ART.hareDance2 },
  };

  /* Fixed relative heights (% of bg height) — Frog clearly BIGGEST, Duck MEDIUM, Bird clearly SMALLEST.
     On 390x844 phone: frog ~133x138px, duck ~123x86px, bird ~76x75px (all >= 64px tap target).
     On 1280x800 laptop: frog ~178x184px, duck ~150x104px, bird ~90x89px. */
  const SIZE_LANDSCAPE = {
    frog: 22.2,
    duck: 18.8,
    bird: 11.2,
    hedgehog: 21.5,
    hare: 18.6,
    snail: 11.4,
  };

  const SIZE_PORTRAIT = {
    frog: 15.8,
    duck: 14.6,
    bird: 9.4,
    hedgehog: 13.8,
    hare: 14.4,
    snail: 8.8,
  };

  /* Painted lily pads in bg.jpg (landscape) and bg-phone.jpg (portrait). */
  const PADS_LANDSCAPE = {
    1: { cx: 40.8, bottom: 62.0, rw: 14.8, rh: 6.4 },
    2: { cx: 55.0, bottom: 56.8, rw: 12.6, rh: 5.5 },
    3: { cx: 66.8, bottom: 61.5, rw: 13.8, rh: 6.2 },
  };

  const PADS_PORTRAIT = {
    1: { cx: 27.5, cxWide: 28.0, ripCx: 25.8, bottom: 61.6, rw: 30.5, rh: 7.4 },
    2: { cx: 52.0, cxWide: 52.0, ripCx: 54.0, bottom: 53.6, rw: 26.8, rh: 5.8 },
    3: { cx: 73.5, cxWide: 73.5, ripCx: 75.5, bottom: 63.2, rw: 31.0, rh: 7.8 },
  };

  /* Sky coordinates for the 4 lit fireflies (clear of HUD buttons and moon). */
  const FIREFLY_SPOTS_LANDSCAPE = [
    { x: 35.0, y: 22.0 },
    { x: 47.0, y: 15.5 },
    { x: 58.0, y: 22.5 },
    { x: 69.5, y: 17.0 },
  ];

  const FIREFLY_SPOTS_PORTRAIT = [
    { x: 24.0, y: 18.5 },
    { x: 43.0, y: 13.5 },
    { x: 60.0, y: 19.0 },
    { x: 77.0, y: 15.0 },
  ];

  const SETS = [
    { id: 'pitch',   emoji: '🎵', label: { he: 'גבוה או נמוך?', en: 'High or low?'     }, mode: 'step1' },
    { id: 'tempo',   emoji: '🥁', label: { he: 'מהר או לאט?',   en: 'Fast or slow?'    }, mode: 'step2' },
    { id: 'echo',    emoji: '🎶', label: { he: 'שירו אחריי',    en: 'Sing it back'     }, mode: 'step3' },
    { id: 'pattern', emoji: '🪨', label: { he: 'מה בא עכשיו?',  en: 'What comes next?' }, mode: 'step4' },
  ];

  const TEXT = {
    he: {
      hearAgain: 'לשמוע שוב',
      infoLabel: 'הוראות להורים',
      tip: 'מקשיבים לצלילים בבריכת הערב: לוחצים על הצפרדע (נמוך), הברווז (אמצע) או הציפור (גבוה), או מקישים 4 פעמים על תוף הנימפאה בקצב איטי לחילזון או מהיר לארנבת.',
      done: 'ארבע גחליליות דולקות, התזמורת ניגנה יחד והירח עלה מעל הבריכה!',
      animals: { frog: 'צפרדע', duck: 'ברווז', bird: 'ציפור' },
      leafAria: 'להקשיב שוב לצליל מאחורי העלה',
      drumAria: 'להקיש על תוף הנימפאה',
      askStep1: 'מישהו שר מאחורי העלה. מי זה היה?',
      askStep2Slow: 'החילזון רוצה לרקוד. נגנו בתוף לאט!',
      askStep2Fast: 'הארנבת רוצה לרקוד. נגנו בתוף מהר!',
      askStep3: 'הקשיבו למנגינה ונגנו אותה בסדר הנכון!',
      askStep4: 'הקשיבו לדפוס על האבנים. מי בא עכשיו?',
    },
    en: {
      hearAgain: 'Hear again',
      infoLabel: 'Parent note',
      tip: 'Listen to the dusk pond orchestra: tap the frog (low), duck (middle), or little bird (high), or tap the lily-pad drum 4 times slowly for the snail or fast for the hare.',
      done: 'All four fireflies are glowing, the orchestra played together, and the moon rose over the pond!',
      animals: { frog: 'Frog', duck: 'Duck', bird: 'Little bird' },
      leafAria: 'Listen again to the song behind the leaf',
      drumAria: 'Tap the lily-pad drum',
      askStep1: 'Someone sang behind the leaf. Who was it?',
      askStep2Slow: 'The snail wants to dance. Play the drum slowly!',
      askStep2Fast: 'The hare wants to dance. Play the drum fast!',
      askStep3: 'Listen to the tune and tap the friends in order!',
      askStep4: 'Listen to the pattern on the stones. Who comes next?',
    },
  };

  /* ---- Round Builders (4 randomized rounds per step, never same twice in a row) ---- */
  function shufflePads(animals) {
    const padNums = EDKit.shuffle([1, 2, 3]);
    const map = {};
    animals.forEach((a, i) => { map[a] = padNums[i]; });
    return map;
  }

  function buildStep1Rounds() {
    /* Rounds 1–2: only frog & bird (low vs high), one each in random order.
       Rounds 3–4: frog, duck & bird; include duck at least once and never repeat target consecutively. */
    const firstTwo = EDKit.shuffle(['frog', 'bird']);
    const r3Choices = ['frog', 'duck', 'bird'].filter((a) => a !== firstTwo[1]);
    const r3 = EDKit.pick(r3Choices);
    let r4Choices = ['frog', 'duck', 'bird'].filter((a) => a !== r3);
    if (r3 !== 'duck') r4Choices = ['duck'];
    const r4 = EDKit.pick(r4Choices);

    return [
      { step: 1, animals: ['frog', 'bird'], target: firstTwo[0], padMap: shufflePads(['frog', 'bird']) },
      { step: 1, animals: ['frog', 'bird'], target: firstTwo[1], padMap: shufflePads(['frog', 'bird']) },
      { step: 1, animals: ['frog', 'duck', 'bird'], target: r3, padMap: shufflePads(['frog', 'duck', 'bird']) },
      { step: 1, animals: ['frog', 'duck', 'bird'], target: r4, padMap: shufflePads(['frog', 'duck', 'bird']) },
    ];
  }

  function buildStep2Rounds() {
    /* Alternating slow/fast (random start) guarantees both appear and never same twice in a row. */
    const startSlow = Math.random() < 0.5;
    const targets = startSlow ? ['slow', 'fast', 'slow', 'fast'] : ['fast', 'slow', 'fast', 'slow'];
    return targets.map((target) => ({ step: 2, target }));
  }

  function buildStep3Rounds() {
    /* Tune lengths: 2, 3, 3, 4 notes. Random sequences with at least 2 distinct musicians. */
    const lengths = [2, 3, 3, 4];
    const all = ['frog', 'duck', 'bird'];
    let prevSig = '';
    return lengths.map((len) => {
      let seq = [];
      let tries = 0;
      while (tries < 20) {
        tries += 1;
        seq = Array.from({ length: len }, () => EDKit.pick(all));
        const uniq = new Set(seq).size;
        const sig = seq.join('-');
        if (uniq >= 2 && sig !== prevSig) break;
      }
      prevSig = seq.join('-');
      return {
        step: 3,
        animals: ['frog', 'duck', 'bird'],
        seq,
        padMap: shufflePads(['frog', 'duck', 'bird']),
      };
    });
  }

  function buildStep4Rounds() {
    /* Patterns: AB, AAB, ABC, ABB. Random animal roles, never same target answer twice in a row. */
    const kinds = ['AB', 'AAB', 'ABC', 'ABB'];
    let prevAnswer = '';
    return kinds.map((kind) => {
      let shown = [];
      let answer = '';
      for (let tries = 0; tries < 20; tries += 1) {
        const [A, B, C] = EDKit.shuffle(['frog', 'duck', 'bird']);
        if (kind === 'AB') {
          shown = [A, B, A, B];
          answer = A;
        } else if (kind === 'AAB') {
          shown = [A, A, B, A, A];
          answer = B;
        } else if (kind === 'ABC') {
          shown = [A, B, C, A, B];
          answer = C;
        } else {
          shown = [A, B, B, A, B];
          answer = B;
        }
        if (answer !== prevAnswer) break;
      }
      prevAnswer = answer;
      return {
        step: 4,
        kind,
        animals: ['frog', 'duck', 'bird'],
        shown,
        answer,
        padMap: shufflePads(['frog', 'duck', 'bird']),
      };
    });
  }

  /* ---- CSS (exact visual styling from approved mockups/night-orchestra/index.html + live motion) ---- */
  const CSS = `
    .no-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0d1324;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: 'Fredoka', 'Heebo', system-ui, sans-serif;
    }

    /* Soft dusk backdrop for ultra-wide screens (never crops the pond vertically) */
    .no-backdrop {
      position: absolute;
      inset: -18px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .no-backdrop img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(18px) brightness(0.72) saturate(0.95);
    }

    .no-world {
      position: absolute;
      z-index: 1;
      overflow: hidden;
      container-type: inline-size;
    }
    .no-stage.is-wide-feather .no-world {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
    }
    .no-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }

    /* Code effects ONLY: progressive dusk sky darkening (sits BELOW characters so their colours stay true),
       lantern glows, rising moonlight aura, water ripples, fireflies, floating notes. */
    .no-dusk-tint {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      background: linear-gradient(
        180deg,
        rgba(10, 14, 36, var(--dusk-top, 0.12)) 0%,
        rgba(12, 18, 40, var(--dusk-mid, 0.02)) 48%,
        rgba(6, 12, 24, var(--dusk-bot, 0.12)) 100%
      );
      transition: background 0.9s ease;
    }

    .no-lantern-glow {
      position: absolute;
      z-index: 4;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle, rgba(255, 204, 102, 0.36) 0%, rgba(255, 168, 56, 0.14) 44%, transparent 72%);
      mix-blend-mode: screen;
    }

    /* Rising moonlight glow when 4 fireflies are lit (code effect only, never draws a fake moon) */
    .no-moon-rise {
      position: absolute;
      z-index: 4;
      border-radius: 50%;
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, 16%) scale(0.75);
      background: radial-gradient(circle,
        rgba(255, 248, 212, 0.56) 0%,
        rgba(255, 232, 166, 0.30) 32%,
        rgba(182, 208, 255, 0.14) 60%,
        transparent 80%);
      mix-blend-mode: screen;
      transition: opacity 1.4s ease, transform 1.8s cubic-bezier(0.22, 0.85, 0.36, 1);
    }
    .no-moon-rise.is-risen {
      opacity: 1;
      transform: translate(-50%, -18%) scale(1.22);
    }

    .no-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .no-layer--ripples { z-index: 5; }
    .no-layer--back { z-index: 6; }
    .no-layer--main { z-index: 8; }
    .no-layer--front { z-index: 10; }
    .no-layer--fx { z-index: 13; }

    /* Phone foreground layer anchored directly to stage (for thumb-zone drum & pattern stones >=10% from edges) */
    .no-phone-fore {
      position: absolute;
      inset: 0;
      z-index: 11;
      pointer-events: none;
      container-type: inline-size;
    }
    .no-phone-fore > button { pointer-events: auto; }

    /* Water ripples */
    .no-ripple {
      position: absolute;
      pointer-events: none;
      border-radius: 50%;
      border: 1.5px solid rgba(182, 224, 232, 0.34);
      box-shadow: 0 0 0 4px rgba(154, 206, 220, 0.13), inset 0 0 6px rgba(182, 224, 232, 0.14);
      transition: border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .no-ripple--active {
      border-color: rgba(255, 228, 148, 0.64);
      box-shadow: 0 0 0 6px rgba(255, 214, 108, 0.26), 0 0 0 13px rgba(176, 222, 232, 0.16);
    }
    .no-ripple-pulse {
      position: absolute;
      pointer-events: none;
      border-radius: 50%;
      border: 2px solid rgba(255, 230, 152, 0.72);
      animation: no-ripple-out 0.78s ease-out forwards;
    }

    /* Grounded contact + cast shadows */
    .no-shadow {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink, 14 20 14) / 0.82),
        rgb(var(--shadow-ink, 14 20 14) / 0.44) 55%,
        transparent);
    }
    .no-shadow--cast {
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink, 14 20 14) / 0.44),
        rgb(var(--shadow-ink, 14 20 14) / 0.16) 60%,
        transparent);
    }

    /* Clay cut-out piece with warm dusk lantern rim + grounded integration (matches mock-up) */
    .no-piece {
      position: absolute;
      display: block;
      pointer-events: none;
    }
    .no-piece img {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
      filter: saturate(var(--sat, 0.96)) contrast(var(--contrast, 0.96)) brightness(var(--exposure, 0.86));
      transition: filter 0.18s ease;
    }
    .no-piece::before, .no-piece::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      -webkit-mask-image: var(--art);
              mask-image: var(--art);
      -webkit-mask-size: 100% 100%;
              mask-size: 100% 100%;
      -webkit-mask-repeat: no-repeat;
              mask-repeat: no-repeat;
    }
    .no-piece::before {
      background: linear-gradient(155deg, transparent 30%, rgba(18, 26, 22, 0.54) 100%);
      opacity: var(--shade, 0.26);
    }
    .no-piece::after {
      background: linear-gradient(145deg, #ffe299 0%, rgba(255, 198, 92, 0.28) 50%, transparent 76%);
      -webkit-mask-image: var(--art), var(--art);
              mask-image: var(--art), var(--art);
      -webkit-mask-position: 0 0, clamp(1px, 0.22cqw, 2.2px) clamp(1.2px, 0.26cqw, 2.4px);
              mask-position: 0 0, clamp(1px, 0.22cqw, 2.2px) clamp(1.2px, 0.26cqw, 2.4px);
      -webkit-mask-composite: xor;
              mask-composite: subtract;
      opacity: var(--rim, 0.54);
    }
    .no-piece--lit { --exposure: 0.98; --shade: 0.14; --rim: 0.78; }
    .no-piece--leaf { --exposure: 0.84; --shade: 0.28; --rim: 0.44; }
    .no-piece--stone { --exposure: 0.82; --shade: 0.32; --rim: 0.38; }
    .no-piece--head { --exposure: 0.94; --shade: 0.14; --rim: 0.42; }
    .no-piece--flip { transform: scaleX(-1); }

    /* Interactive buttons (musicians, leaf, lily-pad drum) */
    .no-tap-btn {
      position: absolute;
      border: 0;
      padding: 0;
      background: transparent;
      border-radius: 42%;
      cursor: pointer;
      pointer-events: auto;
      transform-origin: 50% 92%;
      -webkit-tap-highlight-color: transparent;
      transition: transform 0.14s ease;
    }
    .no-tap-btn:focus-visible {
      outline: 3px solid #ffe494;
      outline-offset: 4px;
      border-radius: 18px;
    }
    .no-tap-btn .no-piece {
      position: relative;
      width: 100%;
      height: 100%;
    }
    .no-tap-btn.is-singing { animation: no-sing-pop 0.38s ease; }
    .no-tap-btn.is-happy { animation: no-happy-hop 0.6s cubic-bezier(0.22, 0.9, 0.36, 1); }
    .no-tap-btn.is-hint .no-piece img {
      filter: saturate(1.08) brightness(1.06) drop-shadow(0 0 14px rgba(255, 224, 118, 0.95));
      animation: no-hint-glow 1.2s ease-in-out infinite;
    }
    .no-tap-btn.is-drum-hit { animation: no-drum-thump 0.18s ease; }
    .no-tap-btn.is-leaf-rustle { animation: no-leaf-rustle 0.45s ease-in-out; }

    /* Hedgehog & Dancer reaction animations */
    .no-hh { transform-origin: 50% 96%; }
    .no-hh.is-hop { animation: no-happy-hop 0.56s ease; }
    .no-hh.is-hmm { animation: no-hmm-tilt 0.56s ease; }
    .no-hh.is-beat { animation: no-beat-nod 0.28s ease; }

    .no-dancer { transform-origin: 50% 95%; }
    .no-dancer.is-step { animation: no-dance-step 0.28s ease; }
    .no-dancer.is-spin { animation: no-dance-spin 0.72s cubic-bezier(0.22, 0.95, 0.36, 1); }

    /* Stone highlight ring (only on active beat during demo or on newly solved stone) */
    .no-stone-ring {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      border: 2px solid rgba(255, 228, 132, 0.82);
      box-shadow: 0 0 12px rgba(255, 212, 92, 0.58), inset 0 0 8px rgba(255, 228, 132, 0.35);
    }
    .no-head-pop { animation: no-head-pop 0.42s cubic-bezier(0.22, 1.26, 0.36, 1) both; }

    /* Fireflies (code effect — fly out of reeds and glow in the dusk sky) */
    .no-firefly {
      position: absolute;
      pointer-events: none;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, #ffffff 0%, #fff4a8 18%, rgba(255, 220, 92, 0.58) 42%, rgba(255, 198, 64, 0.18) 65%, transparent 78%);
      box-shadow: 0 0 12px rgba(255, 224, 102, 0.52);
      transition: left 1.05s cubic-bezier(0.22, 0.85, 0.32, 1),
                  top 1.05s cubic-bezier(0.22, 0.85, 0.32, 1),
                  opacity 0.4s ease;
    }
    .no-firefly.is-bobbing {
      animation: no-firefly-bob 2.8s ease-in-out infinite alternate;
    }

    /* Floating golden music notes (code effect only) */
    .no-note-fx {
      position: absolute;
      pointer-events: none;
      color: #ffe994;
      font: 700 2.6cqw/1 system-ui, sans-serif;
      text-shadow: 0 0 1cqw rgba(255, 216, 94, 0.85), 0 2px 4px rgba(10, 14, 24, 0.7);
      animation: no-note-float 0.95s ease-out forwards;
    }
    .no-stage.is-portrait .no-note-fx { font-size: 6.4cqw; }

    /* Thin floating top HUD (exact pattern from Word Garden / Pond in a Jar) */
    .no-hud-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      z-index: 20;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }
    .no-hud-left, .no-hud-right {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .no-hud-right {
      position: relative;
      flex-direction: column;
      align-items: flex-end;
    }
    .no-say-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 2px solid rgba(255, 232, 168, 0.72);
      background: linear-gradient(145deg, #f6c86c, #d48824);
      color: #1c1204;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(8, 12, 24, 0.48);
      flex: none;
    }
    .no-say-btn:active { transform: scale(0.94); }
    .no-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .no-dots-pill {
      background: rgba(15, 20, 36, 0.72);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(246, 200, 108, 0.42);
      border-radius: 99px;
      padding: 8px 12px;
      box-shadow: 0 3px 10px rgba(8, 10, 22, 0.36);
    }
    .no-dots-pill .kit-dots { gap: 8px; }
    .no-dots-pill .kit-dot { width: 12px; height: 12px; background: rgba(255, 244, 210, 0.28); }
    .no-dots-pill .kit-dot.done { background: #ffe47a; box-shadow: 0 0 9px rgba(255, 224, 102, 0.85); }

    .no-info-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 200, 108, 0.55);
      background: rgba(15, 20, 36, 0.72);
      backdrop-filter: blur(6px);
      color: #fff6dc;
      font: 800 18px/1 'Fredoka', 'Heebo', sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 3px 10px rgba(8, 10, 22, 0.36);
    }
    .no-parent-note {
      margin-top: 6px;
      max-width: min(310px, calc(100vw - 32px));
      background: rgba(18, 24, 42, 0.95);
      border: 1.5px solid rgba(246, 200, 108, 0.55);
      border-radius: 16px;
      padding: 12px 14px;
      color: #f7f4ec;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
      font-size: 0.9rem;
      line-height: 1.45;
    }
    .no-parent-note[hidden] { display: none; }
    .no-parent-note h2 { margin: 0 0 6px; font-size: 1rem; color: #f6c86c; }
    .no-parent-note p { margin: 0; color: #cfd6e8; font-size: 0.86rem; }

    /* End-of-step overlay (uses EDKit.end) */
    .no-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(10, 14, 28, 0.78);
      backdrop-filter: blur(7px);
      z-index: 25;
      padding: 18px;
    }
    .no-end-overlay[hidden] { display: none; }
    .no-end-overlay .kit-end {
      background: rgba(20, 27, 46, 0.96);
      border: 2px solid rgba(246, 200, 108, 0.62);
      border-radius: 26px;
      padding: 24px 26px;
      color: #faf6ea;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
      max-width: 400px;
      width: 100%;
    }
    .no-end-overlay .kit-end p { color: #d5dce9; }
    .no-end-overlay .btn--ghost {
      color: #faf6ea;
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    /* Keyframes */
    @keyframes no-sing-pop {
      0%, 100% { transform: scale(1); }
      35%      { transform: scale(1.07, 0.95) translateY(-3%); }
      70%      { transform: scale(0.98, 1.04); }
    }
    @keyframes no-happy-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      38%      { transform: translateY(-9%) scale(1.05, 0.96); }
      72%      { transform: translateY(0) scale(0.97, 1.03); }
    }
    @keyframes no-hmm-tilt {
      0%, 100% { transform: rotate(0deg); }
      40%      { transform: rotate(-6deg); }
      75%      { transform: rotate(3deg); }
    }
    @keyframes no-beat-nod {
      0%, 100% { transform: rotate(0deg) scale(1); }
      45%      { transform: rotate(4deg) translateY(-3%); }
    }
    @keyframes no-drum-thump {
      0%, 100% { transform: scale(1); }
      45%      { transform: scale(1.08, 0.91); }
    }
    @keyframes no-leaf-rustle {
      0%, 100% { transform: rotate(0deg); }
      30%      { transform: rotate(-5deg); }
      65%      { transform: rotate(4deg); }
    }
    @keyframes no-dance-step {
      0%, 100% { transform: translateY(0) scale(1); }
      45%      { transform: translateY(-8%) scale(1.06, 0.95); }
    }
    @keyframes no-dance-spin {
      0%   { transform: translateY(0) scale(1) rotate(0deg); }
      35%  { transform: translateY(-12%) scale(1.08) rotate(-8deg); }
      65%  { transform: translateY(-10%) scale(1.08) rotate(8deg); }
      100% { transform: translateY(0) scale(1) rotate(0deg); }
    }
    @keyframes no-hint-glow {
      0%, 100% { filter: saturate(1.04) brightness(1.02) drop-shadow(0 0 8px rgba(255, 224, 118, 0.72)); }
      50%      { filter: saturate(1.14) brightness(1.12) drop-shadow(0 0 18px rgba(255, 232, 136, 1)); }
    }
    @keyframes no-head-pop {
      0%   { transform: scale(0.2) translateY(18%); opacity: 0; }
      70%  { transform: scale(1.12) translateY(-4%); opacity: 1; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    @keyframes no-firefly-bob {
      from { transform: translate(-50%, -50%) scale(0.92); opacity: 0.86; }
      to   { transform: translate(-50%, -58%) scale(1.12); opacity: 1; }
    }
    @keyframes no-note-float {
      0%   { transform: translate(-50%, 0) scale(0.65); opacity: 0; }
      22%  { opacity: 1; }
      100% { transform: translate(calc(-50% + var(--dx, 8px)), -38px) scale(1.12); opacity: 0; }
    }
    @keyframes no-ripple-out {
      0%   { transform: scale(0.86); opacity: 0.85; }
      100% { transform: scale(1.38); opacity: 0; }
    }

    /* Compact HUD for landscape phone / short viewports */
    @media (max-height: 440px) and (orientation: landscape) {
      .no-hud-top { top: 6px; left: 8px; right: 8px; }
      .no-say-btn { width: 44px; height: 44px; font-size: 20px; }
      .no-info-btn { width: 38px; height: 38px; font-size: 16px; }
      .no-dots-pill { padding: 6px 10px; }
      .no-end-overlay .kit-end { padding: 14px 18px; }
      .no-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .no-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 6px 0 4px; }
      .no-end-overlay .kit-end p { margin-bottom: 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .no-firefly.is-bobbing, .no-tap-btn.is-hint .no-piece img, .no-say-btn.nudge { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('no-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'step1';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      EDVoice.warm([
        'no-s1-ask', 'no-s2-ask-slow', 'no-s2-ask-fast',
        'no-s3-ask', 'no-s4-ask', 'no-concert-done',
      ], lang);
    }

    /* ---- Warm Web Audio Instrument Engine (never overlaps with speech) ---- */
    let audioCtx = null;
    let masterGain = null;
    const activeNodes = new Set();

    function ensureAudio() {
      if (window.EDSound && EDSound.quiet()) return null;
      if (window.EDSound) EDSound.wake();
      if (!audioCtx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        try {
          audioCtx = new Ctor();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = 0.86;
          masterGain.connect(audioCtx.destination);
        } catch {
          return null;
        }
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function trackNode(node, ms) {
      activeNodes.add(node);
      node.onended = () => activeNodes.delete(node);
      setTimeout(() => activeNodes.delete(node), ms + 120);
    }

    function hushInstruments() {
      activeNodes.forEach((node) => {
        try { node.stop(); } catch { /* already ended */ }
      });
      activeNodes.clear();
    }

    function playFrogNote(dur = 0.44, offsetSec = 0) {
      const ac = ensureAudio();
      if (!ac) return;
      const at = ac.currentTime + 0.02 + offsetSec;
      const osc = ac.createOscillator();
      const sub = ac.createOscillator();
      const over = ac.createOscillator();
      const subG = ac.createGain();
      const overG = ac.createGain();
      const filt = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(130.81, at); /* C3 */
      sub.type = 'sine';
      sub.frequency.setValueAtTime(65.41, at);  /* C2 warmth */
      over.type = 'sine';
      over.frequency.setValueAtTime(261.63, at);
      subG.gain.value = 0.42;
      overG.gain.value = 0.16;

      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(560, at);
      filt.frequency.exponentialRampToValueAtTime(340, at + dur);

      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.28, at + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.16, at + dur * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

      osc.connect(filt);
      sub.connect(subG).connect(filt);
      over.connect(overG).connect(filt);
      filt.connect(gain).connect(masterGain);

      [osc, sub, over].forEach((n) => {
        n.start(at);
        n.stop(at + dur + 0.03);
        trackNode(n, (offsetSec + dur) * 1000);
      });
    }

    function playDuckNote(dur = 0.40, offsetSec = 0) {
      const ac = ensureAudio();
      if (!ac) return;
      const at = ac.currentTime + 0.02 + offsetSec;
      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const g2 = ac.createGain();
      const filt = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(392.0, at); /* G4 */
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(392.0, at);
      g2.gain.value = 0.34;

      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(980, at);
      filt.Q.setValueAtTime(1.9, at);

      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.19, at + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.12, at + dur * 0.68);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

      osc1.connect(filt);
      osc2.connect(g2).connect(filt);
      filt.connect(gain).connect(masterGain);

      [osc1, osc2].forEach((n) => {
        n.start(at);
        n.stop(at + dur + 0.03);
        trackNode(n, (offsetSec + dur) * 1000);
      });
    }

    function playBirdNote(dur = 0.38, offsetSec = 0) {
      const ac = ensureAudio();
      if (!ac) return;
      const at = ac.currentTime + 0.02 + offsetSec;
      const osc = ac.createOscillator();
      const over = ac.createOscillator();
      const overG = ac.createGain();
      const vib = ac.createOscillator();
      const vibG = ac.createGain();
      const gain = ac.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1046.5, at); /* C6 */
      osc.frequency.linearRampToValueAtTime(1108.73, at + dur * 0.45);
      osc.frequency.linearRampToValueAtTime(1046.5, at + dur);

      over.type = 'sine';
      over.frequency.setValueAtTime(2093.0, at);
      overG.gain.value = 0.07;

      vib.frequency.setValueAtTime(6.0, at);
      vibG.gain.setValueAtTime(9, at);
      vib.connect(vibG).connect(osc.frequency);

      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.linearRampToValueAtTime(0.16, at + 0.024);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

      osc.connect(gain);
      over.connect(overG).connect(gain);
      gain.connect(masterGain);

      [osc, over, vib].forEach((n) => {
        n.start(at);
        n.stop(at + dur + 0.03);
        trackNode(n, (offsetSec + dur) * 1000);
      });
    }

    function playDrumBeat(offsetSec = 0) {
      const ac = ensureAudio();
      if (!ac) return;
      const at = ac.currentTime + 0.015 + offsetSec;
      const body = ac.createOscillator();
      const bodyG = ac.createGain();
      const wood = ac.createOscillator();
      const woodG = ac.createGain();

      body.type = 'sine';
      body.frequency.setValueAtTime(195, at);
      body.frequency.exponentialRampToValueAtTime(88, at + 0.14);
      bodyG.gain.setValueAtTime(0.0001, at);
      bodyG.gain.linearRampToValueAtTime(0.32, at + 0.012);
      bodyG.gain.exponentialRampToValueAtTime(0.0001, at + 0.23);

      wood.type = 'triangle';
      wood.frequency.setValueAtTime(320, at);
      wood.frequency.exponentialRampToValueAtTime(170, at + 0.07);
      woodG.gain.setValueAtTime(0.0001, at);
      woodG.gain.linearRampToValueAtTime(0.11, at + 0.008);
      woodG.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);

      body.connect(bodyG).connect(masterGain);
      wood.connect(woodG).connect(masterGain);

      [body, wood].forEach((n) => {
        n.start(at);
        n.stop(at + 0.26);
        trackNode(n, (offsetSec + 0.26) * 1000);
      });
    }

    function playAnimalInstrument(animal, dur, offsetSec = 0) {
      if (animal === 'frog') playFrogNote(dur || 0.44, offsetSec);
      else if (animal === 'duck') playDuckNote(dur || 0.40, offsetSec);
      else if (animal === 'bird') playBirdNote(dur || 0.38, offsetSec);
    }

    const onPause = () => {
      hushInstruments();
      if (audioCtx && audioCtx.state === 'running') audioCtx.suspend().catch(() => {});
    };
    const onResume = () => {
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    };
    window.addEventListener('edpause', onPause);
    window.addEventListener('edresume', onResume);

    /* ---- Build Stage DOM ---- */
    root.innerHTML = `
      <div class="no-stage" id="no-stage">
        <div class="no-backdrop" aria-hidden="true">
          <img id="no-backdrop-img" src="${ART.bg}" alt="">
        </div>

        <div class="no-world" id="no-world">
          <img class="no-bg" id="no-bg-img" src="${ART.bg}" alt="" draggable="false">
          <div class="no-dusk-tint" id="no-dusk-tint" aria-hidden="true"></div>
          <div id="no-lanterns" aria-hidden="true"></div>
          <div class="no-moon-rise" id="no-moon-rise" aria-hidden="true"></div>
          <div class="no-layer no-layer--ripples" id="no-ripples"></div>
          <div class="no-layer no-layer--back" id="no-back"></div>
          <div class="no-layer no-layer--main" id="no-main"></div>
          <div class="no-layer no-layer--front" id="no-front"></div>
          <div class="no-layer no-layer--fx" id="no-fx"></div>
        </div>

        <div class="no-phone-fore" id="no-phone-fore" hidden></div>

        <div class="no-hud-top" dir="${dir}">
          <div class="no-hud-left">
            <button type="button" class="no-say-btn" id="no-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="no-dots-pill" id="no-dots-pill"></div>
          </div>
          <div class="no-hud-right">
            <button type="button" class="no-info-btn" id="no-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="no-parent-note" id="no-parent-note" hidden>
              <h2 id="no-ask-text"></h2>
              <p>${t.tip}</p>
            </div>
          </div>
        </div>

        <div class="no-end-overlay" id="no-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#no-stage');
    const backdropImg = root.querySelector('#no-backdrop-img');
    const worldEl = root.querySelector('#no-world');
    const bgImg = root.querySelector('#no-bg-img');
    const duskTintEl = root.querySelector('#no-dusk-tint');
    const lanternsEl = root.querySelector('#no-lanterns');
    const moonRiseEl = root.querySelector('#no-moon-rise');
    const ripplesLayer = root.querySelector('#no-ripples');
    const backLayer = root.querySelector('#no-back');
    const mainLayer = root.querySelector('#no-main');
    const frontLayer = root.querySelector('#no-front');
    const fxLayer = root.querySelector('#no-fx');
    const phoneForeEl = root.querySelector('#no-phone-fore');
    const sayBtn = root.querySelector('#no-say');
    const dotsPill = root.querySelector('#no-dots-pill');
    const infoBtn = root.querySelector('#no-info-btn');
    const parentNote = root.querySelector('#no-parent-note');
    const askTextEl = root.querySelector('#no-ask-text');
    const endOverlay = root.querySelector('#no-end');

    const LANDSCAPE_AR = 2560 / 1440;
    const PORTRAIT_AR = 1440 / 2560;

    let rounds = [];
    let roundIdx = 0;
    let round = null;
    let roundGen = 0;
    let isPortrait = false;
    let stageW = 1280;
    let stageH = 800;

    /* Per-step persistent progress (4 fireflies, concert memory, moon) */
    let firefliesLit = 0;
    let concertNotes = [];
    let moonRisen = false;

    /* Per-round live state */
    let phase = 'intro'; // 'intro' | 'answer' | 'done' | 'concert'
    let busy = false;
    let wrongCount = 0;
    let hhPose = 'waiting';
    let hhAnim = '';
    let animalPoses = { frog: 'idle', duck: 'idle', bird: 'idle' };
    let activeAnimals = new Set();
    let hintAnimal = null;
    let leafLifted = false;
    let leafPeekAnimal = null;
    let leafRustling = false;
    let drumHit = false;
    let drumHint = false;
    let snailPose = 'idle';
    let harePose = 'idle';
    let dancerAnim = { snail: '', hare: '' };
    let tapTimes = [];
    let userSeq = [];
    let solvedStoneAnimal = null;
    let activeStoneIdx = -1;
    let idleTimer = null;
    let speakingNow = false;
    let currentAskKey = '';

    /* ---- Coordinate Helpers (exact match to approved mock-up) ---- */
    function worldAr() { return isPortrait ? PORTRAIT_AR : LANDSCAPE_AR; }
    function sizesMap() { return isPortrait ? SIZE_PORTRAIT : SIZE_LANDSCAPE; }
    function padsMap() { return isPortrait ? PADS_PORTRAIT : PADS_LANDSCAPE; }

    function boxWorld(wx, wy, hWorld, artUrl) {
      const [nw, nh] = IMG_DIM[artUrl] || [300, 300];
      const wPct = hWorld * (nw / nh) / worldAr();
      return { left: wx - wPct / 2, top: wy - hWorld, width: wPct, height: hWorld };
    }

    function boxStage(cxPct, botPct, hPct, artUrl) {
      const [nw, nh] = IMG_DIM[artUrl] || [300, 300];
      const wPct = hPct * (stageH / stageW) * (nw / nh);
      return { left: cxPct - wPct / 2, top: botPct - hPct, width: wPct, height: hPct };
    }

    function boxCss(b, extra = '') {
      return `left:${b.left.toFixed(3)}%;top:${b.top.toFixed(3)}%;width:${b.width.toFixed(3)}%;height:${b.height.toFixed(3)}%;${extra}`;
    }

    function pieceHtml(artUrl, cls = '', style = '') {
      return `<span class="no-piece ${cls}" style="--art:url('${artUrl}');${style}"><img src="${artUrl}" alt="" draggable="false"></span>`;
    }

    function shadowHtml(b, cx, cy, wMul, hMul, ink, cast = false) {
      const w = b.width * wMul;
      const h = b.height * hMul;
      const r = { left: b.left + b.width * cx - w / 2, top: b.top + b.height * cy - h / 2, width: w, height: h };
      return `<span class="no-shadow${cast ? ' no-shadow--cast' : ''}" style="${boxCss(r, `--shadow-ink:${ink}`)}"></span>`;
    }

    function padRippleHtml(pad, active) {
      const w = pad.rw * (isPortrait ? 1.12 : 1.18);
      const h = pad.rh * (isPortrait ? 1.24 : 1.32);
      const ripCx = isPortrait && pad.ripCx != null ? pad.ripCx : pad.cx;
      const b = { left: ripCx - w / 2, top: pad.bottom - 1.2 - h / 2, width: w, height: h };
      return `<span class="no-ripple${active ? ' no-ripple--active' : ''}" style="${boxCss(b)}"></span>`;
    }

    function objRippleHtml(b, active, yFrac = 0.86, wScale = 1.22, hScale = 0.36) {
      const w = b.width * wScale;
      const h = b.height * hScale;
      const r = { left: b.left + b.width / 2 - w / 2, top: b.top + b.height * yFrac - h / 2, width: w, height: h };
      return `<span class="no-ripple${active ? ' no-ripple--active' : ''}" style="${boxCss(r)}"></span>`;
    }

    /* ---- Speech & Pause Coordination (speech and notes NEVER overlap) ---- */
    function sleep(ms) {
      return new Promise((resolve) => tm.later(resolve, ms));
    }

    function stopAllAudio() {
      speakingNow = false;
      hushInstruments();
      if (window.EDVoice) EDVoice.stop();
    }

    async function speak(keys, gen) {
      /* Stop any ringing note before speaking so speech and notes never overlap. */
      hushInstruments();
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice) return true;
      const list = Array.isArray(keys) ? keys.filter(Boolean) : [keys].filter(Boolean);
      if (!list.length) return true;
      speakingNow = true;
      try {
        const heard = await EDVoice.say(list, lang);
        if (gen != null && gen !== roundGen) return false;
        if (!heard) sayBtn.classList.add('nudge');
        return heard;
      } finally {
        speakingNow = false;
      }
    }

    function clearIdleTimer() {
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
    }

    function scheduleIdleReplay() {
      clearIdleTimer();
      const gen = roundGen;
      idleTimer = setTimeout(() => {
        if (gen !== roundGen || phase !== 'answer' || busy || speakingNow) return;
        replayRoundSound(false);
      }, 6000);
    }

    /* ---- Progressive Dusk Sky Darkening & Fireflies ---- */
    function updateAtmosphere() {
      /* Sky darkens gently over the 4 rounds (code tint below characters, keeping animal colors true). */
      const topAlphas = [0.10, 0.17, 0.24, 0.31, 0.36];
      const midAlphas = [0.02, 0.05, 0.08, 0.11, 0.14];
      const botAlphas = [0.10, 0.14, 0.18, 0.22, 0.26];
      const idx = Math.min(4, firefliesLit);
      duskTintEl.style.setProperty('--dusk-top', String(topAlphas[idx]));
      duskTintEl.style.setProperty('--dusk-mid', String(midAlphas[idx]));
      duskTintEl.style.setProperty('--dusk-bot', String(botAlphas[idx]));

      /* Lanterns */
      const lanterns = isPortrait ? [[18.0, 31.5], [84.0, 33.5]] : [[20.3, 37.5], [80.8, 35.5]];
      const sz = isPortrait ? 24 : 15;
      lanternsEl.innerHTML = lanterns.map(([lx, ly]) =>
        `<div class="no-lantern-glow" style="left:${(lx - sz / 2).toFixed(2)}%;top:${(ly - sz * 0.65).toFixed(2)}%;width:${sz}%;aspect-ratio:1;"></div>`
      ).join('');

      /* Moon rise halo positioned around the painted crescent moon */
      const mx = isPortrait ? 65.0 : 62.0;
      const my = isPortrait ? 13.0 : 14.5;
      const msz = isPortrait ? 44 : 26;
      moonRiseEl.style.left = `${mx}%`;
      moonRiseEl.style.top = `${my}%`;
      moonRiseEl.style.width = `${msz}%`;
      moonRiseEl.style.aspectRatio = '1';
      moonRiseEl.classList.toggle('is-risen', moonRisen);
    }

    function renderFireflies(animateNewIndex = -1) {
      const spots = isPortrait ? FIREFLY_SPOTS_PORTRAIT : FIREFLY_SPOTS_LANDSCAPE;
      const fsz = isPortrait ? 6.8 : 2.9;
      const reedStart = isPortrait ? { x: 26, y: 38 } : { x: 30, y: 48 };

      /* Keep existing firefly nodes if count matches and not resizing */
      fxLayer.querySelectorAll('.no-firefly').forEach((el) => el.remove());

      for (let i = 0; i < firefliesLit; i += 1) {
        const spot = spots[i];
        const ff = document.createElement('span');
        ff.className = 'no-firefly';
        ff.style.width = `${fsz}%`;
        ff.style.aspectRatio = '1';
        ff.style.animationDelay = `${(i * 0.55).toFixed(2)}s`;

        if (i === animateNewIndex) {
          ff.style.left = `${reedStart.x}%`;
          ff.style.top = `${reedStart.y}%`;
          ff.style.opacity = '0.3';
          fxLayer.appendChild(ff);
          void ff.offsetWidth;
          ff.style.left = `${spot.x}%`;
          ff.style.top = `${spot.y}%`;
          ff.style.opacity = '1';
          tm.later(() => ff.classList.add('is-bobbing'), 1080);
        } else {
          ff.style.left = `${spot.x}%`;
          ff.style.top = `${spot.y}%`;
          ff.classList.add('is-bobbing');
          fxLayer.appendChild(ff);
        }
      }
    }

    /* ---- Code-Only Transient Effects (floating musical notes & ripple rings) ---- */
    function spawnNoteFx(xPct, yPct, glyph = '♪', inPhoneFore = false) {
      const host = inPhoneFore ? phoneForeEl : fxLayer;
      const el = document.createElement('span');
      el.className = 'no-note-fx';
      const dx = (Math.random() - 0.5) * 24;
      el.textContent = glyph;
      el.style.cssText = `left:${xPct.toFixed(2)}%;top:${yPct.toFixed(2)}%;--dx:${dx.toFixed(0)}px;`;
      host.appendChild(el);
      tm.later(() => el.remove(), 980);
    }

    function spawnRipplePulse(b, inPhoneFore = false) {
      const host = inPhoneFore ? phoneForeEl : fxLayer;
      const w = b.width * 1.18;
      const h = b.height * 0.34;
      const r = { left: b.left + b.width / 2 - w / 2, top: b.top + b.height * 0.86 - h / 2, width: w, height: h };
      const el = document.createElement('span');
      el.className = 'no-ripple-pulse';
      el.style.cssText = boxCss(r);
      host.appendChild(el);
      tm.later(() => el.remove(), 800);
    }

    /* ---- Responsive Viewport Fitting (all 6 shoot-game sizes, zero scroll, zero clip) ---- */
    function applyLayout() {
      const r = stageEl.getBoundingClientRect();
      stageW = Math.max(240, r.width);
      stageH = Math.max(240, r.height);
      const ar = stageW / stageH;
      const wasPortrait = isPortrait;
      isPortrait = ar < 0.85;
      stageEl.classList.toggle('is-portrait', isPortrait);

      const bgSrc = isPortrait ? ART.bgPhone : ART.bg;
      if (bgImg.getAttribute('src') !== bgSrc) bgImg.src = bgSrc;
      if (backdropImg.getAttribute('src') !== bgSrc) backdropImg.src = bgSrc;

      let ww, wh, wl, wt;
      let wideFeather = false;

      if (isPortrait) {
        if (ar <= PORTRAIT_AR) {
          wh = stageH;
          ww = wh * PORTRAIT_AR;
          wl = (stageW - ww) / 2;
          wt = 0;
        } else {
          ww = stageW;
          wh = ww / PORTRAIT_AR;
          wl = 0;
          wt = (stageH - wh) * 0.5;
        }
      } else if (ar <= LANDSCAPE_AR) {
        wh = stageH;
        ww = wh * LANDSCAPE_AR;
        wl = (stageW - ww) / 2;
        wt = 0;
      } else {
        /* Wide / short viewport (1460x640, 844x390, 800x310): keep 100% vertical pond uncropped */
        wh = stageH;
        ww = wh * LANDSCAPE_AR;
        wl = (stageW - ww) / 2;
        wt = 0;
        wideFeather = (stageW - ww) > 6;
      }

      stageEl.classList.toggle('is-wide-feather', wideFeather);
      worldEl.style.left = `${wl.toFixed(1)}px`;
      worldEl.style.top = `${wt.toFixed(1)}px`;
      worldEl.style.width = `${ww.toFixed(1)}px`;
      worldEl.style.height = `${wh.toFixed(1)}px`;

      phoneForeEl.hidden = !isPortrait;
      updateAtmosphere();
      if (wasPortrait !== isPortrait || round) {
        renderScene();
        renderFireflies();
      }
    }

    /* ---- Scene Geometry & Rendering ---- */
    function isNarrowLandscape() {
      return !isPortrait && (stageW / stageH) < 1.5;
    }

    function getMusicianBox(animal, padNum, pose) {
      const pad = padsMap()[padNum];
      const sizes = sizesMap();
      const file = ANIMAL_ART[animal][pose];
      const lift = pose === 'happy' ? (isPortrait ? 1.0 : 1.5) : 0;
      const hW = sizes[animal] * (pose === 'happy' ? 1.04 : 1.0);
      const cx = isPortrait && animal === 'frog' && pad.cxWide ? pad.cxWide : pad.cx;
      return { b: boxWorld(cx, pad.bottom - lift, hW, file), pad, file };
    }

    function getLeafBox() {
      const file = leafLifted ? ART.leafLifted : ART.leafDown;
      const hW = isPortrait ? (leafLifted ? 12.8 : 12.4) : (leafLifted ? 19.6 : 19.0);
      const b = isPortrait
        ? boxWorld(67.2, 39.0, hW, file)
        : boxWorld(31.2, 53.2, hW, file);
      return { b, file };
    }

    function getDrumBox() {
      const file = drumHit ? ART.drumHit : ART.drumIdle;
      if (isPortrait) {
        return { b: boxStage(50.0, 84.5, drumHit ? 12.8 : 13.7, file), file, inPhoneFore: true };
      }
      return { b: boxWorld(53.5, 90.0, drumHit ? 22.8 : 24.0, file), file, inPhoneFore: false };
    }

    function renderScene() {
      ripplesLayer.innerHTML = '';
      backLayer.innerHTML = '';
      mainLayer.innerHTML = '';
      frontLayer.innerHTML = '';
      phoneForeEl.innerHTML = '';
      if (!round) return;

      const narrow = isNarrowLandscape();
      const sizes = sizesMap();

      /* ---- Step 1: Rooted Reed Leaf + Peeking Animal on Right Answer ---- */
      if (round.step === 1) {
        const { b: leafBox, file: leafFile } = getLeafBox();
        let backHtml = '';
        if (leafLifted && leafPeekAnimal) {
          const pFile = ANIMAL_ART[leafPeekAnimal].singing;
          const pH = Math.min(sizes[leafPeekAnimal] * (isPortrait ? 0.64 : 0.72), isPortrait ? 8.4 : 11.4);
          const pb = isPortrait
            ? boxWorld(64.2, 38.6, pH, pFile)
            : boxWorld(28.8, 53.0, pH, pFile);
          backHtml += shadowHtml(pb, 0.50, 0.95, 0.78, 0.16, '10 18 12');
          backHtml += pieceHtml(pFile, 'no-piece--lit', boxCss(pb));
        }
        backHtml += shadowHtml(leafBox, 0.76, 0.95, 0.44, 0.12, '10 18 12');
        backHtml += `<button type="button" class="no-tap-btn${leafRustling ? ' is-leaf-rustle' : ''}" id="no-leaf-btn" style="${boxCss(leafBox)}" aria-label="${t.leafAria}">${pieceHtml(leafFile, 'no-piece--leaf')}</button>`;
        backLayer.innerHTML = backHtml;
        backLayer.querySelector('#no-leaf-btn')?.addEventListener('click', () => handleLeafTap());
      }

      /* ---- Hedgehog Conductor ---- */
      let hhWx, hhWy, hhScale, hhFlip;
      if (round.step === 2) {
        hhWx = isPortrait ? 74.5 : (narrow ? 79.0 : 81.5);
        hhWy = isPortrait ? 43.8 : 56.8;
        hhScale = isPortrait ? 0.88 : 0.94;
        hhFlip = true;
      } else {
        hhWx = isPortrait ? 24.5 : (narrow ? 21.0 : 18.5);
        hhWy = isPortrait ? (round.step === 4 ? 43.8 : 45.4) : 69.5;
        hhScale = isPortrait ? 0.93 : 1.0;
        hhFlip = false;
      }
      const hhFile = HEDGEHOG_ART[hhPose] || ART.hedgehogWaiting;
      const hhB = boxWorld(hhWx, hhWy, sizes.hedgehog * hhScale, hhFile);
      const hhLit = hhPose === 'cheering' || hhPose === 'conducting';
      const hhCls = `no-hh${hhLit ? ' no-piece--lit' : ''}${hhFlip ? ' no-piece--flip' : ''}${hhAnim ? ' ' + hhAnim : ''}`;
      mainLayer.insertAdjacentHTML('beforeend',
        shadowHtml(hhB, 0.48, 0.98, 0.96, 0.16, '14 22 14', true) +
        shadowHtml(hhB, 0.50, 0.95, 0.72, 0.10, '10 16 10') +
        `<span class="no-piece ${hhCls}" data-role="hedgehog" style="--art:url('${hhFile}');${boxCss(hhB)}"><img src="${hhFile}" alt="" draggable="false"></span>`
      );

      /* ---- Step 2: Dancers on Mossy Left Shore + Big Lily-Pad Drum ---- */
      if (round.step === 2) {
        const hareFile = DANCER_ART.hare[harePose];
        const snailFile = DANCER_ART.snail[snailPose];
        const hareH = sizes.hare * (harePose !== 'idle' ? 1.04 : 1.0);
        const snailH = sizes.snail * (snailPose !== 'idle' ? 1.08 : 1.0);

        const hb = isPortrait
          ? boxWorld(22.0, harePose !== 'idle' ? 46.0 : 47.0, hareH, hareFile)
          : boxWorld(narrow ? 18.0 : 13.5, harePose !== 'idle' ? 66.2 : 67.4, hareH, hareFile);
        const sb = isPortrait
          ? boxWorld(34.5, 47.4, snailH, snailFile)
          : boxWorld(narrow ? 28.0 : 23.6, 72.0, snailH, snailFile);

        const hareCls = `no-dancer${harePose !== 'idle' ? ' no-piece--lit' : ''}${dancerAnim.hare ? ' ' + dancerAnim.hare : ''}`;
        const snailCls = `no-dancer${snailPose !== 'idle' ? ' no-piece--lit' : ''}${dancerAnim.snail ? ' ' + dancerAnim.snail : ''}`;

        mainLayer.insertAdjacentHTML('beforeend',
          shadowHtml(hb, 0.44, 0.99, 0.98, 0.14, '14 22 14', true) +
          shadowHtml(hb, 0.49, 0.96, 0.72, 0.09, '10 16 10') +
          `<span class="no-piece ${hareCls}" data-dancer="hare" style="--art:url('${hareFile}');${boxCss(hb)}"><img src="${hareFile}" alt="" draggable="false"></span>` +
          shadowHtml(sb, 0.54, 0.98, 1.06, 0.22, '14 22 14', true) +
          shadowHtml(sb, 0.50, 0.94, 0.88, 0.14, '10 16 10') +
          `<span class="no-piece ${snailCls}" data-dancer="snail" style="--art:url('${snailFile}');${boxCss(sb)}"><img src="${snailFile}" alt="" draggable="false"></span>`
        );

        /* Big Lily-Pad Drum */
        const { b: db, file: drumFile, inPhoneFore } = getDrumBox();
        const drumHost = inPhoneFore ? phoneForeEl : frontLayer;
        const ripHost = inPhoneFore ? phoneForeEl : ripplesLayer;
        ripHost.insertAdjacentHTML('beforeend', `<span id="no-drum-ripple" class="no-ripple${drumHit ? ' no-ripple--active' : ''}" style="${boxCss({ left: db.left + db.width / 2 - (db.width * 1.28) / 2, top: db.top + db.height * 0.84 - (db.height * 0.38) / 2, width: db.width * 1.28, height: db.height * 0.38 })}"></span>`);
        drumHost.insertAdjacentHTML('beforeend',
          shadowHtml(db, 0.50, 0.91, 1.04, 0.30, '6 14 22', true) +
          shadowHtml(db, 0.50, 0.88, 0.86, 0.22, '4 10 16') +
          `<button type="button" class="no-tap-btn${drumHit ? ' is-drum-hit' : ''}${drumHint ? ' is-hint' : ''}" id="no-drum-btn" style="${boxCss(db)}" aria-label="${t.drumAria}">${pieceHtml(drumFile, drumHit ? 'no-piece--lit' : '')}</button>`
        );
        drumHost.querySelector('#no-drum-btn')?.addEventListener('pointerdown', (e) => {
          if (e.button > 0) return;
          e.preventDefault();
          handleDrumTap();
        });
        drumHost.querySelector('#no-drum-btn')?.addEventListener('click', (e) => {
          if (e.detail === 0) handleDrumTap();
        });

        /* During the end-of-step concert, invite the 3 musicians onto the lily pads to play along! */
        if (phase === 'concert') {
          renderMusicians(['frog', 'duck', 'bird'], { frog: 1, duck: 2, bird: 3 });
        }
        return;
      }

      /* ---- Steps 1, 3, 4: Musicians on Painted Lily Pads (back pad 2 rendered before pads 1 & 3) ---- */
      renderMusicians(round.animals, round.padMap);

      /* ---- Step 4: Pattern Stones in Open Lower Pond Water ---- */
      if (round.step === 4) {
        renderPatternStones();
      }
    }

    function renderMusicians(animals, padMap) {
      /* Draw pad 2 (upper-center) first so foreground pads 1 & 3 layer naturally in front. */
      const ordered = [...animals].sort((a, b) => {
        const pa = padMap[a];
        const pb = padMap[b];
        const rank = (p) => (p === 2 ? 0 : 1);
        return rank(pa) - rank(pb);
      });

      ordered.forEach((animal) => {
        const padNum = padMap[animal];
        const pose = animalPoses[animal] || 'idle';
        const isLit = activeAnimals.has(animal) || pose === 'singing' || pose === 'happy';
        const { b, pad, file } = getMusicianBox(animal, padNum, pose);
        const shY = pose === 'happy' ? 1.04 : 0.96;

        ripplesLayer.insertAdjacentHTML('beforeend', padRippleHtml(pad, isLit));
        const btnCls = `no-tap-btn${pose === 'singing' ? ' is-singing' : ''}${pose === 'happy' ? ' is-happy' : ''}${hintAnimal === animal ? ' is-hint' : ''}`;
        mainLayer.insertAdjacentHTML('beforeend',
          shadowHtml(b, 0.52, shY + 0.02, 0.94, 0.16, '10 22 14', true) +
          shadowHtml(b, 0.50, shY, 0.72, 0.10, '8 16 10') +
          `<button type="button" class="${btnCls}" data-animal="${animal}" style="${boxCss(b)}" aria-label="${t.animals[animal]}">${pieceHtml(file, isLit ? 'no-piece--lit' : '')}</button>`
        );
      });

      mainLayer.querySelectorAll('.no-tap-btn[data-animal]').forEach((btn) => {
        btn.addEventListener('click', () => handleAnimalTap(btn.dataset.animal));
      });
    }

    function renderPatternStones() {
      const total = round.shown.length + 1; /* 5 for AB, 6 for AAB/ABC/ABB */
      const specs5 = [
        { wx: 31.0, wy: 87.5, sx: 18.7, sy: 79.2, scale: 0.98, rot: -2.8, flip: false },
        { wx: 42.5, wy: 89.2, sx: 34.4, sy: 83.2, scale: 1.02, rot:  2.0, flip: true  },
        { wx: 54.0, wy: 89.8, sx: 50.0, sy: 85.4, scale: 0.98, rot: -1.6, flip: false },
        { wx: 65.5, wy: 89.0, sx: 65.6, sy: 83.2, scale: 1.03, rot:  2.4, flip: true  },
        { wx: 77.5, wy: 87.0, sx: 81.3, sy: 79.2, scale: 1.00, rot: -2.0, flip: false },
      ];
      const specs6 = [
        { wx: 28.0, wy: 86.8, sx: 17.8, sy: 78.6, scale: 0.97, rot: -2.6, flip: false },
        { wx: 38.0, wy: 88.8, sx: 30.7, sy: 82.6, scale: 1.02, rot:  1.8, flip: true  },
        { wx: 48.0, wy: 89.8, sx: 43.6, sy: 85.0, scale: 0.99, rot: -1.4, flip: false },
        { wx: 58.0, wy: 89.8, sx: 56.4, sy: 85.0, scale: 1.03, rot:  2.2, flip: true  },
        { wx: 68.0, wy: 88.8, sx: 69.3, sy: 82.6, scale: 0.98, rot: -1.9, flip: false },
        { wx: 78.0, wy: 86.8, sx: 82.2, sy: 78.6, scale: 1.01, rot:  2.0, flip: true  },
      ];
      const specs = total === 5 ? specs5 : specs6;
      const host = isPortrait ? phoneForeEl : frontLayer;
      const ripHost = isPortrait ? phoneForeEl : ripplesLayer;
      const stoneH = isPortrait ? (total === 5 ? 5.20 : 4.45) : (total === 5 ? 10.6 : 9.8);

      specs.forEach((st, idx) => {
        const isLast = idx === total - 1;
        const animal = isLast ? solvedStoneAnimal : round.shown[idx];
        const isLit = idx === activeStoneIdx || (isLast && Boolean(solvedStoneAnimal));
        const sb = isPortrait
          ? boxStage(st.sx, st.sy, stoneH * st.scale, ART.stoneBlank)
          : boxWorld(st.wx, st.wy, stoneH * st.scale, ART.stoneBlank);

        ripHost.insertAdjacentHTML('beforeend', objRippleHtml(sb, isLit, 0.86, 1.18, 0.36));
        const tf = `${st.flip ? 'scaleX(-1) ' : ''}rotate(${st.rot}deg)`;
        host.insertAdjacentHTML('beforeend',
          shadowHtml(sb, 0.50, 0.90, 1.02, 0.28, '6 14 22', true) +
          pieceHtml(ART.stoneBlank, isLit ? 'no-piece--stone no-piece--lit' : 'no-piece--stone', boxCss(sb, `transform:${tf};`))
        );

        if (animal) {
          const headArt = ANIMAL_ART[animal].head;
          const headH = sb.height * 0.78;
          const hb = isPortrait
            ? boxStage(sb.left + sb.width * 0.50, sb.top + sb.height * 0.66, headH, headArt)
            : boxWorld(sb.left + sb.width * 0.50, sb.top + sb.height * 0.66, headH, headArt);
          host.insertAdjacentHTML('beforeend',
            shadowHtml(hb, 0.50, 0.92, 0.72, 0.16, '14 18 14') +
            pieceHtml(headArt, `no-piece--head${isLast ? ' no-head-pop' : ''}`, boxCss(hb))
          );
        }

        if (isLit) {
          const rb = { left: sb.left - sb.width * 0.06, top: sb.top - sb.height * 0.10, width: sb.width * 1.12, height: sb.height * 1.12 };
          host.insertAdjacentHTML('beforeend', `<span class="no-stone-ring" style="${boxCss(rb)}"></span>`);
        }
      });
    }

    /* ---- Musical Playback Sequences ---- */
    async function singOneAnimal(animal, dur = 0.42, gen = roundGen) {
      if (gen !== roundGen) return;
      animalPoses[animal] = 'singing';
      activeAnimals.add(animal);
      renderScene();
      playAnimalInstrument(animal, dur);

      const padNum = round.padMap && round.padMap[animal];
      if (padNum) {
        const { b } = getMusicianBox(animal, padNum, 'singing');
        spawnRipplePulse(b, false);
        spawnNoteFx(b.left + b.width * 0.5, b.top - 1.5, Math.random() < 0.5 ? '♪' : '♫', false);
      }

      await sleep(Math.round(dur * 1000) + 60);
      if (gen !== roundGen) return;
      if (animalPoses[animal] === 'singing') animalPoses[animal] = 'idle';
      activeAnimals.delete(animal);
      renderScene();
    }

    async function playHiddenLeafNote(gen) {
      if (gen !== roundGen) return;
      leafRustling = true;
      renderScene();
      playAnimalInstrument(round.target, 0.46);

      const { b: lb } = getLeafBox();
      spawnNoteFx(lb.left + lb.width * 0.36, lb.top - 1.5, '♪', false);

      await sleep(500);
      if (gen !== roundGen) return;
      leafRustling = false;
      renderScene();
    }

    async function playDemoTune(seq, spacingMs, gen, highlightStones = false) {
      hhPose = 'conducting';
      hhAnim = 'is-beat';
      renderScene();

      for (let i = 0; i < seq.length; i += 1) {
        if (gen !== roundGen) return;
        const animal = seq[i];
        if (highlightStones) activeStoneIdx = i;
        hhAnim = 'is-beat';
        animalPoses[animal] = 'singing';
        activeAnimals.add(animal);
        renderScene();
        playAnimalInstrument(animal, 0.38);

        const padNum = round.padMap && round.padMap[animal];
        if (padNum) {
          const { b } = getMusicianBox(animal, padNum, 'singing');
          spawnNoteFx(b.left + b.width * 0.5, b.top - 1.5, i % 2 === 0 ? '♪' : '♫', false);
        }

        await sleep(Math.max(320, spacingMs - 110));
        if (gen !== roundGen) return;
        animalPoses[animal] = 'idle';
        activeAnimals.delete(animal);
        hhAnim = '';
        renderScene();
        await sleep(110);
      }

      if (gen !== roundGen) return;
      activeStoneIdx = -1;
      hhPose = round.step === 4 ? 'hmm' : 'waiting';
      renderScene();
    }

    async function playDrumDemo(target, gen) {
      const gapMs = target === 'slow' ? 880 : 280;
      const beats = target === 'slow' ? 3 : 4;
      hhPose = 'conducting';
      for (let i = 0; i < beats; i += 1) {
        if (gen !== roundGen) return;
        drumHit = true;
        hhAnim = 'is-beat';
        if (target === 'slow') {
          snailPose = i % 2 === 0 ? 'dance1' : 'dance2';
          dancerAnim.snail = 'is-step';
        } else {
          harePose = i % 2 === 0 ? 'dance1' : 'dance2';
          dancerAnim.hare = 'is-step';
        }
        renderScene();
        playDrumBeat();
        const { b: db, inPhoneFore } = getDrumBox();
        spawnNoteFx(db.left + db.width * 0.72, db.top - 2.0, i % 2 === 0 ? '♪' : '♫', inPhoneFore);

        await sleep(150);
        if (gen !== roundGen) return;
        drumHit = false;
        hhAnim = '';
        dancerAnim.snail = '';
        dancerAnim.hare = '';
        renderScene();
        if (i < beats - 1) await sleep(Math.max(110, gapMs - 150));
      }
      if (gen !== roundGen) return;
      snailPose = 'idle';
      harePose = 'idle';
      hhPose = 'waiting';
      renderScene();
    }

    async function replayRoundSound(withSpeech = true) {
      if (phase === 'done' || phase === 'concert' || busy) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();

      if (round.step === 1) {
        if (withSpeech) {
          await speak([currentAskKey], gen);
          if (gen !== roundGen) return;
          await sleep(260);
        }
        if (gen !== roundGen) return;
        await playHiddenLeafNote(gen);
      } else if (round.step === 2) {
        if (withSpeech) {
          await speak([currentAskKey], gen);
        } else if (tapTimes.length === 0) {
          busy = true;
          await playDrumDemo(round.target, gen);
          busy = false;
        }
      } else if (round.step === 3) {
        busy = true;
        // The demonstration starts from the beginning, so the child's echo must too.
        userSeq = [];
        hintAnimal = wrongCount >= 2 ? round.seq[0] : null;
        if (withSpeech) {
          await speak([currentAskKey], gen);
          if (gen !== roundGen) return;
          await sleep(260);
        }
        if (gen !== roundGen) return;
        await playDemoTune(round.seq, wrongCount >= 2 ? 780 : 540, gen, false);
        busy = false;
      } else if (round.step === 4) {
        busy = true;
        if (withSpeech) {
          await speak([currentAskKey], gen);
          if (gen !== roundGen) return;
          await sleep(240);
        }
        if (gen !== roundGen) return;
        await playDemoTune(round.shown, wrongCount >= 2 ? 740 : 500, gen, true);
        busy = false;
      }
      if (gen === roundGen && phase === 'answer') scheduleIdleReplay();
    }

    /* ---- Interaction Handlers ---- */
    async function handleLeafTap() {
      if (round.step !== 1 || phase !== 'answer' || busy) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      await playHiddenLeafNote(gen);
      if (gen === roundGen && phase === 'answer') scheduleIdleReplay();
    }

    async function handleAnimalTap(animal) {
      if (busy || phase !== 'answer') return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();

      /* ---- STEP 1: HIGH OR LOW ---- */
      if (round.step === 1) {
        busy = true;
        const isRight = animal === round.target;

        if (isRight) {
          phase = 'done';
          leafLifted = true;
          leafPeekAnimal = animal;
          animalPoses[animal] = 'happy';
          activeAnimals.add(animal);
          hintAnimal = null;
          hhPose = 'cheering';
          hhAnim = 'is-hop';
          firefliesLit = Math.min(4, firefliesLit + 1);
          concertNotes.push(animal);
          updateAtmosphere();
          renderScene();
          renderFireflies(firefliesLit - 1);

          playAnimalInstrument(animal, 0.44);
          const { b } = getMusicianBox(animal, round.padMap[animal], 'happy');
          spawnRipplePulse(b, false);
          spawnNoteFx(b.left + b.width * 0.28, b.top - 2.0, '♪', false);
          spawnNoteFx(b.left + b.width * 0.74, b.top - 4.5, '♫', false);

          /* Wait for note to finish before speaking so speech & note NEVER overlap */
          await sleep(500);
          if (gen !== roundGen) return;
          const rightKey = animal === 'frog' ? 'no-s1-right-frog' : animal === 'duck' ? 'no-s1-right-duck' : 'no-s1-right-bird';
          await speak([rightKey], gen);
          if (gen !== roundGen) return;
          await sleep(420);
          if (gen !== roundGen) return;
          advanceRound();
          return;
        }

        /* Wrong answer in Step 1: animal sings its own note, gentle hedgehog hmm, replay behind leaf */
        wrongCount += 1;
        await singOneAnimal(animal, 0.42, gen);
        if (gen !== roundGen) return;

        hhPose = 'hmm';
        hhAnim = 'is-hmm';
        if (wrongCount >= 2) hintAnimal = round.target;
        renderScene();

        const wrongKey = animal === 'frog' ? 'no-s1-wrong-frog' : animal === 'duck' ? 'no-s1-wrong-duck' : 'no-s1-wrong-bird';
        await speak([wrongKey], gen);
        if (gen !== roundGen) return;
        await sleep(260);
        if (gen !== roundGen) return;

        hhPose = 'baton-up';
        hhAnim = '';
        renderScene();
        await playHiddenLeafNote(gen);
        if (gen !== roundGen) return;
        busy = false;
        scheduleIdleReplay();
        return;
      }

      /* ---- STEP 3: SING IT BACK ---- */
      if (round.step === 3) {
        busy = true;
        const expected = round.seq[userSeq.length];

        if (animal === expected) {
          hintAnimal = null;
          userSeq.push(animal);
          await singOneAnimal(animal, 0.36, gen);
          if (gen !== roundGen) return;

          if (userSeq.length === round.seq.length) {
            /* Whole tune completed! */
            phase = 'done';
            round.animals.forEach((a) => { animalPoses[a] = 'happy'; activeAnimals.add(a); });
            hhPose = 'cheering';
            hhAnim = 'is-hop';
            firefliesLit = Math.min(4, firefliesLit + 1);
            concertNotes.push(...round.seq.slice(0, 2));
            updateAtmosphere();
            renderScene();
            renderFireflies(firefliesLit - 1);

            await sleep(240);
            if (gen !== roundGen) return;
            await speak(['no-s3-right'], gen);
            if (gen !== roundGen) return;
            await sleep(420);
            if (gen !== roundGen) return;
            advanceRound();
            return;
          }

          /* If child already needed a 2nd-wrong hint, guide the next note subtly too */
          if (wrongCount >= 2) {
            hintAnimal = round.seq[userSeq.length];
            renderScene();
          }
          busy = false;
          scheduleIdleReplay();
          return;
        }

        /* Wrong animal in Step 3: sings its own note, gentle hedgehog hmm, replay tune from start */
        wrongCount += 1;
        userSeq = [];
        await singOneAnimal(animal, 0.40, gen);
        if (gen !== roundGen) return;

        hhPose = 'hmm';
        hhAnim = 'is-hmm';
        renderScene();
        await speak(['no-s3-wrong'], gen);
        if (gen !== roundGen) return;
        await sleep(260);
        if (gen !== roundGen) return;

        const slowHint = wrongCount >= 2;
        await playDemoTune(round.seq, slowHint ? 780 : 540, gen, false);
        if (gen !== roundGen) return;
        if (slowHint) {
          hintAnimal = round.seq[0];
          renderScene();
        }
        busy = false;
        scheduleIdleReplay();
        return;
      }

      /* ---- STEP 4: WHAT COMES NEXT ---- */
      if (round.step === 4) {
        busy = true;
        const isRight = animal === round.answer;

        if (isRight) {
          phase = 'done';
          hintAnimal = null;
          solvedStoneAnimal = animal;
          animalPoses[animal] = 'happy';
          activeAnimals.add(animal);
          hhPose = 'cheering';
          hhAnim = 'is-hop';
          firefliesLit = Math.min(4, firefliesLit + 1);
          concertNotes.push(animal);
          updateAtmosphere();
          renderScene();
          renderFireflies(firefliesLit - 1);

          playAnimalInstrument(animal, 0.42);
          const { b } = getMusicianBox(animal, round.padMap[animal], 'happy');
          spawnRipplePulse(b, false);
          spawnNoteFx(b.left + b.width * 0.5, b.top - 2.0, '♫', false);

          await sleep(480);
          if (gen !== roundGen) return;
          await speak(['no-s4-right'], gen);
          if (gen !== roundGen) return;
          await sleep(260);
          if (gen !== roundGen) return;

          /* Play the full completed pattern as a joyful little song! */
          const fullPattern = [...round.shown, round.answer];
          await playDemoTune(fullPattern, 430, gen, true);
          if (gen !== roundGen) return;
          await sleep(380);
          if (gen !== roundGen) return;
          advanceRound();
          return;
        }

        /* Wrong answer in Step 4: animal sings its own note, gentle hedgehog hmm, replay pattern */
        wrongCount += 1;
        await singOneAnimal(animal, 0.40, gen);
        if (gen !== roundGen) return;

        hhPose = 'hmm';
        hhAnim = 'is-hmm';
        renderScene();
        await speak(['no-s4-wrong'], gen);
        if (gen !== roundGen) return;
        await sleep(260);
        if (gen !== roundGen) return;

        const slowHint = wrongCount >= 2;
        await playDemoTune(round.shown, slowHint ? 740 : 500, gen, true);
        if (gen !== roundGen) return;
        if (slowHint) {
          hintAnimal = round.answer;
          renderScene();
        }
        busy = false;
        scheduleIdleReplay();
      }
    }

    /* Update Step 2 drum, dancers, and hedgehog IN PLACE without recreating #no-drum-btn
       so fast consecutive taps never get dropped or flicker. */
    function updateStep2InPlace() {
      const drumBtn = (isPortrait ? phoneForeEl : frontLayer).querySelector('#no-drum-btn');
      const drumRip = (isPortrait ? phoneForeEl : ripplesLayer).querySelector('#no-drum-ripple');
      if (drumBtn) {
        const dFile = drumHit ? ART.drumHit : ART.drumIdle;
        const p = drumBtn.querySelector('.no-piece');
        if (p) {
          p.style.setProperty('--art', `url('${dFile}')`);
          p.classList.toggle('no-piece--lit', drumHit);
          const img = p.querySelector('img');
          if (img && img.getAttribute('src') !== dFile) img.src = dFile;
        }
        drumBtn.classList.remove('is-drum-hit');
        if (drumHit) {
          void drumBtn.offsetWidth;
          drumBtn.classList.add('is-drum-hit');
        }
        drumBtn.classList.toggle('is-hint', drumHint);
      }
      if (drumRip) drumRip.classList.toggle('no-ripple--active', drumHit);

      const narrow = isNarrowLandscape();
      const sizes = sizesMap();
      for (const who of ['hare', 'snail']) {
        const el = mainLayer.querySelector(`.no-piece[data-dancer="${who}"]`);
        if (!el) continue;
        const pose = who === 'hare' ? harePose : snailPose;
        const file = DANCER_ART[who][pose];
        const hW = sizes[who] * (pose !== 'idle' ? (who === 'hare' ? 1.04 : 1.08) : 1.0);
        const b = who === 'hare'
          ? (isPortrait
              ? boxWorld(22.0, pose !== 'idle' ? 46.0 : 47.0, hW, file)
              : boxWorld(narrow ? 18.0 : 13.5, pose !== 'idle' ? 66.2 : 67.4, hW, file))
          : (isPortrait
              ? boxWorld(34.5, 47.4, hW, file)
              : boxWorld(narrow ? 28.0 : 23.6, 72.0, hW, file));
        el.style.left = `${b.left.toFixed(3)}%`;
        el.style.top = `${b.top.toFixed(3)}%`;
        el.style.width = `${b.width.toFixed(3)}%`;
        el.style.height = `${b.height.toFixed(3)}%`;
        el.style.setProperty('--art', `url('${file}')`);
        el.classList.toggle('no-piece--lit', pose !== 'idle');
        el.classList.remove('is-step', 'is-spin');
        if (dancerAnim[who]) {
          void el.offsetWidth;
          el.classList.add(dancerAnim[who]);
        }
        const img = el.querySelector('img');
        if (img && img.getAttribute('src') !== file) img.src = file;
      }

      const hhEl = mainLayer.querySelector('.no-piece[data-role="hedgehog"]');
      if (hhEl) {
        const file = HEDGEHOG_ART[hhPose] || ART.hedgehogWaiting;
        hhEl.style.setProperty('--art', `url('${file}')`);
        hhEl.classList.toggle('no-piece--lit', hhPose === 'cheering' || hhPose === 'conducting');
        hhEl.classList.remove('is-hop', 'is-hmm', 'is-beat');
        if (hhAnim) {
          void hhEl.offsetWidth;
          hhEl.classList.add(hhAnim);
        }
        const img = hhEl.querySelector('img');
        if (img && img.getAttribute('src') !== file) img.src = file;
      }
    }

    /* ---- Interaction: Step 2 Lily-Pad Drum ---- */
    let drumReleaseTimer = null;
    async function handleDrumTap() {
      if (busy || phase !== 'answer' || round.step !== 2) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      if (drumReleaseTimer) { clearTimeout(drumReleaseTimer); drumReleaseTimer = null; }

      const now = performance.now();
      /* If child paused > 3.5s after a stray tap, start a clean 4-tap count */
      if (tapTimes.length > 0 && (now - tapTimes[tapTimes.length - 1]) > 3500) {
        tapTimes = [];
      }
      tapTimes.push(now);

      playDrumBeat();
      drumHit = true;
      hhPose = 'conducting';
      hhAnim = 'is-beat';

      /* Matching dancer dances from the very first tap! */
      const lastGap = tapTimes.length >= 2 ? (now - tapTimes[tapTimes.length - 2]) / 1000 : null;
      const danceWho = lastGap == null
        ? (round.target === 'slow' ? 'snail' : 'hare')
        : (lastGap > 0.65 ? 'snail' : lastGap < 0.45 ? 'hare' : (round.target === 'slow' ? 'snail' : 'hare'));

      if (danceWho === 'snail') {
        snailPose = tapTimes.length % 2 === 1 ? 'dance1' : 'dance2';
        harePose = 'idle';
        dancerAnim.snail = 'is-step';
        dancerAnim.hare = '';
      } else {
        harePose = tapTimes.length % 2 === 1 ? 'dance1' : 'dance2';
        snailPose = 'idle';
        dancerAnim.hare = 'is-step';
        dancerAnim.snail = '';
      }

      updateStep2InPlace();
      const { b: db, inPhoneFore } = getDrumBox();
      spawnRipplePulse(db, inPhoneFore);
      spawnNoteFx(db.left + db.width * (0.28 + Math.random() * 0.46), db.top - 2.0, tapTimes.length % 2 ? '♪' : '♫', inPhoneFore);

      drumReleaseTimer = setTimeout(() => {
        drumReleaseTimer = null;
        if (gen !== roundGen) return;
        drumHit = false;
        hhAnim = '';
        dancerAnim.snail = '';
        dancerAnim.hare = '';
        updateStep2InPlace();
      }, 140);

      if (tapTimes.length < 4) {
        scheduleIdleReplay();
        return;
      }

      /* 4 taps reached! Measure average gap over the 3 gaps between 4 taps. */
      busy = true;
      const avgGapSec = (tapTimes[3] - tapTimes[0]) / 3 / 1000;
      const isSlow = avgGapSec > 0.7;
      const isFast = avgGapSec < 0.4;
      const isRight = (round.target === 'slow' && isSlow) || (round.target === 'fast' && isFast);

      await sleep(220);
      if (gen !== roundGen) return;

      if (isRight) {
        phase = 'done';
        drumHint = false;
        if (round.target === 'slow') {
          snailPose = 'dance2';
          harePose = 'idle';
          dancerAnim.snail = 'is-spin';
        } else {
          harePose = 'dance2';
          snailPose = 'idle';
          dancerAnim.hare = 'is-spin';
        }
        hhPose = 'cheering';
        hhAnim = 'is-hop';
        firefliesLit = Math.min(4, firefliesLit + 1);
        concertNotes.push(round.target === 'slow' ? 'frog' : 'bird');
        updateAtmosphere();
        renderScene();
        renderFireflies(firefliesLit - 1);

        await sleep(220);
        if (gen !== roundGen) return;
        await speak([round.target === 'slow' ? 'no-s2-right-slow' : 'no-s2-right-fast'], gen);
        if (gen !== roundGen) return;
        await sleep(420);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Not the right tempo: either in-between (0.4s..0.7s) or the opposite tempo */
      wrongCount += 1;
      tapTimes = [];
      hhPose = 'hmm';
      hhAnim = 'is-hmm';
      let feedbackKey = '';

      if (!isSlow && !isFast) {
        /* In between 0.4s and 0.7s: gentle "a bit slower/faster" nudge */
        feedbackKey = round.target === 'slow' ? 'no-s2-nudge-slower' : 'no-s2-nudge-faster';
      } else if (round.target === 'slow' && isFast) {
        /* Played fast when snail wanted slow: hare dances instead! */
        harePose = 'dance2';
        snailPose = 'idle';
        dancerAnim.hare = 'is-spin';
        feedbackKey = 'no-s2-wrong-fast';
      } else {
        /* Played slow when hare wanted fast: snail dances instead! */
        snailPose = 'dance2';
        harePose = 'idle';
        dancerAnim.snail = 'is-spin';
        feedbackKey = 'no-s2-wrong-slow';
      }

      renderScene();
      await speak([feedbackKey], gen);
      if (gen !== roundGen) return;
      await sleep(260);
      if (gen !== roundGen) return;

      /* Hedgehog demonstrates the target beat (on opposite tempo or 2nd+ wrong attempt) */
      if (isSlow || isFast || wrongCount >= 2) {
        if (wrongCount >= 2) drumHint = true;
        await playDrumDemo(round.target, gen);
        if (gen !== roundGen) return;
      }

      snailPose = 'idle';
      harePose = 'idle';
      dancerAnim.snail = '';
      dancerAnim.hare = '';
      hhPose = 'waiting';
      hhAnim = '';
      renderScene();
      busy = false;
      scheduleIdleReplay();
    }

    /* ---- Round Lifecycle & End-of-Step Concert ---- */
    async function startRound(idx) {
      clearIdleTimer();
      if (drumReleaseTimer) { clearTimeout(drumReleaseTimer); drumReleaseTimer = null; }
      tm.clear();
      stopAllAudio();
      roundGen += 1;
      const gen = roundGen;

      roundIdx = idx;
      round = rounds[idx];
      phase = 'intro';
      busy = true;
      wrongCount = 0;
      animalPoses = { frog: 'idle', duck: 'idle', bird: 'idle' };
      activeAnimals = new Set();
      hintAnimal = null;
      leafLifted = false;
      leafPeekAnimal = null;
      leafRustling = false;
      drumHit = false;
      drumHint = false;
      snailPose = 'idle';
      harePose = 'idle';
      dancerAnim = { snail: '', hare: '' };
      tapTimes = [];
      userSeq = [];
      solvedStoneAnimal = null;
      activeStoneIdx = -1;
      hhAnim = '';

      dotsPill.innerHTML = EDKit.dots(rounds.length, idx);

      if (round.step === 1) {
        hhPose = 'baton-up';
        askTextEl.textContent = t.askStep1;
        currentAskKey = 'no-s1-ask';
        renderScene();
        const heard = await speak([currentAskKey], gen);
        if (gen !== roundGen) return;
        if (heard) {
          await sleep(260);
          if (gen !== roundGen) return;
          await playHiddenLeafNote(gen);
          if (gen !== roundGen) return;
        }
        phase = 'answer';
        busy = false;
        if (heard) scheduleIdleReplay();
      } else if (round.step === 2) {
        hhPose = 'waiting';
        askTextEl.textContent = round.target === 'slow' ? t.askStep2Slow : t.askStep2Fast;
        currentAskKey = round.target === 'slow' ? 'no-s2-ask-slow' : 'no-s2-ask-fast';
        renderScene();
        /* Let child tap the drum immediately even if speech is still playing */
        phase = 'answer';
        busy = false;
        const heard = await speak([currentAskKey], gen);
        if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
      } else if (round.step === 3) {
        hhPose = 'conducting';
        askTextEl.textContent = t.askStep3;
        currentAskKey = idx === 0 ? 'no-s3-ask' : 'no-s3-ask-next';
        renderScene();
        const heard = await speak([currentAskKey], gen);
        if (gen !== roundGen) return;
        if (heard) {
          await sleep(260);
          if (gen !== roundGen) return;
          await playDemoTune(round.seq, 540, gen, false);
          if (gen !== roundGen) return;
        } else {
          hhPose = 'waiting';
          renderScene();
        }
        phase = 'answer';
        busy = false;
        if (heard) scheduleIdleReplay();
      } else if (round.step === 4) {
        hhPose = 'hmm';
        askTextEl.textContent = t.askStep4;
        currentAskKey = 'no-s4-ask';
        renderScene();
        const heard = await speak([currentAskKey], gen);
        if (gen !== roundGen) return;
        if (heard) {
          await sleep(240);
          if (gen !== roundGen) return;
          await playDemoTune(round.shown, 500, gen, true);
          if (gen !== roundGen) return;
        }
        phase = 'answer';
        busy = false;
        if (heard) scheduleIdleReplay();
      }
    }

    async function advanceRound() {
      const gen = roundGen;
      if (roundIdx + 1 < rounds.length) {
        startRound(roundIdx + 1);
        return;
      }

      /* 4 fireflies lit! Play the full evening concert and raise the moon! */
      clearIdleTimer();
      phase = 'concert';
      busy = true;
      dotsPill.innerHTML = EDKit.dots(rounds.length, rounds.length);
      moonRisen = true;
      updateAtmosphere();

      const song = concertNotes.length >= 4
        ? concertNotes.slice(-5)
        : ['frog', 'duck', 'bird', 'duck', 'bird'];
      const padMap = (round && round.padMap && Object.keys(round.padMap).length === 3)
        ? round.padMap
        : { frog: 1, duck: 2, bird: 3 };
      round = { ...round, animals: ['frog', 'duck', 'bird'], padMap };

      hhPose = 'conducting';
      if (round.step === 2) {
        snailPose = 'dance1';
        harePose = 'dance1';
      }
      renderScene();

      /* Each note of the short 5-note finale song plays with its musician singing */
      for (let i = 0; i < song.length; i += 1) {
        if (gen !== roundGen) return;
        const a = song[i];
        animalPoses = { frog: 'idle', duck: 'idle', bird: 'idle', [a]: 'singing' };
        activeAnimals = new Set([a]);
        hhAnim = 'is-beat';
        if (round.step === 2) {
          snailPose = i % 2 === 0 ? 'dance1' : 'dance2';
          harePose = i % 2 === 0 ? 'dance2' : 'dance1';
          playDrumBeat();
        }
        renderScene();
        playAnimalInstrument(a, 0.34);

        const { b } = getMusicianBox(a, padMap[a], 'singing');
        spawnNoteFx(b.left + b.width * 0.5, b.top - 2.0, i % 2 === 0 ? '♪' : '♫', false);
        await sleep(340);
      }

      /* Final joyful chord together! */
      if (gen !== roundGen) return;
      animalPoses = { frog: 'happy', duck: 'happy', bird: 'happy' };
      activeAnimals = new Set(['frog', 'duck', 'bird']);
      hhPose = 'cheering';
      hhAnim = 'is-hop';
      renderScene();
      playFrogNote(0.58);
      playDuckNote(0.58, 0.03);
      playBirdNote(0.58, 0.06);

      ['frog', 'duck', 'bird'].forEach((a) => {
        const { b } = getMusicianBox(a, padMap[a], 'happy');
        spawnNoteFx(b.left + b.width * 0.5, b.top - 3.0, '♫', false);
      });

      await sleep(720);
      if (gen !== roundGen) return;

      await speak(['no-concert-done'], gen);
      if (gen !== roundGen) return;
      await sleep(450);
      if (gen !== roundGen) return;

      endOverlay.hidden = false;
      EDKit.end(endOverlay, ctx, lang, t.done);
    }

    /* ---- Wire HUD & Resize ---- */
    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      replayRoundSound(true);
    });

    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = parentNote.hidden;
      parentNote.hidden = !open;
      infoBtn.setAttribute('aria-expanded', String(open));
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !parentNote.hidden) {
        parentNote.hidden = true;
        infoBtn.setAttribute('aria-expanded', 'false');
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const onResize = () => applyLayout();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageEl);
    window.addEventListener('resize', onResize);

    /* Initialize step */
    endOverlay.hidden = true;
    firefliesLit = 0;
    concertNotes = [];
    moonRisen = false;
    if (mode === 'step1') rounds = buildStep1Rounds();
    else if (mode === 'step2') rounds = buildStep2Rounds();
    else if (mode === 'step3') rounds = buildStep3Rounds();
    else rounds = buildStep4Rounds();

    applyLayout();
    startRound(0);

    /* Read-only debug helper for automated Playwright playthrough tests */
    stageEl._noDebug = {
      getState: () => ({
        mode,
        lang,
        isPortrait,
        roundIdx,
        totalRounds: rounds.length,
        phase,
        busy,
        wrongCount,
        firefliesLit,
        moonRisen,
        hintAnimal,
        drumHint,
        tapCount: tapTimes.length,
        userSeq: [...userSeq],
        round,
        endVisible: !endOverlay.hidden,
      }),
    };

    cleanupFn = () => {
      roundGen += 1;
      clearIdleTimer();
      if (drumReleaseTimer) { clearTimeout(drumReleaseTimer); drumReleaseTimer = null; }
      tm.clear();
      stopAllAudio();
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('edpause', onPause);
      window.removeEventListener('edresume', onResume);
      if (window.EDSound) EDSound.hush();
      document.querySelectorAll('.kit-confetti').forEach((el) => el.remove());
    };
  }

  function unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  }

  EDGames.register('night-orchestra', { sets: SETS, mount, unmount });
})();
