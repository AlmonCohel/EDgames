/* גן המילים / The Word Garden
   Full-screen painted morning garden phonological awareness game for ages 4–6.

   - 4 steps × 4 randomized rounds, no saved progress:
     1. First sound (pictures only, no letters): hear → pick → plant → water → grows & says its name
     2. Which letter? (sound to letter): item grows first → pick letter packet → wooden sign pops up
        (never puts look-alike or sound-alike letters together in a round)
     3. Clap the word (syllables 1–3): peeking item → tap leaf drum per syllable → ring flower bell
     4. What rhymes? (rhyming pairs): anchor grows in hole → pick rhyming packet → water → grows beside it
   - Uses bg.jpg on landscape and dedicated portrait bg-phone.jpg (2×2 holes) on upright phones.
   - Code draws only effects (soil puffs, water drops, sparkles, chime rings, leaf glow) and big round letter text. */

(function () {
  const ART = {
    bg: 'assets/worlds/word-garden/bg.jpg',
    bgPhone: 'assets/worlds/word-garden/bg-phone.jpg',
    moleWaiting: 'assets/worlds/word-garden/mole-waiting.png',
    moleAsking: 'assets/worlds/word-garden/mole-asking.png',
    moleCheering: 'assets/worlds/word-garden/mole-cheering.png',
    moleHmm: 'assets/worlds/word-garden/mole-hmm.png',
    moleClapping: 'assets/worlds/word-garden/mole-clapping.png',
    packetTerracotta: 'assets/worlds/word-garden/packet-terracotta.png',
    packetSage: 'assets/worlds/word-garden/packet-sage.png',
    packetSky: 'assets/worlds/word-garden/packet-sky.png',
    canIdle: 'assets/worlds/word-garden/can-idle.png',
    canPouring: 'assets/worlds/word-garden/can-pouring.png',
    leafDrum: 'assets/worlds/word-garden/leaf-drum.png',
    flowerBellIdle: 'assets/worlds/word-garden/flower-bell-idle.png',
    flowerBellRinging: 'assets/worlds/word-garden/flower-bell-ringing.png',
    letterSign: 'assets/worlds/word-garden/letter-sign.png',
    syllableLeaf: 'assets/worlds/word-garden/syllable-leaf.png',
    stageMound: 'assets/worlds/word-garden/stage-mound.png',
    stageSprout: 'assets/worlds/word-garden/stage-sprout.png',
    stageBud: 'assets/worlds/word-garden/stage-bud.png',
    butterflyOpen: 'assets/worlds/word-garden/butterfly-open.png',
    butterflyClosed: 'assets/worlds/word-garden/butterfly-closed.png',
    grownApple: 'assets/worlds/word-garden/grown-apple.png',
    grownBall: 'assets/worlds/word-garden/grown-ball.png',
    grownBalloon: 'assets/worlds/word-garden/grown-balloon.png',
    grownBanana: 'assets/worlds/word-garden/grown-banana.png',
    grownBee: 'assets/worlds/word-garden/grown-bee.png',
    grownCake: 'assets/worlds/word-garden/grown-cake.png',
    grownCarrot: 'assets/worlds/word-garden/grown-carrot.png',
    grownCat: 'assets/worlds/word-garden/grown-cat.png',
    grownClock: 'assets/worlds/word-garden/grown-clock.png',
    grownCup: 'assets/worlds/word-garden/grown-cup.png',
    grownDog: 'assets/worlds/word-garden/grown-dog.png',
    grownDuck: 'assets/worlds/word-garden/grown-duck.png',
    grownElephant: 'assets/worlds/word-garden/grown-elephant.png',
    grownFish: 'assets/worlds/word-garden/grown-fish.png',
    grownFlower: 'assets/worlds/word-garden/grown-flower.png',
    grownFrog: 'assets/worlds/word-garden/grown-frog.png',
    grownHat: 'assets/worlds/word-garden/grown-hat.png',
    grownHorse: 'assets/worlds/word-garden/grown-horse.png',
    grownIcecream: 'assets/worlds/word-garden/grown-icecream.png',
    grownKey: 'assets/worlds/word-garden/grown-key.png',
    grownLemon: 'assets/worlds/word-garden/grown-lemon.png',
    grownMilk: 'assets/worlds/word-garden/grown-milk.png',
    grownMoon: 'assets/worlds/word-garden/grown-moon.png',
    grownSnake: 'assets/worlds/word-garden/grown-snake.png',
    grownSock: 'assets/worlds/word-garden/grown-sock.png',
    grownSpoon: 'assets/worlds/word-garden/grown-spoon.png',
    grownSun: 'assets/worlds/word-garden/grown-sun.png',
    grownTrain: 'assets/worlds/word-garden/grown-train.png',
    grownTree: 'assets/worlds/word-garden/grown-tree.png',
    grownUmbrella: 'assets/worlds/word-garden/grown-umbrella.png',
  };

  /* Natural pixel dimensions for accurate aspect-ratio boxes matching the approved mock-up. */
  const IMG_DIM = {
    [ART.butterflyClosed]: [331, 360], [ART.butterflyOpen]: [360, 324],
    [ART.canIdle]: [420, 337], [ART.canPouring]: [420, 347],
    [ART.flowerBellIdle]: [314, 420], [ART.flowerBellRinging]: [359, 420],
    [ART.grownApple]: [335, 360], [ART.grownBall]: [360, 285], [ART.grownBalloon]: [207, 360],
    [ART.grownBanana]: [360, 338], [ART.grownBee]: [275, 360], [ART.grownCake]: [345, 360],
    [ART.grownCarrot]: [163, 360], [ART.grownCat]: [330, 360], [ART.grownClock]: [336, 360],
    [ART.grownCup]: [360, 271], [ART.grownDog]: [339, 360], [ART.grownDuck]: [356, 360],
    [ART.grownElephant]: [360, 332], [ART.grownFish]: [360, 359], [ART.grownFlower]: [284, 360],
    [ART.grownFrog]: [360, 308], [ART.grownHat]: [360, 217], [ART.grownHorse]: [360, 359],
    [ART.grownIcecream]: [189, 360], [ART.grownKey]: [245, 360], [ART.grownLemon]: [328, 360],
    [ART.grownMilk]: [301, 360], [ART.grownMoon]: [256, 360], [ART.grownSnake]: [360, 349],
    [ART.grownSock]: [360, 349], [ART.grownSpoon]: [194, 360], [ART.grownSun]: [288, 360],
    [ART.grownTrain]: [360, 257], [ART.grownTree]: [300, 360], [ART.grownUmbrella]: [360, 339],
    [ART.leafDrum]: [400, 346], [ART.letterSign]: [315, 380],
    [ART.moleAsking]: [433, 540], [ART.moleCheering]: [486, 540], [ART.moleClapping]: [306, 540],
    [ART.moleHmm]: [362, 540], [ART.moleWaiting]: [335, 540],
    [ART.packetSage]: [292, 380], [ART.packetSky]: [293, 380], [ART.packetTerracotta]: [294, 380],
    [ART.stageBud]: [281, 400], [ART.stageMound]: [380, 212], [ART.stageSprout]: [369, 380],
    [ART.syllableLeaf]: [340, 299],
  };

  /* Measured opaque base spans for accurate contact shadows (matching mock-up). */
  const BASE = {
    [ART.moleWaiting]:       { cx: 0.52, span: 0.78, cy: 0.992 },
    [ART.moleAsking]:        { cx: 0.49, span: 0.66, cy: 0.992 },
    [ART.moleCheering]:      { cx: 0.49, span: 0.58, cy: 0.992 },
    [ART.moleHmm]:           { cx: 0.46, span: 0.78, cy: 0.998 },
    [ART.moleClapping]:      { cx: 0.46, span: 0.90, cy: 0.998 },
    [ART.canIdle]:           { cx: 0.60, span: 0.46, cy: 0.985 },
    [ART.leafDrum]:          { cx: 0.49, span: 0.56, cy: 0.982 },
    [ART.flowerBellIdle]:    { cx: 0.27, span: 0.52, cy: 0.985 },
    [ART.flowerBellRinging]: { cx: 0.24, span: 0.46, cy: 0.985 },
  };

  /* Fixed relative heights (in world %) relative to the mole hero (Section 8 #5). */
  const GROWN_H_WORLD = {
    [ART.grownBalloon]: 24.5, [ART.grownSun]: 21.5, [ART.grownBanana]: 20.5,
    [ART.grownApple]: 19.5, [ART.grownCarrot]: 23.0, [ART.grownHorse]: 21.5,
    [ART.grownCup]: 17.5, [ART.grownCat]: 20.5, [ART.grownHat]: 15.5,
    [ART.grownDog]: 20.5, [ART.grownFlower]: 22.0, [ART.grownFish]: 20.0,
    [ART.grownTrain]: 17.5, [ART.grownBall]: 17.5, [ART.grownBee]: 19.5,
    [ART.grownCake]: 20.0, [ART.grownClock]: 20.0, [ART.grownDuck]: 20.0,
    [ART.grownElephant]: 20.5, [ART.grownFrog]: 18.5, [ART.grownIcecream]: 22.5,
    [ART.grownKey]: 21.5, [ART.grownLemon]: 19.5, [ART.grownMilk]: 20.5,
    [ART.grownMoon]: 21.0, [ART.grownSnake]: 20.0, [ART.grownSock]: 20.0,
    [ART.grownSpoon]: 21.5, [ART.grownTree]: 22.0, [ART.grownUmbrella]: 21.0,
  };

  /* Exact painted coordinates of the 4 empty planting holes in bg.jpg (landscape) and bg-phone.jpg (portrait). */
  const HOLES = {
    laptop: [
      { x: 36.2, y: 61.5, scale: 1.0 },
      { x: 54.0, y: 61.5, scale: 1.0 },
      { x: 71.8, y: 61.5, scale: 1.0 },
      { x: 89.2, y: 61.5, scale: 1.0 },
    ],
    phone: [
      { x: 33.5, y: 44.5, scale: 0.96 },
      { x: 66.5, y: 44.5, scale: 0.96 },
      { x: 30.5, y: 59.4, scale: 1.05 },
      { x: 68.0, y: 59.4, scale: 1.05 },
    ],
  };

  const PACKET_ART = [ART.packetTerracotta, ART.packetSage, ART.packetSky];

  const SETS = [
    { id: 'sounds',    emoji: '👂', label: { he: 'מה מתחיל ב…?', en: 'First sound'   }, mode: 'step1' },
    { id: 'letters',   emoji: '🔤', label: { he: 'איזו אות?',     en: 'Which letter?' }, mode: 'step2' },
    { id: 'syllables', emoji: '👏', label: { he: 'מחיאות כפיים',  en: 'Clap the word' }, mode: 'step3' },
    { id: 'rhymes',    emoji: '🎵', label: { he: 'חרוזים',        en: 'What rhymes?'  }, mode: 'step4' },
  ];

  /* All 30 grown items with their real painted art and spoken word keys (Hebrew + English). */
  const GARDEN_ITEMS = {
    apple:    { id: 'apple',    img: ART.grownApple,    voice: 'wg-w-apple',    he: 'תפוח',   en: 'apple',     heSound: 't',  heLetter: 'ת', enSound: 'a', enLetter: 'A' },
    ball:     { id: 'ball',     img: ART.grownBall,     voice: 'wg-w-ball',     he: 'כדור',   en: 'ball',      heSound: 'k',  heLetter: 'כ', enSound: 'b', enLetter: 'B' },
    balloon:  { id: 'balloon',  img: ART.grownBalloon,  voice: 'wg-w-balloon',  he: 'בלון',   en: 'balloon',   heSound: 'b',  heLetter: 'ב', enSound: 'b', enLetter: 'B' },
    banana:   { id: 'banana',   img: ART.grownBanana,   voice: 'wg-w-banana',   he: 'בננה',   en: 'banana',    heSound: 'b',  heLetter: 'ב', enSound: 'b', enLetter: 'B' },
    bee:      { id: 'bee',      img: ART.grownBee,      voice: 'wg-w-bee',      he: 'דבורה',  en: 'bee',       heSound: 'd',  heLetter: 'ד', enSound: 'b', enLetter: 'B' },
    cake:     { id: 'cake',     img: ART.grownCake,     voice: 'wg-w-cake',     he: 'עוגה',   en: 'cake',      heSound: null, heLetter: null, enSound: 'c', enLetter: 'C' },
    carrot:   { id: 'carrot',   img: ART.grownCarrot,   voice: 'wg-w-carrot',   he: 'גזר',    en: 'carrot',    heSound: 'g',  heLetter: 'ג', enSound: 'c', enLetter: 'C' },
    cat:      { id: 'cat',      img: ART.grownCat,      voice: 'wg-w-cat',      he: 'חתול',   en: 'cat',       heSound: 'ch', heLetter: 'ח', enSound: 'c', enLetter: 'C' },
    clock:    { id: 'clock',    img: ART.grownClock,    voice: 'wg-w-clock',    he: 'שעון',   en: 'clock',     heSound: 'sh', heLetter: 'ש', enSound: null, enLetter: null },
    cup:      { id: 'cup',      img: ART.grownCup,      voice: 'wg-w-cup',      he: 'כוס',    en: 'cup',       heSound: 'k',  heLetter: 'כ', enSound: 'c', enLetter: 'C' },
    dog:      { id: 'dog',      img: ART.grownDog,      voice: 'wg-w-dog',      he: 'כלב',    en: 'dog',       heSound: 'k',  heLetter: 'כ', enSound: 'd', enLetter: 'D' },
    duck:     { id: 'duck',     img: ART.grownDuck,     voice: 'wg-w-duck',     he: 'ברווז',  en: 'duck',      heSound: 'b',  heLetter: 'ב', enSound: 'd', enLetter: 'D' },
    elephant: { id: 'elephant', img: ART.grownElephant, voice: 'wg-w-elephant', he: 'פיל',    en: 'elephant',  heSound: 'p',  heLetter: 'פ', enSound: null, enLetter: 'E' },
    fish:     { id: 'fish',     img: ART.grownFish,     voice: 'wg-w-fish',     he: 'דג',     en: 'fish',      heSound: 'd',  heLetter: 'ד', enSound: 'f', enLetter: 'F' },
    flower:   { id: 'flower',   img: ART.grownFlower,   voice: 'wg-w-flower',   he: 'פרח',    en: 'flower',    heSound: 'p',  heLetter: 'פ', enSound: 'f', enLetter: 'F' },
    frog:     { id: 'frog',     img: ART.grownFrog,     voice: 'wg-w-frog',     he: 'צפרדע',  en: 'frog',      heSound: null, heLetter: null, enSound: 'f', enLetter: 'F' },
    hat:      { id: 'hat',      img: ART.grownHat,      voice: 'wg-w-hat',      he: 'כובע',   en: 'hat',       heSound: 'k',  heLetter: 'כ', enSound: 'h', enLetter: 'H' },
    horse:    { id: 'horse',    img: ART.grownHorse,    voice: 'wg-w-horse',    he: 'סוס',    en: 'horse',     heSound: 's',  heLetter: 'ס', enSound: 'h', enLetter: 'H' },
    icecream: { id: 'icecream', img: ART.grownIcecream, voice: 'wg-w-icecream', he: 'גלידה',  en: 'ice cream', heSound: 'g',  heLetter: 'ג', enSound: null, enLetter: null },
    key:      { id: 'key',      img: ART.grownKey,      voice: 'wg-w-key',      he: 'מפתח',   en: 'key',       heSound: 'm',  heLetter: 'מ', enSound: null, enLetter: 'K' },
    lemon:    { id: 'lemon',    img: ART.grownLemon,    voice: 'wg-w-lemon',    he: 'לימון',  en: 'lemon',     heSound: 'l',  heLetter: 'ל', enSound: 'l', enLetter: 'L' },
    milk:     { id: 'milk',     img: ART.grownMilk,     voice: 'wg-w-milk',     he: 'חלב',    en: 'milk',      heSound: 'ch', heLetter: 'ח', enSound: 'm', enLetter: 'M' },
    moon:     { id: 'moon',     img: ART.grownMoon,     voice: 'wg-w-moon',     he: 'ירח',    en: 'moon',      heSound: null, heLetter: null, enSound: 'm', enLetter: 'M' },
    snake:    { id: 'snake',    img: ART.grownSnake,    voice: 'wg-w-snake',    he: 'נחש',    en: 'snake',     heSound: 'n',  heLetter: 'נ', enSound: 's', enLetter: 'S' },
    sock:     { id: 'sock',     img: ART.grownSock,     voice: 'wg-w-sock',     he: 'גרב',    en: 'sock',      heSound: 'g',  heLetter: 'ג', enSound: 's', enLetter: 'S' },
    spoon:    { id: 'spoon',    img: ART.grownSpoon,    voice: 'wg-w-spoon',    he: 'כף',     en: 'spoon',     heSound: 'k',  heLetter: 'כ', enSound: 's', enLetter: 'S' },
    sun:      { id: 'sun',      img: ART.grownSun,      voice: 'wg-w-sun',      he: 'שמש',    en: 'sun',       heSound: 'sh', heLetter: 'ש', enSound: 's', enLetter: 'S' },
    train:    { id: 'train',    img: ART.grownTrain,    voice: 'wg-w-train',    he: 'רכבת',   en: 'train',     heSound: 'r',  heLetter: 'ר', enSound: 't', enLetter: 'T' },
    tree:     { id: 'tree',     img: ART.grownTree,     voice: 'wg-w-tree',     he: 'עץ',     en: 'tree',      heSound: null, heLetter: null, enSound: 't', enLetter: 'T' },
    umbrella: { id: 'umbrella', img: ART.grownUmbrella, voice: 'wg-w-umbrella', he: 'מטריה',  en: 'umbrella',  heSound: 'm',  heLetter: 'מ', enSound: 'u', enLetter: 'U' },
  };

  /* Step 1 sound definitions (literal voice keys for media check). */
  const SOUNDS_HE = {
    b:  { label: 'בְּ',  ask: 'wg-s1-he-b',  snd: 'wg-snd-he-b'  },
    d:  { label: 'דְּ',  ask: 'wg-s1-he-d',  snd: 'wg-snd-he-d'  },
    m:  { label: 'מְ',  ask: 'wg-s1-he-m',  snd: 'wg-snd-he-m'  },
    sh: { label: 'שְׁ',  ask: 'wg-s1-he-sh', snd: 'wg-snd-he-sh' },
    t:  { label: 'תְּ',  ask: 'wg-s1-he-t',  snd: 'wg-snd-he-t'  },
    g:  { label: 'גְּ',  ask: 'wg-s1-he-g',  snd: 'wg-snd-he-g'  },
    l:  { label: 'לְ',  ask: 'wg-s1-he-l',  snd: 'wg-snd-he-l'  },
    p:  { label: 'פְּ',  ask: 'wg-s1-he-p',  snd: 'wg-snd-he-p'  },
    ch: { label: 'חְ',  ask: 'wg-s1-he-ch', snd: 'wg-snd-he-ch' },
    n:  { label: 'נְ',  ask: 'wg-s1-he-n',  snd: 'wg-snd-he-n'  },
    r:  { label: 'רְ',  ask: 'wg-s1-he-r',  snd: 'wg-snd-he-r'  },
    k:  { label: 'כְּ',  ask: 'wg-s1-he-k',  snd: 'wg-snd-he-k'  },
    s:  { label: 'סְ',  ask: 'wg-s1-he-s',  snd: 'wg-snd-he-s'  },
  };

  const SOUNDS_EN = {
    b: { label: 'buh', ask: 'wg-s1-en-b', snd: 'wg-snd-en-b' },
    d: { label: 'duh', ask: 'wg-s1-en-d', snd: 'wg-snd-en-d' },
    m: { label: 'mmm', ask: 'wg-s1-en-m', snd: 'wg-snd-en-m' },
    s: { label: 'sss', ask: 'wg-s1-en-s', snd: 'wg-snd-en-s' },
    c: { label: 'kuh', ask: 'wg-s1-en-c', snd: 'wg-snd-en-c' },
    f: { label: 'fff', ask: 'wg-s1-en-f', snd: 'wg-snd-en-f' },
    t: { label: 'tuh', ask: 'wg-s1-en-t', snd: 'wg-snd-en-t' },
    h: { label: 'huh', ask: 'wg-s1-en-h', snd: 'wg-snd-en-h' },
    l: { label: 'lll', ask: 'wg-s1-en-l', snd: 'wg-snd-en-l' },
    a: { label: 'ah',  ask: 'wg-s1-en-a', snd: 'wg-snd-en-a' },
    u: { label: 'uh',  ask: 'wg-s1-en-u', snd: 'wg-snd-en-u' },
  };

  /* Step 2 forbidden letter groups: never put look-alike or sound-alike letters together. */
  const HE_LETTER_POOL = ['ב', 'ד', 'מ', 'ש', 'ת', 'ג', 'ל', 'פ', 'ח', 'נ', 'ר', 'כ', 'ס'];
  const HE_FORBIDDEN_GROUPS = [
    ['ב', 'כ'], ['ד', 'ר'], ['ה', 'ח'], ['ו', 'ז', 'ן'], ['ס', 'ם'],
    ['כ', 'ק'], ['ט', 'ת'], ['א', 'ע'], ['ס', 'ש'], ['ח', 'כ'], ['ב', 'ו'], ['ג', 'נ'],
  ];

  const EN_LETTER_POOL = ['B', 'D', 'M', 'S', 'C', 'F', 'T', 'H', 'L', 'A', 'E', 'K', 'U'];
  const EN_FORBIDDEN_GROUPS = [
    ['B', 'D', 'P', 'Q'],
    ['C', 'K'], ['C', 'S'], ['C', 'G'], ['M', 'N'], ['I', 'L', 'T'],
  ];

  function lettersConflict(a, b, groups) {
    if (a === b) return true;
    return groups.some((g) => g.includes(a) && g.includes(b));
  }

  /* Step 3 syllables: 1, 2, and 3 syllables with explicit voice keys per syllable. */
  const SYLLABLES_HE = [
    { itemId: 'fish',     count: 1, sylKeys: ['wg-w-fish'],                                                      display: 'דג' },
    { itemId: 'horse',    count: 1, sylKeys: ['wg-w-horse'],                                                     display: 'סוס' },
    { itemId: 'elephant', count: 1, sylKeys: ['wg-w-elephant'],                                                  display: 'פיל' },
    { itemId: 'cup',      count: 1, sylKeys: ['wg-w-cup'],                                                       display: 'כוס' },
    { itemId: 'tree',     count: 1, sylKeys: ['wg-w-tree'],                                                      display: 'עץ' },
    { itemId: 'balloon',  count: 2, sylKeys: ['wg-syl-he-balloon-1', 'wg-syl-he-balloon-2'],                     display: 'בָּ·לוֹן' },
    { itemId: 'sun',      count: 2, sylKeys: ['wg-syl-he-sun-1', 'wg-syl-he-sun-2'],                             display: 'שֶׁ·מֶשׁ' },
    { itemId: 'dog',      count: 2, sylKeys: ['wg-syl-he-dog-1', 'wg-syl-he-dog-2'],                             display: 'כֶּ·לֶב' },
    { itemId: 'cat',      count: 2, sylKeys: ['wg-syl-he-cat-1', 'wg-syl-he-cat-2'],                             display: 'חָ·תוּל' },
    { itemId: 'carrot',   count: 2, sylKeys: ['wg-syl-he-carrot-1', 'wg-syl-he-carrot-2'],                       display: 'גֶּ·זֶר' },
    { itemId: 'lemon',    count: 2, sylKeys: ['wg-syl-he-lemon-1', 'wg-syl-he-lemon-2'],                         display: 'לִי·מוֹן' },
    { itemId: 'flower',   count: 2, sylKeys: ['wg-syl-he-flower-1', 'wg-syl-he-flower-2'],                       display: 'פֶּ·רַח' },
    { itemId: 'clock',    count: 2, sylKeys: ['wg-syl-he-clock-1', 'wg-syl-he-clock-2'],                         display: 'שָׁ·עוֹן' },
    { itemId: 'banana',   count: 3, sylKeys: ['wg-syl-he-banana-1', 'wg-syl-he-banana-2', 'wg-syl-he-banana-3'], display: 'בָּ·נָ·נָה' },
    { itemId: 'umbrella', count: 3, sylKeys: ['wg-syl-he-umbrella-1', 'wg-syl-he-umbrella-2', 'wg-syl-he-umbrella-3'], display: 'מִטְ·רִי·יָה' },
    { itemId: 'train',    count: 3, sylKeys: ['wg-syl-he-train-1', 'wg-syl-he-train-2', 'wg-syl-he-train-3'],    display: 'רַ·כֶּ·בֶת' },
    { itemId: 'apple',    count: 2, sylKeys: ['wg-syl-he-apple-1', 'wg-syl-he-apple-2'],                         display: 'תַּ·פּוּחַ' },
  ];

  const SYLLABLES_EN = [
    { itemId: 'cat',      count: 1, sylKeys: ['wg-w-cat'],                                                       display: 'cat' },
    { itemId: 'sun',      count: 1, sylKeys: ['wg-w-sun'],                                                       display: 'sun' },
    { itemId: 'fish',     count: 1, sylKeys: ['wg-w-fish'],                                                      display: 'fish' },
    { itemId: 'dog',      count: 1, sylKeys: ['wg-w-dog'],                                                       display: 'dog' },
    { itemId: 'ball',     count: 1, sylKeys: ['wg-w-ball'],                                                      display: 'ball' },
    { itemId: 'hat',      count: 1, sylKeys: ['wg-w-hat'],                                                       display: 'hat' },
    { itemId: 'cake',     count: 1, sylKeys: ['wg-w-cake'],                                                      display: 'cake' },
    { itemId: 'duck',     count: 1, sylKeys: ['wg-w-duck'],                                                      display: 'duck' },
    { itemId: 'apple',    count: 2, sylKeys: ['wg-syl-en-apple-1', 'wg-syl-en-apple-2'],                         display: 'ap·ple' },
    { itemId: 'carrot',   count: 2, sylKeys: ['wg-syl-en-carrot-1', 'wg-syl-en-carrot-2'],                       display: 'car·rot' },
    { itemId: 'balloon',  count: 2, sylKeys: ['wg-syl-en-balloon-1', 'wg-syl-en-balloon-2'],                     display: 'bal·loon' },
    { itemId: 'lemon',    count: 2, sylKeys: ['wg-syl-en-lemon-1', 'wg-syl-en-lemon-2'],                         display: 'lem·on' },
    { itemId: 'flower',   count: 2, sylKeys: ['wg-syl-en-flower-1', 'wg-syl-en-flower-2'],                       display: 'flow·er' },
    { itemId: 'banana',   count: 3, sylKeys: ['wg-syl-en-banana-1', 'wg-syl-en-banana-2', 'wg-syl-en-banana-3'], display: 'ba·na·na' },
    { itemId: 'umbrella', count: 3, sylKeys: ['wg-syl-en-umbrella-1', 'wg-syl-en-umbrella-2', 'wg-syl-en-umbrella-3'], display: 'um·brel·la' },
    { itemId: 'elephant', count: 3, sylKeys: ['wg-syl-en-elephant-1', 'wg-syl-en-elephant-2', 'wg-syl-en-elephant-3'], display: 'el·e·phant' },
  ];

  /* Step 4 rhyme pairs: wrong distractors are explicitly non-rhyming. */
  const RHYMES_HE = [
    { family: 'us', anchor: 'horse',   target: 'cup',     wrongs: ['apple', 'train', 'sun', 'banana', 'fish', 'flower', 'carrot', 'cat'] },
    { family: 'ev', anchor: 'dog',     target: 'milk',    wrongs: ['apple', 'train', 'sun', 'balloon', 'fish', 'horse', 'umbrella', 'cake'] },
    { family: 'ah', anchor: 'flower',  target: 'moon',    wrongs: ['ball', 'train', 'sun', 'banana', 'fish', 'dog', 'horse', 'cup'] },
    { family: 'on', anchor: 'balloon', target: 'clock',   wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'horse', 'flower', 'cat'] },
    { family: 'on', anchor: 'clock',   target: 'lemon',   wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'horse', 'flower', 'cat'] },
    { family: 'on', anchor: 'balloon', target: 'lemon',   wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'horse', 'flower', 'cat'] },
  ];

  const RHYMES_EN = [
    { family: 'at',  anchor: 'cat',  target: 'hat',   wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'moon', 'flower', 'cup'] },
    { family: 'oon', anchor: 'moon', target: 'spoon', wrongs: ['apple', 'train', 'sun', 'fish', 'cat', 'dog', 'cake', 'hat'] },
    { family: 'og',  anchor: 'dog',  target: 'frog',  wrongs: ['apple', 'train', 'sun', 'fish', 'cat', 'moon', 'cake', 'bee'] },
    { family: 'ake', anchor: 'cake', target: 'snake', wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'moon', 'bee', 'hat'] },
    { family: 'ee',  anchor: 'bee',  target: 'tree',  wrongs: ['apple', 'train', 'sun', 'fish', 'dog', 'moon', 'cake', 'hat'] },
  ];

  const TEXT = {
    he: {
      hearAgain: 'לשמוע שוב',
      infoLabel: 'הוראות להורים',
      tip: 'מקשיבים לחפרפרת, לוחצים על שקית כדי לשמוע, וגוררים (או לוחצים שוב) אל הגומה. בשלב 3 מקישים על תוף העלה לכל הברה ומצלצלים בפעמון.',
      waterAria: 'להשקות עם המזלף',
      drumAria: 'להקיש על תוף העלה',
      bellAria: 'לצלצל בפעמון הפרח',
      holeAria: 'לשתול בגומה',
      done: 'כל הערוגה פורחת! הפרפר הגיע לבקר בגן המילים!',
      askStep1: (lbl) => `בואו נגדל משהו שמתחיל ב-${lbl}`,
      askStep2: (w, ch) => `תראו, ${w} גדל! באיזו שקית יש את האות ${ch}?`,
      askStep3: (w) => `כמה הברות יש במילה ${w}? הקישו על התוף וצלצלו בפעמון!`,
      askStep4: (w) => `מה מתחרז עם ${w}?`,
    },
    en: {
      hearAgain: 'Hear again',
      infoLabel: 'Parent note',
      tip: 'Listen to the mole, tap a seed packet to hear it, then drag (or tap again) into the hole. In Step 3, tap the leaf drum for each syllable and ring the flower bell.',
      waterAria: 'Water with the watering can',
      drumAria: 'Tap the leaf drum',
      bellAria: 'Ring the flower bell',
      holeAria: 'Plant in the soil hole',
      done: 'The whole garden is blooming! A butterfly came to visit!',
      askStep1: (lbl) => `Let's grow something that starts with ${lbl}`,
      askStep2: (w, ch) => `Look, a ${w} grew! Which seed has the letter ${ch}?`,
      askStep3: (w) => `Clap the word ${w}! Tap the leaf drum, then ring the bell!`,
      askStep4: (w) => `What rhymes with ${w}?`,
    },
  };

  /* ---- Gentle tactile WebAudio sounds (never a buzzer) ---- */
  function sfxTap() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([380, 510], { seconds: 0.08, wave: 'triangle', gain: 0.1 });
  }

  function sfxSoilPuff() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([170, 125], { seconds: 0.12, wave: 'sine', gain: 0.13 });
    EDSound.note([250, 210], { seconds: 0.09, wave: 'triangle', gain: 0.07, delay: 0.04 });
  }

  function sfxWater() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [540, 680, 610, 760, 690, 840].forEach((f, i) => {
      EDSound.note([f, f * 1.18], { seconds: 0.09, wave: 'sine', gain: 0.075, delay: i * 0.085 });
    });
  }

  function sfxPopGrow() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.22, wave: 'sine', gain: 0.12, delay: i * 0.065 });
    });
  }

  function sfxDrum(beatIdx) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const pitches = [220, 261.63, 311.13, 349.23];
    const base = pitches[Math.min(beatIdx, pitches.length - 1)];
    EDSound.note([base * 1.25, base * 0.85], { seconds: 0.15, wave: 'triangle', gain: 0.17 });
    EDSound.note(base * 2, { seconds: 0.08, wave: 'sine', gain: 0.07 });
  }

  function sfxClap() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([520, 340], { seconds: 0.07, wave: 'triangle', gain: 0.12 });
    EDSound.note([780, 420], { seconds: 0.05, wave: 'sine', gain: 0.08, delay: 0.015 });
  }

  function sfxBell(happy) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    const notes = happy ? [783.99, 1046.5, 1318.5] : [659.25, 587.33];
    notes.forEach((f, i) => {
      EDSound.note(f, { seconds: 0.34, wave: 'sine', gain: 0.11, delay: i * 0.07 });
    });
  }

  function sfxGentleHmm() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([310, 275], { seconds: 0.19, wave: 'triangle', gain: 0.09 });
  }

  function sfxButterfly() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.28, wave: 'sine', gain: 0.1, delay: i * 0.095 });
    });
  }

  /* ---- Round Builders (4 randomized rounds per step, never same twice in a row) ---- */
  function buildStep1Rounds(lang) {
    const soundKey = lang === 'he' ? 'heSound' : 'enSound';
    const soundMap = lang === 'he' ? SOUNDS_HE : SOUNDS_EN;
    const allItems = Object.values(GARDEN_ITEMS).filter((it) => it[soundKey] && soundMap[it[soundKey]]);
    const soundCodes = EDKit.shuffle(Object.keys(soundMap).filter((s) => allItems.some((it) => it[soundKey] === s)));
    const chosenSounds = soundCodes.slice(0, 4);

    return chosenSounds.map((targetSound) => {
      const candidates = allItems.filter((it) => it[soundKey] === targetSound);
      const targetItem = EDKit.pick(candidates);
      /* Distractors must start with clearly different sounds (no sound-alikes). */
      const forbiddenSounds = new Set([targetSound]);
      if (lang === 'he') {
        if (targetSound === 'k') forbiddenSounds.add('ch');
        if (targetSound === 'ch') forbiddenSounds.add('k');
        if (targetSound === 's') forbiddenSounds.add('sh');
        if (targetSound === 'sh') forbiddenSounds.add('s');
      } else {
        if (targetSound === 'c') forbiddenSounds.add('s');
        if (targetSound === 's') forbiddenSounds.add('c');
        /* Short vowels "a" (apple) and "u" (umbrella) sound alike to small children. */
        if (targetSound === 'a') forbiddenSounds.add('u');
        if (targetSound === 'u') forbiddenSounds.add('a');
      }
      const otherSounds = EDKit.shuffle(
        Object.keys(soundMap).filter((s) => !forbiddenSounds.has(s) && allItems.some((it) => it[soundKey] === s))
      );
      const wrong1 = EDKit.pick(allItems.filter((it) => it[soundKey] === otherSounds[0]));
      const wrong2 = EDKit.pick(allItems.filter((it) => it[soundKey] === otherSounds[1]));
      const colors = EDKit.shuffle(PACKET_ART);
      const choices = EDKit.shuffle([targetItem, wrong1, wrong2]).map((item, idx) => ({
        kind: 'pic',
        id: item.id,
        item,
        packetArt: colors[idx],
        isRight: item.id === targetItem.id,
      }));
      return {
        step: 1,
        targetSound,
        soundMeta: soundMap[targetSound],
        targetItem,
        choices,
      };
    });
  }

  function buildStep2Rounds(lang) {
    const letterKey = lang === 'he' ? 'heLetter' : 'enLetter';
    const pool = lang === 'he' ? HE_LETTER_POOL : EN_LETTER_POOL;
    const groups = lang === 'he' ? HE_FORBIDDEN_GROUPS : EN_FORBIDDEN_GROUPS;
    const allItems = Object.values(GARDEN_ITEMS).filter((it) => it[letterKey] && pool.includes(it[letterKey]));
    const letters = EDKit.shuffle([...new Set(allItems.map((it) => it[letterKey]))]).slice(0, 4);

    return letters.map((targetLetter) => {
      const targetItem = EDKit.pick(allItems.filter((it) => it[letterKey] === targetLetter));
      /* Pick 2 distractors so NO pair among the 3 packets looks or sounds alike. */
      const valid1 = EDKit.shuffle(pool.filter((ch) => !lettersConflict(targetLetter, ch, groups)));
      const d1 = valid1[0];
      const valid2 = EDKit.shuffle(valid1.slice(1).filter((ch) => !lettersConflict(d1, ch, groups)));
      const d2 = valid2[0];
      const colors = EDKit.shuffle(PACKET_ART);
      const choices = EDKit.shuffle([targetLetter, d1, d2]).map((ch, idx) => ({
        kind: 'letter',
        id: ch,
        ch,
        packetArt: colors[idx],
        isRight: ch === targetLetter,
      }));
      return {
        step: 2,
        targetLetter,
        targetItem,
        choices,
      };
    });
  }

  function buildStep3Rounds(lang) {
    const list = lang === 'he' ? SYLLABLES_HE : SYLLABLES_EN;
    const one = EDKit.shuffle(list.filter((w) => w.count === 1));
    const two = EDKit.shuffle(list.filter((w) => w.count === 2));
    const three = EDKit.shuffle(list.filter((w) => w.count === 3));
    /* Guarantee variety of 1, 2, and 3 syllable words across the 4 rounds. */
    const picked = EDKit.shuffle([one[0], two[0], three[0], EDKit.pick([one[1], two[1], three[1]].filter(Boolean))]);
    return picked.map((entry, idx) => ({
      step: 3,
      item: GARDEN_ITEMS[entry.itemId],
      count: entry.count,
      sylKeys: entry.sylKeys,
      display: entry.display,
      clapsWithMole: idx < 2,
    }));
  }

  function buildStep4Rounds(lang) {
    const raw = lang === 'he' ? RHYMES_HE : RHYMES_EN;
    /* Pick 4 distinct rhyme families so no pair or ending repeats in a 4-round set. */
    const byFamily = new Map();
    raw.forEach((p) => {
      if (!byFamily.has(p.family)) byFamily.set(p.family, []);
      byFamily.get(p.family).push(p);
    });
    const families = EDKit.shuffle([...byFamily.keys()]).slice(0, 4);
    return families.map((fam) => {
      const pair = EDKit.pick(byFamily.get(fam));
      const anchor = GARDEN_ITEMS[pair.anchor];
      const target = GARDEN_ITEMS[pair.target];
      const wrongIds = EDKit.shuffle(pair.wrongs).slice(0, 2);
      const colors = EDKit.shuffle(PACKET_ART);
      const choices = EDKit.shuffle([target, GARDEN_ITEMS[wrongIds[0]], GARDEN_ITEMS[wrongIds[1]]]).map((item, idx) => ({
        kind: 'pic',
        id: item.id,
        item,
        packetArt: colors[idx],
        isRight: item.id === target.id,
      }));
      return {
        step: 4,
        anchor,
        targetItem: target,
        choices,
      };
    });
  }

  /* ---- CSS (exact visual styling from mockups/word-garden/index.html + live animations) ---- */
  const CSS = `
    .wg-stage {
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

    /* Warm sunlit backdrop for ultra-wide screens (never crops garden vertically) */
    .wg-backdrop {
      position: absolute;
      inset: -16px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .wg-backdrop img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(18px) brightness(0.84) saturate(0.95);
    }

    /* World canvas aligned to bg.jpg (landscape) or bg-phone.jpg (portrait) */
    .wg-world {
      position: absolute;
      z-index: 1;
      overflow: hidden;
      container-type: inline-size;
    }
    .wg-stage.is-wide-feather .wg-world {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
    }
    .wg-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }
    .wg-sun-wash {
      position: absolute;
      z-index: 2;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(ellipse 68% 58% at 14% 6%, rgba(255, 240, 188, 0.14) 0%, rgba(255, 224, 148, 0.05) 48%, transparent 75%);
      mix-blend-mode: screen;
    }

    /* Layers inside world */
    .wg-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .wg-layer--shadows { z-index: 4; }
    .wg-layer--mole { z-index: 6; }
    .wg-layer--bed { z-index: 7; }
    .wg-layer--hits { z-index: 10; pointer-events: auto; }
    .wg-layer--ledge-shadows { z-index: 11; }
    .wg-layer--ledge { z-index: 12; pointer-events: auto; }
    .wg-layer--fx { z-index: 15; }

    /* Phone ledge overlay anchored directly to stage (so packets & can stay big and >=10% from edges) */
    .wg-phone-ledge {
      position: absolute;
      inset: 0;
      z-index: 12;
      pointer-events: none;
      container-type: inline-size;
    }
    .wg-phone-ledge > * { pointer-events: auto; }
    .wg-phone-ledge .wg-shadow { pointer-events: none; }

    /* Grounded contact + cast shadows matching mock-up */
    .wg-shadow {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink) / 0.86) 0%,
        rgb(var(--shadow-ink) / 0.58) 48%,
        rgb(var(--shadow-ink) / 0.18) 78%,
        transparent 100%);
      filter: blur(1.4px);
    }
    .wg-shadow--contact {
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink) / 0.92) 0%,
        rgb(var(--shadow-ink) / 0.68) 54%,
        transparent 100%);
      filter: blur(0.9px);
    }
    .wg-shadow--cast {
      background: radial-gradient(ellipse closest-side,
        rgb(var(--shadow-ink) / 0.44) 0%,
        rgb(var(--shadow-ink) / 0.20) 58%,
        transparent 100%);
      filter: blur(3.2px);
    }
    .wg-shadow--soil {
      background: radial-gradient(ellipse closest-side, rgb(24 12 4 / 0.84), rgb(24 12 4 / 0.48) 56%, transparent);
      filter: blur(1.6px);
    }

    /* Clay cut-out piece with warm upper-left morning sun rim + lower-right warm bounce */
    .wg-piece {
      position: absolute;
      display: block;
      pointer-events: none;
    }
    .wg-piece img {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
      filter: saturate(var(--sat, 0.96)) contrast(var(--contrast, 0.96)) sepia(var(--warm, 0.05)) brightness(var(--exposure, 0.98));
    }
    .wg-piece::before, .wg-piece::after {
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
    .wg-piece::before {
      background: linear-gradient(135deg, transparent 36%, var(--bounce, #583516) 100%);
      opacity: var(--face-shade, 0.11);
    }
    .wg-piece::after {
      background: linear-gradient(135deg, #fff0be, rgb(255 224 140 / 0.22) 55%, transparent 76%);
      -webkit-mask-image: var(--art), var(--art);
      mask-image: var(--art), var(--art);
      -webkit-mask-position: 0 0, clamp(0.8px, 0.18cqw, 1.8px) clamp(0.8px, 0.18cqw, 1.8px);
      mask-position: 0 0, clamp(0.8px, 0.18cqw, 1.8px) clamp(0.8px, 0.18cqw, 1.8px);
      -webkit-mask-composite: xor;
      mask-composite: subtract;
      opacity: var(--rim, 0.26);
    }

    .wg-mole {
      --sat: 0.96; --warm: 0.06; --exposure: 0.97; --bounce: #4a371b; --face-shade: 0.12; --rim: 0.30;
      transform-origin: 50% 96%;
    }
    .wg-mole.is-bouncing { animation: wg-mole-hop 0.55s cubic-bezier(0.22, 0.9, 0.36, 1); }
    .wg-mole.is-clapping { animation: wg-mole-clap 0.45s ease-in-out; }
    .wg-mole.is-hmm { animation: wg-mole-tilt 0.6s ease-in-out; }

    .wg-grown {
      --sat: 0.96; --warm: 0.05; --exposure: 0.97; --bounce: #4a2a12; --face-shade: 0.10; --rim: 0.28;
      transform-origin: 50% 95%;
    }
    .wg-grown--peeking {
      clip-path: inset(0 0 38% 0);
      --exposure: 0.94;
    }
    .wg-stage-mound {
      --sat: 0.95; --warm: 0.05; --exposure: 0.95; --rim: 0.16;
      transform-origin: 50% 92%;
    }
    .wg-pop-in { animation: wg-pop-in 0.48s cubic-bezier(0.22, 1.28, 0.36, 1) both; }
    .wg-bed-sway { animation: wg-sway 2.2s ease-in-out infinite; }
    .wg-speak-bounce { animation: wg-speak-bounce 0.52s ease; }

    /* Wooden letter sign (Step 2) */
    .wg-sign-wrap {
      position: absolute;
      z-index: 9;
      pointer-events: none;
      container-type: inline-size;
      transform-origin: 50% 95%;
    }
    .wg-sign-wrap .wg-piece { position: relative; width: 100%; height: 100%; --warm: 0.05; --rim: 0.24; }
    .wg-sign-letter {
      position: absolute;
      z-index: 2;
      left: 12%; right: 12%; top: 15%; height: 42%;
      display: flex; align-items: center; justify-content: center;
      font: 800 44cqw/1 'Fredoka', 'Heebo', 'Arial Rounded MT Bold', system-ui, sans-serif;
      color: #4b2d12;
      text-shadow: 0 1px 0 rgba(255, 248, 232, 0.75);
      transform: rotate(-4deg);
    }

    /* Syllable leaves (Step 3) */
    .wg-syl-leaf {
      z-index: 8;
      --rim: 0.32;
      transform-origin: 50% 90%;
      transition: filter 0.22s ease, opacity 0.35s ease, transform 0.35s ease;
    }
    .wg-syl-leaf.is-glow img {
      filter: saturate(1.14) brightness(1.12) drop-shadow(0 0 10px rgba(255, 232, 128, 0.95));
    }
    .wg-syl-leaf.is-ghost {
      opacity: 0.58;
      filter: drop-shadow(0 0 8px rgba(255, 232, 128, 0.8));
    }
    .wg-syl-leaf.is-falling {
      opacity: 0;
      transform: translateY(24px) rotate(32deg) scale(0.7) !important;
    }

    /* Interactive seed packets on front wooden ledge */
    .wg-packet-btn {
      position: absolute;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      container-type: inline-size;
      transform-origin: 50% 92%;
      transition: transform 0.2s cubic-bezier(0.22, 1.15, 0.36, 1), opacity 0.18s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .wg-packet-btn:focus-visible {
      outline: 3px solid #fde68a;
      outline-offset: 4px;
      border-radius: 14px;
    }
    .wg-packet-btn .wg-piece {
      position: relative;
      width: 100%;
      height: 100%;
      --sat: 0.95; --warm: 0.05; --exposure: 0.97; --face-shade: 0.08; --rim: 0.22;
    }
    .wg-packet-face {
      position: absolute;
      z-index: 2;
      left: 13.5%; right: 13.5%; top: 27%; bottom: 11%;
      display: flex; align-items: center; justify-content: center;
      pointer-events: none;
    }
    .wg-packet-face img {
      width: 92%; height: 92%;
      object-fit: contain;
      display: block;
      pointer-events: none;
      filter: saturate(0.96) contrast(0.96) sepia(0.05) drop-shadow(0.5cqw 1cqw 1.2cqw rgba(68, 42, 18, 0.28));
    }
    .wg-packet-letter {
      font: 800 58cqw/1 'Fredoka', 'Heebo', 'Arial Rounded MT Bold', system-ui, sans-serif;
      color: #4a2a10;
      text-shadow: 0 1px 0 rgba(255, 250, 236, 0.7);
      pointer-events: none;
    }
    .wg-packet-btn.is-selected {
      transform: translateY(-7px) scale(1.04) rotate(var(--rot, 0deg)) !important;
      filter: drop-shadow(0 8px 10px rgba(48, 28, 8, 0.35));
    }
    .wg-packet-btn.is-hint .wg-piece {
      animation: wg-hint-wiggle 0.85s ease-in-out;
    }
    .wg-packet-btn.is-hidden {
      visibility: hidden;
      pointer-events: none;
    }

    /* Interactive watering can, leaf drum, flower bell */
    .wg-tool-btn {
      position: absolute;
      border: 0;
      padding: 0;
      background: transparent;
      cursor: pointer;
      transform-origin: 50% 92%;
      transition: transform 0.16s ease, opacity 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .wg-tool-btn:focus-visible {
      outline: 3px solid #fde68a;
      outline-offset: 4px;
      border-radius: 16px;
    }
    .wg-tool-btn .wg-piece {
      position: relative;
      width: 100%;
      height: 100%;
    }
    .wg-tool-btn.is-ready .wg-piece {
      animation: wg-can-wiggle 1.15s ease-in-out infinite;
      filter: drop-shadow(0 0 12px rgba(255, 235, 145, 0.72));
    }
    .wg-tool-btn.is-tapped .wg-piece {
      animation: wg-drum-thump 0.22s ease;
    }
    .wg-tool-btn.is-hidden {
      opacity: 0;
      pointer-events: none;
    }

    /* Active hole invisible hit target (for tap-to-plant or drop target) */
    .wg-hole-hit {
      position: absolute;
      border: 0;
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      padding: 0;
      z-index: 10;
      -webkit-tap-highlight-color: transparent;
    }
    .wg-hole-hit.is-drop-ready {
      box-shadow: 0 0 0 3px rgba(255, 238, 162, 0.55), inset 0 0 18px rgba(255, 234, 140, 0.35);
      animation: wg-hole-pulse 1.3s ease-in-out infinite;
    }

    /* Flying packet clone (smooth arc to hole or hop back, zero flash) */
    .wg-fly-packet {
      position: fixed;
      z-index: 55;
      pointer-events: none;
      container-type: inline-size;
      transition: left 0.38s cubic-bezier(0.22, 0.9, 0.32, 1),
                  top 0.38s cubic-bezier(0.22, 0.9, 0.32, 1),
                  transform 0.38s cubic-bezier(0.22, 0.9, 0.32, 1),
                  opacity 0.26s ease;
    }
    .wg-fly-packet .wg-piece { position: relative; width: 100%; height: 100%; }

    /* Pouring can + Butterfly */
    .wg-can-pouring {
      z-index: 14;
      --rim: 0.32;
      transform-origin: 70% 60%;
      animation: wg-can-pour-tilt 0.45s cubic-bezier(0.22, 0.9, 0.36, 1) both;
    }
    .wg-butterfly {
      z-index: 16;
      --rim: 0.34;
      transition: left 1.15s cubic-bezier(0.25, 0.8, 0.25, 1),
                  top 1.15s cubic-bezier(0.25, 0.8, 0.25, 1),
                  transform 0.6s ease;
    }

    /* Code-drawn effects ONLY: soil puffs, water drops, sparkles, chime rings */
    .wg-puff {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(145, 98, 56, 0.85) 0%, rgba(102, 64, 32, 0.45) 55%, transparent 78%);
      pointer-events: none;
      animation: wg-puff-rise 0.65s ease-out forwards;
    }
    .wg-drop {
      position: absolute;
      border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%;
      pointer-events: none;
      background: radial-gradient(circle at 35% 30%, #ffffff 0%, #aee9ff 42%, #5ec4ee 100%);
      box-shadow: 0 0 6px rgba(174, 233, 255, 0.65);
      animation: wg-drop-fall 0.52s ease-in forwards;
    }
    .wg-sparkle {
      position: absolute;
      width: 2.3cqw;
      aspect-ratio: 1;
      pointer-events: none;
      background: radial-gradient(circle, #fffde6 0%, #fbca45 48%, transparent 74%);
      clip-path: polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%);
      animation: wg-sparkle-pop 0.95s ease-out forwards;
    }
    .wg-stage.is-portrait .wg-sparkle { width: 5.2cqw; }
    .wg-chime-ring {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      border: 2.5px solid rgba(255, 234, 146, 0.85);
      box-shadow: 0 0 8px rgba(255, 222, 110, 0.5);
      animation: wg-chime-expand 0.72s ease-out forwards;
    }

    /* Thin floating top HUD (same language & layout as Pond in a Jar) */
    .wg-hud-top {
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
    .wg-hud-left, .wg-hud-right {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .wg-hud-right {
      position: relative;
      flex-direction: column;
      align-items: flex-end;
    }
    .wg-say-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 2px solid rgba(255, 244, 212, 0.75);
      background: linear-gradient(145deg, #f6c959, #d48922);
      color: #241404;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(32, 18, 4, 0.36);
      flex: none;
    }
    .wg-say-btn:active { transform: scale(0.94); }
    .wg-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .wg-dots-pill {
      background: rgba(28, 20, 10, 0.62);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(255, 236, 184, 0.38);
      border-radius: 99px;
      padding: 8px 12px;
      box-shadow: 0 3px 10px rgba(20, 12, 4, 0.28);
    }
    .wg-dots-pill .kit-dots { gap: 8px; }
    .wg-dots-pill .kit-dot { width: 12px; height: 12px; background: rgba(255, 245, 224, 0.32); }
    .wg-dots-pill .kit-dot.done { background: #8ce072; box-shadow: 0 0 8px rgba(140, 224, 114, 0.7); }

    .wg-info-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 240, 200, 0.55);
      background: rgba(28, 20, 10, 0.65);
      backdrop-filter: blur(6px);
      color: #fff6dc;
      font: 800 18px/1 'Fredoka', 'Heebo', sans-serif;
      cursor: pointer;
      display: grid;
      place-items: center;
      box-shadow: 0 3px 10px rgba(20, 12, 4, 0.3);
    }
    .wg-parent-note {
      margin-top: 6px;
      max-width: min(300px, calc(100vw - 32px));
      background: rgba(30, 22, 12, 0.94);
      border: 1.5px solid rgba(246, 198, 102, 0.55);
      border-radius: 16px;
      padding: 12px 14px;
      color: #faf4e4;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
      font-size: 0.9rem;
      line-height: 1.45;
    }
    .wg-parent-note[hidden] { display: none; }
    .wg-parent-note h2 { margin: 0 0 6px; font-size: 1rem; color: #f6cc68; }
    .wg-parent-note p { margin: 0; color: #ded3be; font-size: 0.86rem; }

    /* End-of-step overlay (uses EDKit.end) */
    .wg-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(20, 14, 8, 0.78);
      backdrop-filter: blur(7px);
      z-index: 25;
      padding: 18px;
    }
    .wg-end-overlay[hidden] { display: none; }
    .wg-end-overlay .kit-end {
      background: rgba(36, 25, 14, 0.95);
      border: 2px solid rgba(246, 198, 102, 0.62);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fef9e7;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.6);
      max-width: 400px;
      width: 100%;
    }
    .wg-end-overlay .kit-end p { color: #e2d4be; }
    .wg-end-overlay .btn--ghost {
      color: #fef9e7;
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    /* Keyframes */
    @keyframes wg-pop-in {
      0%   { transform: scale(0.18) translateY(18%); opacity: 0; }
      65%  { transform: scale(1.09) translateY(-4%); opacity: 1; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    @keyframes wg-speak-bounce {
      0%, 100% { transform: scale(1); }
      35%      { transform: scale(1.12, 0.92) translateY(-5%); }
      70%      { transform: scale(0.96, 1.06); }
    }
    @keyframes wg-sway {
      0%, 100% { transform: rotate(-2.4deg); }
      50%      { transform: rotate(2.4deg); }
    }
    @keyframes wg-mole-hop {
      0%, 100% { transform: translateY(0) scale(1); }
      40%      { transform: translateY(-9%) scale(1.04, 0.96); }
      70%      { transform: translateY(0) scale(0.97, 1.03); }
    }
    @keyframes wg-mole-clap {
      0%, 100% { transform: scale(1) rotate(0deg); }
      35%      { transform: scale(1.05, 0.96) rotate(-3deg); }
      70%      { transform: scale(0.98, 1.03) rotate(3deg); }
    }
    @keyframes wg-mole-tilt {
      0%, 100% { transform: rotate(0deg); }
      40%      { transform: rotate(-5deg); }
      75%      { transform: rotate(3deg); }
    }
    @keyframes wg-can-wiggle {
      0%, 100% { transform: rotate(0deg) scale(1); }
      25%      { transform: rotate(-8deg) scale(1.05); }
      55%      { transform: rotate(7deg) scale(1.04); }
      80%      { transform: rotate(-3deg) scale(1.01); }
    }
    @keyframes wg-can-pour-tilt {
      0%   { transform: translate(12%, -10%) rotate(16deg) scale(0.9); opacity: 0; }
      100% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
    }
    @keyframes wg-drum-thump {
      0%, 100% { transform: scale(1); }
      40%      { transform: scale(1.11, 0.89); }
    }
    @keyframes wg-hint-wiggle {
      0%, 100% { transform: rotate(0deg) scale(1); }
      20%      { transform: rotate(-7deg) translateY(-8px) scale(1.06); }
      45%      { transform: rotate(7deg) translateY(-8px) scale(1.06); }
      70%      { transform: rotate(-4deg) translateY(-4px) scale(1.03); }
    }
    @keyframes wg-hole-pulse {
      0%, 100% { opacity: 0.55; transform: scale(0.97); }
      50%      { opacity: 1; transform: scale(1.03); }
    }
    @keyframes wg-puff-rise {
      0%   { transform: translate(-50%, -50%) scale(0.4); opacity: 0.9; }
      100% { transform: translate(calc(-50% + var(--dx, 0px)), calc(-50% + var(--dy, -22px))) scale(1.55); opacity: 0; }
    }
    @keyframes wg-drop-fall {
      0%   { transform: translate(0, 0) scale(0.7); opacity: 0.95; }
      80%  { opacity: 0.95; }
      100% { transform: translate(-18px, 56px) scale(1.05); opacity: 0; }
    }
    @keyframes wg-sparkle-pop {
      0%   { transform: scale(0.2) rotate(0deg); opacity: 0; }
      35%  { transform: scale(1.18) rotate(24deg); opacity: 1; }
      100% { transform: scale(0.35) rotate(68deg) translateY(-10px); opacity: 0; }
    }
    @keyframes wg-chime-expand {
      0%   { transform: translate(-50%, -50%) scale(0.45); opacity: 0.9; }
      100% { transform: translate(-50%, -50%) scale(1.65); opacity: 0; }
    }

    /* Compact HUD for landscape phone / short viewports */
    @media (max-height: 440px) and (orientation: landscape) {
      .wg-hud-top { top: 6px; left: 8px; right: 8px; }
      .wg-say-btn { width: 44px; height: 44px; font-size: 20px; }
      .wg-info-btn { width: 38px; height: 38px; font-size: 16px; }
      .wg-dots-pill { padding: 6px 10px; }
      .wg-end-overlay .kit-end { padding: 14px 18px; }
      .wg-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .wg-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 6px 0 4px; }
      .wg-end-overlay .kit-end p { margin-bottom: 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .wg-bed-sway, .wg-tool-btn.is-ready .wg-piece, .wg-hole-hit.is-drop-ready,
      .wg-say-btn.nudge, .wg-packet-btn.is-hint .wg-piece { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('wg-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'step1';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      EDVoice.warm([
        'wg-hmm', 'wg-yes', 'wg-water-now', 'wg-garden-full',
        'wg-s2-look', 'wg-s2-which', 'wg-s3-clap-intro', 'wg-s3-drum-go', 'wg-s4-ask',
      ], lang);
    }

    root.innerHTML = `
      <div class="wg-stage" id="wg-stage">
        <div class="wg-backdrop" aria-hidden="true">
          <img id="wg-backdrop-img" src="${ART.bg}" alt="">
        </div>

        <div class="wg-world" id="wg-world">
          <img class="wg-bg" id="wg-bg-img" src="${ART.bg}" alt="" draggable="false">
          <div class="wg-sun-wash" aria-hidden="true"></div>
          <div class="wg-layer wg-layer--shadows" id="wg-shadows"></div>
          <div class="wg-layer wg-layer--mole" id="wg-mole-layer"></div>
          <div class="wg-layer wg-layer--bed" id="wg-bed-layer"></div>
          <div class="wg-layer wg-layer--hits" id="wg-hits-layer"></div>
          <div class="wg-layer wg-layer--ledge-shadows" id="wg-ledge-shadows"></div>
          <div class="wg-layer wg-layer--ledge" id="wg-ledge-layer"></div>
          <div class="wg-layer wg-layer--fx" id="wg-fx-layer"></div>
        </div>

        <div class="wg-phone-ledge" id="wg-phone-ledge" hidden></div>

        <div class="wg-hud-top" dir="${dir}">
          <div class="wg-hud-left">
            <button type="button" class="wg-say-btn" id="wg-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="wg-dots-pill" id="wg-dots-pill"></div>
          </div>
          <div class="wg-hud-right">
            <button type="button" class="wg-info-btn" id="wg-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="wg-parent-note" id="wg-parent-note" hidden>
              <h2 id="wg-ask-text"></h2>
              <p>${t.tip}</p>
            </div>
          </div>
        </div>

        <div class="wg-end-overlay" id="wg-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#wg-stage');
    const backdropImg = root.querySelector('#wg-backdrop-img');
    const worldEl = root.querySelector('#wg-world');
    const bgImg = root.querySelector('#wg-bg-img');
    const shadowsLayer = root.querySelector('#wg-shadows');
    const moleLayer = root.querySelector('#wg-mole-layer');
    const bedLayer = root.querySelector('#wg-bed-layer');
    const hitsLayer = root.querySelector('#wg-hits-layer');
    const ledgeShadowsLayer = root.querySelector('#wg-ledge-shadows');
    const ledgeLayer = root.querySelector('#wg-ledge-layer');
    const fxLayer = root.querySelector('#wg-fx-layer');
    const phoneLedgeEl = root.querySelector('#wg-phone-ledge');
    const sayBtn = root.querySelector('#wg-say');
    const dotsPill = root.querySelector('#wg-dots-pill');
    const infoBtn = root.querySelector('#wg-info-btn');
    const parentNote = root.querySelector('#wg-parent-note');
    const askTextEl = root.querySelector('#wg-ask-text');
    const endOverlay = root.querySelector('#wg-end');

    const LANDSCAPE_AR = 2560 / 1440;
    const PORTRAIT_AR = 1440 / 2560;

    let rounds = [];
    let roundIdx = 0;
    let round = null;
    let roundGen = 0;
    let isPortrait = false;
    let worldW = 1280;
    let worldH = 720;
    let stageW = 1280;
    let stageH = 720;

    /* Per-step persistent bed state (4 holes: null | { kind, img, signCh, peeking, stage }) */
    let bedSlots = [null, null, null, null];
    let activeHole = 0;
    let molePose = ART.moleAsking;

    /* Per-round interactive state */
    let phase = 'pick'; // 'pick' | 'water' | 'growing' | 'drum' | 'done' | 'end'
    let busy = false;
    let listenedIdx = -1;
    let plantedIdx = -1;
    let wrongCount = 0;
    let sylTapped = 0;
    let sylLeafGlowIdx = -1;
    let sylLeafGhostCount = 0;
    let sylLeafFallingFrom = -1;
    let bellRinging = false;
    let pouringHole = -1;
    let butterflyState = null; // null | { x, y, h, open, landed }
    let butterflyTimer = null;
    let currentTaskVoice = null;

    /* ---- Helpers for exact world % boxes (matching mock-up) ---- */
    function worldAr() { return isPortrait ? PORTRAIT_AR : LANDSCAPE_AR; }
    function devKey() { return isPortrait ? 'phone' : 'laptop'; }
    function grownScale() { return isPortrait ? 0.62 : 1.0; }

    function boxWorld(wx, wy, hWorld, artUrl) {
      const [nw, nh] = IMG_DIM[artUrl] || [300, 300];
      const wPct = hWorld * (nw / nh) / worldAr();
      return { left: wx - wPct / 2, top: wy - hWorld, width: wPct, height: hWorld };
    }

    function boxStagePx(cxPx, bottomPx, hPx, artUrl) {
      const [nw, nh] = IMG_DIM[artUrl] || [300, 300];
      const wPx = hPx * (nw / nh);
      return {
        left: (cxPx - wPx / 2) / stageW * 100,
        top: (bottomPx - hPx) / stageH * 100,
        width: wPx / stageW * 100,
        height: hPx / stageH * 100,
      };
    }

    function boxCss(b, extra = '') {
      return `left:${b.left.toFixed(3)}%;top:${b.top.toFixed(3)}%;width:${b.width.toFixed(3)}%;height:${b.height.toFixed(3)}%;${extra}`;
    }

    function pieceHtml(artUrl, cls = '', style = '') {
      return `<span class="wg-piece ${cls}" style="--art:url('${artUrl}');${style}"><img src="${artUrl}" alt="" draggable="false"></span>`;
    }

    function shadowHtml(b, cx, cy, wMul, hMul, ink, cast = false, extraCls = '', extraStyle = '') {
      const w = b.width * wMul;
      const h = b.height * hMul;
      const r = { left: b.left + b.width * cx - w / 2, top: b.top + b.height * cy - h / 2, width: w, height: h };
      return `<span class="wg-shadow${cast ? ' wg-shadow--cast' : ''}${extraCls ? ' ' + extraCls : ''}" style="${boxCss(r, `--shadow-ink:${ink};${extraStyle}`)}"></span>`;
    }

    /* ---- Speech helper (never overlaps, guarded by roundGen) ---- */
    function speak(items) {
      sayBtn.classList.remove('nudge');
      if (!window.EDVoice) return Promise.resolve(true);
      const list = Array.isArray(items) ? items.filter(Boolean) : [items].filter(Boolean);
      if (!list.length) return Promise.resolve(true);
      return EDVoice.say(list, lang).then((heard) => {
        if (!heard) sayBtn.classList.add('nudge');
        return heard;
      });
    }

    function sleep(ms) {
      return new Promise((resolve) => tm.later(resolve, ms));
    }

    /* ---- Responsive layout across all 6 viewports ---- */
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
          wt = Math.max(stageH - wh, (stageH - wh) * 0.62);
        }
      } else if (ar <= LANDSCAPE_AR) {
        wh = stageH;
        ww = wh * LANDSCAPE_AR;
        /* Center the playable garden bed span [18%, 89.2%] (mid 53.6%) inside the viewport */
        wl = Math.min(0, Math.max(stageW - ww, stageW * 0.5 - ww * 0.536));
        wt = 0;
      } else {
        /* Wide / short viewport (1460x640, 844x390, 800x310): keep 100% vertical scene uncropped */
        wh = stageH;
        ww = wh * LANDSCAPE_AR;
        wl = (stageW - ww) / 2;
        wt = 0;
        wideFeather = (stageW - ww) > 6;
      }

      worldW = ww;
      worldH = wh;
      stageEl.classList.toggle('is-wide-feather', wideFeather);
      worldEl.style.left = `${wl.toFixed(1)}px`;
      worldEl.style.top = `${wt.toFixed(1)}px`;
      worldEl.style.width = `${ww.toFixed(1)}px`;
      worldEl.style.height = `${wh.toFixed(1)}px`;

      phoneLedgeEl.hidden = !isPortrait;
      if (wasPortrait !== isPortrait || round) {
        renderScene();
      }
    }

    /* ---- Render Mole ---- */
    function renderMole(animClass = '') {
      const ar = stageW / stageH;
      const wx = isPortrait ? 30.5 : (ar < 1.62 ? 19.6 : 18.0);
      const wy = isPortrait ? 28.4 : 41.2;
      const hW = isPortrait ? 16.4 : 29.0;
      const mb = boxWorld(wx, wy, hW, molePose);
      const mBase = BASE[molePose] || { cx: 0.5, span: 0.72, cy: 0.992 };

      shadowsLayer.innerHTML = [
        shadowHtml(mb, mBase.cx + 0.08, mBase.cy + 0.012, mBase.span * 1.40, 0.145, '24 34 10', true),
        shadowHtml(mb, mBase.cx,        mBase.cy + 0.004, mBase.span * 1.08, 0.088, '18 24 8',  false, 'wg-shadow--contact'),
        shadowHtml(mb, mBase.cx - mBase.span * 0.28, mBase.cy + 0.002, mBase.span * 0.46, 0.072, '14 20 6', false, 'wg-shadow--contact'),
        shadowHtml(mb, mBase.cx + mBase.span * 0.28, mBase.cy + 0.002, mBase.span * 0.46, 0.072, '14 20 6', false, 'wg-shadow--contact'),
      ].join('');

      moleLayer.innerHTML = pieceHtml(molePose, `wg-mole${animClass ? ' ' + animClass : ''}`, boxCss(mb));
    }

    /* ---- Render Garden Bed (4 Holes, Grown Things, Signs, Syllable Leaves, Pouring Can, Butterfly) ---- */
    function renderBed() {
      const holes = HOLES[devKey()];
      const parts = [];
      const gs = grownScale();
      const swayAll = phase === 'end';

      bedSlots.forEach((slot, idx) => {
        if (!slot) return;
        const h = holes[idx];

        if (slot.kind === 'stage') {
          const hBase = slot.art === ART.stageMound ? 10.2 : slot.art === ART.stageSprout ? 16.0 : 19.5;
          const dy = slot.art === ART.stageMound ? (isPortrait ? 1.0 : 1.5) : (isPortrait ? 0.8 : 1.1);
          const b = boxWorld(h.x, h.y + dy, hBase * gs * h.scale, slot.art);
          const extra = slot.art === ART.stageMound ? 'wg-stage-mound' : 'wg-grown';
          parts.push(shadowHtml(b, 0.54, 0.96, 0.85, 0.2, '24 12 4', true, 'wg-shadow--soil'));
          parts.push(pieceHtml(slot.art, `${extra}${slot.pop ? ' wg-pop-in' : ''}`, boxCss(b)));
        } else if (slot.kind === 'peeking') {
          /* Step 3: top of grown item peeking out of soil mound, plus syllable leaves */
          const gb = boxWorld(h.x, h.y + (isPortrait ? 5.2 : 8.8), 20.5 * gs * h.scale, slot.img);
          parts.push(pieceHtml(slot.img, 'wg-grown wg-grown--peeking', boxCss(gb)));
          const mb = boxWorld(h.x, h.y + (isPortrait ? 1.4 : 2.0), 9.8 * gs * h.scale, ART.stageMound);
          parts.push(shadowHtml(mb, 0.52, 0.96, 0.82, 0.22, '24 12 4', true, 'wg-shadow--soil'));
          parts.push(pieceHtml(ART.stageMound, 'wg-stage-mound', boxCss(mb)));

          /* Render tapped syllable leaves (each with distinct flip, scale 85–115%, tilt) */
          const leafLayouts = isPortrait
            ? [
                { dx: -9.0, dy: -2.0, h: 4.8, tr: 'scaleX(-1) rotate(14deg)' },
                { dx:  9.0, dy: -4.4, h: 4.3, tr: 'rotate(-10deg)' },
                { dx: -7.6, dy: -6.6, h: 4.0, tr: 'scaleX(-1) rotate(-6deg)' },
                { dx:  7.8, dy: -8.6, h: 3.8, tr: 'rotate(14deg)' },
              ]
            : [
                { dx: -5.4, dy: -3.2, h: 7.4, tr: 'scaleX(-1) rotate(14deg)' },
                { dx:  5.6, dy: -6.4, h: 6.7, tr: 'rotate(-10deg)' },
                { dx: -4.8, dy: -9.5, h: 6.2, tr: 'scaleX(-1) rotate(-6deg)' },
                { dx:  5.0, dy: -12.4, h: 5.9, tr: 'rotate(14deg)' },
              ];
          const totalShow = Math.min(4, Math.max(sylTapped, sylLeafGhostCount));
          for (let li = 0; li < totalShow; li++) {
            const lf = leafLayouts[li];
            const lb = boxWorld(h.x + lf.dx, h.y + lf.dy, lf.h, ART.syllableLeaf);
            const isGhost = li >= sylTapped;
            const isFalling = sylLeafFallingFrom >= 0 && li >= sylLeafFallingFrom;
            const isGlow = li === sylLeafGlowIdx || (sylLeafGlowIdx === 99 && !isGhost);
            const cls = `wg-syl-leaf${isGlow ? ' is-glow' : ''}${isGhost ? ' is-ghost' : ''}${isFalling ? ' is-falling' : ''}`;
            parts.push(pieceHtml(ART.syllableLeaf, cls, boxCss(lb, `transform:${lf.tr};`)));
          }
        } else if (slot.kind === 'grown') {
          const baseH = (GROWN_H_WORLD[slot.img] || 20.5) * gs * h.scale;
          const b = boxWorld(h.x, h.y, baseH, slot.img);
          parts.push(shadowHtml(b, 0.56, 0.975, 0.95, 0.24, '24 12 4', true, 'wg-shadow--soil'));
          parts.push(shadowHtml(b, 0.50, 0.955, 0.68, 0.14, '18 9 3', false, 'wg-shadow--soil wg-shadow--contact'));
          const cls = `wg-grown${slot.pop ? ' wg-pop-in' : ''}${slot.bounce ? ' wg-speak-bounce' : ''}${swayAll ? ' wg-bed-sway' : ''}`;
          parts.push(pieceHtml(slot.img, cls, boxCss(b)));

          /* Optional Step 3 glowing leaves kept briefly right as it pops out */
          if (slot.showLeaves > 0) {
            const leafLayouts = isPortrait
              ? [
                  { dx: -8.6, dy: -2.0, h: 4.6, tr: 'scaleX(-1) rotate(14deg)' },
                  { dx:  8.6, dy: -4.6, h: 4.2, tr: 'rotate(-10deg)' },
                  { dx: -8.0, dy: -8.2, h: 3.9, tr: 'scaleX(-1) rotate(-5deg)' },
                ]
              : [
                  { dx: -5.2, dy: -3.2, h: 7.4, tr: 'scaleX(-1) rotate(14deg)' },
                  { dx:  5.4, dy: -7.0, h: 6.7, tr: 'rotate(-10deg)' },
                  { dx: -4.8, dy: -11.0, h: 6.1, tr: 'scaleX(-1) rotate(-5deg)' },
                ];
            for (let li = 0; li < Math.min(3, slot.showLeaves); li++) {
              const lf = leafLayouts[li];
              const lb = boxWorld(h.x + lf.dx, h.y + lf.dy, lf.h, ART.syllableLeaf);
              parts.push(pieceHtml(ART.syllableLeaf, 'wg-syl-leaf is-glow', boxCss(lb, `transform:${lf.tr};`)));
            }
          }

          /* Step 2 wooden letter sign next to the grown thing */
          if (slot.signCh) {
            const sDx = isPortrait ? 9.2 : 6.6;
            const sDy = isPortrait ? 3.8 : 2.4;
            const sH = isPortrait ? 7.8 : 12.6;
            const sb = boxWorld(h.x + sDx, h.y + sDy, sH, ART.letterSign);
            parts.push(shadowHtml(sb, 0.56, 0.985, 0.76, 0.16, '22 11 4', false, 'wg-shadow--soil wg-shadow--contact'));
            parts.push(`<div class="wg-sign-wrap${slot.signPop ? ' wg-pop-in' : ''}" style="${boxCss(sb)}">${pieceHtml(ART.letterSign)}<span class="wg-sign-letter">${slot.signCh}</span></div>`);
          }
        }
      });

      /* Active pouring watering can over the active hole */
      if (pouringHole >= 0) {
        const h = holes[pouringHole];
        const canX = isPortrait ? Math.min(82, h.x + 18) : Math.min(92, h.x + 13.5);
        const canY = isPortrait ? h.y - 11.5 : h.y - 13.5;
        const canH = isPortrait ? 9.8 : 19.6;
        const pb = boxWorld(canX, canY, canH, ART.canPouring);
        parts.push(pieceHtml(ART.canPouring, 'wg-can-pouring', boxCss(pb)));
      }

      /* End-of-step butterfly */
      if (butterflyState) {
        const artUrl = butterflyState.open ? ART.butterflyOpen : ART.butterflyClosed;
        const bfb = boxWorld(butterflyState.x, butterflyState.y, butterflyState.h, artUrl);
        if (butterflyState.landed) {
          parts.push(shadowHtml(bfb, 0.55, 0.985, 0.75, 0.16, '36 20 8', false, 'wg-shadow--contact'));
        }
        parts.push(pieceHtml(artUrl, 'wg-butterfly', boxCss(bfb, `transform:rotate(${butterflyState.rot || 0}deg);`)));
      }

      bedLayer.innerHTML = parts.join('');

      /* Invisible interactive hit area over the active planting hole */
      const ah = holes[activeHole];
      if (ah && (phase === 'pick' || phase === 'water')) {
        const hw = isPortrait ? 28 : 16;
        const hh = isPortrait ? 13 : 16;
        const hb = { left: ah.x - hw / 2, top: ah.y - hh * 0.65, width: hw, height: hh };
        const showRing = (phase === 'pick' && listenedIdx >= 0) || phase === 'water';
        hitsLayer.innerHTML = `<button type="button" class="wg-hole-hit${showRing ? ' is-drop-ready' : ''}" id="wg-active-hole" style="${boxCss(hb)}" aria-label="${t.holeAria}"></button>`;
        const hitBtn = hitsLayer.querySelector('#wg-active-hole');
        if (hitBtn) {
          hitBtn.addEventListener('click', () => {
            if (busy) return;
            if (phase === 'pick' && listenedIdx >= 0) {
              plantChoice(listenedIdx);
            } else if (phase === 'water') {
              triggerWatering();
            }
          });
        }
      } else {
        hitsLayer.innerHTML = '';
      }
    }

    /* ---- Render Front Wooden Ledge (Packets + Can OR Leaf Drum + Flower Bell) ---- */
    function renderLedge() {
      ledgeShadowsLayer.innerHTML = '';
      ledgeLayer.innerHTML = '';
      phoneLedgeEl.innerHTML = '';
      if (!round) return;

      const isDrumStep = round.step === 3;
      const showCan = round.step === 1 || round.step === 4;
      const container = isPortrait ? phoneLedgeEl : ledgeLayer;
      const shadowContainer = isPortrait ? phoneLedgeEl : ledgeShadowsLayer;

      const ledgeBox = (spec, hVal, artUrl) =>
        isPortrait
          ? boxStagePx(spec.cxPx, spec.bottomPx, hVal, artUrl)
          : boxWorld(spec.cx, spec.bottom, hVal, artUrl);

      if (isDrumStep) {
        /* Step 3: Leaf Drum + Flower Bell */
        const drumSpec = isPortrait
          ? { cxPx: stageW * 0.31, bottomPx: stageH * 0.875, h: stageH * 0.135 }
          : { cx: 43.0, bottom: 82.2, h: stageH < 360 ? 20.5 : 18.4 };
        const bellSpec = isPortrait
          ? { cxPx: stageW * 0.69, bottomPx: stageH * 0.88, h: stageH * 0.17 }
          : { cx: 65.5, bottom: 82.0, h: stageH < 360 ? 24.5 : 22.8 };

        const db = ledgeBox(drumSpec, drumSpec.h, ART.leafDrum);
        const dBase = BASE[ART.leafDrum];
        shadowContainer.insertAdjacentHTML('beforeend',
          shadowHtml(db, dBase.cx + 0.08, dBase.cy + 0.014, dBase.span * 1.65, 0.24, '36 18 5', true) +
          shadowHtml(db, dBase.cx,        dBase.cy + 0.005, dBase.span * 1.18, 0.14, '20 9 3', false, 'wg-shadow--contact')
        );
        container.insertAdjacentHTML('beforeend',
          `<button type="button" class="wg-tool-btn" id="wg-drum-btn" style="${boxCss(db)}" aria-label="${t.drumAria}">${pieceHtml(ART.leafDrum)}</button>`
        );

        const bellArt = bellRinging ? ART.flowerBellRinging : ART.flowerBellIdle;
        const bb = ledgeBox(bellSpec, bellSpec.h, bellArt);
        const bBase = BASE[bellArt];
        shadowContainer.insertAdjacentHTML('beforeend',
          shadowHtml(bb, bBase.cx + 0.07, bBase.cy + 0.012, bBase.span * 1.55, 0.15, '36 18 5', true) +
          shadowHtml(bb, bBase.cx,        bBase.cy + 0.004, bBase.span * 1.14, 0.095, '20 9 3', false, 'wg-shadow--contact')
        );
        container.insertAdjacentHTML('beforeend',
          `<button type="button" class="wg-tool-btn${sylTapped > 0 && phase === 'drum' ? ' is-ready' : ''}" id="wg-bell-btn" style="${boxCss(bb)}" aria-label="${t.bellAria}">${pieceHtml(bellArt)}</button>`
        );

        const drumBtn = container.querySelector('#wg-drum-btn');
        const bellBtn = container.querySelector('#wg-bell-btn');
        drumBtn?.addEventListener('click', () => handleDrumTap(drumBtn));
        bellBtn?.addEventListener('click', () => handleBellTap(bellBtn));
        return;
      }

      /* Steps 1, 2, 4: Three seed packets on the wooden front ledge */
      const packetH = isPortrait
        ? (showCan ? stageH * 0.15 : stageH * 0.156)
        : (stageH < 360 ? 22.0 : 19.5);
      const packetSlots = isPortrait
        ? [
            { cxPx: stageW * 0.225, bottomPx: stageH * (showCan ? 0.788 : 0.865), rot: -1.4 },
            { cxPx: stageW * 0.500, bottomPx: stageH * (showCan ? 0.792 : 0.870), rot: 0.6 },
            { cxPx: stageW * 0.775, bottomPx: stageH * (showCan ? 0.788 : 0.865), rot: 1.4 },
          ]
        : [
            { cx: 33.0, bottom: 82.0, rot: -1.5 },
            { cx: 49.5, bottom: 82.2, rot: 0.8 },
            { cx: 66.0, bottom: 82.0, rot: 1.5 },
          ];

      round.choices.forEach((choice, idx) => {
        const slot = packetSlots[idx];
        const pb = ledgeBox(slot, packetH, choice.packetArt);
        const rotCss = `transform:rotate(${slot.rot}deg);--rot:${slot.rot}deg;`;
        const isHidden = plantedIdx === idx;
        if (!isHidden) {
          shadowContainer.insertAdjacentHTML('beforeend',
            shadowHtml(pb, 0.58, 1.008, 1.14, 0.16,  '36 18 5', true,  '', rotCss) +
            shadowHtml(pb, 0.50, 0.996, 0.98, 0.088, '20 9 3',  false, 'wg-shadow--contact', rotCss)
          );
        }

        const faceHtml = choice.kind === 'letter'
          ? `<span class="wg-packet-letter">${choice.ch}</span>`
          : `<img src="${choice.item.img}" alt="" draggable="false">`;
        const ariaLabel = choice.kind === 'letter'
          ? choice.ch
          : (lang === 'he' ? choice.item.he : choice.item.en);

        const cls = `wg-packet-btn${listenedIdx === idx && phase === 'pick' ? ' is-selected' : ''}${isHidden ? ' is-hidden' : ''}`;
        container.insertAdjacentHTML('beforeend', `
          <button type="button" class="${cls}" data-choice-idx="${idx}" style="${boxCss(pb, rotCss)}" aria-label="${ariaLabel}">
            ${pieceHtml(choice.packetArt)}
            <div class="wg-packet-face">${faceHtml}</div>
          </button>
        `);
      });

      /* Wire tap-to-listen, double-tap-to-plant, and drag-to-hole on every packet */
      container.querySelectorAll('.wg-packet-btn').forEach((btn) => {
        const idx = Number(btn.dataset.choiceIdx);
        EDKit.drag(btn, {
          onTap: () => handlePacketTap(idx, btn),
          onDrop: (under) => handlePacketDrop(idx, under, btn),
        });
      });

      /* Watering can (Steps 1 & 4) */
      if (showCan) {
        const canSpec = isPortrait
          ? { cxPx: stageW * 0.74, bottomPx: stageH * 0.905, h: stageH * 0.102 }
          : { cx: 83.2, bottom: 81.8, h: stageH < 360 ? 20.5 : 18.8 };
        const cb = ledgeBox(canSpec, canSpec.h, ART.canIdle);
        const cBase = BASE[ART.canIdle];
        const canHidden = pouringHole >= 0;
        if (!canHidden) {
          shadowContainer.insertAdjacentHTML('beforeend',
            shadowHtml(cb, cBase.cx + 0.08, cBase.cy + 0.014, cBase.span * 1.65, 0.24, '36 18 5', true) +
            shadowHtml(cb, cBase.cx,        cBase.cy + 0.004, cBase.span * 1.18, 0.135, '20 9 3', false, 'wg-shadow--contact')
          );
        }
        container.insertAdjacentHTML('beforeend', `
          <button type="button" class="wg-tool-btn${phase === 'water' ? ' is-ready' : ''}${canHidden ? ' is-hidden' : ''}" id="wg-can-btn" style="${boxCss(cb)}" aria-label="${t.waterAria}">
            ${pieceHtml(ART.canIdle)}
          </button>
        `);
        const canBtn = container.querySelector('#wg-can-btn');
        if (canBtn) {
          EDKit.drag(canBtn, {
            onTap: () => handleCanInteract(),
            onDrop: (under) => {
              if (phase !== 'water' || busy) return;
              if (under && (under.closest('#wg-world') || under.closest('#wg-active-hole'))) {
                triggerWatering();
              }
            },
          });
        }
      }
    }

    function renderScene(moleAnim = '') {
      renderMole(moleAnim);
      renderBed();
      renderLedge();
    }

    /* ---- Code-Only Visual Effects (soil puffs, water drops, sparkles, chime rings) ---- */
    function spawnSoilPuff(holeIdx) {
      const h = HOLES[devKey()][holeIdx];
      if (!h) return;
      for (let i = 0; i < 7; i++) {
        const p = document.createElement('span');
        p.className = 'wg-puff';
        const sz = isPortrait ? (14 + Math.random() * 14) : (18 + Math.random() * 18);
        const dx = (Math.random() - 0.5) * 44;
        const dy = -(12 + Math.random() * 24);
        p.style.cssText = `left:${(h.x + (Math.random() - 0.5) * 7).toFixed(2)}%;top:${(h.y - 1).toFixed(2)}%;width:${sz.toFixed(0)}px;height:${sz.toFixed(0)}px;--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;`;
        fxLayer.appendChild(p);
        tm.later(() => p.remove(), 700);
      }
    }

    function spawnWaterDrops(holeIdx) {
      const h = HOLES[devKey()][holeIdx];
      if (!h) return;
      for (let i = 0; i < 10; i++) {
        tm.later(() => {
          const d = document.createElement('span');
          d.className = 'wg-drop';
          const sx = h.x + (isPortrait ? 7 : 4.5) + (Math.random() - 0.5) * 3.2;
          const sy = h.y - (isPortrait ? 13 : 16) + (Math.random() - 0.5) * 2;
          const w = isPortrait ? 1.8 : 0.85;
          d.style.cssText = `left:${sx.toFixed(2)}%;top:${sy.toFixed(2)}%;width:${w}%;aspect-ratio:0.72;`;
          fxLayer.appendChild(d);
          tm.later(() => d.remove(), 560);
        }, i * 65);
      }
    }

    function spawnSparkles(holeIdx) {
      const h = HOLES[devKey()][holeIdx];
      if (!h) return;
      const offsets = isPortrait
        ? [[-11, -13], [11, -11], [0, -18], [-8, -6], [9, -5]]
        : [[-6, -18], [6, -16], [0, -24], [-5, -9], [5, -10]];
      offsets.forEach(([dx, dy], i) => {
        tm.later(() => {
          const s = document.createElement('span');
          s.className = 'wg-sparkle';
          s.style.left = `${(h.x + dx).toFixed(2)}%`;
          s.style.top = `${(h.y + dy).toFixed(2)}%`;
          fxLayer.appendChild(s);
          tm.later(() => s.remove(), 1000);
        }, i * 75);
      });
    }

    function spawnChimeRing() {
      const bellBtn = (isPortrait ? phoneLedgeEl : ledgeLayer).querySelector('#wg-bell-btn');
      if (!bellBtn) return;
      const br = bellBtn.getBoundingClientRect();
      const wr = worldEl.getBoundingClientRect();
      const cxPct = ((br.left + br.width * 0.65 - wr.left) / wr.width) * 100;
      const cyPct = ((br.top + br.height * 0.42 - wr.top) / wr.height) * 100;
      const ring = document.createElement('span');
      ring.className = 'wg-chime-ring';
      ring.style.cssText = `left:${cxPct.toFixed(2)}%;top:${cyPct.toFixed(2)}%;width:${isPortrait ? 14 : 6}%;aspect-ratio:1;`;
      fxLayer.appendChild(ring);
      tm.later(() => ring.remove(), 760);
    }

    /* ---- Packet flight helper (zero jump/flash between ledge and hole) ---- */
    function getHoleScreenRect(holeIdx) {
      const h = HOLES[devKey()][holeIdx];
      const wr = worldEl.getBoundingClientRect();
      const cx = wr.left + (h.x / 100) * wr.width;
      const cy = wr.top + (h.y / 100) * wr.height;
      return { cx, cy };
    }

    function animatePacketFlight(choiceIdx, toHole, done) {
      const container = isPortrait ? phoneLedgeEl : ledgeLayer;
      const btn = container.querySelector(`.wg-packet-btn[data-choice-idx="${choiceIdx}"]`);
      if (!btn) { done(); return; }
      const br = btn.getBoundingClientRect();
      const holePt = getHoleScreenRect(activeHole);
      const clone = document.createElement('div');
      clone.className = 'wg-fly-packet';
      clone.innerHTML = btn.innerHTML;

      if (toHole) {
        clone.style.cssText = `left:${br.left}px;top:${br.top}px;width:${br.width}px;height:${br.height}px;transform:scale(1) rotate(0deg);opacity:1;`;
        btn.classList.add('is-hidden');
        document.body.appendChild(clone);
        void clone.offsetWidth;
        clone.style.left = `${holePt.cx - br.width / 2}px`;
        clone.style.top = `${holePt.cy - br.height * 0.72}px`;
        clone.style.transform = 'scale(0.68) rotate(-14deg)';
        clone.style.opacity = '0.92';
      } else {
        clone.style.cssText = `left:${holePt.cx - br.width / 2}px;top:${holePt.cy - br.height * 0.72}px;width:${br.width}px;height:${br.height}px;transform:scale(0.68) rotate(-12deg);opacity:0.95;`;
        document.body.appendChild(clone);
        void clone.offsetWidth;
        clone.style.left = `${br.left}px`;
        clone.style.top = `${br.top}px`;
        clone.style.transform = 'scale(1) rotate(0deg)';
        clone.style.opacity = '1';
      }

      tm.later(() => {
        clone.remove();
        done();
      }, 390);
    }

    /* ---- Interaction: Packets (Steps 1, 2, 4) ---- */
    function handlePacketTap(idx, btn) {
      if (busy || phase !== 'pick') return;
      const choice = round.choices[idx];
      if (!choice) return;
      sfxTap();

      /* Double tap on an already-listened packet plants it immediately! */
      if (listenedIdx === idx) {
        plantChoice(idx);
        return;
      }

      listenedIdx = idx;
      renderLedge();
      renderBed(); // reveals subtle target ring on active hole so child can also tap hole

      if (choice.kind === 'letter') {
        const lObj = window.EDVoiceLines && EDVoiceLines.letter(choice.ch);
        if (lObj) speak([lObj]);
      } else {
        speak([choice.item.voice]);
      }
    }

    function handlePacketDrop(idx, under, btn) {
      if (busy || phase !== 'pick') return;
      const droppedOnBed = Boolean(under && (under.closest('#wg-world') || under.closest('#wg-active-hole')));
      if (droppedOnBed) {
        sfxTap();
        plantChoice(idx);
      } else {
        /* Dropped outside bed: just listen to it gently */
        handlePacketTap(idx, btn);
      }
    }

    async function plantChoice(idx) {
      if (busy || phase !== 'pick') return;
      const choice = round.choices[idx];
      if (!choice) return;
      const gen = roundGen;
      busy = true;
      listenedIdx = -1;

      await new Promise((resolve) => animatePacketFlight(idx, true, resolve));
      if (gen !== roundGen) return;

      sfxSoilPuff();
      spawnSoilPuff(activeHole);

      /* WRONG PICK: before watering, packet hops gently back out, mole tilts head ("hmm"), says why! */
      if (!choice.isRight) {
        wrongCount += 1;
        molePose = ART.moleHmm;
        renderMole('is-hmm');
        sfxGentleHmm();

        await sleep(220);
        if (gen !== roundGen) return;

        await new Promise((resolve) => animatePacketFlight(idx, false, resolve));
        if (gen !== roundGen) return;

        plantedIdx = -1;
        renderBed();
        renderLedge();

        /* Second wrong try makes the right packet wiggle once (a friendly hint) */
        if (wrongCount >= 2) {
          const rightIdx = round.choices.findIndex((c) => c.isRight);
          const container = isPortrait ? phoneLedgeEl : ledgeLayer;
          const rBtn = container.querySelector(`.wg-packet-btn[data-choice-idx="${rightIdx}"]`);
          if (rBtn) {
            rBtn.classList.remove('is-hint');
            void rBtn.offsetWidth;
            rBtn.classList.add('is-hint');
          }
        }

        /* Speak exact gentle reason why */
        if (round.step === 1) {
          const soundMap = lang === 'he' ? SOUNDS_HE : SOUNDS_EN;
          const pSoundCode = lang === 'he' ? choice.item.heSound : choice.item.enSound;
          const pSnd = soundMap[pSoundCode];
          const seq = ['wg-hmm', choice.item.voice, 'wg-starts-other', pSnd ? pSnd.snd : null, 'wg-we-need', round.soundMeta.snd];
          speak(seq);
        } else if (round.step === 2) {
          const pickedL = EDVoiceLines.letter(choice.ch);
          const targetL = EDVoiceLines.letter(round.targetLetter);
          speak(['wg-hmm', 'wg-s2-that-is', pickedL, 'wg-s2-need-letter', targetL]);
        } else if (round.step === 4) {
          speak(['wg-hmm', choice.item.voice, 'wg-s4-no-rhyme', round.anchor.voice, 'wg-listen-again']);
        }

        tm.later(() => {
          if (gen !== roundGen) return;
          busy = false;
        }, 420);
        return;
      }

      /* RIGHT PICK! */
      plantedIdx = idx;

      /* Step 2: grown item is ALREADY in the hole; wooden letter sign pops up next to it! */
      if (round.step === 2) {
        phase = 'done';
        bedSlots[activeHole] = {
          kind: 'grown',
          img: round.targetItem.img,
          signCh: round.targetLetter,
          signPop: true,
        };
        molePose = ART.moleCheering;
        renderScene('is-bouncing');
        spawnSparkles(activeHole);
        sfxPopGrow();

        const targetL = EDVoiceLines.letter(round.targetLetter);
        await speak(['wg-yes', round.targetItem.voice, 'wg-s2-right', targetL]);
        if (gen !== roundGen) return;
        await sleep(450);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Steps 1 & 4: soil mound appears, watering can wiggles! */
      bedSlots[activeHole] = { kind: 'stage', art: ART.stageMound, pop: true };
      phase = 'water';
      molePose = ART.moleWaiting;
      renderScene();
      busy = false;

      /* Gentle spoken nudge if the child doesn't tap the wiggling watering can within 2.4s */
      tm.later(() => {
        if (gen !== roundGen || phase !== 'water') return;
        speak(['wg-water-now']);
      }, 2400);
    }

    function handleCanInteract() {
      if (busy) return;
      if (phase === 'water') {
        triggerWatering();
      } else {
        /* Playful idle wiggle if tapped before planting */
        sfxTap();
        const canBtn = (isPortrait ? phoneLedgeEl : ledgeLayer).querySelector('#wg-can-btn');
        if (canBtn) {
          canBtn.classList.remove('is-tapped');
          void canBtn.offsetWidth;
          canBtn.classList.add('is-tapped');
        }
      }
    }

    async function triggerWatering() {
      if (busy || phase !== 'water') return;
      const gen = roundGen;
      busy = true;
      phase = 'growing';
      pouringHole = activeHole;
      renderScene();
      sfxWater();
      spawnWaterDrops(activeHole);

      await sleep(420);
      if (gen !== roundGen) return;
      bedSlots[activeHole] = { kind: 'stage', art: ART.stageSprout, pop: true };
      renderBed();

      await sleep(360);
      if (gen !== roundGen) return;
      bedSlots[activeHole] = { kind: 'stage', art: ART.stageBud, pop: true };
      renderBed();

      await sleep(380);
      if (gen !== roundGen) return;

      /* Pop! The grown thing emerges with sparkles and says its name! */
      pouringHole = -1;
      phase = 'done';
      bedSlots[activeHole] = { kind: 'grown', img: round.targetItem.img, pop: true };
      molePose = ART.moleCheering;
      renderScene('is-bouncing');
      spawnSparkles(activeHole);
      sfxPopGrow();

      if (round.step === 1) {
        await speak([round.targetItem.voice, 'wg-praise-starts', round.soundMeta.snd]);
      } else if (round.step === 4) {
        /* Anchor + rhyming partner bounce and say their names together! */
        const anchorHole = activeHole - 1;
        if (bedSlots[anchorHole]) bedSlots[anchorHole].bounce = true;
        renderBed();
        await speak([round.anchor.voice, round.targetItem.voice, 'wg-s4-rhyme-yes']);
        if (bedSlots[anchorHole]) bedSlots[anchorHole].bounce = false;
      }

      if (gen !== roundGen) return;
      await sleep(480);
      if (gen !== roundGen) return;
      advanceRound();
    }

    /* ---- Interaction: Step 3 (Leaf Drum + Flower Bell) ---- */
    function handleDrumTap(drumBtn) {
      if (busy || phase !== 'drum') return;
      sfxDrum(sylTapped);
      if (sylTapped < 4) {
        sylTapped += 1;
        sylLeafGlowIdx = -1;
        sylLeafGhostCount = 0;
        sylLeafFallingFrom = -1;
        molePose = ART.moleClapping;
        renderScene('is-clapping');
        const btnNow = (isPortrait ? phoneLedgeEl : ledgeLayer).querySelector('#wg-drum-btn');
        if (btnNow) {
          btnNow.classList.remove('is-tapped');
          void btnNow.offsetWidth;
          btnNow.classList.add('is-tapped');
        }
      } else {
        /* Already at max 4 leaves: gentle drum thump */
        drumBtn.classList.remove('is-tapped');
        void drumBtn.offsetWidth;
        drumBtn.classList.add('is-tapped');
      }
    }

    async function handleBellTap(bellBtn) {
      if (busy || phase !== 'drum') return;
      const gen = roundGen;

      if (sylTapped === 0) {
        sfxBell(false);
        bellRinging = true;
        renderLedge();
        spawnChimeRing();
        speak(['wg-s3-tap-first']);
        tm.later(() => {
          if (gen !== roundGen) return;
          bellRinging = false;
          renderLedge();
        }, 550);
        return;
      }

      busy = true;
      bellRinging = true;
      const isRight = sylTapped === round.count;
      sfxBell(isRight);
      renderLedge();
      spawnChimeRing();

      /* Glow leaves one by one while each syllable is spoken! */
      if (isRight) {
        for (let i = 0; i < round.sylKeys.length; i++) {
          if (gen !== roundGen) return;
          sylLeafGlowIdx = i;
          renderBed();
          await speak([round.sylKeys[i]]);
          await sleep(140);
        }
        if (gen !== roundGen) return;

        /* The thing grows out with sparkles and joyful mole cheering! */
        phase = 'done';
        bellRinging = false;
        bedSlots[activeHole] = { kind: 'grown', img: round.item.img, pop: true, showLeaves: round.count };
        molePose = ART.moleCheering;
        renderScene('is-bouncing');
        spawnSparkles(activeHole);
        sfxPopGrow();

        const cntKey = round.count === 1 ? 'wg-s3-cnt-1' : round.count === 2 ? 'wg-s3-cnt-2' : 'wg-s3-cnt-3';
        await speak([round.item.voice, cntKey]);
        if (gen !== roundGen) return;

        /* Clear temporary syllable leaves so bed stays clean for next round */
        if (bedSlots[activeHole]) bedSlots[activeHole].showLeaves = 0;
        renderBed();
        await sleep(420);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* WRONG NUMBER: gentle mole "hmm", glow syllables, show missing leaf sprout or extra leaf falling off! */
      wrongCount += 1;
      molePose = ART.moleHmm;
      renderMole('is-hmm');
      sfxGentleHmm();

      if (sylTapped < round.count) {
        /* Show missing leaves sprouting gently as faint ghosts while speaking each syllable */
        sylLeafGhostCount = round.count;
      } else {
        /* Extra leaves gently fall off */
        sylLeafFallingFrom = round.count;
      }
      renderBed();

      for (let i = 0; i < round.sylKeys.length; i++) {
        if (gen !== roundGen) return;
        sylLeafGlowIdx = i;
        renderBed();
        sfxClap();
        await speak([round.sylKeys[i]]);
        await sleep(160);
      }
      if (gen !== roundGen) return;

      await speak(['wg-s3-try-again']);
      if (gen !== roundGen) return;

      /* Reset leaves so the child can try again cleanly */
      bellRinging = false;
      sylTapped = 0;
      sylLeafGlowIdx = -1;
      sylLeafGhostCount = 0;
      sylLeafFallingFrom = -1;
      molePose = wrongCount >= 2 ? ART.moleClapping : ART.moleAsking;
      renderScene();
      busy = false;
    }

    /* ---- Round Lifecycle & End-of-Step Butterfly Celebration ---- */
    async function startRound(idx) {
      tm.clear();
      if (butterflyTimer) { clearInterval(butterflyTimer); butterflyTimer = null; }
      roundGen += 1;
      const gen = roundGen;

      roundIdx = idx;
      round = rounds[idx];
      busy = false;
      listenedIdx = -1;
      plantedIdx = -1;
      wrongCount = 0;
      sylTapped = 0;
      sylLeafGlowIdx = -1;
      sylLeafGhostCount = 0;
      sylLeafFallingFrom = -1;
      bellRinging = false;
      pouringHole = -1;
      butterflyState = null;

      dotsPill.innerHTML = EDKit.dots(rounds.length, idx);

      if (round.step === 1) {
        activeHole = idx;
        phase = 'pick';
        molePose = ART.moleAsking;
        askTextEl.textContent = t.askStep1(round.soundMeta.label);
        currentTaskVoice = [round.soundMeta.ask];
        renderScene();
        speak(currentTaskVoice);
      } else if (round.step === 2) {
        activeHole = idx;
        phase = 'pick';
        molePose = ART.moleWaiting;
        /* Thing grows by itself in the active hole first! */
        bedSlots[activeHole] = { kind: 'grown', img: round.targetItem.img, pop: true };
        const wText = lang === 'he' ? round.targetItem.he : round.targetItem.en;
        askTextEl.textContent = t.askStep2(wText, round.targetLetter);
        const targetL = EDVoiceLines.letter(round.targetLetter);
        currentTaskVoice = ['wg-s2-look', round.targetItem.voice, 'wg-s2-which', targetL];
        renderScene();
        spawnSoilPuff(activeHole);
        sfxSoilPuff();
        speak(currentTaskVoice);
      } else if (round.step === 3) {
        activeHole = idx;
        phase = 'drum';
        molePose = round.clapsWithMole ? ART.moleClapping : ART.moleAsking;
        bedSlots[activeHole] = { kind: 'peeking', img: round.item.img };
        const wText = lang === 'he' ? round.item.he : round.item.en;
        askTextEl.textContent = t.askStep3(wText);
        currentTaskVoice = round.clapsWithMole
          ? ['wg-s3-clap-intro', ...round.sylKeys, 'wg-s3-drum-go']
          : ['wg-s3-clap-intro', round.item.voice, 'wg-s3-drum-go'];
        renderScene();

        if (round.clapsWithMole) {
          /* Rounds 1–2: mole claps slowly with each syllable! */
          await speak(['wg-s3-clap-intro']);
          for (let i = 0; i < round.sylKeys.length; i++) {
            if (gen !== roundGen) return;
            sfxClap();
            renderMole('is-clapping');
            await speak([round.sylKeys[i]]);
            await sleep(160);
          }
          if (gen !== roundGen) return;
          speak(['wg-s3-drum-go']);
        } else {
          speak(currentTaskVoice);
        }
      } else if (round.step === 4) {
        /* Pair layout: Rounds 0 & 2 use Holes 0 (anchor) + 1 (plant); Rounds 1 & 3 use Holes 2 + 3. */
        if (idx === 0 || idx === 2) {
          bedSlots = [null, null, null, null];
        }
        const anchorHole = (idx % 2 === 0) ? 0 : 2;
        activeHole = anchorHole + 1;
        bedSlots[anchorHole] = { kind: 'grown', img: round.anchor.img, pop: true };
        phase = 'pick';
        molePose = ART.moleAsking;
        const aText = lang === 'he' ? round.anchor.he : round.anchor.en;
        askTextEl.textContent = t.askStep4(aText);
        currentTaskVoice = ['wg-s4-ask', round.anchor.voice];
        renderScene();
        speak(currentTaskVoice);
      }
    }

    async function advanceRound() {
      const gen = roundGen;
      if (roundIdx + 1 < rounds.length) {
        startRound(roundIdx + 1);
        return;
      }

      /* End of step: whole bed sways, butterfly flies in and lands, then EDKit.end! */
      phase = 'end';
      busy = true;
      dotsPill.innerHTML = EDKit.dots(rounds.length, rounds.length);
      molePose = ART.moleCheering;

      /* Start butterfly fluttering in from upper-left */
      butterflyState = {
        x: isPortrait ? 18 : 26,
        y: isPortrait ? 18 : 22,
        h: isPortrait ? 6.4 : 9.4,
        open: true,
        landed: false,
        rot: 10,
      };
      renderScene('is-bouncing');
      sfxButterfly();

      let wingOpen = true;
      butterflyTimer = setInterval(() => {
        if (!butterflyState || butterflyState.landed) return;
        wingOpen = !wingOpen;
        butterflyState.open = wingOpen;
        renderBed();
      }, 170);

      /* Fly butterfly smoothly across to land on the garden bed */
      tm.later(() => {
        if (gen !== roundGen || !butterflyState) return;
        butterflyState.x = isPortrait ? 52 : 74;
        butterflyState.y = isPortrait ? 33 : 44.5;
        butterflyState.rot = -6;
        renderBed();
      }, 90);

      tm.later(() => {
        if (gen !== roundGen || !butterflyState) return;
        butterflyState.landed = true;
        butterflyState.open = false;
        butterflyState.rot = 0;
        if (butterflyTimer) { clearInterval(butterflyTimer); butterflyTimer = null; }
        renderBed();
        spawnSparkles(activeHole);
      }, 1180);

      await speak(['wg-garden-full']);
      if (gen !== roundGen) return;

      await sleep(750);
      if (gen !== roundGen) return;

      endOverlay.hidden = false;
      EDKit.end(endOverlay, ctx, lang, t.done);
    }

    /* ---- Wire HUD & Resize ---- */
    sayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentTaskVoice) speak(currentTaskVoice);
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
    bedSlots = [null, null, null, null];
    endOverlay.hidden = true;
    if (mode === 'step1') rounds = buildStep1Rounds(lang);
    else if (mode === 'step2') rounds = buildStep2Rounds(lang);
    else if (mode === 'step3') rounds = buildStep3Rounds(lang);
    else rounds = buildStep4Rounds(lang);

    applyLayout();
    startRound(0);

    /* Read-only debug helper for automated Playwright playthrough tests */
    stageEl._wgDebug = {
      getState: () => ({
        mode,
        lang,
        isPortrait,
        roundIdx,
        totalRounds: rounds.length,
        phase,
        busy,
        wrongCount,
        sylTapped,
        activeHole,
        round,
        endVisible: !endOverlay.hidden,
      }),
    };

    cleanupFn = () => {
      roundGen += 1;
      tm.clear();
      document.querySelectorAll('.wg-fly-packet').forEach((el) => el.remove());
      if (butterflyTimer) { clearInterval(butterflyTimer); butterflyTimer = null; }
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      if (window.EDVoice) EDVoice.stop();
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

  EDGames.register('word-garden', { sets: SETS, mount, unmount });
})();
