/* בריכה בצנצנת / Pond in a Jar
   Full-screen sunlit windowsill pond-care & science game for ages 3–8.

   - Persistent glass jar saved in localStorage ('edgames-pond-v1', try/catch)
     where plants, snail, fish and a frog live across visits; finishing Step 1
     gifts frog eggs on a leaf, and the frog grows one stage per real calendar day.
   - 4 steps x 4 randomized rounds (What's missing?, Who eats what?, Growing up,
     What will happen?), random tray positions, spoken task every round, spoken
     counting (1-2-3) for fish food, 12-sticker Pond Diary, and real cut-out art
     with pixel-aligned open/closed curtain backgrounds (~1s cross-fade). */

(function () {
  const ART = {
    bg: 'assets/worlds/pond-in-a-jar/bg.jpg',
    bgClosed: 'assets/worlds/pond-in-a-jar/bg-curtain-closed.jpg',
    curtainOpen: 'assets/worlds/pond-in-a-jar/curtain-open.png',
    curtainClosed: 'assets/worlds/pond-in-a-jar/curtain-closed.png',
    diaryClosed: 'assets/worlds/pond-in-a-jar/diary-closed.png',
    diaryOpen: 'assets/worlds/pond-in-a-jar/diary-open.png',
    fishSwimming: 'assets/worlds/pond-in-a-jar/fish-swimming.png',
    fishGasping: 'assets/worlds/pond-in-a-jar/fish-gasping.png',
    fishHungry: 'assets/worlds/pond-in-a-jar/fish-hungry.png',
    fishHappy: 'assets/worlds/pond-in-a-jar/fish-happy.png',
    fishSleeping: 'assets/worlds/pond-in-a-jar/fish-sleeping.png',
    snailCrawling: 'assets/worlds/pond-in-a-jar/snail-crawling.png',
    snailEating: 'assets/worlds/pond-in-a-jar/snail-eating.png',
    snailTucked: 'assets/worlds/pond-in-a-jar/snail-tucked.png',
    frogSitting: 'assets/worlds/pond-in-a-jar/frog-sitting.png',
    frogHungry: 'assets/worlds/pond-in-a-jar/frog-hungry.png',
    frogCatching: 'assets/worlds/pond-in-a-jar/frog-catching.png',
    frogHappy: 'assets/worlds/pond-in-a-jar/frog-happy.png',
    frogEggs: 'assets/worlds/pond-in-a-jar/frog-eggs.png',
    tadpole: 'assets/worlds/pond-in-a-jar/tadpole.png',
    tadpoleLegs: 'assets/worlds/pond-in-a-jar/tadpole-legs.png',
    frogSmall: 'assets/worlds/pond-in-a-jar/frog-small.png',
    plantDrooping: 'assets/worlds/pond-in-a-jar/plant-drooping.png',
    plantHealthy: 'assets/worlds/pond-in-a-jar/plant-healthy.png',
    lilyPad: 'assets/worlds/pond-in-a-jar/lily-pad.png',
    stoneSmall: 'assets/worlds/pond-in-a-jar/stone-small.png',
    stoneLarge: 'assets/worlds/pond-in-a-jar/stone-large.png',
    fly1: 'assets/worlds/pond-in-a-jar/fly-1.png',
    fly2: 'assets/worlds/pond-in-a-jar/fly-2.png',
    foodPotClosed: 'assets/worlds/pond-in-a-jar/food-pot-closed.png',
    foodPotTipped: 'assets/worlds/pond-in-a-jar/food-pot-tipped.png',
    foodFlake: 'assets/worlds/pond-in-a-jar/food-flake.png',
    rainStanding: 'assets/worlds/pond-in-a-jar/rainwater-standing.png',
    rainPouring: 'assets/worlds/pond-in-a-jar/rainwater-pouring.png',
    greenFilm: 'assets/worlds/pond-in-a-jar/green-film.png',
    tray: 'assets/worlds/pond-in-a-jar/tray.png',
  };

  const SETS = [
    { id: 'missing', emoji: '🌿', label: { he: 'מה חסר?',  en: "What's missing?"    }, mode: 'step1' },
    { id: 'eats',    emoji: '🐸', label: { he: 'מי אוכל מה?', en: 'Who eats what?'    }, mode: 'step2' },
    { id: 'growing', emoji: '🥚', label: { he: 'גדלים',     en: 'Growing up'         }, mode: 'step3' },
    { id: 'predict', emoji: '🔮', label: { he: 'מה יקרה?',  en: 'What will happen?'  }, mode: 'step4' },
  ];

  const DIARY_FACTS = [
    { id: 1,  key: 'pj-fact-1',  art: [ART.plantHealthy, ART.fishHappy],     he: 'צמחים עושים אוויר לדגים.',          en: 'Plants make air for fish.' },
    { id: 2,  key: 'pj-fact-2',  art: [ART.snailEating],                     he: 'חלזונות אוכלים את הירוק שעל הזכוכית.', en: 'Snails eat the green off the glass.' },
    { id: 3,  key: 'pj-fact-3',  art: [ART.curtainOpen, ART.plantHealthy],   he: 'צמחים צריכים שמש כדי לגדול.',        en: 'Plants need sun to grow.' },
    { id: 4,  key: 'pj-fact-4',  art: [ART.rainPouring],                     he: 'דגים צריכים מים נקיים.',            en: 'Fish need clean water.' },
    { id: 5,  key: 'pj-fact-5',  art: [ART.foodPotTipped, ART.foodFlake],    he: 'דגים צריכים אוכל.',                 en: 'Fish need food.' },
    { id: 6,  key: 'pj-fact-6',  art: [ART.frogCatching, ART.fly1],          he: 'צפרדעים אוכלות זבובים.',            en: 'Frogs eat flies.' },
    { id: 7,  key: 'pj-fact-7',  art: [ART.tadpole, ART.plantHealthy],       he: 'ראשנים אוכלים צמחים ירוקים ורכים.',  en: 'Tadpoles eat soft green plants.' },
    { id: 8,  key: 'pj-fact-8',  art: [ART.frogEggs],                        he: 'צפרדע מתחילה כביצה קטנה.',          en: 'A frog starts as a tiny egg.' },
    { id: 9,  key: 'pj-fact-9',  art: [ART.tadpoleLegs],                     he: 'לראשן צומחות רגליים.',              en: 'A tadpole grows legs.' },
    { id: 10, key: 'pj-fact-10', art: [ART.frogSmall, ART.stoneLarge],       he: 'צפרדע קטנה צריכה אבן כדי לצאת מהמים.', en: 'A small frog needs a stone to climb out.' },
    { id: 11, key: 'pj-fact-11', art: [ART.fishGasping],                     he: 'כשיש יותר מדי דגים, אין מספיק אוויר.', en: 'Too many fish means not enough air.' },
    { id: 12, key: 'pj-fact-12', art: [ART.foodPotTipped],                   he: 'יותר מדי אוכל מלכלך את המים.',       en: 'Too much food makes the water dirty.' },
  ];

  const ITEM_META = {
    plant:     { img: ART.plantHealthy,  he: 'צמח מים',      en: 'Water plant' },
    snail:     { img: ART.snailCrawling, he: 'חילזון',       en: 'Snail' },
    food:      { img: ART.foodPotClosed, he: 'אוכל לדגים',   en: 'Fish food' },
    stone:     { img: ART.stoneSmall,    he: 'אבן',          en: 'Stone' },
    stoneBig:  { img: ART.stoneLarge,    he: 'אבן גדולה',    en: 'Big stone' },
    rain:      { img: ART.rainStanding,  he: 'מי גשם',       en: 'Rainwater' },
    curtain:   { img: ART.curtainOpen,   he: 'לפתוח וילון',  en: 'Open curtain', isCurtain: true },
    flies:     { img: ART.fly1,          he: 'זבובים',       en: 'Flies' },
    leaf:      { img: ART.plantDrooping, he: 'עלה',          en: 'Leaf' },
    greenFilm: { img: ART.greenFilm,     he: 'ירוק על הזכוכית', en: 'Green on glass', isGreenPatch: true },
    frog:      { img: ART.frogSitting,   he: 'צפרדע',        en: 'Frog' },
    fish:      { img: ART.fishSwimming,  he: 'דג',           en: 'Fish' },
    tadpole:   { img: ART.tadpole,       he: 'ראשן',         en: 'Tadpole' },
    eggs:      { img: ART.frogEggs,      he: 'ביצי צפרדע',   en: 'Frog eggs' },
    tadLegs:   { img: ART.tadpoleLegs,   he: 'ראשן עם רגליים', en: 'Tadpole with legs' },
    smallFrog: { img: ART.frogSmall,     he: 'צפרדע קטנה',   en: 'Small frog' },
    allGood:   { img: ART.frogHappy,     he: 'הכל בסדר!',    en: 'All good!', isAllGood: true },
  };

  const TEXT = {
    he: {
      hearAgain: 'לשמוע שוב',
      infoLabel: 'הוראות להורים',
      diaryLabel: 'יומן הבריכה',
      diaryTitle: 'יומן הבריכה',
      diaryClose: 'סגור יומן',
      diaryHint: 'לוחצים על מדבקה שגילינו כדי לשמוע שוב',
      notFound: 'עוד נגלה…',
      tip: 'גוררים או לוחצים על פריט מהמגש אל הצנצנת. הצנצנת נשמרת והצפרדע גדלה יום אחרי יום.',
      newDay: '✨ יום חדש בצנצנת!',
      eggsGiftBanner: '🥚 מתנה! ביצי צפרדע הגיעו לצנצנת!',
      done: 'הבריכה בצנצנת זוהרת ופורחת!',
      doneEggs: 'ביצי צפרדע הגיעו לצנצנת! חזרו מחר לראות מה בקע.',
      playAgain: 'לשחק שוב',
      resetJar: 'להתחיל צנצנת חדשה',
      resetConfirm: 'בטוח? לחצו שוב לאיפוס הצנצנת',
      curtainAria: 'לפתוח את הווילון',
      snailAria: 'לגרור את החילזון אל הירוק',
      stageNames: ['ריקה', 'ביצים', 'ראשן', 'ראשן עם רגליים', 'צפרדע קטנה', 'צפרדע'],
      jarStatus: (s, d) => `מצב הצפרדע: ${s} · מדבקות ביומן: ${d}/12`,
      ask: {
        'pj-s1-air': 'הדג שואף אוויר למעלה! מה חסר בצנצנת?',
        'pj-s1-green': 'הזכוכית הופכת לירוקה! מה חסר בצנצנת?',
        'pj-s1-food': 'הדג רעב! מה חסר בצנצנת?',
        'pj-s1-sun': 'חשוך בצנצנת והצמח נבול! מה חסר?',
        'pj-s1-water': 'המים נמוכים ועכורים! מה חסר בצנצנת?',
        'pj-s2-frog': 'הצפרדע רעבה! מה צפרדע אוכלת?',
        'pj-s2-fish': 'הדג רעב! מה דג אוכל?',
        'pj-s2-snail': 'החילזון רעב! מה חילזון אוכל?',
        'pj-s2-tadpole': 'הראשן רעב! מה ראשן אוכל?',
        'pj-s2-rev-flies': 'מי אוכל זבובים?',
        'pj-s2-rev-food': 'מי אוכל אוכל לדגים?',
        'pj-s2-rev-green': 'מי אוכל את הירוק שעל הזכוכית?',
        'pj-s2-rev-plant': 'מי אוכל צמחים ירוקים ורכים?',
        'pj-s3-after-egg': 'מה בא אחר כך אחרי הביצים?',
        'pj-s3-after-tadpole': 'מה בא אחר כך אחרי הראשן?',
        'pj-s3-after-legs': 'מה בא אחר כך אחרי הראשן עם הרגליים?',
        'pj-s3-after-small': 'מה בא אחר כך אחרי הצפרדע הקטנה?',
        'pj-s3-order': 'נסדר איך צפרדע גדלה — מהתחלה ועד הסוף!',
        'pj-s3-tired': 'הצפרדע הקטנה עייפה מלשחות! מה יעזור לה לצאת מהמים?',
        'pj-s4-many-fish': 'מה יקרה אם נכניס עוד 5 דגים?',
        'pj-s4-snail-trip': 'מה יקרה אם החילזון יצא לטיול?',
        'pj-s4-food-tip': 'מה יקרה אם נשפוך את כל קופסת האוכל?',
        'pj-s4-curtain-days': 'מה יקרה אם הווילון יישאר סגור הרבה ימים?',
        'pj-s4-extra-plant': 'מה יקרה אם נוסיף עוד צמח אחד?',
        'pj-s4-no-stone': 'מה יקרה אם לצפרדע הקטנה לא תהיה אבן?',
      },
      guessAria: {
        gasping: 'הדגים שואפים אוויר',
        green: 'זכוכית ירוקה כשהחילזון הלך',
        cloudy: 'מים עכורים מיותר מדי אוכל',
        droopGasp: 'צמח נבול ודג שואף אוויר',
        happy: 'כולם שמחים',
        tiredFrog: 'צפרדע קטנה עייפה במים',
      },
    },
    en: {
      hearAgain: 'Hear again',
      infoLabel: 'Parent note',
      diaryLabel: 'Pond Diary',
      diaryTitle: 'Pond Diary',
      diaryClose: 'Close diary',
      diaryHint: 'Tap a discovered sticker to hear it again',
      notFound: 'Not found yet…',
      tip: 'Drag or tap an item from the wooden tray into the jar. Your jar stays saved and the frog grows day by day.',
      newDay: '✨ A new day in the jar!',
      eggsGiftBanner: '🥚 Gift! Frog eggs arrived in your jar!',
      done: 'Your pond in a jar is glowing!',
      doneEggs: 'Frog eggs arrived in your jar! Come back tomorrow to see what hatches.',
      playAgain: 'Play again',
      resetJar: 'Start a new jar',
      resetConfirm: 'Sure? Tap again to start fresh',
      curtainAria: 'Open the curtain',
      snailAria: 'Drag the snail to the green glass',
      stageNames: ['Empty', 'Eggs', 'Tadpole', 'Tadpole with legs', 'Small frog', 'Frog'],
      jarStatus: (s, d) => `Frog: ${s} · Diary stickers: ${d}/12`,
      ask: {
        'pj-s1-air': 'The fish needs air at the top! What is missing in the jar?',
        'pj-s1-green': 'The glass is turning green! What is missing in the jar?',
        'pj-s1-food': 'The fish is hungry! What is missing in the jar?',
        'pj-s1-sun': 'It is dark in the jar and the plant is drooping! What is missing?',
        'pj-s1-water': 'The water is low and cloudy! What is missing in the jar?',
        'pj-s2-frog': 'The frog is hungry! What does a frog eat?',
        'pj-s2-fish': 'The fish is hungry! What does a fish eat?',
        'pj-s2-snail': 'The snail is hungry! What does a snail eat?',
        'pj-s2-tadpole': 'The tadpole is hungry! What does a tadpole eat?',
        'pj-s2-rev-flies': 'Who eats the flies?',
        'pj-s2-rev-food': 'Who eats fish food?',
        'pj-s2-rev-green': 'Who eats the green on the glass?',
        'pj-s2-rev-plant': 'Who eats soft green plants?',
        'pj-s3-after-egg': 'What comes next after the eggs?',
        'pj-s3-after-tadpole': 'What comes next after the tadpole?',
        'pj-s3-after-legs': 'What comes next after the tadpole with legs?',
        'pj-s3-after-small': 'What comes next after the small frog?',
        'pj-s3-order': 'Put them in order to show how a frog grows!',
        'pj-s3-tired': 'The small frog is tired of swimming! What helps it climb out?',
        'pj-s4-many-fish': 'What if we put in 5 more fish? What will happen?',
        'pj-s4-snail-trip': 'What if the snail goes on a trip? What will happen?',
        'pj-s4-food-tip': 'What if the whole food pot is tipped in? What will happen?',
        'pj-s4-curtain-days': 'What if the curtain stays closed for many days? What will happen?',
        'pj-s4-extra-plant': 'What if we add one more plant? What will happen?',
        'pj-s4-no-stone': 'What if the small frog has no stone? What will happen?',
      },
      guessAria: {
        gasping: 'Fish gasping for air',
        green: 'Green glass with snail away',
        cloudy: 'Cloudy water from too much food',
        droopGasp: 'Plant drooping and fish gasping',
        happy: 'Everyone happy',
        tiredFrog: 'Small frog tired in water',
      },
    },
  };

  /* ---- Saved Jar Persistence ('edgames-pond-v1', always wrapped in try/catch) ---- */
  const STORAGE_KEY = 'edgames-pond-v1';

  function localDayString(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function freshJar() {
    return {
      v: 1,
      fish: 0,
      snail: 0,
      plants: 0,
      hasStone: false,
      hasLilyPad: false,
      frogStage: 0, // 0=none, 1=eggs, 2=tadpole, 3=tadpole-legs, 4=small-frog, 5=frog
      step1Done: false,
      lastDay: localDayString(),
      diary: [],
    };
  }

  function sanitizeJar(raw) {
    const base = freshJar();
    if (!raw || typeof raw !== 'object') return base;
    base.fish = Math.max(0, Math.min(2, Number(raw.fish) || 0));
    base.snail = Math.max(0, Math.min(1, Number(raw.snail) || 0));
    base.plants = Math.max(0, Math.min(2, Number(raw.plants) || 0));
    base.hasStone = Boolean(raw.hasStone);
    base.hasLilyPad = Boolean(raw.hasLilyPad);
    base.frogStage = Math.max(0, Math.min(5, Number(raw.frogStage) || 0));
    base.step1Done = Boolean(raw.step1Done);
    base.lastDay = typeof raw.lastDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastDay)
      ? raw.lastDay
      : localDayString();
    base.diary = Array.isArray(raw.diary)
      ? [...new Set(raw.diary.map(Number).filter((n) => n >= 1 && n <= 12))]
      : [];
    return base;
  }

  function loadJar() {
    let raw = null;
    try {
      const txt = window.localStorage.getItem(STORAGE_KEY);
      if (txt) raw = JSON.parse(txt);
    } catch {
      return { jar: freshJar(), grewTo: 0, storageOk: false };
    }
    const jar = sanitizeJar(raw);
    const today = localDayString();
    let grewTo = 0;
    if (raw && jar.frogStage >= 1 && jar.frogStage < 5 && jar.lastDay < today) {
      jar.frogStage += 1;
      grewTo = jar.frogStage;
      if (grewTo === 3 && !jar.diary.includes(9)) jar.diary.push(9);
      if (grewTo === 5) jar.hasLilyPad = true;
    }
    if (!raw || jar.lastDay < today) {
      jar.lastDay = today;
      saveJar(jar);
    }
    return { jar, grewTo, storageOk: true };
  }

  function saveJar(jar) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(jar));
      return true;
    } catch {
      return false;
    }
  }

  function unlockFact(jar, factId) {
    if (!factId || jar.diary.includes(factId)) return false;
    jar.diary.push(factId);
    saveJar(jar);
    return true;
  }

  /* ---- Gentle tactile WebAudio sounds (uses real EDSound.note API, never a buzzer) ---- */
  function sfxSplash() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([340, 520, 420], { seconds: 0.16, wave: 'sine', gain: 0.13 });
    EDSound.note([520, 740], { seconds: 0.12, wave: 'sine', gain: 0.08, delay: 0.07 });
  }

  function sfxBubble() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const base = 420 + Math.random() * 140;
    EDSound.note([base, base * 1.45], { seconds: 0.1, wave: 'sine', gain: 0.09 });
  }

  function sfxPick() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([310, 410], { seconds: 0.07, wave: 'triangle', gain: 0.09 });
  }

  function sfxCurtain() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [392, 493.88, 587.33, 783.99].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.28, wave: 'sine', gain: 0.1, delay: i * 0.09 });
    });
  }

  function sfxGentleOops() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([310, 275], { seconds: 0.18, wave: 'triangle', gain: 0.09 });
  }

  function sfxCelebrate() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.24, wave: 'sine', gain: 0.13, delay: i * 0.085 });
    });
  }

  function sfxGrowth() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.3, wave: 'sine', gain: 0.12, delay: i * 0.1 });
    });
  }

  /* ---- Round Builders (4 randomized rounds per step, never same twice in a row) ---- */
  function buildStep1Rounds() {
    const pool = [
      {
        id: 'air',
        askKey: 'pj-s1-air',
        right: 'plant',
        wrongPool: ['snail', 'food', 'stone'],
        factId: 1,
        factKey: 'pj-fact-1',
        wrongKey: 'pj-wrong-air',
        needsFish: true,
      },
      {
        id: 'green',
        askKey: 'pj-s1-green',
        right: 'snail',
        wrongPool: ['food', 'rain', 'stone'],
        factId: 2,
        factKey: 'pj-fact-2',
        wrongKey: 'pj-wrong-green',
      },
      {
        id: 'food',
        askKey: 'pj-s1-food',
        right: 'food',
        wrongPool: ['plant', 'stone', 'snail'],
        factId: 5,
        factKey: 'pj-fact-5',
        wrongKey: 'pj-wrong-food',
        needsFish: true,
        isCountFood: true,
      },
      {
        id: 'sun',
        askKey: 'pj-s1-sun',
        right: 'curtain',
        wrongPool: ['food', 'snail', 'stone'],
        factId: 3,
        factKey: 'pj-fact-3',
        wrongKey: 'pj-wrong-sun',
        curtainClosed: true,
      },
      {
        id: 'water',
        askKey: 'pj-s1-water',
        right: 'rain',
        wrongPool: ['food', 'stone', 'snail'],
        factId: 4,
        factKey: 'pj-fact-4',
        wrongKey: 'pj-wrong-water',
        needsFish: true,
      },
    ];
    return EDKit.shuffle(pool).slice(0, 4).map((sc) => {
      const wrongs = EDKit.shuffle(sc.wrongPool).slice(0, 2);
      return {
        ...sc,
        step: 1,
        tray: EDKit.shuffle([sc.right, ...wrongs]),
      };
    });
  }

  function buildStep2Rounds() {
    const forwards = [
      {
        id: 'frog',
        kind: 'forward',
        askKey: 'pj-s2-frog',
        creature: 'frog',
        right: 'flies',
        wrongPool: ['food', 'leaf', 'stone'],
        factId: 6,
        factKey: 'pj-fact-6',
        wrongKey: 'pj-wrong-frog',
      },
      {
        id: 'fish',
        kind: 'forward',
        askKey: 'pj-s2-fish',
        creature: 'fish',
        right: 'food',
        wrongPool: ['flies', 'stone', 'leaf'],
        factId: 5,
        factKey: 'pj-fact-5',
        wrongKey: 'pj-wrong-food',
      },
      {
        id: 'snail',
        kind: 'forward',
        askKey: 'pj-s2-snail',
        creature: 'snail',
        right: 'greenFilm',
        wrongPool: ['flies', 'food', 'stone'],
        factId: 2,
        factKey: 'pj-fact-2',
        wrongKey: 'pj-wrong-snail',
        snailDraggable: true,
      },
      {
        id: 'tadpole',
        kind: 'forward',
        askKey: 'pj-s2-tadpole',
        creature: 'tadpole',
        right: 'plant',
        wrongPool: ['flies', 'food', 'stone'],
        factId: 7,
        factKey: 'pj-fact-7',
        wrongKey: 'pj-wrong-tadpole',
      },
    ];

    const reverses = [
      {
        id: 'rev-flies',
        kind: 'reverse',
        askKey: 'pj-s2-rev-flies',
        foodInJar: 'flies',
        right: 'frog',
        wrongPool: ['fish', 'snail', 'tadpole'],
        factId: 6,
        factKey: 'pj-fact-6',
        wrongKey: 'pj-wrong-frog',
      },
      {
        id: 'rev-food',
        kind: 'reverse',
        askKey: 'pj-s2-rev-food',
        foodInJar: 'food',
        right: 'fish',
        wrongPool: ['frog', 'snail', 'tadpole'],
        factId: 5,
        factKey: 'pj-fact-5',
        wrongKey: 'pj-wrong-food',
      },
      {
        id: 'rev-green',
        kind: 'reverse',
        askKey: 'pj-s2-rev-green',
        foodInJar: 'greenFilm',
        right: 'snail',
        wrongPool: ['frog', 'fish', 'tadpole'],
        factId: 2,
        factKey: 'pj-fact-2',
        wrongKey: 'pj-wrong-snail',
      },
      {
        id: 'rev-plant',
        kind: 'reverse',
        askKey: 'pj-s2-rev-plant',
        foodInJar: 'plant',
        right: 'tadpole',
        wrongPool: ['frog', 'fish', 'snail'],
        factId: 7,
        factKey: 'pj-fact-7',
        wrongKey: 'pj-wrong-tadpole',
      },
    ];

    const pickedRev = EDKit.pick(reverses);
    const chosenFwd = EDKit.shuffle(forwards.filter((f) => f.id !== pickedRev.right)).slice(0, 3);
    const rounds = EDKit.shuffle([...chosenFwd, pickedRev]);
    return rounds.map((sc) => {
      const wrongs = EDKit.shuffle(sc.wrongPool).slice(0, 2);
      return {
        ...sc,
        step: 2,
        tray: EDKit.shuffle([sc.right, ...wrongs]),
      };
    });
  }

  function buildStep3Rounds() {
    const nextPool = [
      {
        id: 'next-egg',
        kind: 'next',
        askKey: 'pj-s3-after-egg',
        shown: ['eggs'],
        current: 'eggs',
        right: 'tadpole',
        wrongPool: ['tadLegs', 'smallFrog', 'frog'],
        factId: 8,
        factKey: 'pj-fact-8',
        wrongKey: 'pj-wrong-grow',
      },
      {
        id: 'next-tadpole',
        kind: 'next',
        askKey: 'pj-s3-after-tadpole',
        shown: ['eggs', 'tadpole'],
        current: 'tadpole',
        right: 'tadLegs',
        wrongPool: ['eggs', 'smallFrog', 'frog'],
        factId: 9,
        factKey: 'pj-fact-9',
        wrongKey: 'pj-wrong-grow',
      },
      {
        id: 'next-legs',
        kind: 'next',
        askKey: 'pj-s3-after-legs',
        shown: ['tadpole', 'tadLegs'],
        current: 'tadLegs',
        right: 'smallFrog',
        wrongPool: ['eggs', 'tadpole', 'frog'],
        factId: 9,
        factKey: 'pj-fact-9',
        wrongKey: 'pj-wrong-grow',
      },
      {
        id: 'next-small',
        kind: 'next',
        askKey: 'pj-s3-after-small',
        shown: ['tadLegs', 'smallFrog'],
        current: 'smallFrog',
        right: 'frog',
        wrongPool: ['eggs', 'tadpole', 'tadLegs'],
        factId: 10,
        factKey: 'pj-fact-10',
        wrongKey: 'pj-wrong-grow',
      },
    ];

    const twoNext = EDKit.shuffle(nextPool).slice(0, 2).map((sc) => ({
      ...sc,
      step: 3,
      tray: EDKit.shuffle([sc.right, ...EDKit.shuffle(sc.wrongPool).slice(0, 2)]),
    }));

    const orderRound = {
      id: 'order',
      kind: 'order',
      step: 3,
      askKey: 'pj-s3-order',
      sequence: ['eggs', 'tadpole', 'tadLegs', 'smallFrog'],
      stepVoices: ['pj-s3-ord-1', 'pj-s3-ord-2', 'pj-s3-ord-3', 'pj-s3-ord-4'],
      tray: EDKit.shuffle(['eggs', 'tadpole', 'tadLegs', 'smallFrog']),
      factId: 8,
      factKey: 'pj-fact-8',
      wrongKey: 'pj-wrong-grow',
    };

    const tiredRound = {
      id: 'tired',
      kind: 'tired',
      step: 3,
      askKey: 'pj-s3-tired',
      right: 'stoneBig',
      tray: EDKit.shuffle(['stoneBig', 'food', 'snail']),
      factId: 10,
      factKey: 'pj-fact-10',
      wrongKey: 'pj-wrong-stone',
    };

    return EDKit.shuffle([...twoNext, orderRound, tiredRound]);
  }

  function buildStep4Rounds() {
    const problems = [
      {
        id: 'many-fish',
        askKey: 'pj-s4-many-fish',
        rightGuess: 'gasping',
        wrongGuesses: ['green', 'happy'],
        seeKey: 'pj-s4-see-air',
        fixRight: 'plant',
        fixWrongs: ['snail', 'food', 'stone'],
        factId: 11,
        factKey: 'pj-fact-11',
        wrongKey: 'pj-wrong-air',
      },
      {
        id: 'snail-trip',
        askKey: 'pj-s4-snail-trip',
        rightGuess: 'green',
        wrongGuesses: ['gasping', 'happy'],
        seeKey: 'pj-s4-see-green',
        fixRight: 'snail',
        fixWrongs: ['plant', 'food', 'rain'],
        factId: 2,
        factKey: 'pj-fact-2',
        wrongKey: 'pj-wrong-green',
      },
      {
        id: 'food-tip',
        askKey: 'pj-s4-food-tip',
        rightGuess: 'cloudy',
        wrongGuesses: ['green', 'happy'],
        seeKey: 'pj-s4-see-cloudy',
        fixRight: 'rain',
        fixWrongs: ['plant', 'snail', 'stone'],
        factId: 12,
        factKey: 'pj-fact-12',
        wrongKey: 'pj-wrong-water',
      },
      {
        id: 'curtain-days',
        askKey: 'pj-s4-curtain-days',
        rightGuess: 'droopGasp',
        wrongGuesses: ['green', 'happy'],
        seeKey: 'pj-s4-see-sun',
        fixRight: 'curtain',
        fixWrongs: ['rain', 'snail', 'food'],
        factId: 3,
        factKey: 'pj-fact-3',
        wrongKey: 'pj-wrong-sun',
        curtainClosedInWatch: true,
      },
      {
        id: 'no-stone',
        askKey: 'pj-s4-no-stone',
        rightGuess: 'tiredFrog',
        wrongGuesses: ['green', 'happy'],
        seeKey: 'pj-s4-see-stone',
        fixRight: 'stoneBig',
        fixWrongs: ['food', 'snail', 'rain'],
        factId: 10,
        factKey: 'pj-fact-10',
        wrongKey: 'pj-wrong-stone',
      },
    ];

    const happyScenario = {
      id: 'extra-plant',
      askKey: 'pj-s4-extra-plant',
      rightGuess: 'happy',
      wrongGuesses: ['gasping', 'cloudy'],
      seeKey: 'pj-s4-see-happy',
      noProblem: true,
      fixRight: 'allGood',
      fixWrongs: [],
      factId: 1,
      factKey: 'pj-fact-1',
      wrongKey: 'pj-all-good',
    };

    const chosen = EDKit.shuffle([...EDKit.shuffle(problems).slice(0, 3), happyScenario]);
    return chosen.map((sc) => ({
      ...sc,
      step: 4,
      guessCards: EDKit.shuffle([sc.rightGuess, ...sc.wrongGuesses]),
      tray: sc.noProblem
        ? ['allGood']
        : EDKit.shuffle([sc.fixRight, ...sc.fixWrongs]),
    }));
  }

  /* ---- CSS ---- */
  const CSS = `
    .pj-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #4e341c;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: 'Fredoka', 'Heebo', system-ui, sans-serif;
    }

    /* Seamless warm backdrop for extra-wide screens so the jar never crops vertically */
    .pj-backdrop {
      position: absolute;
      inset: -12px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .pj-backdrop img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(18px) brightness(0.84) saturate(0.95);
      transition: opacity 1s ease-in-out;
    }
    .pj-backdrop .pj-backdrop-closed { opacity: 0; }
    .pj-stage.is-curtain-closed .pj-backdrop .pj-backdrop-closed { opacity: 1; }

    /* Seamless horizontal windowsill continuation on ultra-wide / short screens */
    .pj-wide-sill {
      display: none;
      position: absolute;
      left: 0; right: 0; bottom: 0;
      z-index: 1;
      pointer-events: none;
      background-image: url('${ART.bg}');
      background-size: 140% 540%;
      background-position: 50% 97%;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 10%, #000 22%, #000 100%);
      mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 10%, #000 22%, #000 100%);
    }
    .pj-stage.is-wide-feather .pj-wide-sill { display: block; }
    .pj-stage.is-wide-feather.is-curtain-closed .pj-wide-sill {
      background-image: url('${ART.bgClosed}');
    }

    /* World frame (pixel-aligned 2560x1429 bg.jpg + bg-curtain-closed.jpg + jar) */
    .pj-world {
      position: absolute;
      z-index: 1;
      transform-origin: 50% 56%;
      transition: transform 0.9s cubic-bezier(0.22, 0.85, 0.32, 1);
    }
    .pj-stage.is-wide-feather .pj-world {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
    }
    .pj-stage.is-zoom .pj-world {
      transform: scale(1.48);
    }
    .pj-stage.is-portrait.is-zoom .pj-world {
      transform: scale(1.36);
    }

    .pj-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }
    .pj-bg--closed {
      z-index: 2;
      opacity: 0;
      transition: opacity 1s ease-in-out;
    }
    .pj-stage.is-curtain-closed .pj-bg--closed { opacity: 1; }

    /* Open linen curtains aligned to bg.jpg's painted curtain rod */
    .pj-curtain-open {
      position: absolute;
      left: 23.4%;
      top: 4.6%;
      width: 53.2%;
      height: auto;
      z-index: 3;
      pointer-events: none;
      opacity: 1;
      transform: scaleX(1);
      filter: drop-shadow(0 6px 8px rgba(42, 24, 10, 0.24));
      transition: opacity 1s ease-in-out, transform 1s ease-in-out;
    }
    .pj-stage.is-curtain-closed .pj-curtain-open {
      opacity: 0;
      transform: scaleX(0.88);
    }

    /* Warm golden sunbeam bloom when curtain opens */
    .pj-sunbeam-wash {
      position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
      opacity: 0;
      background: linear-gradient(128deg, rgba(255, 242, 184, 0.36) 15%, rgba(255, 224, 130, 0.14) 48%, transparent 74%);
      transition: opacity 0.8s ease-out;
    }
    .pj-stage.is-sun-bloom .pj-sunbeam-wash { opacity: 1; }

    /* Gentle morning -> midday -> afternoon -> sunset -> dusk light tint (keeps creature colours true) */
    .pj-day-tint {
      position: absolute;
      inset: 0;
      z-index: 6;
      pointer-events: none;
      opacity: 0;
      transition: opacity 1.1s ease, background 1.1s ease;
    }
    .pj-stage[data-day="0"] .pj-day-tint {
      opacity: 0.08;
      background: linear-gradient(135deg, rgba(255, 250, 225, 0.45), transparent 65%);
    }
    .pj-stage[data-day="1"] .pj-day-tint {
      opacity: 0.1;
      background: linear-gradient(130deg, rgba(255, 226, 145, 0.38), transparent 70%);
    }
    .pj-stage[data-day="2"] .pj-day-tint {
      opacity: 0.15;
      background: linear-gradient(135deg, rgba(255, 190, 96, 0.38), rgba(245, 152, 82, 0.12) 70%);
    }
    .pj-stage[data-day="3"] .pj-day-tint {
      opacity: 0.2;
      background: linear-gradient(135deg, rgba(255, 158, 108, 0.42), rgba(196, 118, 128, 0.16) 75%);
    }
    .pj-stage[data-day="dusk"] .pj-day-tint {
      opacity: 0.28;
      background: linear-gradient(180deg, rgba(164, 106, 126, 0.32), rgba(255, 178, 92, 0.28));
    }

    /* Direct tap target on the closed curtain so kids can tug/tap it too */
    .pj-curtain-hit {
      position: absolute;
      left: 24%;
      top: 8%;
      width: 52%;
      height: 24%;
      z-index: 7;
      background: transparent;
      border: 0;
      cursor: pointer;
      display: none;
    }
    .pj-stage.is-curtain-closed.can-open-curtain .pj-curtain-hit { display: block; }

    /* Seamless wooden sill bottom continuation for upright phone under the jar */
    .pj-phone-sill {
      display: none;
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 35%;
      z-index: 2;
      pointer-events: none;
      background-image: url('${ART.bg}');
      background-size: 460% 580%;
      background-position: 2% 97%;
      -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.88) 18%, #000 32%, #000 100%);
      mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.88) 18%, #000 32%, #000 100%);
      transition: filter 1s ease-in-out;
    }
    .pj-stage.is-portrait .pj-phone-sill { display: block; }
    .pj-stage.is-portrait.is-curtain-closed .pj-phone-sill {
      background-image: url('${ART.bgClosed}');
    }

    /* Jar interior matching bg.jpg & bg-curtain-closed.jpg (x=39.2%..60.8%, y=30.2%..83.6%) */
    .pj-jar {
      position: absolute;
      left: 39.2%;
      top: 30.2%;
      width: 21.6%;
      height: 53.4%;
      z-index: 5;
      pointer-events: auto;
    }

    .pj-water-tint {
      position: absolute;
      left: 1.5%; right: 1.5%;
      top: 35.8%; bottom: 5%;
      border-radius: 3% 3% 24% 24% / 3% 3% 16% 16%;
      z-index: 6;
      pointer-events: none;
      transition: top 0.8s ease, background 0.8s ease, opacity 0.8s ease;
      background:
        linear-gradient(90deg, rgba(255,252,235,0.16) 0%, transparent 18%, transparent 84%, rgba(255,248,220,0.18) 100%),
        linear-gradient(180deg, rgba(168, 226, 214, 0.08) 0%, rgba(136, 198, 188, 0.09) 100%);
    }
    .pj-water-tint.is-murky {
      background:
        linear-gradient(90deg, rgba(255,252,235,0.12) 0%, transparent 18%, transparent 84%, rgba(255,248,220,0.12) 100%),
        linear-gradient(180deg, rgba(136, 152, 86, 0.32) 0%, rgba(102, 118, 62, 0.44) 100%);
    }
    .pj-water-tint.is-low { top: 47%; }
    .pj-stage.is-curtain-closed .pj-water-tint {
      background: linear-gradient(180deg, rgba(42, 48, 44, 0.18) 0%, rgba(28, 34, 32, 0.24) 100%);
    }

    .pj-light-rays {
      position: absolute;
      left: 4%; right: 4%;
      top: 36%; bottom: 10%;
      z-index: 6;
      pointer-events: none;
      opacity: 0.45;
      background:
        linear-gradient(112deg, transparent 14%, rgba(255, 248, 206, 0.24) 24%, transparent 34%),
        linear-gradient(116deg, transparent 46%, rgba(255, 248, 206, 0.20) 56%, transparent 66%);
      transition: opacity 1s ease;
      animation: pj-rays 5.5s ease-in-out infinite;
    }
    .pj-stage.is-curtain-closed .pj-light-rays { opacity: 0; }
    @keyframes pj-rays {
      0%, 100% { transform: translateX(-2%); opacity: 0.36; }
      50% { transform: translateX(3%); opacity: 0.56; }
    }

    .pj-green-film {
      position: absolute;
      left: 2%; top: 36%;
      width: 96%; height: 55%;
      object-fit: fill;
      z-index: 7;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.9s ease;
    }
    .pj-green-film.is-on { opacity: 0.82; }

    .pj-growth-glow {
      position: absolute;
      left: 12%; top: 38%;
      width: 76%; height: 48%;
      border-radius: 50%;
      z-index: 3;
      pointer-events: none;
      opacity: 0;
      background: radial-gradient(circle, rgba(255, 244, 178, 0.55) 0%, rgba(255, 224, 120, 0.18) 54%, transparent 74%);
      transition: opacity 0.5s ease;
    }
    .pj-growth-glow.is-on { opacity: 1; }

    .pj-jar-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .pj-jar-inhabitants { z-index: 3; }
    .pj-jar-actors      { z-index: 5; }
    .pj-jar-fx          { z-index: 8; overflow: visible; }

    .pj-piece {
      position: absolute;
      display: block;
      height: auto;
      pointer-events: none;
      transition: left 0.55s ease, top 0.55s ease, bottom 0.55s ease, opacity 0.45s ease, transform 0.55s ease;
    }
    .pj-piece.is-interactive {
      pointer-events: auto;
      cursor: grab;
      touch-action: none;
    }
    .pj-stage.is-curtain-closed .pj-piece {
      filter: brightness(0.84) drop-shadow(0 4px 5px rgba(18, 22, 10, 0.4));
    }

    .pj-shadow {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(38, 24, 8, 0.56) 0%, rgba(38, 24, 8, 0.18) 58%, transparent 78%);
      pointer-events: none;
    }

    /* Gentle natural motion animations */
    .pj-bob { animation: pj-bob 3.2s ease-in-out infinite; }
    .pj-swim { animation: pj-swim 4.4s ease-in-out infinite; }
    .pj-gasp { animation: pj-gasp 1.6s ease-in-out infinite; }
    .pj-sway { transform-origin: 50% 95%; animation: pj-sway 4.2s ease-in-out infinite; }
    .pj-tired { animation: pj-tired 1.9s ease-in-out infinite; }
    .pj-pop-in { animation: pj-pop-in 0.55s cubic-bezier(0.2, 1.35, 0.4, 1) forwards; }
    .pj-happy-loop { animation: pj-happy-loop 0.9s ease-in-out; }
    .pj-turn-away { animation: pj-turn-away 0.7s ease-in-out; }

    @keyframes pj-bob {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4%); }
    }
    @keyframes pj-swim {
      0%, 100% { transform: translate(0, 0) rotate(-2deg); }
      50% { transform: translate(7%, -4%) rotate(3deg); }
    }
    @keyframes pj-gasp {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-6%) scale(1.04); }
    }
    @keyframes pj-sway {
      0%, 100% { transform: rotate(-2.2deg); }
      50% { transform: rotate(2.4deg); }
    }
    @keyframes pj-tired {
      0%, 100% { transform: translate(-5%, 0) rotate(-4deg); }
      50% { transform: translate(5%, 5%) rotate(4deg); }
    }
    @keyframes pj-pop-in {
      0% { transform: scale(0.45); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes pj-happy-loop {
      0% { transform: translate(0, 0) rotate(0deg) scale(1); }
      35% { transform: translate(-8%, -12%) rotate(-12deg) scale(1.1); }
      70% { transform: translate(8%, 4%) rotate(10deg) scale(1.08); }
      100% { transform: translate(0, 0) rotate(0deg) scale(1); }
    }
    @keyframes pj-turn-away {
      0%, 100% { transform: translateX(0) rotate(0deg); }
      30% { transform: translateX(-8%) rotate(-8deg); }
      65% { transform: translateX(6%) rotate(6deg); }
    }

    /* Effects: bubbles, ripples, sparkles, flakes, rain streams */
    .pj-bubble {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92) 0%, rgba(205,246,255,0.46) 58%, rgba(255,255,255,0.10) 100%);
      border: 1px solid rgba(255,255,255,0.72);
      animation: pj-bubble-rise 2.4s ease-in forwards;
      pointer-events: none;
    }
    @keyframes pj-bubble-rise {
      0%   { transform: translateY(0) scale(0.6); opacity: 0.9; }
      80%  { opacity: 0.85; }
      100% { transform: translateY(-95px) scale(1.05); opacity: 0; }
    }

    .pj-ripple {
      position: absolute;
      border-radius: 50%;
      border: 2px solid rgba(255, 250, 228, 0.72);
      transform: translate(-50%, -50%) scale(0.35);
      animation: pj-ripple-out 0.95s ease-out forwards;
      pointer-events: none;
    }
    @keyframes pj-ripple-out {
      0%   { transform: translate(-50%, -50%) scale(0.35); opacity: 0.9; }
      100% { transform: translate(-50%, -50%) scale(1.25); opacity: 0; }
    }

    .pj-spark {
      position: absolute;
      width: 14px; height: 14px;
      background: radial-gradient(circle, #fffbe0 0%, #fbbf24 48%, transparent 74%);
      clip-path: polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%);
      animation: pj-spark-pop 1.1s ease-out forwards;
      pointer-events: none;
    }
    @keyframes pj-spark-pop {
      0%   { transform: translate(-50%, -50%) scale(0.3) rotate(0deg); opacity: 1; }
      55%  { transform: translate(-50%, -50%) scale(1.25) rotate(35deg); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(0.5) rotate(70deg); opacity: 0; }
    }

    .pj-rain-drop {
      position: absolute;
      width: 3px; height: 14px;
      border-radius: 99px;
      background: linear-gradient(180deg, rgba(220, 246, 255, 0.15), rgba(210, 244, 255, 0.88));
      animation: pj-rain-fall 0.55s linear forwards;
      pointer-events: none;
    }
    @keyframes pj-rain-fall {
      0%   { transform: translateY(0); opacity: 0.95; }
      100% { transform: translateY(115px); opacity: 0.15; }
    }

    /* Count badge for fish food 1..2..3 */
    .pj-count-pop {
      position: absolute;
      left: 50%; top: 24%;
      transform: translate(-50%, -50%);
      padding: 4px 14px;
      border-radius: 99px;
      background: rgba(255, 248, 224, 0.95);
      border: 2px solid #d98824;
      color: #422006;
      font: 800 24px/1.1 'Fredoka', 'Heebo', sans-serif;
      box-shadow: 0 6px 16px rgba(24, 14, 4, 0.35);
      animation: pj-pop-in 0.35s ease forwards;
      z-index: 10;
    }

    /* ---- Real Carved Oak Choice Tray on the Windowsill ---- */
    .pj-tray-dock {
      position: absolute;
      z-index: 12;
      pointer-events: none;
      transition: opacity 0.35s ease, transform 0.35s ease;
    }
    .pj-tray-dock[hidden] { display: none; }
    .pj-tray-shadow {
      position: absolute;
      left: 2%; right: 2%; bottom: -8%;
      height: 24%;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(22, 11, 3, 0.72) 0%, rgba(22, 11, 3, 0.34) 54%, transparent 78%);
      filter: blur(2px);
      z-index: 0;
    }
    .pj-tray-img {
      position: relative;
      z-index: 1;
      width: 100%;
      height: auto;
      display: block;
      filter: drop-shadow(0 5px 6px rgba(20, 10, 4, 0.38));
      transition: filter 1s ease-in-out;
    }
    .pj-stage.is-curtain-closed .pj-tray-img {
      filter: brightness(0.76) saturate(0.88) drop-shadow(0 5px 7px rgba(14, 8, 3, 0.46));
    }

    .pj-tray-items {
      position: absolute;
      left: 6%; right: 6%;
      bottom: 24%;
      z-index: 2;
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      gap: 6px;
      pointer-events: auto;
    }
    .pj-tray-btn {
      position: relative;
      flex: 1 1 0;
      min-width: 64px;
      min-height: 64px;
      padding: 4px;
      margin: 0;
      border: 0;
      background: transparent;
      cursor: grab;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      transition: transform 0.14s ease, opacity 0.25s ease;
      touch-action: none;
    }
    .pj-tray-btn:active { cursor: grabbing; transform: scale(0.95); }
    .pj-tray-btn:hover { transform: translateY(-4px); }
    .pj-tray-btn:focus-visible {
      outline: 3px solid #fde047;
      border-radius: 14px;
    }
    .pj-tray-btn::before {
      content: '';
      position: absolute;
      bottom: 2px; left: 14%; right: 14%;
      height: 14%;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(36, 20, 6, 0.48) 0%, transparent 75%);
      pointer-events: none;
    }
    .pj-tray-btn img {
      position: relative;
      width: 100%;
      height: var(--pj-item-h, 86px);
      max-width: var(--pj-item-w, 94px);
      object-fit: contain;
      object-position: center bottom;
      display: block;
      pointer-events: none;
      filter: drop-shadow(0 4px 5px rgba(28, 16, 6, 0.35));
    }
    .pj-stage.is-curtain-closed .pj-tray-btn img,
    .pj-stage.is-curtain-closed .pj-tray-curtain-icon {
      filter: brightness(0.84) drop-shadow(0 4px 5px rgba(18, 10, 4, 0.42));
    }

    /* Full snail-scale "Open Curtain" tray icon built from real bg.jpg + curtain-open.png */
    .pj-tray-curtain-icon {
      position: relative;
      width: var(--pj-item-h, 82px);
      height: calc(var(--pj-item-h, 82px) * 0.9);
      border-radius: 14px;
      overflow: hidden;
      border: 3px solid #9d6832;
      box-shadow: inset 0 0 8px rgba(255, 240, 170, 0.55), 0 4px 6px rgba(24, 14, 5, 0.38);
      background-image: url('${ART.bg}');
      background-size: 420% 420%;
      background-position: 36% 24%;
      pointer-events: none;
    }
    .pj-tray-curtain-icon img {
      position: absolute;
      left: -6%; top: -4%;
      width: 112% !important;
      height: 108% !important;
      max-width: none !important;
      object-fit: cover;
      filter: none !important;
    }

    /* Clear green-patch tray icon for Step 2 Snail food */
    .pj-tray-green-icon {
      position: relative;
      width: var(--pj-item-h, 82px);
      height: calc(var(--pj-item-h, 82px) * 0.92);
      border-radius: 14px;
      overflow: hidden;
      border: 3px solid rgba(110, 148, 96, 0.9);
      background-image: url('${ART.bg}');
      background-size: 460% 210%;
      background-position: 50% 60%;
      box-shadow: inset 0 0 12px rgba(42, 114, 42, 0.55), 0 4px 6px rgba(18, 28, 14, 0.38);
      pointer-events: none;
    }
    .pj-tray-green-icon img {
      position: absolute;
      inset: 0;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      object-fit: cover;
      filter: saturate(1.3) contrast(1.1) !important;
    }

    /* Joyful "All good!" visual button for Step 4 extra-plant round */
    .pj-allgood-card {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 8px 18px;
      border-radius: 18px;
      background: linear-gradient(180deg, #effce8 0%, #c8f2b8 100%);
      border: 3px solid #2e8b47;
      box-shadow: 0 6px 14px rgba(18, 36, 14, 0.36);
      pointer-events: none;
    }
    .pj-allgood-card img {
      width: calc(var(--pj-item-h, 82px) * 0.78) !important;
      height: calc(var(--pj-item-h, 82px) * 0.78) !important;
      max-width: none !important;
    }
    .pj-allgood-check {
      width: 34px; height: 34px;
      border-radius: 50%;
      background: #22a048;
      color: #fff;
      font-size: 20px;
      font-weight: 800;
      display: grid;
      place-items: center;
      box-shadow: 0 3px 8px rgba(18, 72, 28, 0.35);
    }

    /* ---- Step 3 Life-Cycle Sequence Strip ---- */
    .pj-cycle-strip {
      position: absolute;
      z-index: 13;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 16px;
      background: rgba(34, 24, 14, 0.78);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(246, 198, 102, 0.5);
      box-shadow: 0 8px 20px rgba(15, 8, 2, 0.42);
    }
    .pj-cycle-strip[hidden] { display: none; }
    .pj-cycle-slot {
      width: 52px; height: 52px;
      border-radius: 11px;
      background: rgba(255, 248, 228, 0.14);
      border: 2px dashed rgba(246, 198, 102, 0.58);
      display: flex; align-items: center; justify-content: center;
      padding: 4px;
      color: #f6c666;
      font-weight: 800;
      font-size: 20px;
      transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
    }
    .pj-cycle-slot.is-filled {
      border-style: solid;
      background: rgba(255, 248, 228, 0.26);
      border-color: #f6c666;
    }
    .pj-cycle-slot.is-next {
      border-color: #fde047;
      background: rgba(253, 224, 71, 0.18);
    }
    .pj-cycle-slot img {
      max-width: 100%; max-height: 100%;
      object-fit: contain; display: block;
    }
    .pj-cycle-arrow { color: #f6c666; font-weight: 800; font-size: 16px; }

    /* ---- Step 4 Picture Guess Cards (Real Layered Cut-outs, Zero Text) ---- */
    .pj-guess-cards {
      position: absolute;
      z-index: 13;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 10px;
    }
    .pj-guess-cards[hidden] { display: none; }
    .pj-guess-card {
      position: relative;
      min-width: 72px;
      min-height: 72px;
      background: linear-gradient(180deg, #faf3e2 0%, #eddcb8 100%);
      border: 3px solid #b67d3c;
      border-radius: 18px;
      box-shadow: 0 8px 18px rgba(18, 10, 4, 0.46);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      overflow: hidden;
      padding: 7px 10px;
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .pj-guess-card:hover { transform: translateY(-3px); }
    .pj-guess-card:active { transform: scale(0.96); }
    .pj-guess-card:focus-visible { outline: 3px solid #fde047; outline-offset: 2px; }
    .pj-guess-card.is-picked {
      border-color: #f59e0b;
      box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.72), 0 10px 22px rgba(18, 10, 4, 0.5);
    }
    .pj-guess-card > img {
      max-height: 86%;
      max-width: 46%;
      width: auto;
      height: auto;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 3px 3px rgba(24, 16, 6, 0.25));
      pointer-events: none;
    }

    /* Section 8 approved Green Glass + Cloudy Water mini-jar guess cards */
    .pj-mini-jar {
      position: relative;
      width: 48%;
      height: 86%;
      max-width: 68px;
      flex-shrink: 0;
      border-radius: 10px 10px 14px 14px;
      border: 2px solid rgba(110, 140, 102, 0.9);
      overflow: hidden;
      background-image: url('${ART.bg}');
      background-size: 460% 210%;
      background-position: 50% 60%;
      box-shadow: inset 0 0 10px rgba(34, 96, 36, 0.55), 0 3px 6px rgba(18, 28, 14, 0.34);
    }
    .pj-mini-jar::before {
      content: '';
      position: absolute;
      left: 10%; right: 10%; top: 0;
      height: 12%;
      border-radius: 0 0 4px 4px;
      background: linear-gradient(180deg, rgba(255,255,255,0.68), rgba(205,228,200,0.28));
      border-bottom: 1.5px solid rgba(255,255,255,0.6);
      z-index: 3;
    }
    .pj-mini-jar--green::after {
      content: '';
      position: absolute;
      inset: 22% 0 4% 0;
      background: linear-gradient(180deg, rgba(72, 148, 56, 0.48), rgba(42, 108, 38, 0.66));
      z-index: 1;
    }
    .pj-mini-jar--cloudy::after {
      content: '';
      position: absolute;
      inset: 22% 0 4% 0;
      background: linear-gradient(180deg, rgba(146, 134, 78, 0.56), rgba(98, 92, 52, 0.78));
      z-index: 1;
    }
    .pj-mini-jar img {
      position: absolute;
      left: -6%; top: 18%;
      width: 112%; height: 80%;
      object-fit: cover;
      z-index: 2;
      opacity: 0.96;
      filter: saturate(1.35) contrast(1.12);
    }
    .pj-snail-away {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 3px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .pj-away-trail {
      color: #7c5c34;
      font-weight: 800;
      font-size: 13px;
      line-height: 1;
      opacity: 0.84;
      white-space: nowrap;
    }
    .pj-snail-away img {
      width: 44px;
      max-height: 44px;
      object-fit: contain;
      display: block;
    }

    /* ---- Thin Full-Screen HUD (Speaker + Progress Dots + Collapsible Parent Note) ---- */
    .pj-hud-top {
      position: absolute;
      top: 10px; left: 12px; right: 12px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
      z-index: 16;
    }
    .pj-hud-top[dir="rtl"] { direction: rtl; }
    .pj-hud-top[dir="ltr"] { direction: ltr; }
    .pj-hud-left {
      display: flex;
      align-items: center;
      gap: 9px;
      pointer-events: auto;
    }
    .pj-say-btn {
      width: 54px; height: 54px;
      border-radius: 50%;
      border: 2px solid #fde68a;
      background: linear-gradient(180deg, #f59e0b, #d97706);
      color: #1c1004;
      font-size: 25px;
      line-height: 1;
      display: grid;
      place-items: center;
      cursor: pointer;
      box-shadow: 0 5px 14px rgba(0, 0, 0, 0.42), 0 0 12px rgba(245, 158, 11, 0.32);
      transition: transform 0.12s;
    }
    .pj-say-btn:active { transform: scale(0.93); }
    .pj-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .pj-dots-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 8px 12px;
      border-radius: 99px;
      background: rgba(24, 17, 10, 0.76);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(246, 198, 102, 0.36);
    }
    .pj-dots-pill .kit-dots { gap: 7px; }
    .pj-dots-pill .kit-dot { width: 11px; height: 11px; background: rgba(255, 255, 255, 0.25); }
    .pj-dots-pill .kit-dot.done { background: #fbbf24; box-shadow: 0 0 8px rgba(251, 191, 36, 0.7); }

    .pj-hud-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      pointer-events: auto;
    }
    .pj-info-btn {
      width: 46px; height: 46px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 198, 102, 0.45);
      background: rgba(24, 17, 10, 0.8);
      backdrop-filter: blur(6px);
      color: #fef3c7;
      font: 700 19px 'Fredoka', sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .pj-parent-note {
      max-width: min(330px, 78vw);
      padding: 12px 14px;
      border-radius: 16px;
      background: rgba(24, 17, 10, 0.94);
      backdrop-filter: blur(8px);
      border: 1.5px solid rgba(246, 198, 102, 0.5);
      color: #fef9e7;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52);
      text-align: start;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .pj-parent-note[hidden] { display: none; }
    .pj-parent-note h2 { margin: 0; font-size: 0.98rem; color: #fde68a; }
    .pj-parent-note p { margin: 0; font-size: 0.84rem; color: #e2d6c3; line-height: 1.38; }
    .pj-parent-status { font-size: 0.8rem; color: #b7e4c7; font-weight: 600; }
    .pj-reset-jar-btn {
      align-self: flex-start;
      margin-top: 2px;
      padding: 7px 12px;
      border-radius: 10px;
      border: 1px solid rgba(246, 198, 102, 0.42);
      background: rgba(255, 255, 255, 0.08);
      color: #fef3c7;
      font: 600 0.82rem 'Heebo', 'Fredoka', sans-serif;
      cursor: pointer;
    }
    .pj-reset-jar-btn.is-confirm {
      background: rgba(217, 119, 6, 0.35);
      border-color: #fbbf24;
    }

    /* Corner Pond Diary Button */
    .pj-diary-btn {
      position: absolute;
      left: 12px;
      bottom: 12px;
      z-index: 15;
      width: 64px;
      height: 74px;
      padding: 4px;
      border: 0;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.14s ease;
    }
    .pj-diary-btn:hover { transform: translateY(-3px) scale(1.04); }
    .pj-diary-btn:active { transform: scale(0.95); }
    .pj-diary-btn:focus-visible { outline: 3px solid #fde047; border-radius: 12px; }
    .pj-diary-btn img {
      width: 100%; height: 100%;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 5px 8px rgba(15, 8, 2, 0.55));
      pointer-events: none;
    }
    .pj-diary-badge {
      position: absolute;
      top: 0; right: -2px;
      min-width: 24px;
      padding: 2px 6px;
      border-radius: 99px;
      background: #d97706;
      border: 2px solid #fef3c7;
      color: #fff;
      font: 700 11px/1.1 'Fredoka', sans-serif;
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.4);
    }
    .pj-mini-jar--water::after {
      content: '';
      position: absolute;
      inset: 22% 0 4% 0;
      background: linear-gradient(180deg, rgba(120, 200, 224, 0.34), rgba(64, 152, 186, 0.52));
      z-index: 1;
    }
    .pj-mini-jar--water img {
      left: 12%; top: 34%;
      width: 76%; height: 54%;
      object-fit: contain;
      filter: none;
    }
    .pj-mini-ripple {
      position: absolute;
      left: 14%; right: 14%; top: 27%;
      height: 12%;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 252, 232, 0.85);
      z-index: 3;
    }
    .pj-stage.is-portrait .pj-diary-btn {
      left: auto;
      right: 10px;
      top: 74px;
      bottom: auto;
      width: 54px;
      height: 62px;
    }

    /* Daily Growth / Gift Banner */
    .pj-moment-banner {
      position: absolute;
      left: 50%;
      top: 14px;
      transform: translateX(-50%);
      z-index: 18;
      padding: 9px 18px;
      border-radius: 99px;
      background: rgba(24, 17, 10, 0.88);
      border: 2px solid #fbbf24;
      color: #fef3c7;
      font: 700 1rem 'Fredoka', 'Heebo', sans-serif;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
      white-space: nowrap;
      max-width: 90%;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .pj-moment-banner[hidden] { display: none; }
    .pj-stage.is-portrait .pj-moment-banner { top: auto; bottom: 11%; }

    /* ---- Pond Diary Modal ---- */
    .pj-diary-modal {
      position: absolute;
      inset: 0;
      z-index: 25;
      background: rgba(18, 12, 6, 0.82);
      backdrop-filter: blur(8px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 14px;
      gap: 8px;
    }
    .pj-diary-modal[hidden] { display: none; }
    .pj-diary-bar {
      width: min(760px, 96%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #fef3c7;
    }
    .pj-diary-bar h2 { margin: 0; font-size: 1.15rem; }
    .pj-diary-close {
      width: 44px; height: 44px;
      border-radius: 50%;
      border: 1.5px solid rgba(246, 198, 102, 0.5);
      background: rgba(34, 24, 14, 0.9);
      color: #fef3c7;
      font-size: 20px;
      font-weight: 700;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .pj-diary-book {
      position: relative;
      width: min(760px, 96%);
      max-height: calc(100% - 64px);
      aspect-ratio: 1440 / 998;
      direction: ltr;
    }
    .pj-diary-book > img {
      width: 100%; height: 100%;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 16px 28px rgba(0, 0, 0, 0.55));
    }
    .pj-diary-grid {
      position: absolute;
      top: 9.5%; bottom: 14%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-template-rows: repeat(3, minmax(0, 1fr));
      gap: 5px;
    }
    .pj-diary-left  { left: 7.5%; right: 52.5%; }
    .pj-diary-right { left: 52.5%; right: 7.5%; }
    .pj-sticker {
      min-width: 0; min-height: 0;
      border-radius: 10px;
      padding: 3px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      text-align: center;
      overflow: hidden;
      font: inherit;
    }
    .pj-sticker.is-found {
      background: rgba(255, 251, 236, 0.84);
      border: 1.5px solid rgba(123, 166, 98, 0.65);
      box-shadow: 0 3px 8px rgba(56, 42, 18, 0.14);
      cursor: pointer;
      transition: transform 0.14s ease;
    }
    .pj-sticker.is-found:hover { transform: scale(1.04); }
    .pj-sticker.is-found:active { transform: scale(0.96); }
    .pj-sticker.is-locked {
      background: rgba(168, 148, 114, 0.14);
      border: 1.5px dashed rgba(132, 114, 86, 0.45);
      cursor: default;
    }
    .pj-sticker-art {
      flex: 1 1 0;
      min-height: 0;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      pointer-events: none;
    }
    .pj-sticker-art img {
      max-height: 100%; max-width: 45%;
      width: auto; height: auto;
      object-fit: contain; display: block;
    }
    .pj-sticker.is-locked .pj-sticker-art img {
      filter: brightness(0) opacity(0.18);
    }
    .pj-sticker-label {
      font-size: clamp(8px, 1vw, 10.5px);
      line-height: 1.12;
      font-weight: 700;
      color: #362818;
      max-width: 100%;
      pointer-events: none;
    }
    .pj-sticker.is-locked .pj-sticker-label { color: rgba(90, 74, 52, 0.5); }

    /* Flying tap-to-drop ghost */
    .pj-fly-ghost {
      position: fixed;
      z-index: 65;
      pointer-events: none;
      transition: left 0.42s cubic-bezier(0.22, 0.9, 0.34, 1), top 0.42s cubic-bezier(0.18, 0.72, 0.34, 1), transform 0.42s ease, opacity 0.25s ease;
      filter: drop-shadow(0 10px 14px rgba(18, 10, 4, 0.38));
    }

    /* ---- End-of-Step Overlay ---- */
    .pj-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(20, 14, 8, 0.8);
      backdrop-filter: blur(8px);
      z-index: 22;
      padding: 18px;
      direction: rtl;
    }
    .pj-end-overlay[dir="ltr"] { direction: ltr; }
    .pj-end-overlay[hidden] { display: none; }
    .pj-end-overlay .kit-end {
      background: rgba(36, 25, 14, 0.95);
      border: 2px solid rgba(246, 198, 102, 0.6);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fef9e7;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.6);
      max-width: 400px;
      width: 100%;
    }
    .pj-end-overlay .kit-end p { color: #e2d4be; }
    .pj-end-overlay .btn--ghost {
      color: #fef9e7;
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    /* Compact tweaks for landscape phone / short viewports */
    @media (max-height: 440px) and (orientation: landscape) {
      .pj-hud-top { top: 6px; left: 8px; right: 8px; }
      .pj-say-btn { width: 46px; height: 46px; font-size: 21px; }
      .pj-info-btn { width: 40px; height: 40px; font-size: 16px; }
      .pj-diary-btn { width: 52px; height: 60px; left: 8px; bottom: 6px; }
      .pj-cycle-slot { width: 40px; height: 40px; font-size: 16px; }
      .pj-end-overlay .kit-end { padding: 14px 18px; }
      .pj-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .pj-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 6px 0 4px; }
      .pj-end-overlay .kit-end p { margin-bottom: 12px; font-size: 0.9rem; }
    }
    @media (max-height: 360px) and (orientation: landscape) {
      .pj-tray-btn { min-width: 48px; min-height: 48px; padding: 2px; }
      .pj-tray-items { left: 5%; right: 5%; gap: 3px; }
      .pj-guess-cards { gap: 6px; }
      .pj-guess-card { min-height: 46px; padding: 4px 8px; border-radius: 13px; border-width: 2px; }
      .pj-cycle-strip { padding: 5px 8px; gap: 4px; }
      .pj-cycle-slot { width: 34px; height: 34px; font-size: 14px; }
      .pj-cycle-arrow { font-size: 12px; }
    }
    @media (max-width: 440px) {
      .pj-cycle-strip { padding: 5px 8px; gap: 4px; }
      .pj-cycle-slot { width: 40px; height: 40px; font-size: 16px; }
      .pj-cycle-arrow { font-size: 13px; }
      .pj-guess-card { padding: 5px 6px; gap: 3px; }
      .pj-mini-jar { width: 40%; }
      .pj-away-trail { font-size: 10px; }
      .pj-snail-away img { width: 30px; max-height: 32px; }
    }
    @media (max-width: 600px) {
      .pj-diary-grid { gap: 3px; }
      .pj-sticker { border-radius: 6px; padding: 2px; }
      .pj-sticker-label { display: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      .pj-bob, .pj-swim, .pj-gasp, .pj-sway, .pj-tired, .pj-light-rays { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('pj-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'step1';
    const tm = EDKit.timers();

    const loaded = loadJar();
    let jar = loaded.jar;
    const grewTo = loaded.grewTo;

    if (window.EDVoice) {
      EDVoice.warm([
        'pj-s1-air', 'pj-s1-green', 'pj-s1-food', 'pj-s1-sun', 'pj-s1-water',
        'pj-fact-1', 'pj-fact-2', 'pj-fact-3', 'pj-fact-4', 'pj-fact-5',
        'pj-fish-arrived', 'num-1', 'num-2', 'num-3',
      ], lang);
    }

    root.innerHTML = `
      <div class="pj-stage" id="pj-stage" data-day="0">
        <div class="pj-backdrop" aria-hidden="true">
          <img src="${ART.bg}" alt="">
          <img class="pj-backdrop-closed" src="${ART.bgClosed}" alt="">
        </div>

        <div class="pj-wide-sill" id="pj-wide-sill" aria-hidden="true"></div>

        <div class="pj-world" id="pj-world">
          <img class="pj-bg" src="${ART.bg}" alt="" draggable="false">
          <img class="pj-curtain-open" src="${ART.curtainOpen}" alt="" draggable="false">
          <img class="pj-bg pj-bg--closed" src="${ART.bgClosed}" alt="" draggable="false">
          <div class="pj-sunbeam-wash" aria-hidden="true"></div>
          <div class="pj-day-tint" aria-hidden="true"></div>
          <button type="button" class="pj-curtain-hit" id="pj-curtain-hit" aria-label="${t.curtainAria}"></button>

          <div class="pj-jar" id="pj-jar">
            <div class="pj-growth-glow" id="pj-growth-glow"></div>
            <div class="pj-jar-layer pj-jar-inhabitants" id="pj-inhabitants"></div>
            <div class="pj-jar-layer pj-jar-actors" id="pj-actors"></div>
            <div class="pj-water-tint" id="pj-water-tint"></div>
            <div class="pj-light-rays" aria-hidden="true"></div>
            <img class="pj-green-film" id="pj-green-film" src="${ART.greenFilm}" alt="" draggable="false">
            <div class="pj-jar-layer pj-jar-fx" id="pj-fx"></div>
          </div>
        </div>

        <div class="pj-phone-sill" aria-hidden="true"></div>

        <div class="pj-cycle-strip" id="pj-cycle-strip" hidden></div>
        <div class="pj-guess-cards" id="pj-guess-cards" hidden></div>

        <div class="pj-tray-dock" id="pj-tray-dock">
          <div class="pj-tray-shadow" aria-hidden="true"></div>
          <img class="pj-tray-img" src="${ART.tray}" alt="" draggable="false">
          <div class="pj-tray-items" id="pj-tray-items"></div>
        </div>

        <button type="button" class="pj-diary-btn" id="pj-diary-btn" aria-label="${t.diaryLabel}">
          <img src="${ART.diaryClosed}" alt="" draggable="false">
          <span class="pj-diary-badge" id="pj-diary-badge">0/12</span>
        </button>

        <div class="pj-moment-banner" id="pj-moment-banner" dir="${dir}" hidden></div>

        <div class="pj-hud-top" dir="${dir}">
          <div class="pj-hud-left">
            <button type="button" class="pj-say-btn" id="pj-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="pj-dots-pill" id="pj-dots-pill"></div>
          </div>
          <div class="pj-hud-right">
            <button type="button" class="pj-info-btn" id="pj-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="pj-parent-note" id="pj-parent-note" hidden>
              <h2 id="pj-ask"></h2>
              <p>${t.tip}</p>
              <div class="pj-parent-status" id="pj-parent-status"></div>
              <button type="button" class="pj-reset-jar-btn" id="pj-reset-jar">${t.resetJar}</button>
            </div>
          </div>
        </div>

        <div class="pj-diary-modal" id="pj-diary-modal" dir="${dir}" hidden>
          <div class="pj-diary-bar">
            <h2>${t.diaryTitle}</h2>
            <button type="button" class="pj-diary-close" id="pj-diary-close" aria-label="${t.diaryClose}">✕</button>
          </div>
          <div class="pj-diary-book">
            <img src="${ART.diaryOpen}" alt="" draggable="false">
            <div class="pj-diary-grid pj-diary-left" id="pj-diary-left"></div>
            <div class="pj-diary-grid pj-diary-right" id="pj-diary-right"></div>
          </div>
        </div>

        <div class="pj-end-overlay" id="pj-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#pj-stage');
    const wideSillEl = root.querySelector('#pj-wide-sill');
    const worldEl = root.querySelector('#pj-world');
    const jarEl = root.querySelector('#pj-jar');
    const inhabitantsEl = root.querySelector('#pj-inhabitants');
    const actorsEl = root.querySelector('#pj-actors');
    const waterTintEl = root.querySelector('#pj-water-tint');
    const greenFilmEl = root.querySelector('#pj-green-film');
    const growthGlowEl = root.querySelector('#pj-growth-glow');
    const fxEl = root.querySelector('#pj-fx');
    const curtainHitEl = root.querySelector('#pj-curtain-hit');
    const cycleStripEl = root.querySelector('#pj-cycle-strip');
    const guessCardsEl = root.querySelector('#pj-guess-cards');
    const trayDockEl = root.querySelector('#pj-tray-dock');
    const trayItemsEl = root.querySelector('#pj-tray-items');
    const diaryBtn = root.querySelector('#pj-diary-btn');
    const diaryBadge = root.querySelector('#pj-diary-badge');
    const diaryModal = root.querySelector('#pj-diary-modal');
    const diaryClose = root.querySelector('#pj-diary-close');
    const diaryLeft = root.querySelector('#pj-diary-left');
    const diaryRight = root.querySelector('#pj-diary-right');
    const momentBanner = root.querySelector('#pj-moment-banner');
    const sayBtn = root.querySelector('#pj-say');
    const dotsPill = root.querySelector('#pj-dots-pill');
    const infoBtn = root.querySelector('#pj-info-btn');
    const parentNote = root.querySelector('#pj-parent-note');
    const askEl = root.querySelector('#pj-ask');
    const parentStatusEl = root.querySelector('#pj-parent-status');
    const resetJarBtn = root.querySelector('#pj-reset-jar');
    const endOverlay = root.querySelector('#pj-end');

    const WORLD_AR = 2560 / 1429;
    let rounds = [];
    let roundIdx = 0;
    let round = null;
    let busy = false;
    let solved = false;
    let foodFlakesFed = 0;
    let orderFilled = 0;
    let step4Phase = 'guess'; // 'guess' | 'watch' | 'fix'
    let currentVoiceKey = '';
    let isPortrait = false;
    let growthMomentActive = false;
    let flyInterval = null;
    let ambientBubbleInterval = null;
    let resetArmed = false;

    /* ---- Responsive Pixel-Accurate Layout across all 6 viewports ---- */
    function applyLayout() {
      const r = stageEl.getBoundingClientRect();
      const sw = Math.max(240, r.width);
      const sh = Math.max(240, r.height);
      const ar = sw / sh;
      isPortrait = ar < 0.95;
      stageEl.classList.toggle('is-portrait', isPortrait);

      let ww, wh, wl, wt;
      let wideFeather = false;

      if (isPortrait) {
        wh = Math.min(sh * 0.85, sw * 3.3 / WORLD_AR);
        ww = wh * WORLD_AR;
        wl = (sw - ww) / 2;
        wt = -wh * 0.03;
      } else if (ar <= WORLD_AR) {
        wh = sh;
        ww = Math.max(sw * 1.13, wh * WORLD_AR);
        /* Shift jar left so generous sunlit oak sill opens on the right for the tray */
        const idealJarCenter = sw * 0.365;
        wl = idealJarCenter - ww * 0.5;
        wl = Math.min(0, Math.max(sw - ww, wl));
        wt = 0;
      } else {
        /* Wide / short viewport (1460x640, 844x390, 800x310): keep whole jar & sill uncropped! */
        wh = Math.min(sh * 1.07, sw / WORLD_AR);
        ww = wh * WORLD_AR;
        wt = -(wh - sh) * 0.45;
        const targetJarX = sw * 0.34;
        wl = Math.max(0, Math.min(sw - ww, targetJarX - ww * 0.5));
        if (ww < sw - 2) {
          /* Center-left world with feathered backdrop wings */
          wl = Math.max(0, (sw - ww) * 0.22);
          wideFeather = true;
        }
      }

      stageEl.classList.toggle('is-wide-feather', wideFeather);
      worldEl.style.left = `${wl.toFixed(1)}px`;
      worldEl.style.top = `${wt.toFixed(1)}px`;
      worldEl.style.width = `${ww.toFixed(1)}px`;
      worldEl.style.height = `${wh.toFixed(1)}px`;

      const sillTopY = wt + wh * 0.745;
      if (wideSillEl) {
        wideSillEl.style.height = `${Math.max(40, sh - sillTopY).toFixed(1)}px`;
      }

      const jarLeft = wl + ww * 0.392;
      const jarRight = wl + ww * 0.608;
      const sillBaseY = wt + wh * 0.862;
      const itemCount = trayItemsEl.children.length || 3;

      if (isPortrait) {
        const trayW = Math.min(sw * 0.94, 420);
        trayDockEl.style.left = `${((sw - trayW) / 2).toFixed(1)}px`;
        trayDockEl.style.right = 'auto';
        trayDockEl.style.width = `${trayW.toFixed(1)}px`;
        trayDockEl.style.bottom = `${Math.max(12, sh * 0.035).toFixed(1)}px`;
        const itemSz = itemCount >= 4 ? Math.max(64, Math.min(78, trayW * 0.20)) : Math.max(68, Math.min(88, trayW * 0.24));
        stageEl.style.setProperty('--pj-item-h', `${itemSz.toFixed(0)}px`);
        stageEl.style.setProperty('--pj-item-w', `${(itemSz + 6).toFixed(0)}px`);

        /* Step 3 strip on phone: top center below HUD */
        cycleStripEl.style.left = '50%';
        cycleStripEl.style.top = `${Math.max(68, sh * 0.088).toFixed(1)}px`;
        cycleStripEl.style.transform = 'translateX(-50%)';

        /* Step 4 guess cards on phone: spacious horizontal row on the bottom wooden sill */
        guessCardsEl.style.left = '10px';
        guessCardsEl.style.right = '10px';
        guessCardsEl.style.top = 'auto';
        guessCardsEl.style.bottom = `${Math.max(18, sh * 0.045).toFixed(1)}px`;
        guessCardsEl.style.width = 'auto';
        guessCardsEl.style.flexDirection = 'row';
        guessCardsEl.querySelectorAll('.pj-guess-card').forEach((c) => {
          c.style.width = `${Math.floor((sw - 40) / 3)}px`;
          c.style.height = `${Math.max(84, Math.min(108, sh * 0.13))}px`;
        });
      } else {
        const availRight = sw - jarRight - 14;
        const minW = itemCount >= 4 ? Math.min(availRight - 6, 268) : 220;
        const maxTrayW = Math.min(availRight - 6, ww * 0.42, sh * (itemCount >= 4 ? 0.92 : 0.76));
        const trayW = Math.max(minW, maxTrayW);
        const trayLeft = Math.min(sw - trayW - 10, Math.max(jarRight + 10, sw - trayW - Math.max(14, sw * 0.022)));
        const trayBottom = Math.max(8, Math.min(sh * 0.19, sh - sillBaseY));

        trayDockEl.style.left = `${trayLeft.toFixed(1)}px`;
        trayDockEl.style.right = 'auto';
        trayDockEl.style.width = `${trayW.toFixed(1)}px`;
        trayDockEl.style.bottom = `${trayBottom.toFixed(1)}px`;

        const scaleH = sh < 380 ? 0.19 : 0.24;
        const rawItem = trayW * (itemCount >= 4 ? scaleH * 0.84 : scaleH);
        const itemSz = Math.max(sh < 340 ? 44 : 52, Math.min(sh * 0.18, rawItem, 96));
        stageEl.style.setProperty('--pj-item-h', `${itemSz.toFixed(0)}px`);
        stageEl.style.setProperty('--pj-item-w', `${(itemSz + 6).toFixed(0)}px`);

        /* Step 3 strip on landscape: left of jar, below HUD */
        const stripTop = sh < 340 ? 54 : Math.max(66, sh * 0.13);
        const leftSpace = Math.max(10, jarLeft - 14);
        cycleStripEl.style.left = `${Math.max(8, Math.min(jarLeft * 0.08, 22)).toFixed(1)}px`;
        cycleStripEl.style.top = `${stripTop.toFixed(1)}px`;
        cycleStripEl.style.transform = 'none';
        if (leftSpace < (sh < 340 ? 185 : 230)) {
          cycleStripEl.style.left = `${Math.max(8, trayLeft).toFixed(1)}px`;
          cycleStripEl.style.top = `${stripTop.toFixed(1)}px`;
        }

        /* Step 4 guess cards on landscape: clean vertical stack fitting 100% inside stage height */
        const cardZoneW = Math.max(180, Math.min(availRight - 10, 320));
        const cardLeft = Math.min(sw - cardZoneW - 12, jarRight + 14);
        const cardGap = sh < 340 ? 6 : 10;
        const cardTop = sh < 340 ? 54 : Math.max(62, sh * 0.15);
        const availH = sh - cardTop - (sh < 340 ? 10 : 18);
        const cardH = Math.max(48, Math.min(96, Math.floor((availH - cardGap * 2) / 3)));

        guessCardsEl.style.left = `${cardLeft.toFixed(1)}px`;
        guessCardsEl.style.right = 'auto';
        guessCardsEl.style.top = `${cardTop.toFixed(1)}px`;
        guessCardsEl.style.bottom = 'auto';
        guessCardsEl.style.width = `${cardZoneW.toFixed(1)}px`;
        guessCardsEl.style.flexDirection = 'column';
        guessCardsEl.querySelectorAll('.pj-guess-card').forEach((c) => {
          c.style.width = `${Math.min(cardZoneW, 248)}px`;
          c.style.height = `${cardH}px`;
        });
      }
    }

    /* ---- Effects Helpers ---- */
    function spawnBubbles(count, originX = 30, originY = 72) {
      for (let i = 0; i < count; i++) {
        tm.later(() => {
          const b = document.createElement('span');
          b.className = 'pj-bubble';
          const sz = 6 + Math.random() * 6;
          b.style.width = `${sz.toFixed(1)}px`;
          b.style.height = `${sz.toFixed(1)}px`;
          b.style.left = `${(originX + (Math.random() - 0.5) * 28).toFixed(1)}%`;
          b.style.top = `${(originY + (Math.random() - 0.5) * 14).toFixed(1)}%`;
          fxEl.appendChild(b);
          tm.later(() => b.remove(), 2450);
        }, i * 110);
      }
    }

    function spawnRipple(xPct = 50, yPct = 36.5, wPct = 46) {
      const r = document.createElement('span');
      r.className = 'pj-ripple';
      r.style.left = `${xPct}%`;
      r.style.top = `${yPct}%`;
      r.style.width = `${wPct}%`;
      r.style.height = '5.5%';
      fxEl.appendChild(r);
      tm.later(() => r.remove(), 1000);
    }

    function spawnSparkles(pts) {
      const list = pts || [[26, 38], [52, 34], [74, 44], [38, 60], [66, 58]];
      list.forEach(([x, y], i) => {
        tm.later(() => {
          const s = document.createElement('span');
          s.className = 'pj-spark';
          s.style.left = `${x}%`;
          s.style.top = `${y}%`;
          fxEl.appendChild(s);
          tm.later(() => s.remove(), 1150);
        }, i * 90);
      });
    }

    function spawnRainStream() {
      for (let i = 0; i < 16; i++) {
        tm.later(() => {
          const d = document.createElement('span');
          d.className = 'pj-rain-drop';
          d.style.left = `${(38 + Math.random() * 24).toFixed(1)}%`;
          d.style.top = '18%';
          fxEl.appendChild(d);
          tm.later(() => d.remove(), 600);
        }, i * 55);
      }
    }

    /* ---- Spoken Voice Helper ---- */
    function speak(keyOrList) {
      currentVoiceKey = Array.isArray(keyOrList) ? keyOrList.at(-1) : keyOrList;
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice) return Promise.resolve(true);
      return EDVoice.say(keyOrList, lang).then((heard) => {
        if (!heard) sayBtn.classList.add('nudge');
        return heard;
      });
    }

    /* ---- Diary & Parent Menu Status ---- */
    function syncDiaryAndStatus() {
      diaryBadge.textContent = `${jar.diary.length}/12`;
      const stName = t.stageNames[jar.frogStage] || t.stageNames[0];
      parentStatusEl.textContent = t.jarStatus(stName, jar.diary.length);
      if (!diaryModal.hidden) renderDiary();
    }

    function renderDiary() {
      const mk = (f) => {
        const found = jar.diary.includes(f.id);
        return `
          <button type="button" class="pj-sticker ${found ? 'is-found' : 'is-locked'}" data-fact-id="${f.id}" ${found ? '' : 'disabled'}>
            <div class="pj-sticker-art">
              ${f.art.map((src) => `<img src="${src}" alt="" draggable="false">`).join('')}
            </div>
            <div class="pj-sticker-label" dir="${dir}">${found ? (lang === 'he' ? f.he : f.en) : t.notFound}</div>
          </button>
        `;
      };
      diaryLeft.innerHTML = DIARY_FACTS.slice(0, 6).map(mk).join('');
      diaryRight.innerHTML = DIARY_FACTS.slice(6, 12).map(mk).join('');
      diaryModal.querySelectorAll('.pj-sticker.is-found').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.factId);
          const f = DIARY_FACTS.find((x) => x.id === id);
          if (!f) return;
          sfxBubble();
          EDKit.yes(btn);
          speak(f.key);
        });
      });
    }

    /* ---- Render Persistent Jar Inhabitants (capped: 2 fish, 1 snail, 2 plants, frog stage) ---- */
    function renderInhabitants(opts = {}) {
      const { hidePlants = false, hideFish = false, hideSnail = false, hideFrog = false, hideStone = false } = opts;
      const parts = [];

      if (!hidePlants && jar.plants >= 1) {
        parts.push(`<div class="pj-shadow" style="left:12%;bottom:10%;width:34%;height:4.2%;z-index:1"></div>`);
        parts.push(`<img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:9%;bottom:10.5%;width:40%;z-index:2;filter:drop-shadow(0 4px 5px rgba(24,28,12,0.38))" alt="" draggable="false">`);
      }
      if (!hidePlants && jar.plants >= 2) {
        /* Second plant has distinct flip, scale & tilt (Section 8 #7) */
        parts.push(`<div class="pj-shadow" style="right:10%;bottom:10%;width:28%;height:3.8%;z-index:1"></div>`);
        parts.push(`<img class="pj-piece" src="${ART.plantHealthy}" style="right:8%;bottom:10.8%;width:33%;z-index:2;transform:scaleX(-1) rotate(5deg);filter:drop-shadow(0 4px 5px rgba(24,28,12,0.36))" alt="" draggable="false">`);
      }

      if (!hideStone && jar.hasStone) {
        parts.push(`<div class="pj-shadow" style="right:11%;bottom:9.6%;width:34%;height:4.6%;z-index:1"></div>`);
        parts.push(`<img class="pj-piece" src="${ART.stoneLarge}" style="right:9%;bottom:10%;width:35%;z-index:2;filter:drop-shadow(0 4px 5px rgba(26,20,12,0.4))" alt="" draggable="false">`);
      }

      if (!hideSnail && jar.snail >= 1) {
        parts.push(`<div class="pj-shadow" style="right:14%;bottom:10.5%;width:20%;height:3.4%;z-index:2"></div>`);
        parts.push(`<img class="pj-piece" src="${ART.snailCrawling}" style="right:13%;bottom:11%;width:21%;z-index:3;transform:scaleX(-1);filter:drop-shadow(0 3px 4px rgba(24,18,8,0.4))" alt="" draggable="false">`);
      }

      if (!hideFish && jar.fish >= 1) {
        parts.push(`<img class="pj-piece pj-swim" src="${ART.fishSwimming}" style="left:46%;top:57%;width:34%;z-index:3;filter:drop-shadow(0 9px 7px rgba(20,30,22,0.26))" alt="" draggable="false">`);
      }
      if (!hideFish && jar.fish >= 2) {
        /* Second fish uses flipped orientation and smaller scale (Section 8 #7) */
        parts.push(`<img class="pj-piece pj-bob" src="${ART.fishHappy}" style="left:16%;top:49%;width:29%;z-index:3;transform:scaleX(-1) rotate(-4deg);filter:drop-shadow(0 9px 7px rgba(20,30,22,0.24))" alt="" draggable="false">`);
      }

      if (!hideFrog && jar.frogStage >= 1) {
        if (jar.frogStage === 1) {
          parts.push(`<img class="pj-piece pj-bob" src="${ART.frogEggs}" style="left:17%;top:32.5%;width:24%;z-index:4;filter:drop-shadow(0 4px 4px rgba(18,32,20,0.35))" alt="" draggable="false">`);
        } else if (jar.frogStage === 2) {
          parts.push(`<img class="pj-piece pj-swim" src="${ART.tadpole}" style="left:28%;top:64%;width:28%;z-index:4;filter:drop-shadow(0 6px 6px rgba(18,32,18,0.28))" alt="" draggable="false">`);
        } else if (jar.frogStage === 3) {
          parts.push(`<img class="pj-piece pj-swim" src="${ART.tadpoleLegs}" style="left:28%;top:60%;width:32%;z-index:4;filter:drop-shadow(0 6px 6px rgba(18,32,18,0.3))" alt="" draggable="false">`);
        } else if (jar.frogStage === 4) {
          parts.push(`<img class="pj-piece pj-bob" src="${ART.frogSmall}" style="left:55%;top:52%;width:30%;z-index:4;filter:drop-shadow(0 6px 6px rgba(18,32,18,0.3))" alt="" draggable="false">`);
        } else if (jar.frogStage === 5) {
          parts.push(`<img class="pj-piece" src="${ART.lilyPad}" style="left:23%;top:32%;width:54%;z-index:4;filter:drop-shadow(0 4px 5px rgba(18,36,24,0.38))" alt="" draggable="false">`);
          parts.push(`<img class="pj-piece pj-bob" src="${ART.frogSitting}" style="left:32%;top:12.5%;width:36%;z-index:5;filter:drop-shadow(0 5px 5px rgba(18,34,14,0.38))" alt="" draggable="false">`);
        }
      }

      inhabitantsEl.innerHTML = parts.join('');
    }

    function stopFlyAnim() {
      if (flyInterval) { clearInterval(flyInterval); flyInterval = null; }
    }

    function startFlyAnim(imgEl) {
      stopFlyAnim();
      let flip = false;
      flyInterval = setInterval(() => {
        if (!imgEl || !imgEl.isConnected) { stopFlyAnim(); return; }
        flip = !flip;
        imgEl.src = flip ? ART.fly2 : ART.fly1;
      }, 150);
    }

    /* ---- Render Tray Items & Wire EDKit.drag (Tap + Drag) ---- */
    function renderTray(itemIds, onChoose) {
      trayDockEl.hidden = false;
      trayItemsEl.innerHTML = itemIds.map((id) => {
        const m = ITEM_META[id];
        const label = lang === 'he' ? m.he : m.en;
        let inner = `<img src="${m.img}" alt="" draggable="false">`;
        if (m.isCurtain) {
          inner = `<div class="pj-tray-curtain-icon"><img src="${ART.curtainOpen}" alt="" draggable="false"></div>`;
        } else if (m.isGreenPatch) {
          inner = `<div class="pj-tray-green-icon"><img src="${ART.greenFilm}" alt="" draggable="false"></div>`;
        } else if (m.isAllGood) {
          inner = `<div class="pj-allgood-card"><img src="${ART.frogHappy}" alt="" draggable="false"><span class="pj-allgood-check">✓</span></div>`;
        }
        return `<button type="button" class="pj-tray-btn" data-item="${id}" aria-label="${label}">${inner}</button>`;
      }).join('');

      trayItemsEl.querySelectorAll('.pj-tray-btn').forEach((btn) => {
        const itemId = btn.dataset.item;
        EDKit.drag(btn, {
          onTap: () => {
            if (busy || solved || growthMomentActive) return;
            sfxPick();
            flyItemToJar(btn, itemId, () => onChoose(itemId, btn));
          },
          onDrop: (under) => {
            if (busy || solved || growthMomentActive) return;
            const droppedInJar = isDropOnTarget(under, itemId);
            if (droppedInJar) {
              onChoose(itemId, btn);
            } else {
              sfxGentleOops();
              EDKit.nope(btn);
            }
          },
        });
      });
      applyLayout();
    }

    function isDropOnTarget(under, itemId) {
      if (!under) return false;
      if (under.closest('#pj-jar, .pj-world, #pj-cycle-strip')) return true;
      if (itemId === 'curtain' && under.closest('#pj-curtain-hit')) return true;
      /* If released above the tray area on the jar side, accept generously for little fingers */
      if (!under.closest('#pj-tray-dock, .pj-hud-top, #pj-diary-btn')) return true;
      return false;
    }

    const flyingItems = new Map();
    function clearFlights() {
      flyingItems.forEach((frame, ghost) => {
        cancelAnimationFrame(frame);
        ghost.remove();
      });
      flyingItems.clear();
    }

    function flyItemToJar(btn, itemId, done) {
      if (itemId === 'allGood') { done(); return; }
      const br = btn.getBoundingClientRect();
      const jr = jarEl.getBoundingClientRect();
      const ghost = btn.cloneNode(true);
      ghost.classList.add('pj-fly-ghost');
      ghost.style.left = `${br.left}px`;
      ghost.style.top = `${br.top}px`;
      ghost.style.width = `${br.width}px`;
      ghost.style.height = `${br.height}px`;
      document.body.appendChild(ghost);
      const tx = jr.left + jr.width * 0.5 - br.width * 0.5;
      const ty = itemId === 'curtain' ? jr.top - br.height * 0.45 : jr.top + jr.height * 0.35 - br.height * 0.5;
      const frame = requestAnimationFrame(() => {
        ghost.style.left = `${tx}px`;
        ghost.style.top = `${ty}px`;
        ghost.style.transform = 'scale(0.9)';
        ghost.style.opacity = '0.25';
      });
      flyingItems.set(ghost, frame);
      tm.later(() => {
        cancelAnimationFrame(frame);
        flyingItems.delete(ghost);
        ghost.remove();
        done();
      }, 390);
    }

    /* ---- Build Step 4 Guess Card Markup (Zero Text, Real Art Only) ---- */
    function guessCardInner(kind) {
      if (kind === 'gasping') {
        return `<img src="${ART.fishGasping}" alt="" draggable="false"><img src="${ART.fishGasping}" style="transform:scaleX(-1) scale(0.86)" alt="" draggable="false">`;
      }
      if (kind === 'green') {
        return `
          <div class="pj-mini-jar pj-mini-jar--green"><img src="${ART.greenFilm}" alt="" draggable="false"></div>
          <div class="pj-snail-away"><span class="pj-away-trail">···→</span><img src="${ART.snailCrawling}" alt="" draggable="false"></div>
        `;
      }
      if (kind === 'cloudy') {
        return `
          <div class="pj-mini-jar pj-mini-jar--cloudy"></div>
          <img src="${ART.foodPotTipped}" alt="" draggable="false">
        `;
      }
      if (kind === 'droopGasp') {
        return `<img src="${ART.plantDrooping}" alt="" draggable="false"><img src="${ART.fishGasping}" alt="" draggable="false">`;
      }
      if (kind === 'tiredFrog') {
        return `
          <div class="pj-mini-jar pj-mini-jar--water">
            <span class="pj-mini-ripple"></span>
            <img src="${ART.frogSmall}" alt="" draggable="false">
          </div>
          <img src="${ART.frogSmall}" style="transform:scaleX(-1) rotate(-6deg)" alt="" draggable="false">
        `;
      }
      return `<img src="${ART.fishHappy}" alt="" draggable="false"><img src="${ART.frogHappy}" alt="" draggable="false">`;
    }

    /* ---- Update HUD Dots & Parent Text ---- */
    function updateHud(doneCount, askKey) {
      dotsPill.innerHTML = EDKit.dots(rounds.length, doneCount);
      askEl.textContent = t.ask[askKey] || '';
      syncDiaryAndStatus();
    }

    /* ---- Reset Visual Scene Flags between rounds ---- */
    function clearRoundScene() {
      stopFlyAnim();
      actorsEl.innerHTML = '';
      fxEl.innerHTML = '';
      waterTintEl.classList.remove('is-murky', 'is-low');
      greenFilmEl.classList.remove('is-on');
      growthGlowEl.classList.remove('is-on');
      stageEl.classList.remove('is-curtain-closed', 'can-open-curtain', 'is-sun-bloom');
      cycleStripEl.hidden = true;
      guessCardsEl.hidden = true;
      trayDockEl.hidden = false;
    }

    /* ---- Advance to Next Round or End Screen ---- */
    function finishRound(delayMs = 2100) {
      solved = true;
      busy = true;
      updateHud(roundIdx + 1, round.askKey);

      tm.later(() => {
        if (roundIdx + 1 < rounds.length) {
          startRound(roundIdx + 1);
        } else {
          stageEl.setAttribute('data-day', 'dusk');
          spawnSparkles([[22, 34], [50, 28], [76, 36], [34, 54], [64, 52]]);

          /* First time finishing Step 1: gift frog eggs on a leaf! */
          if (mode === 'step1' && !jar.step1Done) {
            jar.step1Done = true;
            if (jar.frogStage < 1) jar.frogStage = 1;
            unlockFact(jar, 8);
            saveJar(jar);
            renderInhabitants();
            syncDiaryAndStatus();
            growthGlowEl.classList.add('is-on');
            spawnRipple(30, 36, 40);
            spawnSparkles([[28, 34], [46, 36], [24, 42]]);
            sfxGrowth();
            momentBanner.textContent = t.eggsGiftBanner;
            momentBanner.hidden = false;
            speak('pj-eggs-gift');
            tm.later(() => {
              momentBanner.hidden = true;
              growthGlowEl.classList.remove('is-on');
              showEndScreen(t.doneEggs);
            }, 2600);
          } else {
            showEndScreen(t.done);
          }
        }
      }, delayMs);
    }

    function showEndScreen(line) {
      endOverlay.hidden = false;
      EDKit.end(endOverlay, ctx, lang, line);
      if (SETS[SETS.length - 1].mode === mode) {
        const againBtn = endOverlay.querySelector('[data-again]');
        if (againBtn) againBtn.textContent = t.playAgain;
      }
    }

    /* ==================== STEP 1: WHAT'S MISSING? ==================== */
    function setupStep1Round(rd) {
      foodFlakesFed = 0;
      const hadFish = jar.fish > 0;
      if (rd.needsFish && jar.fish < 1) {
        jar.fish = 1;
        saveJar(jar);
      }

      if (rd.id === 'air') {
        renderInhabitants({ hideFish: true, hidePlants: true });
        actorsEl.innerHTML = `
          <img class="pj-piece pj-gasp" id="pj-main-fish" src="${ART.fishGasping}" style="left:32%;top:35.5%;width:38%;z-index:5;filter:drop-shadow(0 10px 8px rgba(20,30,22,0.28))" alt="" draggable="false">
        `;
        spawnRipple(50, 36, 44);
      } else if (rd.id === 'green') {
        renderInhabitants({ hideSnail: true });
        greenFilmEl.classList.add('is-on');
      } else if (rd.id === 'food') {
        renderInhabitants({ hideFish: true });
        actorsEl.innerHTML = `
          <img class="pj-piece pj-gasp" id="pj-main-fish" src="${ART.fishHungry}" style="left:31%;top:39%;width:39%;z-index:5;filter:drop-shadow(0 10px 8px rgba(20,30,22,0.28))" alt="" draggable="false">
        `;
      } else if (rd.id === 'sun') {
        renderInhabitants({ hidePlants: true });
        stageEl.classList.add('is-curtain-closed', 'can-open-curtain');
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:14%;bottom:10%;width:38%;height:4.5%;z-index:1"></div>
          <img class="pj-piece" id="pj-main-plant" src="${ART.plantDrooping}" style="left:11%;bottom:10.5%;width:48%;z-index:3" alt="" draggable="false">
        `;
      } else if (rd.id === 'water') {
        renderInhabitants({ hideFish: true });
        waterTintEl.classList.add('is-murky', 'is-low');
        actorsEl.innerHTML = `
          <img class="pj-piece pj-bob" id="pj-main-fish" src="${ART.fishSleeping}" style="left:34%;top:57%;width:36%;z-index:5;filter:drop-shadow(0 8px 6px rgba(20,30,22,0.28))" alt="" draggable="false">
        `;
      }

      renderTray(rd.tray, (picked, btn) => handleStep1Pick(rd, picked, btn));

      if (rd.needsFish && !hadFish) {
        speak(['pj-fish-arrived', rd.askKey]);
      } else {
        speak(rd.askKey);
      }
    }

    function handleStep1Pick(rd, picked, btn) {
      if (busy || solved) return;
      if (picked !== rd.right) {
        sfxGentleOops();
        EDKit.nope(btn);
        const mainFish = actorsEl.querySelector('#pj-main-fish');
        if (mainFish) {
          mainFish.classList.remove('pj-turn-away');
          void mainFish.offsetWidth;
          mainFish.classList.add('pj-turn-away');
        }
        speak(rd.wrongKey);
        return;
      }

      /* Fish food counting: 1... 2... 3 flakes! */
      if (rd.isCountFood) {
        busy = true;
        foodFlakesFed += 1;
        sfxSplash();
        spawnRipple(48, 36.5, 42);
        const pot = document.createElement('img');
        pot.className = 'pj-piece pj-pop-in';
        pot.src = ART.foodPotTipped;
        pot.style.cssText = 'left:34%;top:6%;width:34%;z-index:9';
        fxEl.appendChild(pot);

        const flake = document.createElement('img');
        flake.className = 'pj-piece';
        flake.src = ART.foodFlake;
        flake.style.cssText = 'left:46%;top:28%;width:18%;z-index:9';
        fxEl.appendChild(flake);
        requestAnimationFrame(() => {
          flake.style.top = '44%';
        });

        const pop = document.createElement('div');
        pop.className = 'pj-count-pop';
        pop.textContent = String(foodFlakesFed);
        fxEl.appendChild(pop);

        speak(`num-${foodFlakesFed}`);

        tm.later(() => {
          pot.remove();
          flake.remove();
          pop.remove();
          const fish = actorsEl.querySelector('#pj-main-fish');
          if (fish) {
            fish.classList.remove('pj-happy-loop');
            void fish.offsetWidth;
            fish.classList.add('pj-happy-loop');
          }
          if (foodFlakesFed < 3) {
            busy = false;
          } else {
            if (fish) {
              fish.src = ART.fishHappy;
              fish.classList.remove('pj-gasp');
              fish.classList.add('pj-bob');
              fish.style.top = '50%';
            }
            EDKit.yes(btn);
            sfxCelebrate();
            spawnBubbles(6, 50, 56);
            spawnSparkles();
            unlockFact(jar, rd.factId);
            saveJar(jar);
            tm.later(() => speak(rd.factKey), 360);
            finishRound(2350);
          }
        }, 720);
        return;
      }

      busy = true;
      EDKit.yes(btn);
      unlockFact(jar, rd.factId);

      if (rd.id === 'air') {
        if (jar.plants < 2) jar.plants += 1;
        saveJar(jar);
        sfxSplash();
        spawnRipple(32, 36.5, 48);
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:16%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
          <img class="pj-piece pj-pop-in pj-sway" src="${ART.plantHealthy}" style="left:12%;bottom:10.5%;width:43%;z-index:3;filter:drop-shadow(0 4px 5px rgba(24,28,12,0.4))" alt="" draggable="false">
          <img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:45%;top:50%;width:40%;z-index:4;filter:drop-shadow(0 10px 8px rgba(20,30,22,0.28))" alt="" draggable="false">
        `;
        spawnBubbles(10, 30, 68);
        spawnSparkles();
        sfxCelebrate();
        speak(rd.factKey);
        finishRound(2350);
      } else if (rd.id === 'green') {
        jar.snail = 1;
        saveJar(jar);
        sfxSplash();
        spawnRipple(56, 36.5, 44);
        actorsEl.innerHTML = `
          <img class="pj-piece pj-pop-in" id="pj-cleaning-snail" src="${ART.snailEating}" style="left:58%;top:54%;width:24%;z-index:6;filter:drop-shadow(0 4px 6px rgba(20,24,10,0.4))" alt="" draggable="false">
        `;
        tm.later(() => {
          const sn = actorsEl.querySelector('#pj-cleaning-snail');
          if (sn) sn.style.top = '40%';
          greenFilmEl.classList.remove('is-on');
          spawnSparkles();
          sfxCelebrate();
          speak(rd.factKey);
        }, 420);
        finishRound(2400);
      } else if (rd.id === 'sun') {
        if (jar.plants < 1) jar.plants = 1;
        saveJar(jar);
        sfxCurtain();
        stageEl.classList.remove('is-curtain-closed', 'can-open-curtain');
        stageEl.classList.add('is-sun-bloom');
        tm.later(() => {
          const pl = actorsEl.querySelector('#pj-main-plant');
          if (pl) {
            pl.src = ART.plantHealthy;
            pl.style.width = '43%';
            pl.classList.add('pj-sway');
          }
          spawnBubbles(8, 30, 66);
          spawnSparkles();
          sfxCelebrate();
          speak(rd.factKey);
        }, 620);
        finishRound(2650);
      } else if (rd.id === 'water') {
        saveJar(jar);
        sfxSplash();
        const can = document.createElement('img');
        can.className = 'pj-piece pj-pop-in';
        can.src = ART.rainPouring;
        can.style.cssText = 'left:34%;top:0%;width:44%;z-index:9';
        fxEl.appendChild(can);
        spawnRainStream();
        spawnRipple(48, 38, 52);
        tm.later(() => {
          waterTintEl.classList.remove('is-murky', 'is-low');
          const fish = actorsEl.querySelector('#pj-main-fish');
          if (fish) {
            fish.src = ART.fishHappy;
            fish.style.top = '48%';
            fish.classList.add('pj-happy-loop');
          }
          spawnBubbles(8, 48, 60);
          spawnSparkles();
          sfxCelebrate();
          speak(rd.factKey);
        }, 550);
        tm.later(() => can.remove(), 1400);
        finishRound(2500);
      }
    }

    /* ==================== STEP 2: WHO EATS WHAT? ==================== */
    function setupStep2Round(rd) {
      if (rd.kind === 'forward') {
        if (rd.creature === 'frog') {
          renderInhabitants({ hideFrog: true });
          actorsEl.innerHTML = `
            <img class="pj-piece" src="${ART.lilyPad}" style="left:22%;top:32%;width:56%;z-index:4;filter:drop-shadow(0 5px 5px rgba(18,36,24,0.4))" alt="" draggable="false">
            <img class="pj-piece pj-bob" id="pj-s2-actor" src="${ART.frogHungry}" style="left:31%;top:11.5%;width:39%;z-index:5;filter:drop-shadow(0 5px 5px rgba(18,34,14,0.4))" alt="" draggable="false">
          `;
        } else if (rd.creature === 'fish') {
          renderInhabitants({ hideFish: true });
          actorsEl.innerHTML = `
            <img class="pj-piece pj-gasp" id="pj-s2-actor" src="${ART.fishHungry}" style="left:31%;top:42%;width:39%;z-index:5;filter:drop-shadow(0 10px 8px rgba(20,30,22,0.28))" alt="" draggable="false">
          `;
        } else if (rd.creature === 'snail') {
          renderInhabitants({ hideSnail: true });
          greenFilmEl.classList.add('is-on');
          actorsEl.innerHTML = `
            <div class="pj-shadow" style="left:22%;bottom:10.5%;width:24%;height:3.6%;z-index:2"></div>
            <img class="pj-piece is-interactive" id="pj-s2-snail" src="${ART.snailCrawling}" style="left:20%;bottom:11%;width:27%;z-index:6;filter:drop-shadow(0 4px 5px rgba(24,18,8,0.42))" alt="${t.snailAria}" draggable="false">
          `;
          /* Allow dragging the snail directly onto the green glass too! */
          const snailEl = actorsEl.querySelector('#pj-s2-snail');
          if (snailEl) {
            EDKit.drag(snailEl, {
              onTap: () => handleStep2Pick(rd, 'greenFilm', trayItemsEl.querySelector('[data-item="greenFilm"]') || snailEl),
              onDrop: (under) => {
                if (under && under.closest('#pj-jar')) {
                  handleStep2Pick(rd, 'greenFilm', trayItemsEl.querySelector('[data-item="greenFilm"]') || snailEl);
                }
              },
            });
          }
        } else if (rd.creature === 'tadpole') {
          renderInhabitants({ hideFrog: true, hidePlants: true });
          actorsEl.innerHTML = `
            <img class="pj-piece pj-swim" id="pj-s2-actor" src="${ART.tadpole}" style="left:33%;top:54%;width:36%;z-index:5;filter:drop-shadow(0 8px 8px rgba(18,32,18,0.3))" alt="" draggable="false">
          `;
        }
      } else {
        /* Reverse round: food is shown in the jar, tray holds creatures */
        if (rd.foodInJar === 'flies') {
          renderInhabitants({ hideFrog: true });
          actorsEl.innerHTML = `
            <img class="pj-piece" src="${ART.lilyPad}" style="left:22%;top:32%;width:56%;z-index:4" alt="" draggable="false">
            <img class="pj-piece pj-bob" id="pj-s2-fly" src="${ART.fly1}" style="left:44%;top:10%;width:20%;z-index:6" alt="" draggable="false">
          `;
          startFlyAnim(actorsEl.querySelector('#pj-s2-fly'));
        } else if (rd.foodInJar === 'food') {
          renderInhabitants({ hideFish: true });
          actorsEl.innerHTML = `
            <img class="pj-piece pj-bob" src="${ART.foodFlake}" style="left:32%;top:40%;width:18%;z-index:6" alt="" draggable="false">
            <img class="pj-piece pj-bob" src="${ART.foodFlake}" style="left:54%;top:45%;width:16%;z-index:6;transform:scaleX(-1)" alt="" draggable="false">
          `;
        } else if (rd.foodInJar === 'greenFilm') {
          renderInhabitants({ hideSnail: true });
          greenFilmEl.classList.add('is-on');
        } else if (rd.foodInJar === 'plant') {
          renderInhabitants({ hidePlants: true, hideFrog: true });
          actorsEl.innerHTML = `
            <div class="pj-shadow" style="left:16%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
            <img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:12%;bottom:10.5%;width:43%;z-index:3" alt="" draggable="false">
          `;
        }
      }

      renderTray(rd.tray, (picked, btn) => handleStep2Pick(rd, picked, btn));
      speak(rd.askKey);
    }

    function handleStep2Pick(rd, picked, btn) {
      if (busy || solved) return;
      if (picked !== rd.right) {
        sfxGentleOops();
        EDKit.nope(btn);
        const actor = actorsEl.querySelector('#pj-s2-actor, #pj-s2-snail');
        if (actor) {
          actor.classList.remove('pj-turn-away');
          void actor.offsetWidth;
          actor.classList.add('pj-turn-away');
        }
        speak(rd.wrongKey);
        return;
      }

      busy = true;
      EDKit.yes(btn);
      unlockFact(jar, rd.factId);
      sfxSplash();

      const creature = rd.kind === 'forward' ? rd.creature : rd.right;
      if (creature === 'frog') {
        actorsEl.innerHTML = `
          <img class="pj-piece" src="${ART.lilyPad}" style="left:22%;top:32%;width:56%;z-index:4" alt="" draggable="false">
          <img class="pj-piece" id="pj-frog-win" src="${ART.frogCatching}" style="left:25%;top:11.5%;width:46%;z-index:6" alt="" draggable="false">
          <img class="pj-piece" id="pj-fly-caught" src="${ART.fly1}" style="left:66%;top:8%;width:16%;z-index:7;transform:scaleX(-1)" alt="" draggable="false">
        `;
        startFlyAnim(actorsEl.querySelector('#pj-fly-caught'));
        tm.later(() => {
          stopFlyAnim();
          const f = actorsEl.querySelector('#pj-fly-caught');
          if (f) f.remove();
          const fr = actorsEl.querySelector('#pj-frog-win');
          if (fr) { fr.src = ART.frogHappy; fr.style.left = '30%'; fr.style.width = '40%'; fr.classList.add('pj-bob'); }
          spawnSparkles([[32, 12], [68, 14]]);
        }, 680);
      } else if (creature === 'fish') {
        if (jar.fish < 2) jar.fish += 1;
        saveJar(jar);
        actorsEl.innerHTML = `
          <img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:32%;top:48%;width:40%;z-index:5" alt="" draggable="false">
        `;
        spawnBubbles(8, 48, 56);
        spawnSparkles();
      } else if (creature === 'snail') {
        jar.snail = 1;
        saveJar(jar);
        actorsEl.innerHTML = `
          <img class="pj-piece pj-pop-in" src="${ART.snailEating}" style="left:52%;top:44%;width:24%;z-index:6" alt="" draggable="false">
        `;
        tm.later(() => {
          greenFilmEl.classList.remove('is-on');
          spawnSparkles();
        }, 380);
      } else if (creature === 'tadpole') {
        if (jar.plants < 1) jar.plants = 1;
        saveJar(jar);
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:14%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
          <img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:10%;bottom:10.5%;width:43%;z-index:3" alt="" draggable="false">
          <img class="pj-piece pj-happy-loop" src="${ART.tadpole}" style="left:44%;top:56%;width:34%;z-index:5" alt="" draggable="false">
        `;
        spawnBubbles(7, 36, 62);
        spawnSparkles();
      }

      sfxCelebrate();
      speak(rd.factKey);
      finishRound(2400);
    }

    /* ==================== STEP 3: GROWING UP (SEPARATE FROM SAVED FROG) ==================== */
    function renderCycleStrip(rd) {
      cycleStripEl.hidden = false;
      if (rd.kind === 'next') {
        const slots = rd.shown.map((id) => `<div class="pj-cycle-slot is-filled"><img src="${ITEM_META[id].img}" alt="" draggable="false"></div>`);
        slots.push(`<div class="pj-cycle-slot is-next" id="pj-next-slot">${solved ? `<img src="${ITEM_META[rd.right].img}" alt="" draggable="false">` : '?'}</div>`);
        cycleStripEl.innerHTML = slots.join('<span class="pj-cycle-arrow">→</span>');
      } else if (rd.kind === 'order') {
        const slots = rd.sequence.map((id, i) => {
          const filled = i < orderFilled;
          const isNext = i === orderFilled;
          return `<div class="pj-cycle-slot ${filled ? 'is-filled' : ''} ${isNext ? 'is-next' : ''}">${filled ? `<img src="${ITEM_META[id].img}" alt="" draggable="false">` : (i + 1)}</div>`;
        });
        cycleStripEl.innerHTML = slots.join('<span class="pj-cycle-arrow">→</span>');
      } else {
        cycleStripEl.hidden = true;
      }
    }

    function renderStageInJar(stageId) {
      if (stageId === 'eggs') {
        return `<img class="pj-piece pj-bob" src="${ART.frogEggs}" style="left:32%;top:35%;width:34%;z-index:5" alt="" draggable="false">`;
      }
      if (stageId === 'tadpole') {
        return `<img class="pj-piece pj-swim" src="${ART.tadpole}" style="left:32%;top:52%;width:36%;z-index:5" alt="" draggable="false">`;
      }
      if (stageId === 'tadLegs') {
        return `<img class="pj-piece pj-swim" src="${ART.tadpoleLegs}" style="left:30%;top:48%;width:40%;z-index:5" alt="" draggable="false">`;
      }
      if (stageId === 'smallFrog') {
        return `<img class="pj-piece pj-bob" src="${ART.frogSmall}" style="left:32%;top:44%;width:36%;z-index:5" alt="" draggable="false">`;
      }
      return `
        <img class="pj-piece" src="${ART.lilyPad}" style="left:22%;top:32%;width:56%;z-index:4" alt="" draggable="false">
        <img class="pj-piece pj-bob" src="${ART.frogHappy}" style="left:31%;top:12%;width:38%;z-index:6" alt="" draggable="false">
      `;
    }

    function setupStep3Round(rd) {
      orderFilled = 0;
      renderInhabitants({ hideFrog: true, hideStone: rd.kind === 'tired' });

      if (rd.kind === 'next') {
        actorsEl.innerHTML = renderStageInJar(rd.current);
        renderCycleStrip(rd);
      } else if (rd.kind === 'order') {
        actorsEl.innerHTML = '';
        renderCycleStrip(rd);
      } else if (rd.kind === 'tired') {
        actorsEl.innerHTML = `
          <img class="pj-piece pj-tired" id="pj-tired-frog" src="${ART.frogSmall}" style="left:32%;top:48%;width:35%;z-index:5" alt="" draggable="false">
        `;
        spawnRipple(48, 42, 46);
      }

      renderTray(rd.tray, (picked, btn) => handleStep3Pick(rd, picked, btn));
      speak(rd.askKey);
    }

    function handleStep3Pick(rd, picked, btn) {
      if (busy || solved) return;

      if (rd.kind === 'order') {
        const expected = rd.sequence[orderFilled];
        if (picked !== expected) {
          sfxGentleOops();
          EDKit.nope(btn);
          speak(rd.wrongKey);
          return;
        }
        busy = true;
        sfxBubble();
        EDKit.yes(btn);
        btn.disabled = true;
        btn.style.opacity = '0.3';
        const stepVoice = rd.stepVoices[orderFilled];
        orderFilled += 1;
        renderCycleStrip(rd);
        growthGlowEl.classList.add('is-on');
        actorsEl.innerHTML = renderStageInJar(picked);
        spawnBubbles(5, 48, 56);
        spawnSparkles([[34, 44], [64, 46]]);
        speak(stepVoice);

        tm.later(() => {
          growthGlowEl.classList.remove('is-on');
          if (orderFilled < rd.sequence.length) {
            busy = false;
          } else {
            unlockFact(jar, 8);
            unlockFact(jar, 9);
            sfxCelebrate();
            finishRound(1750);
          }
        }, 1050);
        return;
      }

      if (picked !== rd.right) {
        sfxGentleOops();
        EDKit.nope(btn);
        speak(rd.wrongKey);
        return;
      }

      busy = true;
      EDKit.yes(btn);
      unlockFact(jar, rd.factId);
      sfxSplash();

      if (rd.kind === 'next') {
        growthGlowEl.classList.add('is-on');
        solved = true;
        renderCycleStrip(rd);
        actorsEl.innerHTML = renderStageInJar(rd.right);
        spawnBubbles(8, 48, 56);
        spawnSparkles();
        sfxCelebrate();
        speak(rd.factKey);
        finishRound(2350);
      } else if (rd.kind === 'tired') {
        jar.hasStone = true;
        saveJar(jar);
        spawnRipple(56, 38, 52);
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="right:10%;bottom:9.5%;width:40%;height:5%;z-index:1"></div>
          <img class="pj-piece pj-pop-in" src="${ART.stoneLarge}" style="right:8%;bottom:10%;width:42%;z-index:3" alt="" draggable="false">
          <img class="pj-piece pj-pop-in" src="${ART.frogSmall}" style="right:15%;bottom:25%;width:33%;z-index:5" alt="" draggable="false">
        `;
        spawnSparkles([[66, 48], [46, 40]]);
        sfxCelebrate();
        speak(rd.factKey);
        finishRound(2400);
      }
    }

    /* ==================== STEP 4: WHAT WILL HAPPEN? (GUESS -> WATCH -> FIX) ==================== */
    function setupStep4Round(rd) {
      step4Phase = 'guess';
      trayDockEl.hidden = true;
      guessCardsEl.hidden = false;

      renderInhabitants({
        hideFish: rd.id === 'many-fish' || rd.id === 'curtain-days',
        hideSnail: rd.id === 'snail-trip',
        hidePlants: rd.id === 'curtain-days' || rd.id === 'extra-plant',
        hideStone: rd.id === 'no-stone',
        hideFrog: rd.id === 'no-stone',
      });

      /* Show THE CHANGE (not the consequence yet — Section 8 #1: never give the answer away!) */
      if (rd.id === 'many-fish') {
        /* 5 healthy fish just swam in (max 2 of any PNG, varied flips/scales per Section 8 #7) */
        actorsEl.innerHTML = `
          <img class="pj-piece pj-swim" src="${ART.fishSwimming}" style="left:14%;top:46%;width:30%;z-index:5" alt="" draggable="false">
          <img class="pj-piece pj-swim" src="${ART.fishSwimming}" style="left:52%;top:50%;width:27%;z-index:5;transform:scaleX(-1)" alt="" draggable="false">
          <img class="pj-piece pj-bob" src="${ART.fishHappy}" style="left:32%;top:58%;width:29%;z-index:4" alt="" draggable="false">
          <img class="pj-piece pj-bob" src="${ART.fishHappy}" style="left:16%;top:64%;width:26%;z-index:3;transform:scaleX(-1) rotate(-5deg)" alt="" draggable="false">
          <img class="pj-piece pj-bob" src="${ART.fishSleeping}" style="left:54%;top:64%;width:27%;z-index:3;transform:scaleX(-1)" alt="" draggable="false">
        `;
      } else if (rd.id === 'snail-trip') {
        /* Snail crawling away out the side, glass still clean */
        actorsEl.innerHTML = `<img class="pj-piece" id="pj-s4-snail" src="${ART.snailCrawling}" style="right:-6%;bottom:12%;width:24%;z-index:4;opacity:0.85" alt="" draggable="false">`;
      } else if (rd.id === 'food-tip') {
        /* Tipped food pot at top of clear jar */
        actorsEl.innerHTML = `<img class="pj-piece pj-bob" id="pj-s4-pot" src="${ART.foodPotTipped}" style="left:34%;top:5%;width:34%;z-index:6" alt="" draggable="false">`;
      } else if (rd.id === 'curtain-days') {
        /* Curtain just closed — plant still healthy & fish still swimming (no consequence yet!) */
        stageEl.classList.add('is-curtain-closed');
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:14%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
          <img class="pj-piece pj-sway" id="pj-s4-plant" src="${ART.plantHealthy}" style="left:11%;bottom:10.5%;width:43%;z-index:3" alt="" draggable="false">
          <img class="pj-piece pj-swim" id="pj-s4-fish" src="${ART.fishSwimming}" style="left:46%;top:52%;width:36%;z-index:4" alt="" draggable="false">
        `;
      } else if (rd.id === 'extra-plant') {
        /* Second lush plant just added */
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:12%;bottom:10%;width:34%;height:4.2%;z-index:1"></div>
          <img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:9%;bottom:10.5%;width:40%;z-index:3" alt="" draggable="false">
          <div class="pj-shadow" style="right:10%;bottom:10%;width:30%;height:4%;z-index:1"></div>
          <img class="pj-piece pj-pop-in" src="${ART.plantHealthy}" style="right:8%;bottom:10.5%;width:34%;z-index:3;transform:scaleX(-1) rotate(5deg)" alt="" draggable="false">
          <img class="pj-piece pj-swim" id="pj-s4-fish" src="${ART.fishSwimming}" style="left:42%;top:54%;width:34%;z-index:5" alt="" draggable="false">
        `;
      } else if (rd.id === 'no-stone') {
        /* Small frog in water with no stone */
        actorsEl.innerHTML = `
          <img class="pj-piece pj-bob" id="pj-s4-frog" src="${ART.frogSmall}" style="left:34%;top:48%;width:34%;z-index:5" alt="" draggable="false">
        `;
      }

      /* Render 3 identical-styled picture guess cards (Section 8 #1: zero hint!) */
      guessCardsEl.innerHTML = rd.guessCards.map((g) => `
        <button type="button" class="pj-guess-card" data-guess="${g}" aria-label="${t.guessAria[g] || g}">
          ${guessCardInner(g)}
        </button>
      `).join('');

      guessCardsEl.querySelectorAll('.pj-guess-card').forEach((card) => {
        card.addEventListener('click', () => {
          if (busy || step4Phase !== 'guess') return;
          handleStep4Guess(rd, card.dataset.guess, card);
        });
      });

      applyLayout();
      speak(rd.askKey);
    }

    function handleStep4Guess(rd, guessed, cardEl) {
      busy = true;
      step4Phase = 'watch';
      sfxPick();
      cardEl.classList.add('is-picked');
      const wasRight = guessed === rd.rightGuess;

      /* Play the 2.2s fast-forward consequence in the jar! */
      if (rd.id === 'many-fish') {
        /* Use distinct fish states/flips/scales (max 2 of any PNG per Section 8 #7) */
        actorsEl.innerHTML = `
          <img class="pj-piece pj-gasp" src="${ART.fishGasping}" style="left:14%;top:36%;width:32%;z-index:5" alt="" draggable="false">
          <img class="pj-piece pj-gasp" src="${ART.fishGasping}" style="left:50%;top:37%;width:28%;z-index:5;transform:scaleX(-1)" alt="" draggable="false">
          <img class="pj-piece pj-gasp" src="${ART.fishHungry}" style="left:30%;top:43%;width:30%;z-index:4" alt="" draggable="false">
          <img class="pj-piece pj-bob" src="${ART.fishSwimming}" style="left:12%;top:56%;width:29%;z-index:3;transform:rotate(-6deg)" alt="" draggable="false">
          <img class="pj-piece pj-bob" src="${ART.fishSleeping}" style="left:54%;top:58%;width:28%;z-index:3;transform:scaleX(-1)" alt="" draggable="false">
        `;
        spawnRipple(48, 36.5, 56);
      } else if (rd.id === 'snail-trip') {
        const sn = actorsEl.querySelector('#pj-s4-snail');
        if (sn) { sn.style.opacity = '0'; sn.style.right = '-24%'; }
        tm.later(() => greenFilmEl.classList.add('is-on'), 350);
      } else if (rd.id === 'food-tip') {
        actorsEl.innerHTML = `
          <img class="pj-piece pj-pop-in" src="${ART.foodPotTipped}" style="left:32%;top:5%;width:36%;z-index:7" alt="" draggable="false">
          <img class="pj-piece" src="${ART.foodFlake}" style="left:36%;top:44%;width:18%;z-index:6" alt="" draggable="false">
          <img class="pj-piece" src="${ART.foodFlake}" style="left:54%;top:54%;width:16%;z-index:6;transform:scaleX(-1)" alt="" draggable="false">
        `;
        tm.later(() => waterTintEl.classList.add('is-murky'), 420);
      } else if (rd.id === 'curtain-days') {
        stageEl.classList.add('is-curtain-closed', 'can-open-curtain');
        tm.later(() => {
          const pl = actorsEl.querySelector('#pj-s4-plant');
          if (pl) { pl.src = ART.plantDrooping; pl.style.width = '48%'; pl.classList.remove('pj-sway'); }
          const fi = actorsEl.querySelector('#pj-s4-fish');
          if (fi) { fi.src = ART.fishGasping; fi.style.top = '36.5%'; fi.classList.remove('pj-swim'); fi.classList.add('pj-gasp'); }
        }, 550);
      } else if (rd.id === 'extra-plant') {
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:12%;bottom:10%;width:34%;height:4.2%;z-index:1"></div>
          <img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:9%;bottom:10.5%;width:40%;z-index:3" alt="" draggable="false">
          <div class="pj-shadow" style="right:10%;bottom:10%;width:30%;height:4%;z-index:1"></div>
          <img class="pj-piece pj-pop-in" src="${ART.plantHealthy}" style="right:8%;bottom:10.5%;width:35%;z-index:3;transform:scaleX(-1) rotate(5deg)" alt="" draggable="false">
          <img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:40%;top:48%;width:36%;z-index:5" alt="" draggable="false">
        `;
        spawnBubbles(10, 44, 64);
        spawnSparkles();
      } else if (rd.id === 'no-stone') {
        const fr = actorsEl.querySelector('#pj-s4-frog');
        if (fr) { fr.classList.remove('pj-bob'); fr.classList.add('pj-tired'); }
        spawnRipple(48, 44, 48);
      }

      tm.later(() => {
        if (wasRight) {
          sfxCelebrate();
          speak(rd.noProblem ? 'pj-s4-guessed-happy' : 'pj-s4-guessed-right');
        } else {
          speak(rd.seeKey);
        }

        tm.later(() => {
          guessCardsEl.hidden = true;
          step4Phase = 'fix';
          busy = false;
          renderTray(rd.tray, (picked, btn) => handleStep4Fix(rd, picked, btn));
        }, 1250);
      }, 1150);
    }

    function handleStep4Fix(rd, picked, btn) {
      if (busy || solved || step4Phase !== 'fix') return;
      if (picked !== rd.fixRight) {
        sfxGentleOops();
        EDKit.nope(btn);
        speak(rd.wrongKey);
        return;
      }

      busy = true;
      EDKit.yes(btn);
      unlockFact(jar, rd.factId);
      sfxSplash();

      if (rd.noProblem) {
        if (jar.plants < 2) { jar.plants += 1; saveJar(jar); }
        spawnBubbles(8, 48, 60);
        spawnSparkles();
        sfxCelebrate();
        speak('pj-all-good');
        finishRound(2100);
        return;
      }

      if (rd.id === 'many-fish') {
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="left:12%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
          <img class="pj-piece pj-pop-in pj-sway" src="${ART.plantHealthy}" style="left:9%;bottom:10.5%;width:42%;z-index:3" alt="" draggable="false">
          <img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:46%;top:49%;width:36%;z-index:5" alt="" draggable="false">
          <img class="pj-piece pj-swim" src="${ART.fishSwimming}" style="left:22%;top:60%;width:30%;z-index:4;transform:scaleX(-1)" alt="" draggable="false">
        `;
        spawnBubbles(10, 30, 66);
      } else if (rd.id === 'snail-trip') {
        actorsEl.innerHTML = `<img class="pj-piece pj-pop-in" src="${ART.snailEating}" style="left:54%;top:46%;width:24%;z-index:6" alt="" draggable="false">`;
        tm.later(() => greenFilmEl.classList.remove('is-on'), 350);
      } else if (rd.id === 'food-tip') {
        const can = document.createElement('img');
        can.className = 'pj-piece pj-pop-in';
        can.src = ART.rainPouring;
        can.style.cssText = 'left:34%;top:0%;width:44%;z-index:9';
        fxEl.appendChild(can);
        spawnRainStream();
        tm.later(() => {
          waterTintEl.classList.remove('is-murky');
          actorsEl.innerHTML = `<img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:36%;top:50%;width:38%;z-index:5" alt="" draggable="false">`;
          can.remove();
        }, 700);
      } else if (rd.id === 'curtain-days') {
        sfxCurtain();
        stageEl.classList.remove('is-curtain-closed', 'can-open-curtain');
        stageEl.classList.add('is-sun-bloom');
        tm.later(() => {
          actorsEl.innerHTML = `
            <div class="pj-shadow" style="left:14%;bottom:10%;width:36%;height:4.5%;z-index:1"></div>
            <img class="pj-piece pj-sway" src="${ART.plantHealthy}" style="left:11%;bottom:10.5%;width:43%;z-index:3" alt="" draggable="false">
            <img class="pj-piece pj-happy-loop" src="${ART.fishHappy}" style="left:45%;top:50%;width:38%;z-index:4" alt="" draggable="false">
          `;
          spawnBubbles(8, 30, 62);
        }, 550);
      } else if (rd.id === 'no-stone') {
        actorsEl.innerHTML = `
          <div class="pj-shadow" style="right:10%;bottom:9.5%;width:40%;height:5%;z-index:1"></div>
          <img class="pj-piece pj-pop-in" src="${ART.stoneLarge}" style="right:8%;bottom:10%;width:42%;z-index:3" alt="" draggable="false">
          <img class="pj-piece pj-pop-in" src="${ART.frogSmall}" style="right:15%;bottom:25%;width:33%;z-index:5" alt="" draggable="false">
        `;
      }

      spawnSparkles();
      sfxCelebrate();
      speak(rd.factKey);
      finishRound(2400);
    }

    /* ---- Start Round Dispatcher ---- */
    function startRound(idx) {
      tm.clear();
      clearFlights();
      clearRoundScene();
      roundIdx = idx;
      round = rounds[idx];
      busy = false;
      solved = false;

      stageEl.setAttribute('data-day', String(idx));
      updateHud(idx, round.askKey);

      if (round.step === 1) setupStep1Round(round);
      else if (round.step === 2) setupStep2Round(round);
      else if (round.step === 3) setupStep3Round(round);
      else setupStep4Round(round);

      applyLayout();
    }

    /* ---- 3-Second Daily Frog Growth Opening Moment ---- */
    function playGrowthMoment(newStage, done) {
      growthMomentActive = true;
      trayDockEl.hidden = true;
      renderInhabitants();
      growthGlowEl.classList.add('is-on');
      stageEl.classList.add('is-zoom');
      momentBanner.textContent = t.newDay;
      momentBanner.hidden = false;
      spawnBubbles(8, 48, 60);
      spawnSparkles([[28, 44], [72, 46], [50, 36], [62, 62]]);
      sfxGrowth();

      const growVoiceMap = { 2: 'pj-grow-2', 3: 'pj-grow-3', 4: 'pj-grow-4', 5: 'pj-grow-5' };
      speak(growVoiceMap[newStage] || 'pj-grow-3');

      let finished = false;
      const endMoment = () => {
        if (finished) return;
        finished = true;
        growthMomentActive = false;
        stageEl.classList.remove('is-zoom');
        growthGlowEl.classList.remove('is-on');
        momentBanner.hidden = true;
        stageEl.removeEventListener('pointerdown', endMoment);
        done();
      };
      stageEl.addEventListener('pointerdown', endMoment, { once: true });
      tm.later(endMoment, 3100);
    }

    /* ---- Wire Controls ---- */
    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentVoiceKey) speak(currentVoiceKey);
    });

    infoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = parentNote.hidden;
      parentNote.hidden = !open;
      infoBtn.setAttribute('aria-expanded', String(open));
      if (resetArmed) {
        resetArmed = false;
        resetJarBtn.classList.remove('is-confirm');
        resetJarBtn.textContent = t.resetJar;
      }
    });

    resetJarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!resetArmed) {
        resetArmed = true;
        resetJarBtn.classList.add('is-confirm');
        resetJarBtn.textContent = t.resetConfirm;
        return;
      }
      resetArmed = false;
      resetJarBtn.classList.remove('is-confirm');
      resetJarBtn.textContent = t.resetJar;
      parentNote.hidden = true;
      infoBtn.setAttribute('aria-expanded', 'false');
      jar = freshJar();
      saveJar(jar);
      syncDiaryAndStatus();
      initRoundsAndStart(false);
    });

    curtainHitEl.addEventListener('click', () => {
      if (busy || solved || growthMomentActive) return;
      const btn = trayItemsEl.querySelector('[data-item="curtain"]');
      if (round && round.step === 1 && round.id === 'sun') {
        handleStep1Pick(round, 'curtain', btn || curtainHitEl);
      } else if (round && round.step === 4 && round.id === 'curtain-days' && step4Phase === 'fix') {
        handleStep4Fix(round, 'curtain', btn || curtainHitEl);
      }
    });

    diaryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sfxPick();
      renderDiary();
      diaryModal.hidden = false;
    });

    const closeDiary = () => { diaryModal.hidden = true; };
    diaryClose.addEventListener('click', closeDiary);
    diaryModal.addEventListener('click', (e) => { if (e.target === diaryModal) closeDiary(); });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (!diaryModal.hidden) closeDiary();
        if (!parentNote.hidden) {
          parentNote.hidden = true;
          infoBtn.setAttribute('aria-expanded', 'false');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const onResize = () => applyLayout();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(stageEl);
    window.addEventListener('resize', onResize);

    /* Subtle ambient bubbles whenever healthy plants live in the jar */
    ambientBubbleInterval = setInterval(() => {
      if (jar.plants > 0 && !stageEl.classList.contains('is-curtain-closed') && diaryModal.hidden) {
        spawnBubbles(1, 24, 72);
      }
    }, 3400);

    function initRoundsAndStart(allowGrowthMoment) {
      endOverlay.hidden = true;
      if (mode === 'step1') rounds = buildStep1Rounds();
      else if (mode === 'step2') rounds = buildStep2Rounds();
      else if (mode === 'step3') rounds = buildStep3Rounds();
      else rounds = buildStep4Rounds();

      applyLayout();
      dotsPill.innerHTML = EDKit.dots(rounds.length, 0);
      syncDiaryAndStatus();
      if (allowGrowthMoment && grewTo >= 2) {
        playGrowthMoment(grewTo, () => startRound(0));
      } else {
        startRound(0);
      }
    }

    initRoundsAndStart(true);

    /* Read-only debug helper for automated playthrough tests */
    stageEl._pjDebug = {
      getState: () => ({
        mode,
        roundIdx,
        totalRounds: rounds.length,
        round,
        step4Phase,
        foodFlakesFed,
        orderFilled,
        solved,
        busy,
        grewTo,
        growthMomentActive,
        storageOk: loaded.storageOk,
        jar: { ...jar, diary: jar.diary.slice() },
      }),
    };

    cleanupFn = () => {
      tm.clear();
      clearFlights();
      stopFlyAnim();
      if (ambientBubbleInterval) clearInterval(ambientBubbleInterval);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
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

  EDGames.register('pond-in-a-jar', { sets: SETS, mount, unmount });
})();
