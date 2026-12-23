/* מחבואים בבית העץ / Hide-and-Seek Treehouse
   Full-screen painted sunlit treehouse spatial-language game for ages 3–6.

   - 4 steps × 4 randomized rounds, no saved progress:
     1. Where's Pip? (in, on, under): room dims for "1, 2, 3!" while Pip covers
        his eyes and Mouse and Little Owl scamper to hide; every hiding place
        holds a friend (2-place rounds: Pip + one friend; 3-place rounds: Pip +
        Mouse + Owl) and always shows permanent neutral presence — identical
        blinking shiny eyes peeking out of a dark shadow/gap (under the slightly
        open toybox lid, just over the basket rim, at the top edge of the softly
        breathing blanket bump, in the dark shadow under the table/chair) — plus
        extra wiggle + quiet chirp every 2–4 s, never during speech, and nothing
        giving away who is where. Wrong try pops out Mouse or Little Owl
        giggling, clears that place's eyes and signs, says who it is and repeats
        the place word, and leaves them sitting beside that place (no longer a
        choice); 2nd wrong try adds a soft glow on Pip's spot. Right try pops
        Pip out where his eyes were, remaining hiding friends pop out cheering,
        then the acorn rolls onto the shelf.
     2. Tidy up! (put it in, on, under): drag OR tap-to-pick / tap-to-place a toy
        from the rug into big, forgiving drop zones on the furniture. Wrong zone
        holds the toy briefly, Pip giggles and explains, then it hops back.
     3. Who is where? (behind, in front of, next to, between): Pip, Mouse, and
        Little Owl each stand at a different place word ("behind" uses only the
        peeking piece). Tap the matching friend.
     4. Two jobs (ages 5+): two toys on the rug, any order, covering all 7 place
        words; wrong placement hops that toy back and repeats only the missing half.
   - Furniture swaps slots between rounds; right answer never in same place twice
     in a row; never same round twice in a row.
   - Each right answer rolls an acorn onto the shelf; 4 acorns light the paper
     lanterns across the ceiling, Pip and friends dance, then EDKit.end.
   - 6 seconds of silence repeats the spoken task. Speech never overlaps.
   - Uses bg.jpg on landscape and dedicated portrait bg-phone.jpg on upright phones.
   - Code draws only effects (shadows, sunbeam wash, dim veil, lantern glow,
     hint halo, sparkles, acorn roll). */

(function () {
  const ART = {
    bg: 'assets/worlds/treehouse-hide/bg.jpg',
    bgPhone: 'assets/worlds/treehouse-hide/bg-phone.jpg',
    acorn: 'assets/worlds/treehouse-hide/acorn.png',
    acornJarBack: 'assets/worlds/treehouse-hide/acorn-jar-back.png',
    acornJarFront: 'assets/worlds/treehouse-hide/acorn-jar-front.png',
    basketBack: 'assets/worlds/treehouse-hide/basket-back.png',
    basketFront: 'assets/worlds/treehouse-hide/basket-front.png',
    bedBase: 'assets/worlds/treehouse-hide/bed-base.png',
    bedBlanket: 'assets/worlds/treehouse-hide/bed-blanket.png',
    bedBlanketBump: 'assets/worlds/treehouse-hide/bed-blanket-bump.png',
    chair: 'assets/worlds/treehouse-hide/chair.png',
    cushion1: 'assets/worlds/treehouse-hide/cushion-1.png',
    cushion2: 'assets/worlds/treehouse-hide/cushion-2.png',
    lamp: 'assets/worlds/treehouse-hide/lamp.png',
    mouseHappy: 'assets/worlds/treehouse-hide/mouse-happy.png',
    mousePeeking: 'assets/worlds/treehouse-hide/mouse-peeking.png',
    mouseStanding: 'assets/worlds/treehouse-hide/mouse-standing.png',
    owlHappy: 'assets/worlds/treehouse-hide/owl-happy.png',
    owlPeeking: 'assets/worlds/treehouse-hide/owl-peeking.png',
    owlStanding: 'assets/worlds/treehouse-hide/owl-standing.png',
    pipDancing: 'assets/worlds/treehouse-hide/pip-dancing.png',
    pipEyesCovered: 'assets/worlds/treehouse-hide/pip-eyes-covered.png',
    pipGiggling: 'assets/worlds/treehouse-hide/pip-giggling.png',
    pipHmm: 'assets/worlds/treehouse-hide/pip-hmm.png',
    pipPeeking: 'assets/worlds/treehouse-hide/pip-peeking.png',
    pipPopping: 'assets/worlds/treehouse-hide/pip-popping.png',
    pipTail: 'assets/worlds/treehouse-hide/pip-tail.png',
    pipWaving: 'assets/worlds/treehouse-hide/pip-waving.png',
    plantPot: 'assets/worlds/treehouse-hide/plant-pot.png',
    table: 'assets/worlds/treehouse-hide/table.png',
    toyAcornCup: 'assets/worlds/treehouse-hide/toy-acorn-cup.png',
    toyBall: 'assets/worlds/treehouse-hide/toy-ball.png',
    toyBook: 'assets/worlds/treehouse-hide/toy-book.png',
    toySock: 'assets/worlds/treehouse-hide/toy-sock.png',
    toyTeddy: 'assets/worlds/treehouse-hide/toy-teddy.png',
    toyboxBack: 'assets/worlds/treehouse-hide/toybox-back.png',
    toyboxFront: 'assets/worlds/treehouse-hide/toybox-front.png',
    toyboxLid: 'assets/worlds/treehouse-hide/toybox-lid.png',
  };

  /* Natural pixel dimensions for all 36 cut-outs (exact aspect ratios from mock-up). */
  const IMG_DIM = {
    [ART.acorn]: [203, 277],
    [ART.acornJarBack]: [338, 420],
    [ART.acornJarFront]: [338, 420],
    [ART.basketBack]: [440, 407],
    [ART.basketFront]: [440, 296],
    [ART.bedBase]: [620, 394],
    [ART.bedBlanket]: [416, 186],
    [ART.bedBlanketBump]: [416, 195],
    [ART.chair]: [302, 420],
    [ART.cushion1]: [420, 267],
    [ART.cushion2]: [360, 261],
    [ART.lamp]: [233, 460],
    [ART.mouseHappy]: [278, 341],
    [ART.mousePeeking]: [312, 187],
    [ART.mouseStanding]: [240, 337],
    [ART.owlHappy]: [349, 320],
    [ART.owlPeeking]: [257, 171],
    [ART.owlStanding]: [223, 323],
    [ART.pipDancing]: [385, 439],
    [ART.pipEyesCovered]: [299, 418],
    [ART.pipGiggling]: [309, 424],
    [ART.pipHmm]: [292, 425],
    [ART.pipPeeking]: [272, 269],
    [ART.pipPopping]: [373, 439],
    [ART.pipTail]: [215, 281],
    [ART.pipWaving]: [367, 428],
    [ART.plantPot]: [381, 440],
    [ART.table]: [520, 335],
    [ART.toyAcornCup]: [314, 298],
    [ART.toyBall]: [265, 266],
    [ART.toyBook]: [305, 288],
    [ART.toySock]: [292, 305],
    [ART.toyTeddy]: [248, 316],
    [ART.toyboxBack]: [560, 320],
    [ART.toyboxFront]: [560, 237],
    [ART.toyboxLid]: [523, 242],
  };

  /* World coordinates for shelf acorn jar and ceiling lanterns (matching mock-up). */
  const SHELF = {
    laptop: { x: 76.8, y: 33.8, jarH: 14.2 },
    phone:  { x: 72.0, y: 29.8, jarH: 10.6 },
  };
  const JAR_ACORN_SLOTS = [
    { fx: 0.34, fy: 0.90, fh: 0.37, deg: -16 },
    { fx: 0.66, fy: 0.90, fh: 0.37, deg:  18 },
    { fx: 0.49, fy: 0.74, fh: 0.36, deg:  -6 },
    { fx: 0.62, fy: 0.61, fh: 0.35, deg:  20 },
  ];

  const LANTERNS = {
    laptop: {
      pts: [[17.6, 16.5], [29.4, 22.3], [42.5, 25.0], [56.6, 25.2], [69.7, 21.5], [81.8, 15.2]],
      glowW: 11.5,
    },
    phone: {
      pts: [[22.0, 11.2], [35.5, 13.4], [50.0, 14.3], [64.3, 13.5], [78.0, 11.1]],
      glowW: 21.0,
    },
  };

  const SETS = [
    { id: 'find',    emoji: '🐿️', label: { he: 'איפה פיפ?',  en: "Where's Pip?"  }, mode: 'step1' },
    { id: 'tidy',    emoji: '🧸', label: { he: 'מסדרים!',     en: 'Tidy up!'      }, mode: 'step2' },
    { id: 'friends', emoji: '🦉', label: { he: 'מי איפה?',    en: 'Who is where?' }, mode: 'step3' },
    { id: 'two',     emoji: '✨', label: { he: 'שתי משימות',  en: 'Two jobs'      }, mode: 'step4' },
  ];

  /* Literal voice lookup tables so check-game-media.mjs audits every single line. */
  const LOC_VOICE = {
    'in:toybox':        'th-loc-in-toybox',
    'in:basket':        'th-loc-in-basket',
    'on:bed':           'th-loc-on-bed',
    'on:table':         'th-loc-on-table',
    'on:chair':         'th-loc-on-chair',
    'on:basket':        'th-loc-on-basket',
    'on:toybox':        'th-loc-on-toybox',
    'under:table':      'th-loc-under-table',
    'under:bed':        'th-loc-under-bed',
    'under:chair':      'th-loc-under-chair',
    'behind:plant':     'th-loc-behind-plant',
    'behind:lamp':      'th-loc-behind-lamp',
    'behind:chair':     'th-loc-behind-chair',
    'in-front:lamp':    'th-loc-infront-lamp',
    'in-front:plant':   'th-loc-infront-plant',
    'in-front:chair':   'th-loc-infront-chair',
    'in-front:cushions':'th-loc-infront-cushions',
    'next-to:chair':    'th-loc-nextto-chair',
    'next-to:lamp':     'th-loc-nextto-lamp',
    'next-to:plant':    'th-loc-nextto-plant',
    'next-to:table':    'th-loc-nextto-table',
    'next-to:basket':   'th-loc-nextto-basket',
    'next-to:toybox':   'th-loc-nextto-toybox',
    'between:cushions': 'th-loc-between-cushions',
  };

  const PLACE_WORD_VOICE = {
    in: 'th-pw-in',
    on: 'th-pw-on',
    under: 'th-pw-under',
    behind: 'th-pw-behind',
    'in-front': 'th-pw-infront',
    'next-to': 'th-pw-nextto',
    between: 'th-pw-between',
  };

  const TOYS = {
    ball:  { id: 'ball',  art: ART.toyBall,     putVoice: 'th-put-ball',  rightVoice: 'th-right-ball',  wantsVoice: 'th-pip-wants-ball',  he: 'הכדור',       en: 'ball',      hL: 10.4, hP: 12.4 },
    teddy: { id: 'teddy', art: ART.toyTeddy,    putVoice: 'th-put-teddy', rightVoice: 'th-right-teddy', wantsVoice: 'th-pip-wants-teddy', he: 'הדובי',       en: 'teddy',     hL: 12.0, hP: 13.0 },
    book:  { id: 'book',  art: ART.toyBook,     putVoice: 'th-put-book',  rightVoice: 'th-right-book',  wantsVoice: 'th-pip-wants-book',  he: 'הספר',        en: 'book',      hL: 10.2, hP: 12.2 },
    cup:   { id: 'cup',   art: ART.toyAcornCup, putVoice: 'th-put-cup',   rightVoice: 'th-right-cup',   wantsVoice: 'th-pip-wants-cup',   he: 'כוס הבלוטים', en: 'acorn cup', hL: 10.4, hP: 12.4 },
  };

  const ANIMALS = {
    pip: {
      id: 'pip',
      standing: ART.pipWaving,
      peeking: ART.pipPeeking,
      happy: ART.pipPopping,
      rightVoice: 'th-s3-right-pip',
      wrongVoice: 'th-s3-wrong-pip',
      he: 'פיפ',
      en: 'Pip',
      hL: 21.5,
      hP: 16.4,
      peekHL: 14.0,
      peekHP: 11.2,
    },
    mouse: {
      id: 'mouse',
      standing: ART.mouseStanding,
      peeking: ART.mousePeeking,
      happy: ART.mouseHappy,
      foundVoice: 'th-found-mouse',
      rightVoice: 'th-s3-right-mouse',
      wrongVoice: 'th-s3-wrong-mouse',
      he: 'העכבר',
      en: 'Mouse',
      hL: 16.0,
      hP: 13.6,
      peekHL: 10.4,
      peekHP: 8.8,
    },
    owl: {
      id: 'owl',
      standing: ART.owlStanding,
      peeking: ART.owlPeeking,
      happy: ART.owlHappy,
      foundVoice: 'th-found-owl',
      rightVoice: 'th-s3-right-owl',
      wrongVoice: 'th-s3-wrong-owl',
      he: 'הינשוף הקטן',
      en: 'Little Owl',
      hL: 18.2,
      hP: 15.0,
      peekHL: 10.8,
      peekHP: 9.2,
    },
  };

  const LOC_TEXT = {
    he: {
      'in:toybox': 'בתוך הארגז',
      'in:basket': 'בתוך הסל',
      'on:bed': 'על המיטה',
      'on:table': 'על השולחן',
      'on:chair': 'על הכיסא',
      'on:basket': 'על הסל',
      'on:toybox': 'על הארגז',
      'under:table': 'מתחת לשולחן',
      'under:bed': 'מתחת למיטה',
      'under:chair': 'מתחת לכיסא',
      'behind:plant': 'מאחורי העציץ',
      'behind:lamp': 'מאחורי המנורה',
      'behind:chair': 'מאחורי הכיסא',
      'in-front:lamp': 'לפני המנורה',
      'in-front:plant': 'לפני העציץ',
      'in-front:chair': 'לפני הכיסא',
      'in-front:cushions': 'לפני הכריות',
      'next-to:chair': 'ליד הכיסא',
      'next-to:lamp': 'ליד המנורה',
      'next-to:plant': 'ליד העציץ',
      'next-to:table': 'ליד השולחן',
      'next-to:basket': 'ליד הסל',
      'next-to:toybox': 'ליד הארגז',
      'between:cushions': 'בין הכריות',
    },
    en: {
      'in:toybox': 'in the toy box',
      'in:basket': 'in the basket',
      'on:bed': 'on the bed',
      'on:table': 'on the table',
      'on:chair': 'on the chair',
      'on:basket': 'on the basket',
      'on:toybox': 'on the toy box',
      'under:table': 'under the table',
      'under:bed': 'under the bed',
      'under:chair': 'under the chair',
      'behind:plant': 'behind the plant pot',
      'behind:lamp': 'behind the lamp',
      'behind:chair': 'behind the chair',
      'in-front:lamp': 'in front of the lamp',
      'in-front:plant': 'in front of the plant pot',
      'in-front:chair': 'in front of the chair',
      'in-front:cushions': 'in front of the cushions',
      'next-to:chair': 'next to the chair',
      'next-to:lamp': 'next to the lamp',
      'next-to:plant': 'next to the plant pot',
      'next-to:table': 'next to the table',
      'next-to:basket': 'next to the basket',
      'next-to:toybox': 'next to the toy box',
      'between:cushions': 'between the cushions',
    },
  };

  const TEXT = {
    he: {
      hearAgain: 'לשמוע שוב',
      infoLabel: 'הוראות להורים',
      tip: 'מקשיבים למילת היחס (בתוך, על, מתחת, מאחורי, לפני, ליד, בין): לוחצים על מקום המחבוא, גוררים או מקישים על הצעצוע והמקום, או לוחצים על החבר הנכון. ארבעה בלוטים מדליקים את העששיות!',
      done: 'ארבעה בלוטים בצנצנת! העששיות נדלקו ופיפ והחברים רוקדים במסיבה!',
      askStep1: (loc) => `פיפ מתחבא ${loc}! איפה פיפ?`,
      askStep2: (toy, loc) => `שימו את ${toy} ${loc}!`,
      askStep3: (loc) => `מי נמצא ${loc}?`,
      askStep4: (t1, l1, t2, l2) => `שימו את ${t1} ${l1}, וגם את ${t2} ${l2}!`,
      count123: '1, 2, 3!',
    },
    en: {
      hearAgain: 'Hear again',
      infoLabel: 'Parent note',
      tip: 'Listen closely to the place word (in, on, under, behind, in front of, next to, between): tap the hiding spot, drag or tap-to-place the toy, or tap the right friend. Four acorns light the lanterns!',
      done: 'Four acorns in the jar! The lanterns lit up and Pip and friends are dancing!',
      askStep1: (loc) => `Pip is hiding ${loc}! Where is Pip?`,
      askStep2: (toy, loc) => `Put the ${toy} ${loc}!`,
      askStep3: (loc) => `Who is ${loc}?`,
      askStep4: (t1, l1, t2, l2) => `Put the ${t1} ${l1}, and then the ${t2} ${l2}!`,
      count123: '1, 2, 3!',
    },
  };

  /* ---- Warm WebAudio Sound Effects (never buzzers, never overlap speech) ---- */
  function sfxTap() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([410, 540], { seconds: 0.08, wave: 'triangle', gain: 0.10 });
  }

  function sfxTock() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([240, 145], { seconds: 0.09, wave: 'triangle', gain: 0.16 });
    EDSound.note([520, 340], { seconds: 0.045, wave: 'sine', gain: 0.07 });
  }

  function sfxGiggle() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [660, 784, 720, 880].forEach((f, i) => {
      EDSound.note([f, f * 1.12], { seconds: 0.08, wave: 'sine', gain: 0.09, delay: i * 0.075 });
    });
  }

  function sfxQuietChirp() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const f = 560 + Math.random() * 140;
    EDSound.note([f, f * 1.18], { seconds: 0.065, wave: 'sine', gain: 0.042 });
    EDSound.note([f * 1.12, f * 1.28], { seconds: 0.06, wave: 'sine', gain: 0.036, delay: 0.075 });
  }

  function sfxTing() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note(1318.5, { seconds: 0.28, wave: 'sine', gain: 0.11 });
    EDSound.note(1975.5, { seconds: 0.22, wave: 'sine', gain: 0.06, delay: 0.04 });
  }

  function sfxGentleHmm() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([340, 290], { seconds: 0.16, wave: 'triangle', gain: 0.08 });
  }

  function sfxPopOut() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.18, wave: 'sine', gain: 0.11, delay: i * 0.055 });
    });
  }

  function sfxParty() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.24, wave: 'sine', gain: 0.11, delay: i * 0.095 });
    });
  }

  /* ---- Round Builders (randomized, swapped furniture, no consecutive repeat) ---- */
  function swapSlots(items, prevSlotByFurn, prevAnsSlot, ansFurn) {
    /* Try permutations until furniture moves AND answer lands in a different slot. */
    const slots = items.length === 2 ? [0, 2] : [0, 1, 2];
    const perms = items.length === 2
      ? [[slots[0], slots[1]], [slots[1], slots[0]]]
      : [
          [0, 1, 2], [0, 2, 1], [1, 0, 2],
          [1, 2, 0], [2, 0, 1], [2, 1, 0],
        ];
    const shuffled = EDKit.shuffle(perms);
    let best = shuffled[0];
    for (const p of shuffled) {
      const ansIdx = items.findIndex((it) => it.furniture === ansFurn);
      const ansSlot = p[ansIdx];
      if (ansSlot === prevAnsSlot) continue;
      const moved = items.some((it, i) => prevSlotByFurn[it.furniture] != null && prevSlotByFurn[it.furniture] !== p[i]);
      if (Object.keys(prevSlotByFurn).length === 0 || moved) {
        best = p;
        break;
      }
      best = p;
    }
    return best;
  }

  function buildStep1Rounds() {
    /* Rounds 1–2: 2 hiding places (Pip + Mouse or Owl, alternating shuffled).
       Rounds 3–4: 3 hiding places (Pip + Mouse + Little Owl).
       Right answer never in same slot or same place word twice in a row. */
    const inFurns = EDKit.shuffle(['toybox', 'basket']);
    const r12Preps = EDKit.shuffle(['in', 'on', 'under']);
    const r12Friends = EDKit.shuffle(['mouse', 'owl']);
    const targetPreps = [r12Preps[0], r12Preps[1]];
    /* Rounds 3 & 4: pick remaining prep first, then a different prep for round 4. */
    const r3Prep = r12Preps[2];
    const r4Prep = EDKit.pick(['in', 'on', 'under'].filter((p) => p !== r3Prep));
    targetPreps.push(r3Prep, r4Prep);

    let prevAnsSlot = -1;
    let prevSlotByFurn = {};

    return targetPreps.map((ansPrep, idx) => {
      const inFurn = idx % 2 === 0 ? inFurns[0] : inFurns[1];
      const allThree = [
        { furniture: inFurn, prep: 'in' },
        { furniture: 'bed',  prep: 'on' },
        { furniture: 'table', prep: 'under' },
      ];
      let chosen;
      if (idx < 2) {
        const ansItem = allThree.find((x) => x.prep === ansPrep);
        const other = EDKit.pick(allThree.filter((x) => x.prep !== ansPrep));
        chosen = EDKit.shuffle([ansItem, other]);
      } else {
        chosen = EDKit.shuffle(allThree);
      }

      const otherFriends = idx < 2 ? [r12Friends[idx]] : EDKit.shuffle(['mouse', 'owl']);
      let fi = 0;

      const ansFurn = chosen.find((x) => x.prep === ansPrep).furniture;
      const assignedSlots = swapSlots(chosen, prevSlotByFurn, prevAnsSlot, ansFurn);
      const places = chosen.map((item, i) => {
        const isAnswer = item.prep === ansPrep;
        return {
          ...item,
          slot: assignedSlots[i],
          id: `${item.prep}:${item.furniture}`,
          isAnswer,
          friend: isAnswer ? 'pip' : otherFriends[fi++],
          found: false,
          cheeringFromPlace: false,
        };
      });
      const ans = places.find((p) => p.isAnswer);
      prevAnsSlot = ans.slot;
      prevSlotByFurn = {};
      places.forEach((p) => { prevSlotByFurn[p.furniture] = p.slot; });

      return {
        step: 1,
        places,
        answer: ans,
      };
    });
  }

  function buildStep2Rounds() {
    /* 4 rounds covering in, on, under (all 3 guaranteed), shuffled toys,
       furniture swaps slots between rounds, answer never in same slot or prep twice in a row. */
    const basePreps = EDKit.shuffle(['in', 'on', 'under']);
    const fourthPrep = EDKit.pick(['in', 'on', 'under'].filter((p) => p !== basePreps[2]));
    const roundPreps = [...basePreps, fourthPrep];
    const toyIds = EDKit.shuffle(['ball', 'teddy', 'book', 'cup']);

    let prevAnsSlot = -1;
    let prevSlotByFurn = {};
    let prevSig = '';

    return roundPreps.map((ansPrep, idx) => {
      const container = idx % 2 === 0 ? 'basket' : 'toybox';
      const seatOrTable = idx % 2 === 0 ? 'table' : 'chair';
      const furnList = [
        { furniture: container, zones: ['in', 'on'] },
        { furniture: 'bed',     zones: ['on', 'under'] },
        { furniture: seatOrTable, zones: seatOrTable === 'table' ? ['on', 'under'] : ['on', 'under'] },
      ];

      let ansFurn;
      if (ansPrep === 'in') {
        ansFurn = container;
      } else if (ansPrep === 'on') {
        const opts = ['bed', seatOrTable].filter((f) => `${ansPrep}:${f}` !== prevSig);
        ansFurn = EDKit.pick(opts.length ? opts : ['bed', seatOrTable]);
      } else {
        /* 'under' looks super clear on table (primary) and bed! */
        const opts = (seatOrTable === 'table' ? ['table', 'bed'] : ['bed']).filter((f) => `${ansPrep}:${f}` !== prevSig);
        ansFurn = EDKit.pick(opts.length ? opts : ['table']);
      }
      prevSig = `${ansPrep}:${ansFurn}`;

      const assignedSlots = swapSlots(furnList, prevSlotByFurn, prevAnsSlot, ansFurn);
      const furniture = furnList.map((f, i) => ({ ...f, slot: assignedSlots[i] }));
      const ansSlot = furniture.find((f) => f.furniture === ansFurn).slot;
      prevAnsSlot = ansSlot;
      prevSlotByFurn = {};
      furniture.forEach((f) => { prevSlotByFurn[f.furniture] = f.slot; });

      return {
        step: 2,
        toyId: toyIds[idx],
        furniture,
        answer: {
          toyId: toyIds[idx],
          furniture: ansFurn,
          prep: ansPrep,
          slot: ansSlot,
          zoneId: `${ansPrep}:${ansFurn}`,
        },
      };
    });
  }

  function buildStep3Rounds() {
    /* 4 rounds, asking for each of the 4 place words (behind, in-front, next-to, between)
       once in random order. Each round places Pip, Mouse, Owl at 3 distinct place words.
       'behind' ALWAYS uses the solid plant pot (never thin chair or lamp); 'between' uses
       cushions. Target friend is never in the same slot or same animal twice in a row. */
    const allPreps = EDKit.shuffle(['behind', 'in-front', 'next-to', 'between']);
    let prevAnsSlot = -1;
    let prevAnsAnimal = '';
    let prevPropSlots = {};

    return allPreps.map((ansPrep) => {
      const others = EDKit.shuffle(['behind', 'in-front', 'next-to', 'between'].filter((p) => p !== ansPrep)).slice(0, 2);
      const preps = EDKit.shuffle([ansPrep, ...others]);

      /* Assign 3 animals so answer animal !== prevAnsAnimal */
      const animals = EDKit.shuffle(['pip', 'mouse', 'owl']);
      const ansPrepIdx = preps.indexOf(ansPrep);
      if (animals[ansPrepIdx] === prevAnsAnimal) {
        const swapWith = (ansPrepIdx + 1) % 3;
        [animals[ansPrepIdx], animals[swapWith]] = [animals[swapWith], animals[ansPrepIdx]];
      }

      /* 'behind' ALWAYS gets solid 'plant'; 'between' ALWAYS gets 'cushions'.
         Remaining preps ('in-front', 'next-to') get distinct remaining props. */
      const hasBehind = preps.includes('behind');
      const otherProps = EDKit.shuffle(hasBehind ? ['lamp', 'chair'] : ['plant', 'lamp', 'chair']);
      let pi = 0;
      const stations = preps.map((prep, i) => {
        const prop = prep === 'between' ? 'cushions' : (prep === 'behind' ? 'plant' : otherProps[pi++]);
        return {
          animal: animals[i],
          prep,
          furniture: prop,
          id: `${prep}:${prop}`,
          isAnswer: prep === ansPrep,
        };
      });

      /* Keep the widest station ('between' if present, else 'next-to') on slot 1 (wide center /
         front rug), while swapping slots 0 & 2 so answer slot !== prevAnsSlot. */
      const wideIdx = stations.findIndex((s) => s.prep === 'between');
      const centerIdx = wideIdx >= 0 ? wideIdx : stations.findIndex((s) => s.prep === 'next-to');
      let slotAssign;
      if (centerIdx >= 0) {
        const otherIdxs = [0, 1, 2].filter((i) => i !== centerIdx);
        const candidates = [
          { [centerIdx]: 1, [otherIdxs[0]]: 0, [otherIdxs[1]]: 2 },
          { [centerIdx]: 1, [otherIdxs[0]]: 2, [otherIdxs[1]]: 0 },
        ];
        const ansIdx = stations.findIndex((s) => s.isAnswer);
        const valid = candidates.filter((c) => c[ansIdx] !== prevAnsSlot);
        const pickMap = EDKit.pick(valid.length ? valid : candidates);
        slotAssign = [pickMap[0], pickMap[1], pickMap[2]];
      } else {
        const ansFurn = stations.find((s) => s.isAnswer).furniture;
        slotAssign = swapSlots(stations, prevPropSlots, prevAnsSlot, ansFurn);
      }

      stations.forEach((s, i) => { s.slot = slotAssign[i]; });
      const ans = stations.find((s) => s.isAnswer);
      prevAnsSlot = ans.slot;
      prevAnsAnimal = ans.animal;
      prevPropSlots = {};
      stations.forEach((s) => { prevPropSlots[s.furniture] = s.slot; });

      return {
        step: 3,
        stations,
        answer: ans,
      };
    });
  }

  function buildStep4Rounds() {
    /* 4 rounds covering ALL 7 place words (in, on, under, behind, in-front, next-to, between).
       Two toys on the rug; two furniture stations swap sides between rounds.
       'behind' is ONLY on solid 'plant' (never chair or lamp). */
    const templates = EDKit.shuffle([
      {
        id: 'on-under',
        stations: [
          { furniture: 'bed',   zones: ['on', 'under'] },
          { furniture: 'table', zones: ['on', 'under'] },
        ],
        jobs: [
          { furniture: 'bed',   prep: 'on' },
          { furniture: 'table', prep: 'under' },
        ],
      },
      {
        id: 'in-between',
        stations: [
          { furniture: 'toybox',   zones: ['in', 'next-to'] },
          { furniture: 'cushions', zones: ['between', 'in-front'] },
        ],
        jobs: [
          { furniture: 'toybox',   prep: 'in' },
          { furniture: 'cushions', prep: 'between' },
        ],
      },
      {
        id: 'behind-in',
        stations: [
          { furniture: 'plant',  zones: ['behind', 'in-front', 'next-to'] },
          { furniture: 'basket', zones: ['in', 'next-to'] },
        ],
        jobs: [
          { furniture: 'plant',  prep: 'behind' },
          { furniture: 'basket', prep: 'in' },
        ],
      },
      {
        id: 'infront-nextto',
        stations: [
          { furniture: 'lamp',  zones: ['in-front', 'next-to'] },
          { furniture: 'chair', zones: ['next-to', 'on', 'under'] },
        ],
        jobs: [
          { furniture: 'lamp',  prep: 'in-front' },
          { furniture: 'chair', prep: 'next-to' },
        ],
      },
    ]);

    let flipOrder = Math.random() < 0.5;
    return templates.map((tpl) => {
      const pickedToys = EDKit.shuffle(['teddy', 'ball', 'book', 'cup']).slice(0, 2);
      flipOrder = !flipOrder;
      const slots = flipOrder ? [0, 1] : [1, 0];
      const stations = tpl.stations.map((st, i) => ({
        ...st,
        slot: st.furniture === 'cushions' ? 0 : (tpl.stations.some((x) => x.furniture === 'cushions') ? 1 : slots[i]),
      }));

      const jobs = tpl.jobs.map((j, i) => ({
        toyId: pickedToys[i],
        furniture: j.furniture,
        prep: j.prep,
        zoneId: `${j.prep}:${j.furniture}`,
        slot: stations.find((s) => s.furniture === j.furniture).slot,
        done: false,
      }));

      return {
        step: 4,
        templateId: tpl.id,
        flipSide: flipOrder,
        stations,
        jobs,
        rugOrder: EDKit.shuffle([0, 1]),
      };
    });
  }

  /* ---- CSS (exact visual look from approved mockups/treehouse-hide/index.html + live FX) ---- */
  const CSS = `
    .th-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #3d2612;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: 'Fredoka', 'Heebo', system-ui, sans-serif;
    }

    /* Warm sunlit backdrop for ultra-wide screens (keeps full vertical treehouse uncropped) */
    .th-backdrop {
      position: absolute;
      inset: -18px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .th-backdrop img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(18px) brightness(0.82) saturate(0.95);
    }

    .th-world {
      position: absolute;
      z-index: 1;
      overflow: hidden;
      container-type: inline-size;
    }
    .th-stage.is-wide-feather .th-world {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
    }
    .th-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }

    /* Code effects ONLY: warm sunbeam wash, lantern glow, dim veil while hiding, shadows, sparkles, hint halo */
    .th-sun-wash {
      position: absolute;
      z-index: 2;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(ellipse 64% 58% at 34% 28%, rgba(255, 224, 152, 0.14) 0%, rgba(255, 198, 108, 0.05) 48%, transparent 74%);
      mix-blend-mode: screen;
    }

    .th-dim-veil {
      position: absolute;
      inset: 0;
      z-index: 26;
      pointer-events: none;
      background: radial-gradient(circle at 50% 48%, rgba(36, 20, 7, 0.46), rgba(22, 11, 4, 0.70));
      opacity: 0;
      transition: opacity 0.28s ease;
      display: grid;
      align-items: start;
      justify-items: center;
      padding-top: 20%;
    }
    .th-stage.is-portrait .th-dim-veil {
      padding-top: 34%;
    }
    .th-dim-veil.is-dim {
      opacity: 1;
    }
    .th-dim-count {
      font: 800 clamp(2.1rem, 7cqw, 3.8rem)/1 'Fredoka', 'Heebo', sans-serif;
      color: #fff4d2;
      text-shadow: 0 4px 18px rgba(18, 9, 2, 0.85), 0 0 28px rgba(255, 210, 108, 0.65);
      transform: scale(0.92);
      transition: transform 0.25s ease;
    }
    .th-dim-veil.is-dim .th-dim-count {
      transform: scale(1);
    }

    .th-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .th-layer--shelf { z-index: 4; }
    .th-layer--lanterns { z-index: 5; }
    .th-layer--room { z-index: 10; }
    .th-layer--hits { z-index: 22; pointer-events: none; }
    .th-layer--toys { z-index: 25; pointer-events: none; }
    .th-layer--intro { z-index: 27; }
    .th-layer--fx { z-index: 28; }

    .th-lantern-glow {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(255, 245, 196, 0.90) 0%,
        rgba(255, 204, 96, 0.58) 36%,
        rgba(255, 162, 52, 0.20) 66%,
        transparent 100%);
      mix-blend-mode: screen;
      animation: th-lantern-pulse 1.8s ease-in-out infinite alternate;
    }

    .th-shadow {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink, 34 17 5) / 0.82) 0%,
        rgb(var(--shadow-ink, 34 17 5) / 0.48) 54%,
        transparent 100%);
      filter: blur(1.4px);
    }
    .th-shadow--contact {
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink, 28 13 4) / 0.90) 0%,
        rgb(var(--shadow-ink, 28 13 4) / 0.58) 56%,
        transparent 100%);
      filter: blur(0.9px);
    }
    .th-shadow--cast {
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink, 42 20 6) / 0.42) 0%,
        rgb(var(--shadow-ink, 42 20 6) / 0.18) 60%,
        transparent 100%);
      filter: blur(3.4px);
    }

    /* Clay & wood cut-out with warm late-afternoon upper-left rim + lower-right honey-brown bounce */
    .th-piece {
      position: absolute;
      display: block;
      pointer-events: none;
    }
    .th-piece img {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
      filter: saturate(var(--sat, 0.97)) contrast(var(--contrast, 0.97)) sepia(var(--warm, 0.06)) brightness(var(--exposure, 0.97));
      transition: filter 0.2s ease;
    }
    .th-piece::before, .th-piece::after {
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
    .th-piece::before {
      background: linear-gradient(135deg, transparent 40%, var(--bounce, #4a260c) 100%);
      opacity: var(--face-shade, 0.11);
    }
    .th-piece::after {
      background: linear-gradient(135deg, #ffeab2, rgb(255 212 126 / 0.24) 55%, transparent 76%);
      -webkit-mask-image: var(--art), var(--art);
              mask-image: var(--art), var(--art);
      -webkit-mask-position: 0 0, clamp(0.8px, 0.16cqw, 1.8px) clamp(0.8px, 0.16cqw, 1.8px);
              mask-position: 0 0, clamp(0.8px, 0.16cqw, 1.8px) clamp(0.8px, 0.16cqw, 1.8px);
      -webkit-mask-composite: xor;
              mask-composite: subtract;
      opacity: var(--rim, 0.24);
    }
    .th-piece--under { --exposure: 0.87; --face-shade: 0.18; --rim: 0.10; }
    .th-piece--behind { --exposure: 0.91; --face-shade: 0.16; --rim: 0.14; }
    .th-piece--shelf { --exposure: 0.94; --face-shade: 0.14; --rim: 0.22; }
    .th-piece--glass img { filter: none; }
    .th-piece--glass::before, .th-piece--glass::after { display: none; }
    .th-piece--lit img {
      filter: saturate(1.06) contrast(0.98) sepia(0.04) brightness(1.06) drop-shadow(0 0 12px rgba(255, 224, 128, 0.85));
    }

    /* Animated piece states */
    .th-pop { animation: th-pop 0.44s cubic-bezier(0.22, 1.24, 0.36, 1) both; transform-origin: 50% 92%; }
    .th-hop { animation: th-hop 0.56s cubic-bezier(0.22, 0.92, 0.36, 1); transform-origin: 50% 95%; }
    .th-dance { animation: th-dance 0.82s ease-in-out infinite alternate; transform-origin: 50% 95%; }
    .th-wobble { animation: th-wobble 0.48s ease; transform-origin: 50% 90%; }
    .th-tail-wig { animation: th-tail-wig 0.42s ease-in-out infinite alternate; transform-origin: 50% 88%; }
    .th-acorn-roll {
      transition: left 0.52s cubic-bezier(0.22, 0.88, 0.32, 1), top 0.62s cubic-bezier(0.24, 1.22, 0.36, 1), transform 0.62s ease;
    }

    /* Step 1 "1, 2, 3!" intro animations (all three friends hiding) */
    .th-intro-count { animation: th-intro-bob 0.52s ease-in-out infinite alternate; transform-origin: 50% 95%; }
    .th-scamper-left { animation: th-scamper-left 1.05s ease-in-out infinite alternate; transform-origin: 50% 94%; }
    .th-scamper-right { animation: th-scamper-right 1.05s ease-in-out infinite alternate; transform-origin: 50% 94%; }

    /* Step 1 permanent presence & neutral signs of life (identical across all friends) */
    .th-peek-eyes {
      position: absolute;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: clamp(9px, calc(var(--th-h, 720px) * 0.0152), 14px);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .th-peek-eye {
      position: relative;
      display: block;
      width: clamp(9px, calc(var(--th-h, 720px) * 0.0148), 13.5px);
      height: clamp(11px, calc(var(--th-h, 720px) * 0.0182), 16.5px);
      border-radius: 50%;
      background: radial-gradient(circle at 46% 54%, #522810 0%, #2a1104 54%, #140601 100%);
      border: 1.5px solid rgba(255, 244, 218, 0.90);
      box-sizing: border-box;
      box-shadow: 0 1px 4px rgba(10, 4, 1, 0.90);
      transform-origin: 50% 52%;
      animation: th-eye-blink var(--blink-dur, 4.2s) ease-in-out var(--blink-delay, 0s) infinite;
    }
    .th-peek-eye::before {
      content: '';
      position: absolute;
      top: 14%;
      left: 15%;
      width: 42%;
      height: 42%;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 0 2px rgba(255, 255, 255, 0.95);
    }
    .th-peek-eye::after {
      content: '';
      position: absolute;
      bottom: 17%;
      right: 17%;
      width: 22%;
      height: 22%;
      border-radius: 50%;
      background: rgba(255, 240, 206, 0.80);
    }

    .th-bed-hiding-group {
      position: absolute;
      inset: 0;
      pointer-events: none;
      animation: th-bed-breathe 2.8s ease-in-out infinite alternate;
    }
    .th-bed-hiding-group.is-signing {
      animation: th-sign-bed 0.86s ease-in-out;
    }
    .th-bed-peek-shadow {
      position: absolute;
      pointer-events: none;
      width: clamp(52px, calc(var(--th-h, 720px) * 0.088), 72px);
      height: clamp(26px, calc(var(--th-h, 720px) * 0.044), 38px);
      transform: translate(-50%, -50%);
      border-radius: 50% 50% 40% 40% / 76% 76% 24% 24%;
      background: radial-gradient(ellipse 72% 72% at 50% 56%,
        rgba(15, 6, 2, 0.94) 0%,
        rgba(24, 11, 3, 0.78) 46%,
        rgba(32, 15, 4, 0.26) 74%,
        transparent 100%);
      filter: blur(2.6px);
    }

    .th-toybox-gap {
      position: absolute;
      pointer-events: none;
      border-radius: 20% 20% 8% 8%;
      background: radial-gradient(ellipse 92% 94% at 50% 56%,
        rgba(14, 6, 2, 0.97) 0%,
        rgba(22, 10, 3, 0.92) 66%,
        rgba(28, 13, 4, 0.52) 100%);
      filter: blur(1.2px);
    }
    .th-toybox-lid--ajar {
      transform-origin: 50% 96%;
      transform: perspective(520px) rotateX(-74deg) rotateZ(-2.6deg);
    }
    .th-toybox-lid--ajar::after {
      opacity: 0.14;
    }
    .th-toybox-lid--ajar.is-signing {
      animation: th-sign-lid-lift 0.88s cubic-bezier(0.32, 0.08, 0.28, 1);
    }
    .th-lid-rim-shadow {
      position: absolute;
      pointer-events: none;
      border-radius: 50%;
      background: radial-gradient(ellipse closest-side,
        rgba(16, 7, 2, 0.84) 0%,
        rgba(24, 11, 3, 0.48) 60%,
        transparent 100%);
      filter: blur(1.6px);
    }

    .th-rock-group {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .th-rock-group.is-signing {
      animation: th-sign-basket 0.88s ease-in-out;
    }
    .th-basket-hider {
      position: absolute;
      pointer-events: none;
      border-radius: 50% 50% 38% 38% / 72% 72% 28% 28%;
      background: radial-gradient(ellipse 76% 80% at 50% 60%,
        rgba(15, 6, 2, 0.96) 0%,
        rgba(24, 11, 3, 0.88) 58%,
        rgba(34, 16, 5, 0.34) 84%,
        transparent 100%);
      filter: blur(1.6px);
      transform-origin: 50% 84%;
      animation: th-under-breathe 3.0s ease-in-out infinite alternate;
    }

    .th-under-hider {
      position: absolute;
      pointer-events: none;
      transform-origin: 50% 92%;
      animation: th-under-breathe 3.2s ease-in-out infinite alternate;
    }
    .th-under-hider-blob {
      position: absolute;
      inset: 0;
      border-radius: 50% 50% 44% 44% / 64% 64% 36% 36%;
      background:
        radial-gradient(ellipse 68% 64% at 50% 48%, rgba(16, 7, 2, 0.90) 0%, rgba(22, 10, 3, 0.72) 40%, rgba(30, 14, 4, 0.28) 68%, transparent 100%),
        radial-gradient(ellipse 84% 38% at 50% 88%, rgba(18, 8, 2, 0.64) 0%, transparent 100%);
      filter: blur(5.5px);
    }
    .th-under-hider.is-signing {
      animation: th-sign-under-shift 0.86s ease-in-out;
    }
    .th-under-furn { transform-origin: 50% 92%; }
    .th-under-furn.is-signing { animation: th-sign-under-rustle 0.72s ease-in-out; }

    .th-dust-puff {
      position: absolute;
      width: 1.9cqw;
      aspect-ratio: 1;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle, rgba(255, 242, 210, 0.82) 0%, rgba(235, 208, 160, 0.44) 55%, transparent 100%);
      filter: blur(1px);
      animation: th-dust-rise 0.85s ease-out forwards;
    }
    .th-stage.is-portrait .th-dust-puff { width: 4.2cqw; }

    /* Soft warm golden hint halo (only appears on 2nd wrong try — NEVER at start of round) */
    .th-hint-halo {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(ellipse closest-side,
        rgba(255, 234, 146, 0.58) 0%,
        rgba(255, 204, 92, 0.26) 54%,
        transparent 100%);
      mix-blend-mode: screen;
      animation: th-hint-pulse 1.25s ease-in-out infinite alternate;
    }

    .th-sparkle {
      position: absolute;
      width: 2.3cqw;
      aspect-ratio: 1;
      pointer-events: none;
      background: radial-gradient(circle, #fffde6 0%, #fbca45 48%, transparent 74%);
      clip-path: polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%);
      animation: th-sparkle-pop 0.82s ease-out forwards;
    }
    .th-stage.is-portrait .th-sparkle { width: 5.0cqw; }

    /* Interactive transparent hit buttons (big, forgiving, >= 64px on phone, zero visible boxes at rest) */
    .th-hit-btn {
      position: absolute;
      border: 0;
      padding: 0;
      margin: 0;
      background: transparent;
      cursor: pointer;
      pointer-events: auto;
      min-width: 64px;
      min-height: 64px;
      border-radius: 20px;
      -webkit-tap-highlight-color: transparent;
    }
    .th-hit-btn:focus-visible {
      outline: 3px solid #ffe494;
      outline-offset: 2px;
    }
    .th-hit-btn.is-drop-hover {
      background: radial-gradient(ellipse closest-side, rgba(255, 238, 166, 0.28) 0%, transparent 74%);
    }

    /* Interactive toys on the rug (draggable via EDKit.drag AND tap-to-pick) */
    .th-toy-btn {
      position: absolute;
      border: 0;
      padding: 0;
      margin: 0;
      background: transparent;
      cursor: grab;
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      transform-origin: 50% 90%;
      transition: transform 0.18s cubic-bezier(0.22, 1.2, 0.36, 1), filter 0.18s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .th-toy-btn::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: max(100%, 64px);
      height: max(100%, 64px);
    }
    .th-toy-btn:active { cursor: grabbing; }
    .th-toy-btn:focus-visible {
      outline: 3px solid #ffe494;
      outline-offset: 4px;
      border-radius: 18px;
    }
    .th-toy-btn .th-piece {
      position: relative;
      width: 100%;
      height: 100%;
    }
    .th-toy-btn .th-piece img {
      object-fit: contain;
    }
    .th-stage.is-portrait .th-hit-btn {
      min-width: 80px;
      min-height: 80px;
    }
    .th-stage.is-portrait .th-toy-btn {
      min-width: 80px;
      min-height: 80px;
    }
    .th-stage.is-portrait .th-toy-btn::after {
      width: max(100%, 80px);
      height: max(100%, 80px);
    }
    .th-toy-btn.is-selected {
      transform: translateY(-9px) scale(1.10);
      filter: drop-shadow(0 10px 14px rgba(48, 22, 4, 0.42)) drop-shadow(0 0 12px rgba(255, 232, 134, 0.85));
    }
    .th-toy-btn.is-hop-back {
      animation: th-hop-back 0.45s cubic-bezier(0.22, 1.18, 0.36, 1);
    }

    /* Thin floating top HUD (exact match to Word Garden / Night Orchestra) */
    .th-hud-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      z-index: 30;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }
    .th-hud-left, .th-hud-right {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .th-hud-right {
      position: relative;
      flex-direction: column;
      align-items: flex-end;
    }
    .th-say-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 2px solid rgba(255, 236, 176, 0.78);
      background: linear-gradient(145deg, #f6c96c, #d9872a);
      color: #1c1104;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(24, 12, 4, 0.44);
      flex: none;
    }
    .th-say-btn:active { transform: scale(0.94); }
    .th-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .th-dots-pill {
      background: rgba(34, 20, 10, 0.72);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(246, 201, 108, 0.48);
      border-radius: 99px;
      padding: 8px 12px;
      box-shadow: 0 3px 10px rgba(20, 10, 4, 0.36);
    }
    .th-dots-pill .kit-dots { gap: 8px; }
    .th-dots-pill .kit-dot { width: 12px; height: 12px; background: rgba(255, 244, 210, 0.30); }
    .th-dots-pill .kit-dot.done { background: #ffd86b; box-shadow: 0 0 8px rgba(255, 216, 107, 0.85); }

    .th-info-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 201, 108, 0.58);
      background: rgba(34, 20, 10, 0.72);
      backdrop-filter: blur(6px);
      color: #fff6dc;
      font: 800 18px/1 'Fredoka', 'Heebo', sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 3px 10px rgba(20, 10, 4, 0.36);
    }
    .th-parent-note {
      margin-top: 6px;
      max-width: min(320px, calc(100vw - 32px));
      background: rgba(36, 22, 11, 0.96);
      border: 1.5px solid rgba(246, 201, 108, 0.58);
      border-radius: 16px;
      padding: 12px 14px;
      color: #fbf6ec;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
      font-size: 0.9rem;
      line-height: 1.45;
    }
    .th-parent-note[hidden] { display: none; }
    .th-parent-note h2 { margin: 0 0 6px; font-size: 1rem; color: #f6c96c; }
    .th-parent-note p { margin: 0; color: #dfd4be; font-size: 0.86rem; }

    /* End-of-step overlay (uses EDKit.end) */
    .th-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(24, 14, 6, 0.76);
      backdrop-filter: blur(7px);
      z-index: 35;
      padding: 18px;
    }
    .th-end-overlay[hidden] { display: none; }
    .th-end-overlay .kit-end {
      background: rgba(42, 26, 13, 0.96);
      border: 2px solid rgba(246, 201, 108, 0.65);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fbf6ec;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.62);
      max-width: 400px;
      width: 100%;
    }
    .th-end-overlay .kit-end p { color: #e2d5be; }
    .th-end-overlay .btn--ghost {
      color: #fbf6ec;
      background: rgba(255, 255, 255, 0.09);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    @keyframes th-pop {
      0%   { transform: scale(0.35) translateY(22%); opacity: 0; }
      70%  { transform: scale(1.08) translateY(-4%); opacity: 1; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    @keyframes th-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      38%      { transform: translateY(-10%) scale(1.05, 0.96); }
      72%      { transform: translateY(0) scale(0.97, 1.03); }
    }
    @keyframes th-hop-back {
      0%   { transform: translateY(-18px) scale(1.1); }
      65%  { transform: translateY(3px) scale(0.96); }
      100% { transform: translateY(0) scale(1); }
    }
    @keyframes th-dance {
      0%   { transform: translateY(0) rotate(-4deg) scale(1); }
      50%  { transform: translateY(-7%) rotate(0deg) scale(1.04); }
      100% { transform: translateY(0) rotate(4deg) scale(1); }
    }
    @keyframes th-wobble {
      0%, 100% { transform: rotate(0deg); }
      25%      { transform: rotate(-6deg); }
      75%      { transform: rotate(6deg); }
    }
    @keyframes th-tail-wig {
      0%   { transform: rotate(calc(var(--tail-rot, 18deg) - 12deg)); }
      100% { transform: rotate(calc(var(--tail-rot, 18deg) + 14deg)); }
    }
    @keyframes th-lantern-pulse {
      from { opacity: 0.86; transform: scale(0.96); }
      to   { opacity: 1;    transform: scale(1.06); }
    }
    @keyframes th-hint-pulse {
      from { opacity: 0.72; transform: scale(0.95); }
      to   { opacity: 1;    transform: scale(1.08); }
    }
    @keyframes th-sparkle-pop {
      0%   { transform: scale(0.3) rotate(0deg); opacity: 0; }
      30%  { transform: scale(1.15) rotate(24deg); opacity: 1; }
      100% { transform: scale(0.6) rotate(60deg) translateY(-12px); opacity: 0; }
    }
    @keyframes th-intro-bob {
      0%   { transform: translateY(0) scale(1); }
      100% { transform: translateY(-4%) scale(1.03, 0.98); }
    }
    @keyframes th-scamper-left {
      0%   { transform: translate(0, 0) rotate(2deg); }
      45%  { transform: translate(-14%, -7%) rotate(-6deg); }
      100% { transform: translate(-24%, -2%) rotate(-9deg); }
    }
    @keyframes th-scamper-right {
      0%   { transform: translate(0, 0) rotate(-2deg); }
      45%  { transform: translate(14%, -8%) rotate(6deg); }
      100% { transform: translate(24%, -3%) rotate(9deg); }
    }
    @keyframes th-eye-blink {
      0%, 92%, 100% { transform: scaleY(1); }
      95.5%         { transform: scaleY(0.08); }
    }
    @keyframes th-bed-breathe {
      0%   { transform: scale(1, 0.992); }
      100% { transform: scale(1.016, 1.036); }
    }
    @keyframes th-sign-bed {
      0%, 100% { transform: scale(1, 1) rotate(0deg); }
      22%      { transform: scale(1.035, 0.94) rotate(-1.8deg); }
      50%      { transform: scale(0.97, 1.055) rotate(2.0deg); }
      76%      { transform: scale(1.02, 0.975) rotate(-1.0deg); }
    }
    @keyframes th-sign-lid-lift {
      0%, 100% { transform: perspective(520px) rotateX(-74deg) rotateZ(-2.6deg); }
      28%      { transform: perspective(520px) rotateX(-52deg) rotateZ(-4.2deg); }
      56%      { transform: perspective(520px) rotateX(-60deg) rotateZ(-1.0deg); }
      82%      { transform: perspective(520px) rotateX(-76deg) rotateZ(-2.6deg); }
    }
    @keyframes th-sign-basket {
      0%, 100% { transform: rotate(0deg); }
      20%      { transform: rotate(-4.8deg); }
      46%      { transform: rotate(4.2deg); }
      70%      { transform: rotate(-2.4deg); }
      88%      { transform: rotate(1.2deg); }
    }
    @keyframes th-under-breathe {
      0%   { transform: scale(0.97, 0.98) translateX(-1%); }
      100% { transform: scale(1.04, 1.03) translateX(1.5%); }
    }
    @keyframes th-sign-under-shift {
      0%, 100% { transform: translateX(0) scale(1, 1); }
      26%      { transform: translateX(-11%) scale(1.07, 0.92); }
      56%      { transform: translateX(12%) scale(0.95, 1.08); }
      80%      { transform: translateX(-4%) scale(1.03, 0.97); }
    }
    @keyframes th-sign-under-rustle {
      0%, 100% { transform: rotate(0deg) translateY(0); }
      28%      { transform: rotate(-1.3deg) translateY(-1px); }
      58%      { transform: rotate(1.3deg) translateY(0); }
      82%      { transform: rotate(-0.6deg) translateY(0); }
    }
    @keyframes th-dust-rise {
      0%   { transform: translate(0, 0) scale(0.45); opacity: 0; }
      22%  { opacity: 0.85; }
      100% { transform: translate(var(--dx, 10px), var(--dy, -16px)) scale(1.25); opacity: 0; }
    }

    @media (max-height: 440px) and (orientation: landscape) {
      .th-hit-btn { min-width: 44px; min-height: 44px; }
      .th-toy-btn::after { width: max(100%, 44px); height: max(100%, 44px); }
      .th-hud-top { top: 6px; left: 8px; right: 8px; }
      .th-say-btn { width: 44px; height: 44px; font-size: 20px; }
      .th-info-btn { width: 38px; height: 38px; font-size: 16px; }
      .th-dots-pill { padding: 6px 10px; }
      .th-end-overlay .kit-end { padding: 14px 18px; }
      .th-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .th-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 6px 0 4px; }
      .th-end-overlay .kit-end p { margin-bottom: 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .th-dance, .th-tail-wig, .th-lantern-glow, .th-hint-halo, .th-say-btn.nudge,
      .th-intro-count, .th-scamper-left, .th-scamper-right, .th-under-hider,
      .th-peek-eye, .th-bed-hiding-group, .th-basket-hider,
      .th-bed-hiding-group.is-signing, .th-toybox-lid--ajar.is-signing,
      .th-rock-group.is-signing, .th-under-furn.is-signing { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('th-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const locT = LOC_TEXT[lang] || LOC_TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'step1';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      EDVoice.warm([
        'th-count-123', 'th-s1-hide', 'th-where-pip', 'th-found-mouse', 'th-found-owl',
        'th-s3-who', 'th-party-done',
      ], lang);
    }

    /* ---- Build Stage DOM ---- */
    root.innerHTML = `
      <div class="th-stage" id="th-stage">
        <div class="th-backdrop" aria-hidden="true">
          <img id="th-backdrop-img" src="${ART.bg}" alt="">
        </div>

        <div class="th-world" id="th-world">
          <img class="th-bg" id="th-bg-img" src="${ART.bg}" alt="" draggable="false">
          <div class="th-sun-wash" aria-hidden="true"></div>
          <div class="th-layer th-layer--shelf" id="th-shelf"></div>
          <div class="th-layer th-layer--lanterns" id="th-lanterns"></div>
          <div class="th-layer th-layer--room" id="th-room"></div>
          <div class="th-layer th-layer--hits" id="th-hits"></div>
          <div class="th-layer th-layer--toys" id="th-toys"></div>
          <div class="th-dim-veil" id="th-dim" aria-hidden="true">
            <span class="th-dim-count" id="th-dim-count"></span>
          </div>
          <div class="th-layer th-layer--intro" id="th-intro"></div>
          <div class="th-layer th-layer--fx" id="th-fx"></div>
        </div>

        <div class="th-hud-top" dir="${dir}">
          <div class="th-hud-left">
            <button type="button" class="th-say-btn" id="th-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="th-dots-pill" id="th-dots-pill"></div>
          </div>
          <div class="th-hud-right">
            <button type="button" class="th-info-btn" id="th-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="th-parent-note" id="th-parent-note" hidden>
              <h2 id="th-ask-text"></h2>
              <p>${t.tip}</p>
            </div>
          </div>
        </div>

        <div class="th-end-overlay" id="th-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#th-stage');
    const backdropImg = root.querySelector('#th-backdrop-img');
    const worldEl = root.querySelector('#th-world');
    const bgImg = root.querySelector('#th-bg-img');
    const shelfLayer = root.querySelector('#th-shelf');
    const lanternsLayer = root.querySelector('#th-lanterns');
    const roomLayer = root.querySelector('#th-room');
    const hitsLayer = root.querySelector('#th-hits');
    const toysLayer = root.querySelector('#th-toys');
    const introLayer = root.querySelector('#th-intro');
    const fxLayer = root.querySelector('#th-fx');
    const dimVeil = root.querySelector('#th-dim');
    const dimCountEl = root.querySelector('#th-dim-count');
    const sayBtn = root.querySelector('#th-say');
    const dotsPill = root.querySelector('#th-dots-pill');
    const infoBtn = root.querySelector('#th-info-btn');
    const parentNote = root.querySelector('#th-parent-note');
    const askTextEl = root.querySelector('#th-ask-text');
    const endOverlay = root.querySelector('#th-end');

    const LANDSCAPE_AR = 2560 / 1440;
    const PORTRAIT_AR = 1440 / 2560;

    let rounds = [];
    let roundIdx = 0;
    let round = null;
    let roundGen = 0;
    let isPortrait = false;
    let stageW = 1280;
    let stageH = 800;

    /* Per-step persistent progress */
    let acorns = 0;
    let lanternsLit = false;

    /* Per-round live state */
    let phase = 'intro'; // 'intro' | 'answer' | 'done' | 'party'
    let busy = false;
    let wrongCount = 0;
    let hintKey = null;         // zoneId or animal id glowing softly after 2nd wrong try
    let tailSpot = null;        // { furniture, prep } where Pip's tail wiggles on wrong try (steps 2-4)
    let poppingPlaceId = null;  // Step 1: placeId currently mid pop-out animation (wrong tap)
    let foundPip = false;       // Step 1 right answer
    let pipIntroCovering = false; // Step 1 "1, 2, 3!" friends covering eyes & scampering to hide
    let signTimer = null;       // Step 1 sequential signs-of-life timer
    let signCycle = [];         // Shuffled placeIds for Step 1 signs of life
    let signCycleIdx = 0;
    let activeSignPlaceId = null;
    let step1FurnBoxes = {};    // placeId -> furniture bounding box for dust/rustle FX
    let pipPose = ART.pipWaving; // Step 2 & 4 side Pip pose
    let pipAnim = '';
    let selectedToyId = null;   // Step 2 & 4 tap-to-pick selection
    let placedToys = {};        // toyId -> { furniture, prep, tempWrong?: boolean }
    let hopBackToyId = null;
    let foundAnimal = null;     // Step 3 right answer
    let wrongAnimal = null;     // Step 3 wrong wiggle
    let currentAskKeys = [];
    let currentTaskText = '';
    let idleTimer = null;
    let speakingNow = false;
    let activeZonesCache = [];  // [{ id, furniture, prep, box, isAnswer }]
    let activeToysCache = [];   // [{ id, box }]

    /* ---- Geometry helpers (% of world, matching approved mock-up) ---- */
    function worldAr() { return isPortrait ? PORTRAIT_AR : LANDSCAPE_AR; }
    function devKey() { return isPortrait ? 'phone' : 'laptop'; }
    function narrowLandscape() { return !isPortrait && (stageW / stageH) < 1.5; }

    function boxWorld(wx, wy, hWorld, artUrl) {
      const [nw, nh] = IMG_DIM[artUrl] || [300, 300];
      const wPct = hWorld * (nw / nh) / worldAr();
      return { left: wx - wPct / 2, top: wy - hWorld, width: wPct, height: hWorld };
    }

    function boxCss(b, extra = '') {
      return `left:${b.left.toFixed(3)}%;top:${b.top.toFixed(3)}%;width:${b.width.toFixed(3)}%;height:${b.height.toFixed(3)}%;${extra}`;
    }

    function pieceHtml(artUrl, b, z, extraCls = '', extraStyle = '', extraAttrs = '') {
      return `<span class="th-piece${extraCls ? ' ' + extraCls : ''}"${extraAttrs ? ' ' + extraAttrs : ''} style="z-index:${z};--art:url('${artUrl}');${boxCss(b, extraStyle)}"><img src="${artUrl}" alt="" draggable="false"></span>`;
    }

    function shadowHtml(b, z, cx, cy, wMul, hMul, cast = false, ink = '34 17 5') {
      const w = b.width * wMul;
      const h = b.height * hMul;
      const r = { left: b.left + b.width * cx - w / 2, top: b.top + b.height * cy - h / 2, width: w, height: h };
      return `<span class="th-shadow ${cast ? 'th-shadow--cast' : 'th-shadow--contact'}" style="z-index:${z};${boxCss(r, `--shadow-ink:${ink};`)}"></span>`;
    }

    const BLINK_RHYTHMS = [
      { dur: '3.8s', delay: '-0.5s' },
      { dur: '4.5s', delay: '-2.0s' },
      { dur: '5.3s', delay: '-3.4s' },
    ];

    function peekingEyesHtml(cx, cy, z, blinkIdx = 0, extraCls = '', extraAttrs = '') {
      const r = BLINK_RHYTHMS[blinkIdx % BLINK_RHYTHMS.length];
      return `<span class="th-peek-eyes${extraCls ? ' ' + extraCls : ''}"${extraAttrs ? ' ' + extraAttrs : ''} style="z-index:${z};left:${cx.toFixed(3)}%;top:${cy.toFixed(3)}%;--blink-dur:${r.dur};--blink-delay:${r.delay};" aria-hidden="true">`
        + '<span class="th-peek-eye"></span><span class="th-peek-eye"></span>'
        + '</span>';
    }

    function hintHaloHtml(b, z) {
      const padW = b.width * 0.22;
      const padH = b.height * 0.22;
      const r = { left: b.left - padW / 2, top: b.top - padH / 2, width: b.width + padW, height: b.height + padH };
      return `<span class="th-hint-halo" style="z-index:${z};${boxCss(r)}"></span>`;
    }

    function spawnSparkles(pts) {
      pts.forEach(([x, y, s]) => {
        const el = document.createElement('span');
        el.className = 'th-sparkle';
        el.style.cssText = `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;transform:scale(${s || 1});`;
        fxLayer.appendChild(el);
        tm.later(() => el.remove(), 880);
      });
    }

    function spawnDustPuffs(pts) {
      pts.forEach(([x, y, dx, dy]) => {
        const el = document.createElement('span');
        el.className = 'th-dust-puff';
        el.style.cssText = `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--dx:${dx}px;--dy:${dy}px;`;
        fxLayer.appendChild(el);
        tm.later(() => el.remove(), 900);
      });
    }

    function clearSignTimer(clearVisual = true) {
      if (signTimer) {
        clearTimeout(signTimer);
        signTimer = null;
      }
      if (clearVisual) {
        activeSignPlaceId = null;
        roomLayer.querySelectorAll('.is-signing').forEach((el) => el.classList.remove('is-signing'));
      }
    }

    function triggerSignForPlace(pl, gen) {
      if (gen !== roundGen || phase !== 'answer' || busy || !round || round.step !== 1 || pl.found) return;
      const nodes = roomLayer.querySelectorAll(`[data-sign-id="${pl.id}"]`);
      if (!nodes.length) return;

      activeSignPlaceId = pl.id;
      nodes.forEach((el) => {
        el.classList.remove('is-signing');
        void el.offsetWidth;
        el.classList.add('is-signing');
      });

      const b = step1FurnBoxes[pl.id];
      if (b) {
        if (pl.furniture === 'toybox') {
          const rimY = b.top + b.height * 0.24;
          spawnDustPuffs([
            [b.left + b.width * 0.24, rimY, -12, -16],
            [b.left + b.width * 0.50, rimY - 0.5, 2, -20],
            [b.left + b.width * 0.74, rimY, 13, -15],
          ]);
        } else if (pl.furniture === 'table' || pl.furniture === 'chair') {
          const lowY = b.top + b.height * 0.84;
          spawnDustPuffs([
            [b.left + b.width * 0.30, lowY, -14, -8],
            [b.left + b.width * 0.68, lowY, 14, -9],
          ]);
        } else if (pl.furniture === 'basket') {
          const rimY = b.top + b.height * 0.22;
          spawnDustPuffs([
            [b.left + b.width * 0.22, rimY, -10, -14],
            [b.left + b.width * 0.78, rimY, 10, -14],
          ]);
        }
      }

      if (!speakingNow) sfxQuietChirp();

      tm.later(() => {
        if (gen !== roundGen) return;
        nodes.forEach((el) => el.classList.remove('is-signing'));
        if (activeSignPlaceId === pl.id) activeSignPlaceId = null;
      }, 940);
    }

    function scheduleNextSign(delayMs) {
      clearSignTimer(false);
      if (!round || round.step !== 1 || phase !== 'answer') return;
      const gen = roundGen;
      const wait = delayMs != null ? delayMs : (2200 + Math.round(Math.random() * 1400));
      signTimer = setTimeout(() => {
        signTimer = null;
        if (gen !== roundGen || phase !== 'answer' || !round || round.step !== 1) return;
        if (busy || speakingNow) {
          /* Never play signs/chirps during speech or tap handling — retry shortly. */
          scheduleNextSign(550);
          return;
        }
        const hiding = round.places.filter((p) => !p.found);
        if (!hiding.length) return;
        let nextPl = null;
        for (let tries = 0; tries < signCycle.length; tries += 1) {
          const candId = signCycle[signCycleIdx % signCycle.length];
          signCycleIdx += 1;
          const match = hiding.find((p) => p.id === candId);
          if (match) {
            nextPl = match;
            break;
          }
        }
        if (!nextPl) nextPl = hiding[0];
        triggerSignForPlace(nextPl, gen);
        scheduleNextSign(2200 + Math.round(Math.random() * 1400));
      }, wait);
    }

    /* ---- Speech & Idle Timer (speech NEVER overlaps) ---- */
    function sleep(ms) {
      return new Promise((resolve) => tm.later(resolve, ms));
    }

    function stopAllAudio() {
      speakingNow = false;
      if (window.EDVoice) EDVoice.stop();
      if (window.EDSound) EDSound.hush();
    }

    async function speak(keys, gen) {
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice) return true;
      const list = (Array.isArray(keys) ? keys : [keys]).filter(Boolean);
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
        repeatCurrentTask();
      }, 6000);
    }

    async function repeatCurrentTask() {
      if (phase !== 'answer' || busy) return;
      const gen = roundGen;
      clearIdleTimer();
      const keys = getPendingAskKeys();
      await speak(keys, gen);
      if (gen === roundGen && phase === 'answer') scheduleIdleReplay();
    }

    function getPendingAskKeys() {
      if (!round) return currentAskKeys;
      if (round.step === 4) {
        const missing = round.jobs.filter((j) => !j.done);
        if (missing.length === 1) {
          const j = missing[0];
          return [TOYS[j.toyId].putVoice, LOC_VOICE[`${j.prep}:${j.furniture}`]];
        }
      }
      return currentAskKeys;
    }

    /* ---- Shelf Acorn Jar & Ceiling Lantern Glow ---- */
    function renderShelfAcorns(animateNewIdx = -1) {
      const sh = SHELF[devKey()];
      const bJar = boxWorld(sh.x, sh.y, sh.jarH, ART.acornJarBack);
      const [anw, anh] = IMG_DIM[ART.acorn];
      const ar = worldAr();
      shelfLayer.innerHTML = '';

      /* Grounded shelf shadow + glass jar back layer */
      shelfLayer.insertAdjacentHTML('beforeend',
        shadowHtml(bJar, 2, 0.56, 0.985, 1.16, 0.16, true, '30 14 4')
        + shadowHtml(bJar, 2, 0.50, 0.980, 0.88, 0.10, false, '24 10 2')
        + pieceHtml(ART.acornJarBack, bJar, 3, 'th-piece--glass')
      );

      /* Earned acorns resting/dropping INSIDE the jar (between back z=3 and front z=5) */
      const n = Math.max(0, Math.min(JAR_ACORN_SLOTS.length, acorns));
      for (let i = 0; i < n; i += 1) {
        const slot = JAR_ACORN_SLOTS[i];
        const ah = bJar.height * slot.fh;
        const aw = ah * (anw / anh) / ar;
        const ab = {
          left: bJar.left + bJar.width * slot.fx - aw / 2,
          top: bJar.top + bJar.height * slot.fy - ah,
          width: aw,
          height: ah,
        };
        const rot = `rotate(${slot.deg}deg)`;
        if (i === animateNewIdx) {
          const sb = {
            left: bJar.left + bJar.width * 0.50 - aw / 2,
            top: bJar.top - ah * 0.95,
            width: aw,
            height: ah,
          };
          const el = document.createElement('span');
          el.className = 'th-piece th-piece--shelf th-acorn-roll';
          el.style.cssText = `z-index:4;--art:url('${ART.acorn}');${boxCss(sb, 'transform:rotate(-48deg);')}`;
          el.innerHTML = `<img src="${ART.acorn}" alt="" draggable="false">`;
          shelfLayer.appendChild(el);
          void el.offsetWidth;
          el.style.left = `${ab.left.toFixed(3)}%`;
          el.style.top = `${ab.top.toFixed(3)}%`;
          el.style.transform = rot;
        } else {
          shelfLayer.insertAdjacentHTML('beforeend',
            pieceHtml(ART.acorn, ab, 4, 'th-piece--shelf', `transform:${rot};`)
          );
        }
      }

      /* Clear glass jar front layer + braided twine bow (in front of acorns) */
      shelfLayer.insertAdjacentHTML('beforeend',
        pieceHtml(ART.acornJarFront, bJar, 5, 'th-piece--glass')
      );
    }

    function renderLanterns() {
      if (!lanternsLit) {
        lanternsLayer.innerHTML = '';
        return;
      }
      const cfg = LANTERNS[devKey()];
      const ar = worldAr();
      lanternsLayer.innerHTML = cfg.pts.map(([lx, ly], idx) => {
        const w = cfg.glowW;
        const h = w * ar;
        return `<span class="th-lantern-glow" style="left:${(lx - w / 2).toFixed(2)}%;top:${(ly - h / 2).toFixed(2)}%;width:${w.toFixed(2)}%;height:${h.toFixed(2)}%;animation-delay:${(idx * 0.16).toFixed(2)}s;"></span>`;
      }).join('');
    }

    /* ---- Responsive Viewport Fitting (exact match to mock-up on 1280×800 & 390×844) ---- */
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
        /* Wide/short screen (1460x640, 844x390, 800x310): keep 100% vertical room uncropped */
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
      worldEl.style.setProperty('--th-h', `${wh.toFixed(1)}px`);

      renderShelfAcorns();
      renderLanterns();
      if (wasPortrait !== isPortrait || round) renderScene();
    }

    /* ---- Composite Layered Furniture Renderers (matching approved mock-up!) ---- */
    const FURN_H = {
      toybox:   { L: 16.2, P: 13.2 },
      basket:   { L: 17.6, P: 14.8 },
      bed:      { L: 22.8, P: 17.2 },
      table:    { L: 19.4, P: 14.6 },
      chair:    { L: 22.0, P: 17.4 },
      plant:    { L: 23.6, P: 18.6 },
      lamp:     { L: 27.0, P: 22.0 },
      cushions: { L: 12.2, P: 10.4 },
    };

    const FURN_ART = {
      toybox: ART.toyboxBack,
      basket: ART.basketBack,
      bed: ART.bedBase,
      table: ART.table,
      chair: ART.chair,
      plant: ART.plantPot,
      lamp: ART.lamp,
      cushions: ART.cushion1,
    };

    function furnH(type) {
      return isPortrait ? FURN_H[type].P : FURN_H[type].L;
    }

    function furnW(type) {
      const h = furnH(type);
      const art = FURN_ART[type];
      const [nw, nh] = IMG_DIM[art] || [300, 300];
      return h * (nw / nh) / worldAr();
    }

    /* Keep horizontal box centers >= 10% away from visible screen edges (world [11.6..88.4] on 390x844). */
    function clampWorldCenterX(wx, wPct, minMargin = null) {
      const margin = minMargin != null ? minMargin : (isPortrait ? 11.8 : 10.2);
      const minX = margin + wPct / 2;
      const maxX = 100 - margin - wPct / 2;
      if (minX > maxX) return 50;
      return Math.max(minX, Math.min(maxX, wx));
    }

    /* Guarantee every portrait phone hit box is >= 80px x 80px centered on target and inside margins. */
    function ensureMinTapBox(box) {
      if (!isPortrait) return box;
      const ww = parseFloat(worldEl.style.width) || (stageH * PORTRAIT_AR);
      const wh = parseFloat(worldEl.style.height) || stageH;
      const minW = (80 / Math.max(240, ww)) * 100;
      const minH = (80 / Math.max(240, wh)) * 100;
      let { left, top, width, height } = box;
      if (width < minW) {
        const cx = left + width / 2;
        width = minW;
        left = cx - width / 2;
      }
      if (height < minH) {
        const cy = top + height / 2;
        height = minH;
        top = cy - height / 2;
      }
      if (left < 11.5) left = 11.5;
      if (left + width > 88.5) left = Math.max(11.5, 88.5 - width);
      return { left, top, width, height };
    }

    function renderSingle(file, wx, wy, hW, z, opts = {}) {
      const b = boxWorld(wx, wy, hW, file);
      const parts = [];
      if (!opts.noShadow) {
        parts.push(shadowHtml(b, z - 1, opts.castCx || 0.56, opts.castCy || 0.985, opts.castW || 1.15, opts.castH || 0.20, true));
        parts.push(shadowHtml(b, z - 1, opts.conCx || 0.50, opts.conCy || 0.980, opts.conW || 0.84, opts.conH || 0.11, false));
      }
      const extraStyle = opts.transform ? `transform:${opts.transform};` : '';
      parts.push(pieceHtml(file, b, z, opts.cls || '', extraStyle));
      return { html: parts.join(''), b };
    }

    function renderToybox(wx, wy, zBase, opts = {}) {
      const hBack = furnH('toybox');
      const bBack = boxWorld(wx, wy, hBack, ART.toyboxBack);
      const hFront = hBack * (IMG_DIM[ART.toyboxFront][1] / IMG_DIM[ART.toyboxBack][1]);
      const bFront = boxWorld(wx, wy, hFront, ART.toyboxFront);
      const hLid = hBack * (IMG_DIM[ART.toyboxLid][1] / IMG_DIM[ART.toyboxBack][1]);
      const wLid = bBack.width * (IMG_DIM[ART.toyboxLid][0] / IMG_DIM[ART.toyboxBack][0]);
      const bLid = {
        left: bBack.left + (bBack.width - wLid) / 2,
        top: bBack.top - hLid * (opts.ajarLid ? 0.885 : 0.855),
        width: wLid,
        height: hLid,
      };
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bBack, zBase - 2));
      parts.push(shadowHtml(bBack, zBase - 1, 0.56, 0.985, 1.18, 0.24, true));
      parts.push(shadowHtml(bBack, zBase - 1, 0.50, 0.975, 0.98, 0.14, false));
      if (!opts.ajarLid) {
        parts.push(pieceHtml(ART.toyboxLid, bLid, zBase));
      }
      parts.push(pieceHtml(ART.toyboxBack, bBack, zBase + 1));
      if (opts.ajarLid) {
        const gapBox = {
          left: bBack.left + bBack.width * 0.08,
          top: bBack.top + bBack.height * 0.04,
          width: bBack.width * 0.84,
          height: bBack.height * 0.28,
        };
        parts.push(`<span class="th-toybox-gap" style="z-index:${zBase + 2};${boxCss(gapBox)}"></span>`);
        parts.push(peekingEyesHtml(wx, bBack.top + bBack.height * 0.165, zBase + 2, opts.blinkIdx || 0));
      }
      if (opts.insideFn) parts.push(opts.insideFn(bBack, bFront, zBase + 2));
      parts.push(pieceHtml(ART.toyboxFront, bFront, zBase + 3));
      if (opts.ajarLid) {
        const rimBox = {
          left: bBack.left + bBack.width * 0.06,
          top: bBack.top + bBack.height * 0.02,
          width: bBack.width * 0.88,
          height: bBack.height * 0.11,
        };
        parts.push(`<span class="th-lid-rim-shadow" style="z-index:${zBase + 4};${boxCss(rimBox)}"></span>`);
        const signAttr = opts.signId ? `data-sign-id="${opts.signId}"` : '';
        parts.push(pieceHtml(ART.toyboxLid, bLid, zBase + 4, 'th-toybox-lid--ajar', '', signAttr));
      }
      if (opts.onTopFn) parts.push(opts.onTopFn(bBack, zBase + 4));
      return { html: parts.join(''), b: bBack };
    }

    function renderBasket(wx, wy, zBase, opts = {}) {
      const hBack = furnH('basket');
      const bBack = boxWorld(wx, wy, hBack, ART.basketBack);
      const hFront = hBack * (IMG_DIM[ART.basketFront][1] / IMG_DIM[ART.basketBack][1]);
      const bFront = boxWorld(wx, wy, hFront, ART.basketFront);
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bBack, zBase - 2));
      parts.push(shadowHtml(bBack, zBase - 1, 0.57, 0.97, 1.15, 0.24, true));
      parts.push(shadowHtml(bBack, zBase - 1, 0.50, 0.965, 0.84, 0.13, false));
      if (opts.hidingInside) {
        const hBox = {
          left: bBack.left + bBack.width * 0.16,
          top: bBack.top + bBack.height * 0.16,
          width: bBack.width * 0.68,
          height: bBack.height * 0.30,
        };
        const signAttr = opts.signId ? ` data-sign-id="${opts.signId}"` : '';
        parts.push(
          `<div class="th-rock-group"${signAttr} style="z-index:${zBase};transform-origin:${wx.toFixed(2)}% ${wy.toFixed(2)}%;">`
          + pieceHtml(ART.basketBack, bBack, 0)
          + `<span class="th-basket-hider" style="z-index:1;${boxCss(hBox)}"></span>`
          + peekingEyesHtml(wx, bBack.top + bBack.height * 0.285, 2, opts.blinkIdx || 0)
          + pieceHtml(ART.basketFront, bFront, 3)
          + '</div>'
        );
      } else {
        parts.push(pieceHtml(ART.basketBack, bBack, zBase));
        if (opts.insideFn) parts.push(opts.insideFn(bBack, bFront, zBase + 1));
        parts.push(pieceHtml(ART.basketFront, bFront, zBase + 2));
      }
      if (opts.onTopFn) parts.push(opts.onTopFn(bBack, zBase + 3));
      return { html: parts.join(''), b: bBack };
    }

    function renderBed(wx, wy, zBase, opts = {}) {
      const hBase = furnH('bed');
      const bBase = boxWorld(wx, wy, hBase, ART.bedBase);
      const blanketFile = opts.bumped ? ART.bedBlanketBump : ART.bedBlanket;
      const bBlanketW = bBase.width * (416 / 620);
      const bBlanketH = bBase.height * (IMG_DIM[blanketFile][1] / 394);
      const bBlanket = {
        left: bBase.left + bBase.width * 0.278,
        top: bBase.top + bBase.height * 0.720 - bBlanketH,
        width: bBlanketW,
        height: bBlanketH,
      };
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bBase, zBase - 2));
      parts.push(shadowHtml(bBase, zBase - 1, 0.55, 0.96, 1.06, 0.24, true));
      parts.push(shadowHtml(bBase, zBase - 1, 0.08, 0.985, 0.16, 0.09, false));
      parts.push(shadowHtml(bBase, zBase - 1, 0.93, 0.985, 0.16, 0.09, false));
      if (opts.underFn) parts.push(opts.underFn(bBase, zBase));
      parts.push(pieceHtml(ART.bedBase, bBase, zBase + 1));
      if (opts.underBlanketFn) parts.push(opts.underBlanketFn(bBase, bBlanket, zBase + 2));
      if (opts.hidingUnderBlanket) {
        const bx = bBlanket.left + bBlanket.width * 0.50;
        const by = bBlanket.top + bBlanket.height * 0.88;
        const eyeX = bBlanket.left + bBlanket.width * 0.50;
        const eyeY = bBlanket.top - bBlanket.height * 0.025;
        const signAttr = opts.signId ? ` data-sign-id="${opts.signId}"` : '';
        parts.push(
          `<div class="th-bed-hiding-group"${signAttr} style="z-index:${zBase + 3};transform-origin:${bx.toFixed(2)}% ${by.toFixed(2)}%;">`
          + `<span class="th-bed-peek-shadow" style="z-index:0;left:${eyeX.toFixed(3)}%;top:${(eyeY + bBlanket.height * 0.03).toFixed(3)}%;"></span>`
          + peekingEyesHtml(eyeX, eyeY, 1, opts.blinkIdx || 0)
          + pieceHtml(blanketFile, bBlanket, 2)
          + '</div>'
        );
      } else {
        parts.push(pieceHtml(blanketFile, bBlanket, zBase + 3));
      }
      if (opts.onTopFn) parts.push(opts.onTopFn(bBase, bBlanket, zBase + 4));
      return { html: parts.join(''), b: bBase, bBlanket };
    }

    function renderTable(wx, wy, zBase, opts = {}) {
      const hTbl = furnH('table');
      const bTbl = boxWorld(wx, wy, hTbl, ART.table);
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bTbl, zBase - 2));
      parts.push(shadowHtml(bTbl, zBase - 1, 0.55, 0.955, 1.08, 0.28, true));
      parts.push(shadowHtml(bTbl, zBase - 1, 0.14, 0.975, 0.16, 0.09, false));
      parts.push(shadowHtml(bTbl, zBase - 1, 0.86, 0.975, 0.16, 0.09, false));
      if (opts.hidingUnder) {
        const uhBox = {
          left: bTbl.left + bTbl.width * 0.18,
          top: bTbl.top + bTbl.height * 0.37,
          width: bTbl.width * 0.64,
          height: bTbl.height * 0.59,
        };
        const signAttr = opts.signId ? ` data-sign-id="${opts.signId}"` : '';
        parts.push(
          `<div class="th-under-hider"${signAttr} style="z-index:${zBase + 1};${boxCss(uhBox)}">`
          + '<span class="th-under-hider-blob" aria-hidden="true"></span>'
          + peekingEyesHtml(50, 44, 2, opts.blinkIdx || 0)
          + '</div>'
        );
      }
      if (opts.underFn) parts.push(opts.underFn(bTbl, zBase));
      const furnCls = opts.signId ? 'th-under-furn' : '';
      const furnAttr = opts.signId ? `data-sign-id="${opts.signId}"` : '';
      parts.push(pieceHtml(ART.table, bTbl, zBase + 2, furnCls, '', furnAttr));
      if (opts.onTopFn) parts.push(opts.onTopFn(bTbl, zBase + 3));
      return { html: parts.join(''), b: bTbl };
    }

    function renderChair(wx, wy, zBase, opts = {}) {
      const hCh = furnH('chair');
      const bCh = boxWorld(wx, wy, hCh, ART.chair);
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bCh, zBase - 2));
      parts.push(shadowHtml(bCh, zBase - 1, 0.55, 0.975, 1.06, 0.22, true));
      parts.push(shadowHtml(bCh, zBase - 1, 0.48, 0.970, 0.82, 0.12, false));
      if (opts.hidingUnder) {
        const uhBox = {
          left: bCh.left + bCh.width * 0.20,
          top: bCh.top + bCh.height * 0.60,
          width: bCh.width * 0.60,
          height: bCh.height * 0.38,
        };
        const signAttr = opts.signId ? ` data-sign-id="${opts.signId}"` : '';
        parts.push(
          `<div class="th-under-hider"${signAttr} style="z-index:${zBase + 1};${boxCss(uhBox)}">`
          + '<span class="th-under-hider-blob" aria-hidden="true"></span>'
          + peekingEyesHtml(50, 40, 2, opts.blinkIdx || 0)
          + '</div>'
        );
      }
      if (opts.underFn) parts.push(opts.underFn(bCh, zBase));
      const furnCls = opts.signId ? 'th-under-furn' : '';
      const furnAttr = opts.signId ? `data-sign-id="${opts.signId}"` : '';
      parts.push(pieceHtml(ART.chair, bCh, zBase + 2, furnCls, '', furnAttr));
      if (opts.onTopFn) parts.push(opts.onTopFn(bCh, zBase + 3));
      if (opts.inFrontFn) parts.push(opts.inFrontFn(bCh, zBase + 4));
      return { html: parts.join(''), b: bCh };
    }

    function renderPlant(wx, wy, zBase, opts = {}) {
      const hP = furnH('plant');
      const bP = boxWorld(wx, wy, hP, ART.plantPot);
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bP, zBase - 2));
      if (opts.behindFn) parts.push(opts.behindFn(bP, zBase));
      parts.push(shadowHtml(bP, zBase + 1, 0.56, 0.985, 1.05, 0.18, true));
      parts.push(shadowHtml(bP, zBase + 1, 0.50, 0.980, 0.76, 0.10, false));
      parts.push(pieceHtml(ART.plantPot, bP, zBase + 2));
      if (opts.inFrontFn) parts.push(opts.inFrontFn(bP, zBase + 4));
      return { html: parts.join(''), b: bP };
    }

    function renderLamp(wx, wy, zBase, opts = {}) {
      const hLm = furnH('lamp');
      const bLm = boxWorld(wx, wy, hLm, ART.lamp);
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(bLm, zBase - 2));
      parts.push(shadowHtml(bLm, zBase + 1, 0.55, 0.985, 1.15, 0.18, true));
      parts.push(shadowHtml(bLm, zBase + 1, 0.50, 0.980, 0.86, 0.11, false));
      parts.push(pieceHtml(ART.lamp, bLm, zBase + 2));
      if (opts.inFrontFn) parts.push(opts.inFrontFn(bLm, zBase + 4));
      return { html: parts.join(''), b: bLm };
    }

    function renderCushions(wx, wy, zBase, opts = {}) {
      const hC1 = furnH('cushions');
      const hC2 = hC1 * 0.96;
      const spread = isPortrait ? 22.8 : 10.2;
      const b1 = boxWorld(wx - spread, wy + 0.6, hC1, ART.cushion1);
      const b2 = boxWorld(wx + spread, wy, hC2, ART.cushion2);
      const union = {
        left: b1.left,
        top: Math.min(b1.top, b2.top) - (isPortrait ? 3.0 : 5.5),
        width: (b2.left + b2.width) - b1.left,
        height: (Math.max(b1.top + b1.height, b2.top + b2.height)) - (Math.min(b1.top, b2.top) - (isPortrait ? 3.0 : 5.5)),
      };
      const parts = [];
      if (opts.hint) parts.push(hintHaloHtml(union, zBase - 2));
      parts.push(shadowHtml(b1, zBase - 1, 0.54, 0.82, 1.08, 0.34, true));
      parts.push(shadowHtml(b1, zBase - 1, 0.50, 0.78, 0.90, 0.28, false));
      parts.push(pieceHtml(ART.cushion1, b1, zBase));
      parts.push(shadowHtml(b2, zBase - 1, 0.54, 0.89, 1.10, 0.28, true));
      parts.push(shadowHtml(b2, zBase - 1, 0.50, 0.86, 0.92, 0.22, false));
      parts.push(pieceHtml(ART.cushion2, b2, zBase));
      if (opts.betweenFn) parts.push(opts.betweenFn(wx, wy - 0.8, union, zBase + 2));
      if (opts.inFrontFn) parts.push(opts.inFrontFn(wx, wy + (isPortrait ? 3.2 : 3.8), union, zBase + 4));
      return { html: parts.join(''), b: union, b1, b2 };
    }

    /* ---- Helper: render a placed toy cleanly inside/on/under/behind/in-front/next-to/between ---- */
    function renderPlacedToyAt(toyId, furn, prep, wx, wy, bFurn, z, extraCls = '', nextSide = null) {
      const toy = TOYS[toyId];
      const baseH = isPortrait ? (toy.hP * 0.78) : toy.hL;
      const h = baseH * (prep === 'under' ? 0.84 : (prep === 'behind' ? 1.02 : 0.94));
      const [tw, th] = IMG_DIM[toy.art] || [260, 260];
      const toyW = h * (tw / th) / worldAr();
      let tx = wx;
      let ty = wy;
      let cls = extraCls;
      let needsShadow = true;

      if (prep === 'in') {
        ty = furn === 'basket' ? wy - bFurn.height * 0.31 : wy - bFurn.height * 0.42;
        needsShadow = false;
      } else if (prep === 'on') {
        if (furn === 'bed') {
          tx = wx + bFurn.width * 0.08;
          ty = wy - bFurn.height * 0.37;
        } else if (furn === 'table') {
          ty = wy - bFurn.height * 0.66;
        } else if (furn === 'chair') {
          tx = wx + bFurn.width * 0.05;
          ty = wy - bFurn.height * 0.41;
        } else {
          ty = wy - bFurn.height * 0.88;
        }
      } else if (prep === 'under') {
        /* Squarely centered BETWEEN the legs! */
        tx = wx;
        ty = furn === 'table' ? wy - bFurn.height * 0.04 : wy - bFurn.height * 0.02;
        cls = `${cls} th-piece--under`.trim();
      } else if (prep === 'behind') {
        /* Drawn at lower z-order behind solid plant pot so the terracotta pot covers ~half the toy! */
        const side = wx > 55 ? -1 : 1;
        tx = wx + side * bFurn.width * (isPortrait ? 0.35 : 0.30);
        ty = wy - bFurn.height * 0.05;
        cls = `${cls} th-piece--behind`.trim();
        needsShadow = false;
      } else if (prep === 'in-front') {
        /* Clearly overlapping the lower front of the piece */
        tx = wx + (wx > 55 ? -1 : 1) * bFurn.width * 0.25;
        ty = wy + (isPortrait ? 2.8 : 3.4);
      } else if (prep === 'between') {
        tx = wx;
        ty = wy - 0.5;
      } else if (prep === 'next-to') {
        /* Exact same floor depth with a clear horizontal gap */
        const dirSide = nextSide != null ? nextSide : (wx > 52 ? -1 : 1);
        const gap = isPortrait ? 3.5 : 2.2;
        tx = wx + dirSide * (bFurn.width / 2 + toyW / 2 + gap);
        ty = wy;
      }

      const tb = boxWorld(tx, ty, h, toy.art);
      const out = [];
      if (needsShadow) {
        out.push(shadowHtml(tb, z, 0.52, 0.96, 0.86, 0.16, false));
      }
      out.push(pieceHtml(toy.art, tb, z + 1, cls));
      return { html: out.join(''), b: tb };
    }

    /* ---- Slot Coordinates (tested across 1280×800, 1024×768, 1460×640, 390×844) ---- */
    function step1SlotPos(slot, count, furn) {
      const n = narrowLandscape();
      if (isPortrait) {
        const w = furnW(furn);
        if (count === 2) {
          return slot === 0
            ? { wx: clampWorldCenterX(34.0, w), wy: 67.5, z: 12 }
            : { wx: clampWorldCenterX(66.0, w), wy: 90.5, z: 16 };
        }
        /* 3 staggered tiers across the full floor so bed/table/toybox never overlap */
        const tiers = [
          { wx: clampWorldCenterX(66.0, w), wy: 56.8, z: 10 },
          { wx: clampWorldCenterX(34.0, w), wy: 74.6, z: 14 },
          { wx: clampWorldCenterX(66.0, w), wy: 92.4, z: 18 },
        ];
        return tiers[slot];
      }
      if (count === 2) {
        return slot === 0
          ? { wx: n ? 33.0 : 32.0, wy: 86.0, z: 14 }
          : { wx: n ? 67.0 : 68.0, wy: 86.5, z: 16 };
      }
      return [
        { wx: n ? 27.5 : 23.5, wy: 87.5, z: 14 },
        { wx: 50.0,            wy: 81.5, z: 10 },
        { wx: n ? 72.5 : 76.5, wy: 88.5, z: 16 },
      ][slot];
    }

    function step2LayoutPhone(furniture) {
      /* On portrait phone, bed (48% wide) gets Row 2 (alternating left/right with Pip),
         while the other two pieces share Row 1 side-by-side (swapping left/right by slot). */
      const bedItem = furniture.find((f) => f.furniture === 'bed');
      const others = furniture.filter((f) => f.furniture !== 'bed').sort((a, b) => a.slot - b.slot);
      const bedRight = bedItem.slot !== 0;
      const map = {};
      const w0 = furnW(others[0].furniture);
      const w1 = furnW(others[1].furniture);
      map[others[0].furniture] = { wx: clampWorldCenterX(26.0, w0), wy: 53.6, z: 10 };
      map[others[1].furniture] = { wx: clampWorldCenterX(74.0, w1), wy: 53.6, z: 11 };
      const wBed = furnW('bed');
      map.bed = { wx: clampWorldCenterX(bedRight ? 64.0 : 36.0, wBed), wy: 77.8, z: 15 };
      return {
        posByFurn: map,
        pipWx: bedRight ? 24.0 : 76.0,
        pipWy: 75.5,
        toyWx: bedRight ? 26.0 : 74.0,
        toyWy: 92.8,
      };
    }

    function step2SlotPosLandscape(slot, furn) {
      const n = narrowLandscape();
      const base = [
        { wx: n ? 39.0 : 38.0, wy: 76.0, z: 10 },
        { wx: n ? 59.0 : 59.5, wy: 79.0, z: 15 },
        { wx: n ? 80.5 : 83.0, wy: 77.0, z: 12 },
      ][slot];
      if (furn === 'bed' && slot === 1) return { ...base, wx: n ? 58.0 : 58.5 };
      if (furn === 'bed' && slot === 2) return { ...base, wx: n ? 78.5 : 81.0 };
      return base;
    }

    function step3Layout(stations) {
      const n = narrowLandscape();
      const posByAnimal = {};
      if (isPortrait) {
        const hasBetween = stations.some((s) => s.prep === 'between');
        const hasNextTo = stations.some((s) => s.prep === 'next-to');
        if (hasBetween && hasNextTo) {
          /* Two wide stations (between + next-to) + 1 compact station -> 3 clean vertical tiers */
          const compact = stations.find((s) => s.prep !== 'between' && s.prep !== 'next-to');
          const nextSt = stations.find((s) => s.prep === 'next-to');
          const betSt = stations.find((s) => s.prep === 'between');
          const compactLeft = compact.slot === 0;
          const cw = furnW(compact.furniture);
          posByAnimal[compact.animal] = {
            wx: clampWorldCenterX(compactLeft ? 30.0 : 70.0, cw),
            wy: 53.4,
            z: 10,
          };
          /* Put the next-to prop on the opposite side from the top compact piece so tall lamp clears it */
          posByAnimal[nextSt.animal] = {
            wx: 50.0,
            wy: 74.2,
            z: 14,
            nextSide: compactLeft ? -1 : 1,
          };
          posByAnimal[betSt.animal] = { wx: 50.0, wy: 93.4, z: 18 };
        } else {
          /* Two compact stations (upper row side-by-side) + 1 wide station (lower floor centered) */
          const wide = stations.find((s) => s.prep === 'between' || s.prep === 'next-to');
          const compacts = stations.filter((s) => s !== wide).sort((a, b) => a.slot - b.slot);
          posByAnimal[compacts[0].animal] = {
            wx: clampWorldCenterX(29.0, furnW(compacts[0].furniture)),
            wy: 65.5,
            z: 12,
          };
          posByAnimal[compacts[1].animal] = {
            wx: clampWorldCenterX(71.0, furnW(compacts[1].furniture)),
            wy: 65.5,
            z: 12,
          };
          posByAnimal[wide.animal] = {
            wx: 50.0,
            wy: 91.5,
            z: 18,
            nextSide: compacts[0].slot === 0 ? 1 : -1,
          };
        }
        return posByAnimal;
      }

      /* Landscape: 3 spaced stations across floor, keeping >= 10% margins even with next-to pairs */
      const slots = [
        { wx: n ? 25.5 : 22.0, wy: 86.5, z: 13 },
        { wx: 51.5,            wy: 88.2, z: 16 },
        { wx: n ? 76.0 : 80.0, wy: 85.5, z: 13 },
      ];
      stations.forEach((st) => {
        posByAnimal[st.animal] = { ...slots[st.slot] };
      });
      return posByAnimal;
    }

    function step4Layout(rd) {
      const n = narrowLandscape();
      const map = {};
      if (isPortrait) {
        const flip = Boolean(rd.flipSide);
        if (rd.templateId === 'on-under') {
          const s0 = rd.stations[0];
          const s1 = rd.stations[1];
          const s0Left = !flip;
          map[s0.furniture] = { wx: clampWorldCenterX(s0Left ? 36.0 : 64.0, furnW(s0.furniture)), wy: 51.8, z: 10 };
          map[s1.furniture] = { wx: clampWorldCenterX(s0Left ? 64.0 : 36.0, furnW(s1.furniture)), wy: 76.2, z: 14 };
        } else if (rd.templateId === 'in-between') {
          const boxLeft = !flip;
          map.cushions = { wx: 50.0, wy: 53.5, z: 10 };
          map.toybox = {
            wx: clampWorldCenterX(boxLeft ? 33.5 : 66.5, furnW('toybox')),
            wy: 78.2,
            z: 14,
            nextSide: boxLeft ? 1 : -1,
          };
        } else if (rd.templateId === 'behind-in') {
          const plantLeft = !flip;
          map.plant = {
            wx: clampWorldCenterX(plantLeft ? 30.0 : 70.0, furnW('plant')),
            wy: 59.2,
            z: 10,
            nextSide: plantLeft ? 1 : -1,
          };
          map.basket = {
            wx: clampWorldCenterX(plantLeft ? 71.0 : 29.0, furnW('basket')),
            wy: 78.2,
            z: 14,
            nextSide: plantLeft ? -1 : 1,
          };
        } else {
          /* infront-nextto: lamp + chair */
          const lampLeft = !flip;
          map.lamp = {
            wx: clampWorldCenterX(lampLeft ? 29.0 : 71.0, furnW('lamp')),
            wy: 55.2,
            z: 10,
            nextSide: lampLeft ? 1 : -1,
          };
          map.chair = {
            wx: clampWorldCenterX(lampLeft ? 72.0 : 28.0, furnW('chair')),
            wy: 76.6,
            z: 14,
            nextSide: lampLeft ? -1 : 1,
          };
        }
        return {
          posByFurn: map,
          pipWx: 22.0,
          pipWy: 93.0,
          pipH: 13.8,
          toySlots: [{ wx: 48.0, wy: 93.5 }, { wx: 75.5, wy: 93.5 }],
        };
      }

      /* Landscape: Pip far-left, Station 0 center (next-to goes LEFT), Station 1 right (next-to goes RIGHT) */
      rd.stations.forEach((st) => {
        const isLeft = st.slot === 0;
        const wx = isLeft ? (n ? 46.5 : 46.0) : (n ? 74.5 : 75.5);
        const wy = isLeft ? 74.0 : 77.0;
        map[st.furniture] = {
          wx,
          wy,
          z: isLeft ? 10 : 15,
          nextSide: isLeft ? -1 : 1,
        };
      });
      return {
        posByFurn: map,
        pipWx: n ? 17.0 : 15.5,
        pipWy: 86.5,
        pipH: 21.6,
        toySlots: [{ wx: 38.0, wy: 95.8 }, { wx: 54.0, wy: 95.8 }],
      };
    }

    /* ---- Build Drop Zones for Step 2 & Step 4 (strictly non-overlapping, >= 80px on phone) ---- */
    function zonesForFurniture(furn, wx, wy, b, allowedPreps, nextSide = null) {
      const zones = [];
      const padX = isPortrait ? 1.2 : 1.0;
      const minZoneH = isPortrait ? 11.4 : 8.0; /* 11.4% of ~716px = 82px >= 80px */
      const gapY = isPortrait ? 0.2 : 0.2;

      if (allowedPreps.includes('in')) {
        const box = {
          left: b.left - padX,
          top: b.top - (isPortrait ? 0.2 : 1.6),
          width: b.width + padX * 2,
          height: b.height + (isPortrait ? 0.4 : 2.6),
        };
        zones.push({ id: `in:${furn}`, furniture: furn, prep: 'in', box: ensureMinTapBox(box) });
      }
      if (allowedPreps.includes('on') && allowedPreps.includes('under')) {
        /* Non-overlapping vertical split: ON above/top, UNDER bottom/legs, both >= 80px on phone */
        const midY = furn === 'bed' ? b.top + b.height * 0.60 : b.top + b.height * 0.50;
        const onH = Math.max(minZoneH, midY - (b.top - (isPortrait ? 0.8 : 4.0)));
        const underH = Math.max(minZoneH, (b.top + b.height + (isPortrait ? 1.0 : 2.6)) - midY);
        const onTop = midY - gapY / 2 - onH;
        const underTop = midY + gapY / 2;
        zones.push({
          id: `on:${furn}`,
          furniture: furn,
          prep: 'on',
          box: ensureMinTapBox({ left: b.left - padX, top: onTop, width: b.width + padX * 2, height: onH }),
        });
        zones.push({
          id: `under:${furn}`,
          furniture: furn,
          prep: 'under',
          box: ensureMinTapBox({ left: b.left - padX, top: underTop, width: b.width + padX * 2, height: underH }),
        });
      } else if (allowedPreps.includes('on') && !allowedPreps.includes('in')) {
        zones.push({
          id: `on:${furn}`,
          furniture: furn,
          prep: 'on',
          box: ensureMinTapBox({
            left: b.left - padX,
            top: b.top - (isPortrait ? 2.4 : 3.8),
            width: b.width + padX * 2,
            height: Math.max(minZoneH, b.height * 0.72 + (isPortrait ? 2.4 : 3.8)),
          }),
        });
      }
      if (allowedPreps.includes('between')) {
        const betH = isPortrait ? 11.5 : (b.height * 0.68);
        const betTop = isPortrait ? (wy - 13.0) : (b.top - 3.0);
        zones.push({
          id: `between:${furn}`,
          furniture: furn,
          prep: 'between',
          box: ensureMinTapBox({
            left: wx - (isPortrait ? 14 : 7.5),
            top: betTop,
            width: isPortrait ? 28 : 15,
            height: betH,
          }),
        });
      }
      if (allowedPreps.includes('behind')) {
        const splitY = b.top + b.height * 0.50;
        const behH = Math.max(minZoneH, splitY - (b.top - (isPortrait ? 2.2 : 3.6)));
        zones.push({
          id: `behind:${furn}`,
          furniture: furn,
          prep: 'behind',
          box: ensureMinTapBox({
            left: b.left - padX,
            top: splitY - gapY / 2 - behH,
            width: b.width + padX * 2,
            height: behH,
          }),
        });
      }
      if (allowedPreps.includes('in-front')) {
        let y0, hFront;
        if (furn === 'cushions') {
          y0 = isPortrait ? (wy - 1.3) : (b.top + b.height * 0.68);
          hFront = isPortrait ? 11.5 : Math.max(minZoneH, (b.top + b.height + 4.5) - y0);
        } else if (allowedPreps.includes('behind')) {
          const splitY = b.top + b.height * 0.50;
          y0 = splitY + gapY / 2;
          hFront = Math.max(minZoneH, (b.top + b.height + (isPortrait ? 2.2 : 4.2)) - y0);
        } else {
          y0 = b.top + b.height * 0.48;
          hFront = Math.max(minZoneH, (b.top + b.height + (isPortrait ? 1.4 : 4.2)) - y0);
        }
        zones.push({
          id: `in-front:${furn}`,
          furniture: furn,
          prep: 'in-front',
          box: ensureMinTapBox({
            left: b.left - padX,
            top: y0,
            width: b.width + padX * 2,
            height: hFront,
          }),
        });
      }
      if (allowedPreps.includes('next-to')) {
        const dirSide = nextSide != null ? nextSide : (wx > 52 ? -1 : 1);
        const gapX = isPortrait ? 3.5 : 1.6;
        let zLeft, zw;
        if (isPortrait) {
          if (dirSide > 0) {
            zLeft = b.left + b.width + padX + gapX;
            zw = Math.max(21.0, 88.2 - zLeft);
          } else {
            const zRight = b.left - padX - gapX;
            zLeft = 11.8;
            zw = Math.max(21.0, zRight - zLeft);
          }
        } else {
          zw = 12.2;
          zLeft = dirSide > 0 ? (b.left + b.width + padX + gapX) : (b.left - padX - gapX - zw);
        }
        const zH = Math.max(minZoneH, b.height * 0.72);
        zones.push({
          id: `next-to:${furn}`,
          furniture: furn,
          prep: 'next-to',
          box: ensureMinTapBox({
            left: zLeft,
            top: wy - zH,
            width: zw,
            height: zH,
          }),
        });
      }
      return zones;
    }

    /* ---- Render Entire Scene for Current Step & State ---- */
    function renderScene() {
      roomLayer.innerHTML = '';
      hitsLayer.innerHTML = '';
      toysLayer.innerHTML = '';
      introLayer.innerHTML = '';
      activeZonesCache = [];
      activeToysCache = [];
      step1FurnBoxes = {};
      if (!round) return;

      /* ---- 4-ACORN LANTERN PARTY FINALE ---- */
      if (phase === 'party') {
        const out = [];
        if (!isPortrait) {
          out.push(renderSingle(ART.mouseHappy, 31.5, 87.0, 17.5, 16, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.pipDancing, 50.0, 89.5, 23.5, 18, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.owlHappy,   68.5, 87.0, 19.0, 16, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.toyAcornCup, 20.5, 90.0, 10.2, 20).html);
          out.push(renderSingle(ART.toyBook,     79.0, 90.5, 10.0, 20).html);
        } else {
          out.push(renderSingle(ART.mouseHappy, 27.0, 74.5, 14.5, 16, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.owlHappy,   73.0, 74.5, 15.2, 16, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.pipDancing, 50.0, 84.5, 19.2, 18, { cls: 'th-dance' }).html);
          out.push(renderSingle(ART.toyAcornCup, 28.0, 92.5, 8.6, 20).html);
          out.push(renderSingle(ART.toyBook,     72.0, 92.5, 8.4, 20).html);
        }
        roomLayer.innerHTML = out.join('');
        return;
      }

      /* ---- STEP 1: WHERE'S PIP? (in, on, under) ---- */
      if (round.step === 1) {
        const out = [];
        const count = round.places.length;

        /* During "1, 2, 3!" show all three friends (Pip covering eyes, Mouse & Owl scampering off)
           in the bright foreground introLayer above the softly dimmed room. */
        if (pipIntroCovering) {
          const introOut = [];
          if (isPortrait) {
            introOut.push(renderSingle(ART.mouseHappy,     25.0, 75.5, 13.8, 1, { cls: 'th-scamper-left' }).html);
            introOut.push(renderSingle(ART.owlHappy,       75.0, 75.5, 14.5, 1, { cls: 'th-scamper-right' }).html);
            introOut.push(renderSingle(ART.pipEyesCovered, 50.0, 80.0, 18.2, 2, { cls: 'th-intro-count' }).html);
          } else {
            introOut.push(renderSingle(ART.mouseHappy,     31.0, 88.5, 16.5, 1, { cls: 'th-scamper-left' }).html);
            introOut.push(renderSingle(ART.owlHappy,       69.0, 88.5, 17.8, 1, { cls: 'th-scamper-right' }).html);
            introOut.push(renderSingle(ART.pipEyesCovered, 50.0, 91.5, 22.0, 2, { cls: 'th-intro-count' }).html);
          }
          introLayer.innerHTML = introOut.join('');
        }

        const friendPopArt = (friendId, underTable = false) => {
          if (friendId === 'pip') return underTable ? ART.pipPeeking : ART.pipPopping;
          return friendId === 'mouse' ? ART.mouseHappy : ART.owlHappy;
        };
        const friendPopHeight = (friendId, placeType) => {
          if (friendId === 'pip') {
            if (placeType === 'bed') return isPortrait ? 16.0 : 19.6;
            if (placeType === 'table') return isPortrait ? 9.2 : 11.4;
            return isPortrait ? 15.0 : 18.2;
          }
          if (placeType === 'table') return isPortrait ? 10.6 : 13.2;
          if (placeType === 'bed') return isPortrait ? (friendId === 'mouse' ? 12.6 : 13.4) : (friendId === 'mouse' ? 15.2 : 16.0);
          return isPortrait ? (friendId === 'mouse' ? 12.2 : 13.0) : (friendId === 'mouse' ? 14.8 : 15.6);
        };

        round.places.forEach((pl, placeIdx) => {
          const pos = step1SlotPos(pl.slot, count, pl.furniture);
          const isHint = hintKey === pl.id && !pl.found;
          const isHidingHere = !pl.found && !pipIntroCovering;
          const isPoppingInPlace = Boolean(
            (foundPip && pl.isAnswer)
            || poppingPlaceId === pl.id
            || pl.cheeringFromPlace
          );
          const isSeatedBeside = Boolean(pl.found && !pl.isAnswer && !isPoppingInPlace);
          const signId = isHidingHere ? pl.id : null;
          const popAnim = pl.cheeringFromPlace ? 'th-pop th-hop' : 'th-pop';

          let res;
          if (pl.furniture === 'toybox') {
            res = renderToybox(pos.wx, pos.wy, pos.z, {
              hint: isHint,
              ajarLid: isHidingHere,
              blinkIdx: placeIdx,
              signId,
              insideFn: (bBack, bFront, zIn) => {
                if (isPoppingInPlace) {
                  const art = friendPopArt(pl.friend);
                  const h = friendPopHeight(pl.friend, 'toybox');
                  const pb = boxWorld(pos.wx, pos.wy - bBack.height * 0.24, h, art);
                  return pieceHtml(art, pb, zIn, popAnim);
                }
                return '';
              },
            });
          } else if (pl.furniture === 'basket') {
            res = renderBasket(pos.wx, pos.wy, pos.z, {
              hint: isHint,
              hidingInside: isHidingHere,
              blinkIdx: placeIdx,
              signId,
              insideFn: (bBack, bFront, zIn) => {
                if (isPoppingInPlace) {
                  const art = friendPopArt(pl.friend);
                  const h = friendPopHeight(pl.friend, 'basket');
                  const pb = boxWorld(pos.wx, pos.wy - bBack.height * 0.22, h, art);
                  return pieceHtml(art, pb, zIn, popAnim);
                }
                return '';
              },
            });
          } else if (pl.furniture === 'bed') {
            res = renderBed(pos.wx, pos.wy, pos.z, {
              hint: isHint,
              bumped: isHidingHere,
              hidingUnderBlanket: isHidingHere,
              blinkIdx: placeIdx,
              signId,
              onTopFn: (bBase, bBlanket, zTop) => {
                if (isPoppingInPlace) {
                  const art = friendPopArt(pl.friend);
                  const h = friendPopHeight(pl.friend, 'bed');
                  const pb = boxWorld(bBlanket.left + bBlanket.width * 0.50, pos.wy - bBase.height * 0.36, h, art);
                  return shadowHtml(pb, zTop, 0.50, 0.96, 0.85, 0.16, false)
                    + pieceHtml(art, pb, zTop + 1, popAnim);
                }
                return '';
              },
            });
          } else {
            /* Table (UNDER): soft dark breathing shadow + peeking eyes when hiding; Pip peeks between legs,
               Mouse / Owl pop cheerfully right out from underneath. */
            res = renderTable(pos.wx, pos.wy, pos.z, {
              hint: isHint,
              hidingUnder: isHidingHere,
              blinkIdx: placeIdx,
              signId,
              underFn: (bTbl, zUnder) => {
                if (isPoppingInPlace && pl.friend === 'pip') {
                  const pb = boxWorld(pos.wx, pos.wy - (isPortrait ? 0.8 : 1.1), isPortrait ? 9.2 : 11.4, ART.pipPeeking);
                  return shadowHtml(pb, zUnder, 0.50, 0.96, 1.05, 0.22, false)
                    + pieceHtml(ART.pipPeeking, pb, zUnder + 1, 'th-piece--under th-pop');
                }
                return '';
              },
              onTopFn: (bTbl, zTop) => {
                if (isPoppingInPlace && pl.friend !== 'pip') {
                  const art = friendPopArt(pl.friend, true);
                  const h = friendPopHeight(pl.friend, 'table');
                  const pb = boxWorld(pos.wx, pos.wy + (isPortrait ? 0.6 : 1.0), h, art);
                  return shadowHtml(pb, zTop, 0.50, 0.96, 0.92, 0.18, false)
                    + pieceHtml(art, pb, zTop + 1, popAnim);
                }
                return '';
              },
            });
          }

          step1FurnBoxes[pl.id] = res.b;
          out.push(res.html);

          /* Found friend (wrong tap) stays out, sitting happily next to its place! */
          if (isSeatedBeside) {
            const art = friendPopArt(pl.friend);
            const h = isPortrait
              ? (pl.friend === 'mouse' ? 11.2 : 11.8)
              : (pl.friend === 'mouse' ? 14.0 : 14.8);
            const [nw, nh] = IMG_DIM[art] || [280, 320];
            const fw = h * (nw / nh) / worldAr();
            let fx;
            let fy;
            if (isPortrait) {
              fx = pos.wx >= 50
                ? clampWorldCenterX(res.b.left - fw * 0.44, fw, 11.5)
                : clampWorldCenterX(res.b.left + res.b.width + fw * 0.44, fw, 11.5);
              fy = pos.wy + 0.6;
            } else if (count === 2) {
              fx = pl.slot === 0
                ? clampWorldCenterX(res.b.left - fw * 0.36, fw, 10.5)
                : clampWorldCenterX(res.b.left + res.b.width + fw * 0.36, fw, 10.5);
              fy = pos.wy + 1.8;
            } else if (pl.slot === 1) {
              fx = 50.0;
              fy = pos.wy + 6.5;
            } else {
              fx = pl.slot === 0
                ? clampWorldCenterX(res.b.left - fw * 0.26, fw, 10.5)
                : clampWorldCenterX(res.b.left + res.b.width + fw * 0.26, fw, 10.5);
              fy = pos.wy + 2.2;
            }
            const cheerCls = foundPip ? 'th-hop' : '';
            out.push(renderSingle(art, fx, fy, h, pos.z + 4, { cls: cheerCls }).html);
          }

          const hitBox = ensureMinTapBox({
            left: res.b.left - (isPortrait ? 0.8 : 1.5),
            top: res.b.top - (isPortrait ? 0.2 : 2.0),
            width: res.b.width + (isPortrait ? 1.6 : 3.0),
            height: res.b.height + (isPortrait ? 0.4 : 3.5),
          });
          activeZonesCache.push({
            id: pl.id,
            furniture: pl.furniture,
            prep: pl.prep,
            friend: pl.friend,
            found: Boolean(pl.found),
            isAnswer: pl.isAnswer,
            box: hitBox,
          });
        });

        roomLayer.innerHTML = out.join('');
        hitsLayer.innerHTML = activeZonesCache.map((z) => {
          const dis = z.found ? ' disabled aria-disabled="true"' : '';
          const ptr = z.found ? 'pointer-events:none;' : '';
          return `<button type="button" class="th-hit-btn" data-place-id="${z.id}"${dis} style="${boxCss(z.box, ptr)}" aria-label="${locT[z.id] || z.id}"></button>`;
        }).join('');
        hitsLayer.querySelectorAll('[data-place-id]').forEach((btn) => {
          btn.addEventListener('click', () => handleStep1Tap(btn.dataset.placeId));
        });
        return;
      }

      /* ---- STEP 2: TIDY UP! (in, on, under — drag OR tap-to-pick/tap-to-place) ---- */
      if (round.step === 2) {
        const out = [];
        const pLayout = isPortrait ? step2LayoutPhone(round.furniture) : null;
        const pWx = isPortrait ? pLayout.pipWx : (narrowLandscape() ? 20.5 : 18.2);
        const pWy = isPortrait ? pLayout.pipWy : 86.5;
        const pH = isPortrait ? 15.0 : 21.6;
        out.push(renderSingle(pipPose, pWx, pWy, pH, 14, { cls: pipAnim }).html);

        const toyOnFurn = (furn, prep) => {
          const p = placedToys[round.toyId];
          return p && p.furniture === furn && p.prep === prep ? round.toyId : null;
        };

        round.furniture.forEach((f) => {
          const pos = isPortrait ? pLayout.posByFurn[f.furniture] : step2SlotPosLandscape(f.slot, f.furniture);
          const isHintFurn = hintKey && hintKey.endsWith(`:${f.furniture}`);
          const tailHere = tailSpot && tailSpot.furniture === f.furniture ? tailSpot.prep : null;

          const renderPlacedOrTail = (prep, bFurn, z) => {
            let html = '';
            const tid = toyOnFurn(f.furniture, prep);
            if (tid) html += renderPlacedToyAt(tid, f.furniture, prep, pos.wx, pos.wy, bFurn, z, 'th-pop').html;
            if (tailHere === prep) {
              const ty = prep === 'under' ? pos.wy - 0.6 : pos.wy - bFurn.height * 0.45;
              const tb = boxWorld(pos.wx + bFurn.width * 0.16, ty, isPortrait ? 7.6 : 9.0, ART.pipTail);
              html += pieceHtml(ART.pipTail, tb, z + 2, 'th-tail-wig', '--tail-rot:16deg;');
            }
            return html;
          };

          let res;
          if (f.furniture === 'basket') {
            res = renderBasket(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              insideFn: (bBack, bFront, zIn) => renderPlacedOrTail('in', bBack, zIn),
              onTopFn: (bBack, zTop) => renderPlacedOrTail('on', bBack, zTop),
            });
          } else if (f.furniture === 'toybox') {
            res = renderToybox(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              insideFn: (bBack, bFront, zIn) => renderPlacedOrTail('in', bBack, zIn),
              onTopFn: (bBack, zTop) => renderPlacedOrTail('on', bBack, zTop),
            });
          } else if (f.furniture === 'bed') {
            res = renderBed(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bBase, zUnder) => renderPlacedOrTail('under', bBase, zUnder),
              onTopFn: (bBase, bBlanket, zTop) => renderPlacedOrTail('on', bBase, zTop),
            });
          } else if (f.furniture === 'table') {
            res = renderTable(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bTbl, zUnder) => renderPlacedOrTail('under', bTbl, zUnder),
              onTopFn: (bTbl, zTop) => renderPlacedOrTail('on', bTbl, zTop),
            });
          } else {
            res = renderChair(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bCh, zUnder) => renderPlacedOrTail('under', bCh, zUnder),
              onTopFn: (bCh, zTop) => renderPlacedOrTail('on', bCh, zTop),
            });
          }

          out.push(res.html);
          const fZones = zonesForFurniture(f.furniture, pos.wx, pos.wy, res.b, f.zones);
          fZones.forEach((z) => {
            z.isAnswer = z.id === round.answer.zoneId;
            if (hintKey === z.id) {
              out.push(hintHaloHtml(z.box, 20));
            }
            activeZonesCache.push(z);
          });
        });

        roomLayer.innerHTML = out.join('');
        renderDropZoneButtons();
        renderRugToys([round.toyId], isPortrait ? [{ wx: pLayout.toyWx, wy: pLayout.toyWy }] : null);
        return;
      }

      /* ---- STEP 3: WHO IS WHERE? (behind, in front of, next to, between) ---- */
      if (round.step === 3) {
        const out = [];
        const layout = step3Layout(round.stations);
        /* Render upper/back stations first so foreground overlaps naturally */
        const ordered = [...round.stations].sort((a, b) => layout[a.animal].z - layout[b.animal].z);

        ordered.forEach((st) => {
          const pos = layout[st.animal];
          const an = ANIMALS[st.animal];
          const isFound = foundAnimal === st.animal;
          const isWrong = wrongAnimal === st.animal;
          const isHint = hintKey === st.animal;
          const isTail = tailSpot && tailSpot.animal === st.animal;
          const hStand = isPortrait ? an.hP : an.hL;

          let animalBox = null;
          let propBox = null;
          const animalPiece = (wx, wy, h, file, z, extraCls = '', extraStyle = '', noShadow = false) => {
            const b = boxWorld(wx, wy, h, file);
            animalBox = b;
            let html = '';
            if (isHint) html += hintHaloHtml(b, z - 1);
            if (!noShadow) {
              html += shadowHtml(b, z - 1, 0.55, 0.985, 1.06, 0.18, true);
              html += shadowHtml(b, z - 1, 0.50, 0.980, 0.78, 0.10, false);
            }
            const cls = `${extraCls}${isFound ? ' th-piece--lit th-hop' : ''}${isWrong ? ' th-wobble' : ''}`.trim();
            html += pieceHtml(file, b, z, cls, extraStyle);
            if (isTail && !isFound) {
              const tb = boxWorld(wx + b.width * 0.42, wy - b.height * 0.28, isPortrait ? 7.4 : 8.6, ART.pipTail);
              html += pieceHtml(ART.pipTail, tb, z + 1, 'th-tail-wig', '--tail-rot:20deg;');
            }
            return html;
          };

          if (st.furniture === 'cushions') {
            /* BETWEEN two distinct cushions */
            const res = renderCushions(pos.wx, pos.wy, pos.z, {
              betweenFn: (cx, cy, u, zBetween) => {
                const file = isFound ? an.happy : an.standing;
                return animalPiece(cx, cy, hStand, file, zBetween);
              },
            });
            propBox = res.b;
            out.push(res.html);
          } else {
            const renderProp = st.furniture === 'plant' ? renderPlant
              : st.furniture === 'lamp' ? renderLamp
              : renderChair;

            if (st.prep === 'behind') {
              /* BEHIND solid plant pot: animal stands behind pot (lower z-order) so solid pot &
                 leaves cover its body and feet while face/ears peek out cleanly beside/above. */
              const side = pos.wx > 55 ? -1 : 1;
              const hMap = { pip: 0.90, mouse: 0.82, owl: 0.88 };
              const dxMap = { pip: 0.17, mouse: 0.19, owl: 0.18 };
              const res = renderProp(pos.wx, pos.wy, pos.z, {
                behindFn: (bProp, zBehind) => {
                  const file = isFound ? an.happy : an.standing;
                  const hBehind = isFound ? hStand : (bProp.height * hMap[st.animal]);
                  const px = pos.wx + side * bProp.width * (isFound ? 0.22 : dxMap[st.animal]);
                  const py = pos.wy - bProp.height * (isFound ? 0.04 : 0.14);
                  const tr = (!isFound && side < 0) ? 'transform:scaleX(-1);' : '';
                  return animalPiece(
                    px, py, hBehind, file,
                    isFound ? pos.z + 5 : zBehind,
                    isFound ? '' : 'th-piece--behind',
                    tr,
                    !isFound
                  );
                },
              });
              propBox = res.b;
              out.push(res.html);
            } else if (st.prep === 'in-front') {
              /* IN FRONT OF: full animal overlapping the lower front of the piece */
              const res = renderProp(pos.wx, pos.wy, pos.z, {
                inFrontFn: (bProp, zFront) => {
                  const file = isFound ? an.happy : an.standing;
                  /* Offset to one side so the piece stays visible behind the animal (Claude review: Pip hid the whole pot on phones) */
                  const ifSide = pos.wx > 55 ? -1 : 1;
                  return animalPiece(pos.wx + ifSide * bProp.width * 0.32, pos.wy + (isPortrait ? 3.6 : 4.0), hStand, file, zFront);
                },
              });
              propBox = res.b;
              out.push(res.html);
            } else {
              /* NEXT TO: prop + clear horizontal gap + animal at the exact same floor depth! */
              const file = isFound ? an.happy : an.standing;
              const [aw, ah] = IMG_DIM[file] || [260, 320];
              const anW = hStand * (aw / ah) / worldAr();
              const propW = furnW(st.furniture);
              const clearGap = isPortrait ? 4.8 : 2.8;
              const pairW = propW + clearGap + anW;
              const side = pos.nextSide != null ? pos.nextSide : (pos.wx > 55 ? -1 : 1);
              const pairCx = clampWorldCenterX(pos.wx, pairW);
              const propWx = pairCx - side * (pairW / 2 - propW / 2);
              const anWx = pairCx + side * (pairW / 2 - anW / 2);
              const res = renderProp(propWx, pos.wy, pos.z);
              propBox = res.b;
              out.push(res.html);
              out.push(animalPiece(anWx, pos.wy, hStand, file, pos.z + 3));
            }
          }

          if (animalBox) {
            let hitBox;
            if (st.prep === 'behind' && propBox) {
              /* Cover both the peeking friend and the solid plant pot they hide behind */
              const left = Math.min(animalBox.left, propBox.left);
              const top = Math.min(animalBox.top, propBox.top);
              const right = Math.max(animalBox.left + animalBox.width, propBox.left + propBox.width);
              const bottom = Math.max(animalBox.top + animalBox.height, propBox.top + propBox.height);
              hitBox = ensureMinTapBox({ left, top, width: right - left, height: bottom - top });
            } else {
              hitBox = ensureMinTapBox({
                left: animalBox.left - (isPortrait ? 1.5 : 1.8),
                top: animalBox.top - (isPortrait ? 0.6 : 1.8),
                width: animalBox.width + (isPortrait ? 3.0 : 3.6),
                height: animalBox.height + (isPortrait ? 1.2 : 3.2),
              });
            }
            activeZonesCache.push({
              id: st.animal,
              animal: st.animal,
              furniture: st.furniture,
              prep: st.prep,
              isAnswer: st.isAnswer,
              box: hitBox,
            });
          }
        });

        roomLayer.innerHTML = out.join('');
        hitsLayer.innerHTML = activeZonesCache.map((z) =>
          `<button type="button" class="th-hit-btn" data-animal="${z.animal}" style="${boxCss(z.box)}" aria-label="${lang === 'he' ? ANIMALS[z.animal].he : ANIMALS[z.animal].en}"></button>`
        ).join('');
        hitsLayer.querySelectorAll('[data-animal]').forEach((btn) => {
          btn.addEventListener('click', () => handleStep3Tap(btn.dataset.animal));
        });
        return;
      }

      /* ---- STEP 4: TWO JOBS (any order, all 7 place words) ---- */
      if (round.step === 4) {
        const out = [];
        const s4 = step4Layout(round);
        out.push(renderSingle(pipPose, s4.pipWx, s4.pipWy, s4.pipH, 14, { cls: pipAnim }).html);

        const toysAt = (furn, prep) =>
          Object.entries(placedToys)
            .filter(([, p]) => p.furniture === furn && p.prep === prep)
            .map(([tid]) => tid);

        round.stations.forEach((st) => {
          const pos = s4.posByFurn[st.furniture];
          const isHintFurn = hintKey && hintKey.endsWith(`:${st.furniture}`);
          const tailHere = tailSpot && tailSpot.furniture === st.furniture ? tailSpot.prep : null;

          const renderPlacedOrTail = (prep, bFurn, z) => {
            let html = '';
            toysAt(st.furniture, prep).forEach((tid) => {
              html += renderPlacedToyAt(tid, st.furniture, prep, pos.wx, pos.wy, bFurn, z, 'th-pop', pos.nextSide).html;
            });
            if (tailHere === prep) {
              const ty = prep === 'under' ? pos.wy - 0.6 : pos.wy - bFurn.height * 0.45;
              const tb = boxWorld(pos.wx + bFurn.width * 0.14, ty, isPortrait ? 7.4 : 8.8, ART.pipTail);
              html += pieceHtml(ART.pipTail, tb, z + 2, 'th-tail-wig', '--tail-rot:16deg;');
            }
            return html;
          };

          let res;
          if (st.furniture === 'bed') {
            res = renderBed(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bBase, zUnder) => renderPlacedOrTail('under', bBase, zUnder),
              onTopFn: (bBase, bBlanket, zTop) => renderPlacedOrTail('on', bBase, zTop),
            });
          } else if (st.furniture === 'table') {
            res = renderTable(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bTbl, zUnder) => renderPlacedOrTail('under', bTbl, zUnder),
              onTopFn: (bTbl, zTop) => renderPlacedOrTail('on', bTbl, zTop),
            });
          } else if (st.furniture === 'toybox') {
            res = renderToybox(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              insideFn: (bBack, bFront, zIn) => renderPlacedOrTail('in', bBack, zIn),
            });
          } else if (st.furniture === 'basket') {
            res = renderBasket(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              insideFn: (bBack, bFront, zIn) => renderPlacedOrTail('in', bBack, zIn),
            });
          } else if (st.furniture === 'cushions') {
            res = renderCushions(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              betweenFn: (cx, cy, u, zBet) => renderPlacedOrTail('between', u, zBet),
              inFrontFn: (cx, cy, u, zFr) => renderPlacedOrTail('in-front', u, zFr),
            });
          } else if (st.furniture === 'plant') {
            res = renderPlant(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              behindFn: (bP, zBeh) => renderPlacedOrTail('behind', bP, zBeh),
              inFrontFn: (bP, zFr) => renderPlacedOrTail('in-front', bP, zFr),
            });
          } else if (st.furniture === 'lamp') {
            res = renderLamp(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              inFrontFn: (bL, zFr) => renderPlacedOrTail('in-front', bL, zFr),
            });
          } else {
            res = renderChair(pos.wx, pos.wy, pos.z, {
              hint: isHintFurn,
              underFn: (bC, zUnder) => renderPlacedOrTail('under', bC, zUnder),
              onTopFn: (bC, zTop) => renderPlacedOrTail('on', bC, zTop),
              inFrontFn: (bC, zFr) => renderPlacedOrTail('in-front', bC, zFr),
            });
          }

          out.push(res.html);
          /* Also render any toy placed 'next-to' this station */
          if (st.zones.includes('next-to')) {
            out.push(renderPlacedOrTail('next-to', res.b, pos.z + 3));
          }

          const sZones = zonesForFurniture(st.furniture, pos.wx, pos.wy, res.b, st.zones, pos.nextSide);
          sZones.forEach((z) => {
            z.isAnswer = round.jobs.some((j) => j.zoneId === z.id && !j.done);
            if (hintKey === z.id) {
              out.push(hintHaloHtml(z.box, 20));
            }
            activeZonesCache.push(z);
          });
        });

        roomLayer.innerHTML = out.join('');
        renderDropZoneButtons();
        const rugToyIds = round.rugOrder.map((i) => round.jobs[i].toyId);
        renderRugToys(rugToyIds, s4.toySlots);
      }
    }

    function renderDropZoneButtons() {
      hitsLayer.innerHTML = activeZonesCache.map((z) =>
        `<button type="button" class="th-hit-btn" data-zone-id="${z.id}" style="${boxCss(z.box)}" aria-label="${locT[z.id] || z.id}"></button>`
      ).join('');
      hitsLayer.querySelectorAll('[data-zone-id]').forEach((btn) => {
        btn.addEventListener('click', () => handleZoneTap(btn.dataset.zoneId));
      });
    }

    function renderRugToys(toyIds, customSlots = null) {
      const slots = customSlots || (toyIds.length === 1
        ? (isPortrait ? [{ wx: 50.0, wy: 92.8 }] : [{ wx: 48.0, wy: 95.8 }])
        : (isPortrait ? [{ wx: 48.0, wy: 93.5 }, { wx: 75.5, wy: 93.5 }] : [{ wx: 38.0, wy: 95.8 }, { wx: 54.0, wy: 95.8 }]));

      let html = '';
      toyIds.forEach((tid, idx) => {
        if (placedToys[tid]) return; /* Currently placed on furniture */
        const toy = TOYS[tid];
        const pos = slots[idx];
        const h = isPortrait ? toy.hP : toy.hL;
        const b = boxWorld(pos.wx, pos.wy, h, toy.art);
        const tapBox = ensureMinTapBox(b);
        activeToysCache.push({ id: tid, box: tapBox });

        const isSel = selectedToyId === tid;
        const isHop = hopBackToyId === tid;
        html += shadowHtml(b, 24, 0.52, 0.97, 0.88, 0.16, false);
        html += `
          <button type="button" class="th-toy-btn${isSel ? ' is-selected' : ''}${isHop ? ' is-hop-back' : ''}" data-toy-id="${tid}" style="z-index:25;${boxCss(tapBox)}" aria-label="${lang === 'he' ? toy.he : toy.en}">
            <span class="th-piece" style="--art:url('${toy.art}');"><img src="${toy.art}" alt="" draggable="false"></span>
          </button>`;
      });

      toysLayer.innerHTML = html;

      /* Wire BOTH drag-and-drop (EDKit.drag) AND tap-to-pick! */
      toysLayer.querySelectorAll('.th-toy-btn').forEach((btn) => {
        const tid = btn.dataset.toyId;
        EDKit.drag(btn, {
          onTap: () => handleToyTap(tid),
          onDrop: (under) => handleToyDrop(tid, under),
        });
      });
    }

    /* Track last pointer coords during drags for forgiving drop-zone fallback */
    let lastPtrX = 0;
    let lastPtrY = 0;
    const onStagePtr = (e) => {
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
    };
    stageEl.addEventListener('pointermove', onStagePtr, { passive: true });
    /* Capture the release before EDKit.drag handles it on the toy itself. */
    stageEl.addEventListener('pointerup', onStagePtr, { passive: true, capture: true });

    function findNearestZone(clientX, clientY) {
      let bestId = null;
      let bestDist = 42; /* forgiving 42px halo around drop zones */
      hitsLayer.querySelectorAll('[data-zone-id]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - clientX, 0, clientX - r.right);
        const dy = Math.max(r.top - clientY, 0, clientY - r.bottom);
        const d = Math.hypot(dx, dy);
        if (d < bestDist) {
          bestDist = d;
          bestId = el.dataset.zoneId;
        }
      });
      return bestId;
    }

    /* ---- Interaction Handlers ---- */
    async function handleStep1Tap(placeId) {
      if (busy || phase !== 'answer' || round.step !== 1) return;
      const pl = round.places.find((p) => p.id === placeId);
      if (!pl || pl.found) return;

      const gen = roundGen;
      clearSignTimer();
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      if (pl.isAnswer) {
        phase = 'done';
        pl.found = true;
        foundPip = true;
        poppingPlaceId = null;
        tailSpot = null;
        hintKey = null;
        renderScene();
        sfxPopOut();

        const z = activeZonesCache.find((x) => x.id === placeId);
        if (z) {
          spawnSparkles([
            [z.box.left + 2, z.box.top + 3, 1.0],
            [z.box.left + z.box.width - 3, z.box.top + 2, 0.92],
            [z.box.left + z.box.width * 0.5, z.box.top - 2, 1.1],
          ]);
        }

        /* Only Pip comes out; friends still hiding keep peeking (Almon 12-21). */
        await sleep(260);
        if (gen !== roundGen) return;

        /* Then the acorn rolls onto the shelf! */
        await sleep(340);
        if (gen !== roundGen) return;
        acorns = Math.min(4, acorns + 1);
        renderShelfAcorns(acorns - 1);
        sfxTing();

        await sleep(260);
        if (gen !== roundGen) return;
        await speak(['th-s1-right', LOC_VOICE[pl.id]], gen);
        if (gen !== roundGen) return;
        await sleep(450);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Wrong try: the friend really hiding here (Mouse or Little Owl) pops out giggling,
         voice says who it is and repeats the place word, then the friend stays out next
         to its place so that place is no longer a choice. 2nd wrong try (3-place rounds):
         Pip's spot glows softly. */
      wrongCount += 1;
      pl.found = true;
      poppingPlaceId = pl.id;
      if (wrongCount >= 2) hintKey = round.answer.id;
      renderScene();
      sfxGiggle();

      const zWrong = activeZonesCache.find((x) => x.id === pl.id);
      if (zWrong) {
        spawnSparkles([
          [zWrong.box.left + zWrong.box.width * 0.3, zWrong.box.top + 2, 0.85],
          [zWrong.box.left + zWrong.box.width * 0.7, zWrong.box.top + 3, 0.82],
        ]);
      }

      const foundVoice = ANIMALS[pl.friend] ? ANIMALS[pl.friend].foundVoice : 'th-found-mouse';
      speak([foundVoice, 'th-s1-hide', LOC_VOICE[round.answer.id]], gen)
        .then((heard) => {
          if (gen === roundGen && phase === 'answer') {
            if (heard) scheduleIdleReplay();
            scheduleNextSign(1600);
          }
        });
      await sleep(720);
      if (gen !== roundGen) return;

      poppingPlaceId = null;
      renderScene();
      busy = false;
      if (!speakingNow) scheduleNextSign(1800);
    }

    function handleToyTap(toyId) {
      if (busy || phase !== 'answer') return;
      clearIdleTimer();
      sfxTap();
      selectedToyId = selectedToyId === toyId ? null : toyId;
      renderScene();
      scheduleIdleReplay();
    }

    function handleZoneTap(zoneId) {
      if (busy || phase !== 'answer') return;
      if (round.step === 2) {
        /* Step 2 has only 1 toy: allow tapping the target zone even if child didn't tap toy first! */
        const tid = selectedToyId || round.toyId;
        placeToyInZone(tid, zoneId);
      } else if (round.step === 4) {
        const remaining = round.jobs.filter((j) => !j.done);
        let tid = selectedToyId;
        if (!tid && remaining.length === 1) tid = remaining[0].toyId;
        if (!tid) {
          /* Gently select the first unplaced toy and prompt if child tapped a zone first */
          sfxTap();
          selectedToyId = remaining[0]?.toyId || null;
          renderScene();
          return;
        }
        placeToyInZone(tid, zoneId);
      }
    }

    function handleToyDrop(toyId, under) {
      if (busy || phase !== 'answer') return;
      const hitEl = under && under.closest ? under.closest('[data-zone-id]') : null;
      const zoneId = hitEl ? hitEl.dataset.zoneId : findNearestZone(lastPtrX, lastPtrY);
      if (!zoneId) {
        /* Dropped outside any furniture: gentle hop back to rug */
        sfxTap();
        selectedToyId = null;
        hopBackToyId = toyId;
        renderScene();
        tm.later(() => { hopBackToyId = null; }, 480);
        return;
      }
      placeToyInZone(toyId, zoneId);
    }

    async function placeToyInZone(toyId, zoneId) {
      if (busy || phase !== 'answer') return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;
      selectedToyId = null;

      const [prep, furniture] = zoneId.split(':');

      /* ---- STEP 2 PLACEMENT ---- */
      if (round.step === 2) {
        const isRight = zoneId === round.answer.zoneId;
        placedToys[toyId] = { furniture, prep, tempWrong: !isRight };

        if (isRight) {
          phase = 'done';
          pipPose = ART.pipGiggling;
          pipAnim = 'th-hop';
          tailSpot = null;
          hintKey = null;
          acorns = Math.min(4, acorns + 1);
          renderScene();
          renderShelfAcorns(acorns - 1);
          sfxTock();
          tm.later(() => { if (gen === roundGen) sfxTing(); }, 460);

          const z = activeZonesCache.find((x) => x.id === zoneId);
          if (z) {
            spawnSparkles([
              [z.box.left + z.box.width * 0.25, z.box.top + 2, 1.0],
              [z.box.left + z.box.width * 0.75, z.box.top + 3, 0.92],
            ]);
          }

          await sleep(320);
          if (gen !== roundGen) return;
          await speak([TOYS[toyId].rightVoice, LOC_VOICE[zoneId]], gen);
          if (gen !== roundGen) return;
          await sleep(420);
          if (gen !== roundGen) return;
          advanceRound();
          return;
        }

        /* Wrong drop zone in Step 2: stays there a moment, Pip giggles & explains, then hops back */
        wrongCount += 1;
        pipPose = ART.pipHmm;
        pipAnim = 'th-wobble';
        tailSpot = { furniture: round.answer.furniture, prep: round.answer.prep };
        if (wrongCount >= 2) hintKey = round.answer.zoneId;
        renderScene();
        sfxTock();
        tm.later(() => { if (gen === roundGen) sfxGiggle(); }, 200);

        speak(['th-that-is', LOC_VOICE[zoneId], TOYS[toyId].wantsVoice, LOC_VOICE[round.answer.zoneId]], gen)
          .then((heard) => { if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay(); });
        await sleep(900);
        if (gen !== roundGen) return;

        delete placedToys[toyId];
        hopBackToyId = toyId;
        pipPose = ART.pipWaving;
        pipAnim = '';
        renderScene();
        sfxTap();
        tm.later(() => { hopBackToyId = null; }, 480);

        busy = false;
        return;
      }

      /* ---- STEP 4 PLACEMENT (two jobs, any order) ---- */
      if (round.step === 4) {
        const job = round.jobs.find((j) => j.toyId === toyId && !j.done);
        if (!job) { busy = false; return; }

        const isRight = zoneId === job.zoneId;
        placedToys[toyId] = { furniture, prep, tempWrong: !isRight };

        if (isRight) {
          job.done = true;
          tailSpot = null;
          if (hintKey === job.zoneId) hintKey = null;
          const remaining = round.jobs.filter((j) => !j.done);

          const z = activeZonesCache.find((x) => x.id === zoneId);
          if (z) {
            spawnSparkles([
              [z.box.left + z.box.width * 0.3, z.box.top + 2, 0.95],
              [z.box.left + z.box.width * 0.7, z.box.top + 3, 0.90],
            ]);
          }

          if (remaining.length === 0) {
            /* BOTH JOBS DONE -> acorn! */
            phase = 'done';
            pipPose = ART.pipDancing;
            pipAnim = 'th-hop';
            acorns = Math.min(4, acorns + 1);
            renderScene();
            renderShelfAcorns(acorns - 1);
            sfxTock();
            tm.later(() => { if (gen === roundGen) sfxTing(); }, 460);

            await sleep(320);
            if (gen !== roundGen) return;
            await speak(['th-s4-both-right'], gen);
            if (gen !== roundGen) return;
            await sleep(440);
            if (gen !== roundGen) return;
            advanceRound();
            return;
          }

          /* First half done — cheer briefly and let child do the second half! */
          pipPose = ART.pipGiggling;
          pipAnim = 'th-hop';
          renderScene();
          sfxTock();
          tm.later(() => { if (gen === roundGen) sfxPopOut(); }, 120);
          await sleep(220);
          if (gen !== roundGen) return;
          pipPose = ART.pipWaving;
          pipAnim = '';
          renderScene();
          busy = false;
          speak(['th-one-more'], gen).then((heard) => {
            if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
          });
          return;
        }

        /* Wrong placement in Step 4: toy stays a moment, hops back, voice repeats ONLY the missing half! */
        wrongCount += 1;
        pipPose = ART.pipHmm;
        pipAnim = 'th-wobble';
        tailSpot = { furniture: job.furniture, prep: job.prep };
        if (wrongCount >= 2) hintKey = job.zoneId;
        renderScene();
        sfxTock();
        tm.later(() => { if (gen === roundGen) sfxGiggle(); }, 200);

        speak(['th-that-is', LOC_VOICE[zoneId], TOYS[toyId].wantsVoice, LOC_VOICE[job.zoneId]], gen)
          .then((heard) => { if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay(); });
        await sleep(900);
        if (gen !== roundGen) return;

        delete placedToys[toyId];
        hopBackToyId = toyId;
        pipPose = ART.pipWaving;
        pipAnim = '';
        renderScene();
        sfxTap();
        tm.later(() => { hopBackToyId = null; }, 480);

        busy = false;
      }
    }

    async function handleStep3Tap(animalId) {
      if (busy || phase !== 'answer' || round.step !== 3) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      const st = round.stations.find((s) => s.animal === animalId);
      if (!st) { busy = false; return; }

      if (st.isAnswer) {
        phase = 'done';
        foundAnimal = animalId;
        wrongAnimal = null;
        tailSpot = null;
        hintKey = null;
        acorns = Math.min(4, acorns + 1);
        renderScene();
        renderShelfAcorns(acorns - 1);
        sfxPopOut();
        tm.later(() => { if (gen === roundGen) sfxTing(); }, 480);

        const z = activeZonesCache.find((x) => x.animal === animalId);
        if (z) {
          spawnSparkles([
            [z.box.left + 1, z.box.top + 2, 1.0],
            [z.box.left + z.box.width - 2, z.box.top + 1, 0.95],
            [z.box.left + z.box.width * 0.5, z.box.top - 2, 1.1],
          ]);
        }

        await sleep(340);
        if (gen !== roundGen) return;
        await speak([ANIMALS[animalId].rightVoice, LOC_VOICE[st.id]], gen);
        if (gen !== roundGen) return;
        await sleep(450);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Wrong animal in Step 3: gentle wobble, tail wiggle by real answer, explain where tapped friend is */
      wrongCount += 1;
      wrongAnimal = animalId;
      tailSpot = { animal: round.answer.animal };
      if (wrongCount >= 2) hintKey = round.answer.animal;
      renderScene();
      sfxGentleHmm();
      tm.later(() => { if (gen === roundGen) sfxGiggle(); }, 220);

      speak([ANIMALS[animalId].wrongVoice, LOC_VOICE[st.id], 'th-listen', 'th-s3-who', LOC_VOICE[round.answer.id]], gen)
        .then((heard) => { if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay(); });
      await sleep(780);
      if (gen !== roundGen) return;

      wrongAnimal = null;
      renderScene();
      busy = false;
    }

    /* ---- Round Lifecycle & 4-Acorn Lantern Party ---- */
    async function startRound(idx) {
      clearSignTimer();
      clearIdleTimer();
      tm.clear();
      stopAllAudio();
      roundGen += 1;
      const gen = roundGen;

      roundIdx = idx;
      round = rounds[idx];
      phase = 'intro';
      busy = true;
      wrongCount = 0;
      hintKey = null;
      tailSpot = null;
      poppingPlaceId = null;
      foundPip = false;
      pipIntroCovering = false;
      pipPose = ART.pipWaving;
      pipAnim = '';
      selectedToyId = null;
      placedToys = {};
      hopBackToyId = null;
      foundAnimal = null;
      wrongAnimal = null;
      dimVeil.classList.remove('is-dim');

      dotsPill.innerHTML = EDKit.dots(rounds.length, idx);

      if (round.step === 1) {
        round.places.forEach((p) => {
          p.found = false;
          p.cheeringFromPlace = false;
        });
        signCycle = EDKit.shuffle(round.places.map((p) => p.id));
        signCycleIdx = 0;

        const loc = locT[round.answer.id];
        currentTaskText = t.askStep1(loc);
        askTextEl.textContent = currentTaskText;
        currentAskKeys = ['th-s1-hide', LOC_VOICE[round.answer.id], 'th-where-pip'];

        /* Quick "1, 2, 3!" room dim while Pip covers eyes & friends scamper to hide */
        pipIntroCovering = true;
        dimCountEl.textContent = t.count123;
        renderScene();
        dimVeil.classList.add('is-dim');
        const say123 = speak(['th-count-123'], gen);
        await Promise.race([say123, sleep(1100)]);
        if (gen !== roundGen) return;
        await sleep(320);
        if (gen !== roundGen) return;

        pipIntroCovering = false;
        dimVeil.classList.remove('is-dim');
        renderScene();
        phase = 'answer';
        busy = false;

        const heard = await speak(currentAskKeys, gen);
        if (gen === roundGen && phase === 'answer') {
          if (heard) scheduleIdleReplay();
          scheduleNextSign(900);
        }
        return;
      }

      if (round.step === 2) {
        const toy = TOYS[round.toyId];
        const toyName = lang === 'he' ? toy.he : toy.en;
        const loc = locT[round.answer.zoneId];
        currentTaskText = t.askStep2(toyName, loc);
        askTextEl.textContent = currentTaskText;
        currentAskKeys = [toy.putVoice, LOC_VOICE[round.answer.zoneId]];

        renderScene();
        phase = 'answer';
        busy = false;
        const heard = await speak(currentAskKeys, gen);
        if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
        return;
      }

      if (round.step === 3) {
        const loc = locT[round.answer.id];
        currentTaskText = t.askStep3(loc);
        askTextEl.textContent = currentTaskText;
        currentAskKeys = ['th-s3-who', LOC_VOICE[round.answer.id]];

        renderScene();
        phase = 'answer';
        busy = false;
        const heard = await speak(currentAskKeys, gen);
        if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
        return;
      }

      if (round.step === 4) {
        const [j1, j2] = round.jobs;
        const t1 = TOYS[j1.toyId];
        const t2 = TOYS[j2.toyId];
        currentTaskText = t.askStep4(
          lang === 'he' ? t1.he : t1.en,
          locT[j1.zoneId],
          lang === 'he' ? t2.he : t2.en,
          locT[j2.zoneId]
        );
        askTextEl.textContent = currentTaskText;
        currentAskKeys = [
          t1.putVoice, LOC_VOICE[j1.zoneId],
          'th-and-then',
          t2.putVoice, LOC_VOICE[j2.zoneId],
        ];

        renderScene();
        phase = 'answer';
        busy = false;
        const heard = await speak(currentAskKeys, gen);
        if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
      }
    }

    async function advanceRound() {
      const gen = roundGen;
      if (roundIdx + 1 < rounds.length) {
        startRound(roundIdx + 1);
        return;
      }

      /* 4 acorns collected -> Lantern Party! */
      clearIdleTimer();
      phase = 'party';
      busy = true;
      dotsPill.innerHTML = EDKit.dots(rounds.length, rounds.length);
      lanternsLit = true;
      renderLanterns();
      renderScene();
      sfxParty();

      spawnSparkles(
        isPortrait
          ? [[28, 60, 0.95], [50, 56, 1.15], [72, 60, 0.95], [38, 48, 0.9], [62, 48, 0.9]]
          : [[34, 62, 1.0], [50, 54, 1.2], [66, 62, 1.0], [24, 68, 0.88], [76, 68, 0.88]]
      );

      await sleep(760);
      if (gen !== roundGen) return;
      await speak(['th-party-done'], gen);
      if (gen !== roundGen) return;
      await sleep(450);
      if (gen !== roundGen) return;

      endOverlay.hidden = false;
      EDKit.end(endOverlay, ctx, lang, t.done);
    }

    /* ---- Debug Helper (stageEl._thDebug.getState()) ---- */
    function rectInfo(selector) {
      const el = stageEl.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.left),
        y: Math.round(r.top),
        width: Math.round(r.width),
        height: Math.round(r.height),
        cx: Math.round(r.left + r.width / 2),
        cy: Math.round(r.top + r.height / 2),
      };
    }

    function getDebugPlaces() {
      return activeZonesCache.map((z) => {
        const selector = round.step === 1
          ? `[data-place-id="${z.id}"]`
          : round.step === 3
            ? `[data-animal="${z.animal}"]`
            : `[data-zone-id="${z.id}"]`;
        const item = {
          id: z.id,
          furniture: z.furniture,
          prep: z.prep,
          animal: z.animal || null,
          isAnswer: Boolean(z.isAnswer),
          selector,
          rect: rectInfo(selector),
        };
        if (round.step === 1) {
          item.friend = z.friend || null;
          item.found = Boolean(z.found);
        }
        return item;
      });
    }

    function getDebugToys() {
      return activeToysCache.map((tItem) => {
        const selector = `[data-toy-id="${tItem.id}"]`;
        return {
          id: tItem.id,
          selector,
          rect: rectInfo(selector),
        };
      });
    }

    function getDebugAnswer() {
      if (!round) return null;
      if (round.step === 1) {
        const sel = `[data-place-id="${round.answer.id}"]`;
        return { ...round.answer, selector: sel, rect: rectInfo(sel) };
      }
      if (round.step === 2) {
        const toySel = `[data-toy-id="${round.answer.toyId}"]`;
        const zoneSel = `[data-zone-id="${round.answer.zoneId}"]`;
        return {
          ...round.answer,
          toySelector: toySel,
          zoneSelector: zoneSel,
          toyRect: rectInfo(toySel),
          zoneRect: rectInfo(zoneSel),
        };
      }
      if (round.step === 3) {
        const sel = `[data-animal="${round.answer.animal}"]`;
        return { ...round.answer, selector: sel, rect: rectInfo(sel) };
      }
      return {
        jobs: round.jobs.map((j) => {
          const toySel = `[data-toy-id="${j.toyId}"]`;
          const zoneSel = `[data-zone-id="${j.zoneId}"]`;
          return {
            ...j,
            toySelector: toySel,
            zoneSelector: zoneSel,
            toyRect: rectInfo(toySel),
            zoneRect: rectInfo(zoneSel),
          };
        }),
      };
    }

    /* Reference standalone place-word voice keys so check-game-media.mjs sees them */
    const _placeWordKeys = PLACE_WORD_VOICE;

    stageEl._thDebug = {
      getState: () => ({
        step: round ? round.step : 1,
        mode,
        lang,
        isPortrait,
        round: roundIdx,
        roundIdx,
        totalRounds: rounds.length,
        phase,
        busy,
        wrongCount,
        acorns,
        lanternsLit,
        selectedToyId,
        hintKey,
        activeSignPlaceId,
        peekingEyesCount: roomLayer.querySelectorAll('.th-peek-eyes').length,
        endVisible: !endOverlay.hidden,
        task: currentTaskText,
        answer: getDebugAnswer(),
        places: getDebugPlaces(),
        toys: getDebugToys(),
        placeWords: Object.keys(_placeWordKeys),
      }),
    };

    /* ---- Wire HUD & Resize ---- */
    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      repeatCurrentTask();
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
    acorns = 0;
    lanternsLit = false;
    if (mode === 'step1') rounds = buildStep1Rounds();
    else if (mode === 'step2') rounds = buildStep2Rounds();
    else if (mode === 'step3') rounds = buildStep3Rounds();
    else rounds = buildStep4Rounds();

    applyLayout();
    startRound(0);

    cleanupFn = () => {
      roundGen += 1;
      clearSignTimer();
      clearIdleTimer();
      tm.clear();
      stopAllAudio();
      if (ro) ro.disconnect();
      stageEl.removeEventListener('pointermove', onStagePtr);
      stageEl.removeEventListener('pointerup', onStagePtr, true);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      document.querySelectorAll('.kit-confetti').forEach((el) => el.remove());
    };
  }

  function unmount() {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  }

  EDGames.register('treehouse-hide', { sets: SETS, mount, unmount });
})();
