/* The game catalog — the single source of truth for the grid and the game page.
   Adding a game means adding an entry here and a module, as described in
   docs/ACCOUNTS.md for basic and pro games.
   Set status to 'ready' once that module exists; until then it shows as 'soon'.

   Every piece of text a child or a parent reads is written in both languages,
   { he, en }, and rendered through EDLang.pick.

   `sound: true` marks a game that makes its own sounds (the listening games):
   the site's tune stops while it is open. Every other game plays with the tune
   under it.

   `tier` is the plan a game belongs to, see assets/tiers.js. No `tier` means it
   is open to everyone, with no account. */

const SUBJECTS = [
  { id: 'letters', label: { he: 'אותיות ומילים',  en: 'Letters & words'   }, emoji: '🔤' },
  { id: 'numbers', label: { he: 'מספרים וחשבון',  en: 'Numbers & counting' }, emoji: '🔢' },
  { id: 'shapes',  label: { he: 'צורות וצבעים',   en: 'Shapes & colors'   }, emoji: '🎨' },
  { id: 'memory',  label: { he: 'זיכרון וחשיבה',  en: 'Memory & thinking' }, emoji: '🧩' },
  { id: 'nature',  label: { he: 'חיות וטבע',      en: 'Animals & nature'  }, emoji: '🦋' },
  { id: 'music',   label: { he: 'צלילים ומוזיקה', en: 'Sounds & music'    }, emoji: '🎵' },
  { id: 'computer', label: { he: 'מקלדת ועכבר',   en: 'Keyboard & mouse'  }, emoji: '💻' },
  { id: 'fairytale', label: { he: 'נסיכות וקסמים', en: 'Princesses & magic' }, emoji: '👑' },
  { id: 'english', label: { he: 'אנגלית',  en: 'English' }, emoji: '💬' },
  { id: 'math',    label: { he: 'חשבון',   en: 'Maths'   }, emoji: '🧮' },
  { id: 'logic',   label: { he: 'לוגיקה',  en: 'Logic'   }, emoji: '💡' },
];

/* Age groups the filter offers. A game matches a group when their ranges overlap,
   so a 3–5 game shows up under both "3–4" and "5–6".

   "gan" sits in the middle of the catalog's whole 3–8 span, so every game's range
   passes through age 5 or 6 somewhere — the plain overlap test that correctly
   narrows the two edge groups matches 100% of games here, making the chip a no-op.
   matchMin/matchMax (optional, fall back to min/max) let a group ask for more than
   a one-year graze at its own edge: "gan" requires the game to actually reach the
   middle of the bracket (age 5.5), not merely touch age 5 or age 6 in passing. */
const AGE_GROUPS = [
  { id: 'tots',    label: { he: 'גיל 3–4', en: 'Ages 3–4' }, emoji: '🍼', min: 3, max: 4 },
  { id: 'gan',     label: { he: 'גיל 5–6', en: 'Ages 5–6' }, emoji: '🧸', min: 5, max: 6, matchMin: 5.5, matchMax: 5.5 },
  { id: 'school',  label: { he: 'גיל 7–8', en: 'Ages 7–8' }, emoji: '🎒', min: 7, max: 8 },
];

const GAMES = [
  {
    id: 'whispering-woods',
    title: { he: 'פנס היער הלוחש', en: 'The Lantern in the Whispering Woods' },
    emoji: '🏮',
    subject: 'nature',
    ageMin: 3, ageMax: 4,
    blurb: {
      he: 'מאירים בפנס החם ביער בלילה ומוצאים ינשופים, קיפודים, ארנבים, צפרדעים, סנאים ועכברונים שמסתתרים מאחורי עלים, פטריות וגזעים!',
      en: 'Shine your warm lantern in the night woods to find and count owls, hedgehogs, bunnies, frogs, squirrels, and little mice hiding behind leaves, mushrooms, and logs!',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'stream-crossing',
    title: { he: 'גשר הנחל הקטן', en: 'The Woodland Stream Crossing' },
    emoji: '🐻',
    subject: 'shapes',
    ageMin: 3, ageMax: 4,
    blurb: {
      he: 'עוזרים לדובון הקטן לחצות את הנחל הביתה! בוחרים את האבן הנכונה לפי גודל, ספירה או צורה ובונים יחד גשר מעל המים.',
      en: 'Help Little Bear cross the stream to his cozy burrow! Pick the matching stone by size, count, or shape to build a bridge across the water.',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'sun-mirror-valley',
    title: { he: 'עמק מראות השמש', en: 'The Sun-Mirror Valley' },
    emoji: '☀️',
    subject: 'logic',
    ageMin: 6, ageMax: 8,
    blurb: {
      he: 'מכוונים מראת אבן ומפצלים את קרן השמש דרך גביש זוהר כדי להאיר את החממה, לסובב את טחנת המים ולפתוח את הפרחים בעמק.',
      en: 'Turn a stone mirror and split the sunbeam through a glowing crystal to light up the greenhouse, spin the watermill, and open the valley flowers.',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'circuit-lab',
    title: { he: 'מעבדת החשמל והמכונות', en: 'Circuit Lab' },
    emoji: '⚡',
    subject: 'logic',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'מחברים חוטים וסוגרים מפסקים על שולחן הסדנה כדי להדליק נורה, להפעיל מאוורר שמשיט סירה ולהרים קופסה עם מנוף מגנט!',
      en: 'Join wires and flip big switches on the workbench to light a bulb, blow a little boat across the water, and lift a box with a magnet crane!',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'potion-lab',
    title: { he: 'מעבדת השיקויים של מוקו', en: "Moko's Magic Potion Lab" },
    emoji: '🧪',
    subject: 'numbers',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'מוזגים שיקויים לקדרה עד הקו, חותכים פירות לחתיכות ונותנים למוקו לשתות כדי לראות למה הוא הופך!',
      en: 'Pour potions into the cauldron up to the line, cut fruit into pieces, and give Moko a drink to see what he turns into!',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'star-factory',
    title: { he: 'מפעל הכוכבים', en: 'The Star Factory' },
    emoji: '🌟',
    subject: 'numbers',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'מחברים וחותכים קוביות מספרים כדי לבנות גשר באורך הנכון — ורואים את כדור הכוכב מתגלגל אל לומי הרובוט!',
      en: 'Join and split number blocks to build a bridge of the right length — then watch the star roll across to Lumi the robot!',
    },
    sound: true,
    fullscreen: true,
    status: 'ready',
  },
  {
    id: 'color-pop',
    title: { he: 'פיצוץ צבעים', en: 'Color Pop' },
    emoji: '🎈',
    subject: 'shapes',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'מוצאים את הבלון בצבע הנכון ומפוצצים אותו בלחיצה.',
      en: 'Find the balloon in the right color and pop it with a tap.',
    },
    status: 'ready',
  },
  {
    id: 'count-the-ducks',
    title: { he: 'סופרים ברווזים', en: 'Counting Ducks' },
    emoji: '🦆',
    subject: 'numbers',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'כמה ברווזים שוחים באגם? סופרים ובוחרים את המספר.',
      en: 'How many ducks are swimming in the lake? Count them and pick the number.',
    },
    status: 'ready',
  },
  {
    id: 'shape-match',
    title: { he: 'מוצאים צורה', en: 'Find the Shape' },
    emoji: '🔺',
    subject: 'shapes',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'מתאימים כל צורה לחור המתאים לה על הלוח.',
      en: 'Match every shape to the hole it belongs in on the board.',
    },
    status: 'ready',
  },
  {
    id: 'animal-sounds',
    title: { he: 'מי אמר את זה?', en: 'Who Said That?' },
    emoji: '🐮',
    subject: 'nature',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'שומעים קול של חיה ומנחשים למי הוא שייך.',
      en: 'Listen to an animal sound and guess who it belongs to.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'piano-pets',
    title: { he: 'פסנתר החיות', en: 'Animal Piano' },
    emoji: '🎹',
    subject: 'music',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'כל קליד הוא חיה אחרת. מנגנים ומגלים איך היא נשמעת.',
      en: 'Every key is a different animal. Play and find out how it sounds.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'memory-pairs',
    title: { he: 'זוג זוג', en: 'Pair by Pair' },
    emoji: '🧠',
    subject: 'memory',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'הופכים קלפים וזוכרים איפה מסתתר הזוג המתאים.',
      en: 'Turn the cards over and remember where the matching pair is hiding.',
    },
    status: 'ready',
  },
  {
    id: 'rhythm-tap',
    title: { he: 'מוחאים בקצב', en: 'Clap the Beat' },
    emoji: '🥁',
    subject: 'music',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'מקשיבים לקצב ומנסים לחזור עליו בדיוק אותו הדבר.',
      en: 'Listen to a rhythm and try to repeat it exactly the same way.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'mouse-moves',
    title: { he: 'העכבר הזריז', en: 'Mouse Moves' },
    emoji: '🖱️',
    subject: 'computer',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'מצביעים, לוחצים, לוחצים פעמיים וגוררים — כל מה שעכבר יודע לעשות.',
      en: 'Point, click, double-click and drag — everything a mouse can do.',
    },
    status: 'ready',
  },
  {
    id: 'arrow-trail',
    title: { he: 'בדרך הביתה', en: 'The Way Home' },
    emoji: '🐢',
    subject: 'computer',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'לוחצים על מקשי החצים ומובילים את הצב צעד אחרי צעד עד הבית.',
      en: 'Press the arrow keys and lead the turtle home, one step at a time.',
    },
    status: 'ready',
  },
  {
    id: 'story-order',
    title: { he: 'מה קרה קודם?', en: 'What Happened First?' },
    emoji: '📖',
    subject: 'memory',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'מסדרים את תמונות האגדה — מה קרה קודם ומה אחר כך.',
      en: 'Put the fairytale pictures in order — what happened first, and what came next.',
    },
    status: 'ready',
  },
  {
    id: 'puzzle-park',
    title: { he: 'פאזל בפארק', en: 'Park Puzzle' },
    emoji: '🧩',
    subject: 'memory',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'מרכיבים תמונה של הפארק חתיכה אחרי חתיכה.',
      en: 'Put a picture of the park together piece after piece.',
    },
    status: 'ready',
  },
  {
    id: 'letter-hunt',
    title: { he: 'ציד אותיות', en: 'Letter Hunt' },
    emoji: '🔍',
    subject: 'letters',
    ageMin: 5, ageMax: 7,
    blurb: {
      he: 'האות מסתתרת בין כל השאר. מי ימצא אותה ראשון?',
      en: 'The letter is hiding among all the others. Who will find it first?',
    },
    status: 'ready',
  },
  {
    id: 'wizard-spell',
    title: { he: 'הלחש של הקוסם', en: "The Wizard's Spell" },
    emoji: '🔮',
    subject: 'letters',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'הקוסם מהאגדה איבד אות מהלחש. מוצאים אותה ומשלימים את המילה.',
      en: 'The fairytale wizard has lost a letter from his spell. Find it and finish the word.',
    },
    status: 'ready',
  },
  {
    id: 'tower-steps',
    title: { he: 'מדרגות המגדל', en: 'The Tower Stairs' },
    emoji: '🏰',
    subject: 'numbers',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'מדרגה אחת במגדל האגדה נעלמה. איזה מספר צריך להיות שם?',
      en: 'One stair in the fairytale tower has vanished. Which number belongs there?',
    },
    status: 'ready',
  },
  {
    id: 'keyboard-keys',
    title: { he: 'מכירים את המקלדת', en: 'Meet the Keyboard' },
    emoji: '⌨️',
    subject: 'computer',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'מחפשים את המקש שביקשנו על המקלדת האמיתית ולוחצים עליו.',
      en: 'Find the key we asked for on the real keyboard and press it.',
    },
    status: 'ready',
  },
  {
    id: 'click-catch',
    title: { he: 'תופסים בלחיצה', en: 'Catch and Click' },
    emoji: '🐞',
    subject: 'computer',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'החיפושית מסתובבת על המסך. מכוונים אליה את החץ ולוחצים בדיוק עליה.',
      en: 'The ladybird will not hold still. Aim the arrow at it and click.',
    },
    status: 'ready',
  },
  {
    id: 'weather-day',
    title: { he: 'איזה מזג אוויר?', en: 'What Is the Weather?' },
    emoji: '⛅',
    subject: 'nature',
    ageMin: 5, ageMax: 7,
    blurb: {
      he: 'מתאימים בגדים ליום שמשי, גשום או מושלג.',
      en: 'Match the clothes to a sunny, a rainy or a snowy day.',
    },
    status: 'ready',
  },
  {
    id: 'build-a-word',
    title: { he: 'בונים מילה', en: 'Build a Word' },
    emoji: '✏️',
    subject: 'letters',
    ageMin: 6, ageMax: 8,
    /* Not dragged: this site taps, because a small hand on a tablet loses a
       dragged piece halfway. The blurb said "drag" while the game was still a
       sentence rather than a screen. */
    blurb: {
      he: 'לוחצים על האותיות לפי הסדר ובונים את המילה שבתמונה.',
      en: 'Tap the letters in order and build the word in the picture.',
    },
    status: 'ready',
  },
  {
    id: 'first-letter',
    title: { he: 'מה האות הראשונה?', en: 'First Letter' },
    emoji: '🍎',
    subject: 'letters',
    ageMin: 4, ageMax: 6,
    blurb: {
      he: 'רואים תמונה, אומרים את המילה בקול ובוחרים באיזו אות היא מתחילה.',
      en: 'See a picture, say the word out loud and pick the letter it starts with.',
    },
    status: 'ready',
  },
  {
    id: 'final-letters',
    title: { he: 'אותיות סופיות', en: 'Final Letters' },
    emoji: '🔗',
    subject: 'letters',
    ageMin: 6, ageMax: 8,
    blurb: {
      he: 'כ מ נ פ צ משנות צורה בסוף מילה. מוצאים לכל אחת את הזוג הסופי שלה.',
      en: 'Five Hebrew letters change shape at the end of a word. Match each to its final form.',
    },
    status: 'ready',
  },
  {
    id: 'letter-trace',
    title: { he: 'כותבים אות', en: 'Trace the Letter' },
    emoji: '✏️',
    subject: 'letters',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'עוברים עם האצבע על האות הגדולה וצובעים אותה עד שהיא מתמלאת.',
      en: 'Go over the big letter with your finger until it is all coloured in.',
    },
    status: 'ready',
  },
  {
    id: 'plus-minus',
    title: { he: 'ועוד ופחות', en: 'Plus and Minus' },
    emoji: '➕',
    subject: 'numbers',
    ageMin: 6, ageMax: 8,
    blurb: {
      he: 'תרגילי חיבור וחיסור קטנים עם עוגיות במקום מספרים.',
      en: 'Small addition and subtraction, with cookies instead of numbers.',
    },
    status: 'ready',
  },
  /* ---- October 2026: numbers for 3–5, princesses, and more letters ---- */
  {
    id: 'birthday-candles',
    title: { he: 'עוגת יום הולדת', en: 'Birthday Cake' },
    emoji: '🎂',
    subject: 'numbers',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'שמים על העוגה בדיוק כמה נרות שביקשו, סופרים בקול ומכבים.',
      en: 'Put exactly the number of candles asked for on the cake, count them out loud, then blow them out.',
    },
    status: 'ready',
  },
  {
    id: 'frog-hops',
    title: { he: 'הצפרדע קופצת', en: 'Frog Hops' },
    emoji: '🐸',
    subject: 'numbers',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'מוצאים את העלה עם המספר, והצפרדע קופצת אליו וסופרת כל קפיצה.',
      en: 'Find the lily pad with the number, and the frog hops there counting every hop.',
    },
    status: 'ready',
  },
  {
    id: 'more-or-less',
    title: { he: 'איפה יש יותר?', en: 'Which Has More?' },
    emoji: '🧺',
    subject: 'numbers',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'שני סלים של פירות — באיזה יש יותר, באיזה פחות, ובאיזה בדיוק המספר.',
      en: 'Two baskets of fruit — which has more, which has less, and which has exactly the number.',
    },
    status: 'ready',
  },
  {
    id: 'princess-dress',
    title: { he: 'מלבישים את הנסיכה', en: 'Dress the Princess' },
    emoji: '👗',
    subject: 'fairytale',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'הנסיכה אומרת מה היא רוצה ללבוש לנשף — מקשיבים ומלבישים אותה.',
      en: 'The princess says what she wants to wear to the ball — listen and dress her.',
    },
    status: 'ready',
  },
  {
    id: 'unicorn-rainbow',
    title: { he: 'הקשת של חד-הקרן', en: "The Unicorn's Rainbow" },
    emoji: '🦄',
    subject: 'fairytale',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'צובעים קשת לפי התוכנית כדי שחד-הקרן יגיע לטירה בעננים.',
      en: 'Paint a rainbow to the plan so the unicorn can reach the castle in the clouds.',
    },
    status: 'ready',
  },
  {
    id: 'castle-shadows',
    title: { he: 'צללים בטירה', en: 'Shadows in the Castle' },
    emoji: '🪞',
    subject: 'fairytale',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'במראה הקסומה יש רק צל. של מי הוא — הכתר, הנעל או הדרקון?',
      en: 'The magic mirror shows only a shadow. Whose is it — the crown, the slipper or the dragon?',
    },
    status: 'ready',
  },
  {
    id: 'castle-builder',
    title: { he: 'בונים טירה', en: 'Build the Castle' },
    emoji: '🏰',
    subject: 'fairytale',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'בונים לנסיכה טירה לפי התוכנית — כל חלק הוא צורה אחרת.',
      en: 'Build the princess a castle to the plan — every part is a different shape.',
    },
    status: 'ready',
  },
  {
    id: 'letter-listen',
    title: { he: 'איזו אות שמעתי?', en: 'Which Letter Did You Hear?' },
    emoji: '👂',
    subject: 'letters',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'שומעים את שם האות ומוצאים אותה בין הכרטיסים.',
      en: "Hear a Hebrew letter's name and find it among the cards.",
    },
    status: 'ready',
  },
  {
    id: 'letter-balloons',
    title: { he: 'בלוני אותיות', en: 'Letter Balloons' },
    emoji: '🎈',
    subject: 'letters',
    ageMin: 4, ageMax: 6,
    blurb: {
      he: 'בלונים עם אותיות עפים למעלה. מפוצצים את כל הבלונים עם האות שביקשו.',
      en: 'Balloons with Hebrew letters float up. Pop every balloon with the letter asked for.',
    },
    status: 'ready',
  },
  {
    id: 'alefbet-dots',
    title: { he: 'מחברים נקודות א-ב', en: 'Alef-Bet Dot to Dot' },
    emoji: '✨',
    subject: 'letters',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'מחברים את הנקודות לפי סדר האלף-בית ומגלים איזו תמונה יצאה.',
      en: 'Join the dots in Alef-Bet order and find out what picture comes out.',
    },
    status: 'ready',
  },
  {
    id: 'abc-big-small',
    title: { he: 'ABC — גדולות וקטנות', en: 'ABC: Big and Small' },
    emoji: '🐥',
    subject: 'letters',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'לכל אות באנגלית יש צורה גדולה וקטנה. מוצאים לאמא ברווזה את הברווזון שלה.',
      en: 'Every English letter has a big and a small shape. Find Mother Duck her duckling.',
    },
    status: 'ready',
  },
  {
    id: 'abc-caterpillar',
    title: { he: 'זחל ה-ABC', en: 'The ABC Caterpillar' },
    emoji: '🐛',
    subject: 'letters',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'לזחל חסרה אות באמצע. איזו אות באנגלית באה שם?',
      en: 'The caterpillar is missing a letter. Which English letter goes there?',
    },
    status: 'ready',
  },
  /* ---- Free account: for anyone who signs up ---- */
  {
    id: 'bubble-count',
    tier: 'free',
    title: { he: 'בועות לפי הסדר', en: 'Bubbles in Order' },
    emoji: '🔵',
    subject: 'numbers',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'מפוצצים את הבועות לפי הסדר — מאחת ועד עשר, ואחר כך אחורה.',
      en: 'Pop the bubbles in order — from one up to ten, and then backwards.',
    },
    status: 'ready',
  },
  {
    id: 'odd-one-out',
    tier: 'free',
    title: { he: 'מי לא שייך?', en: 'Who Does Not Belong?' },
    emoji: '🔎',
    subject: 'memory',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'כולם מאותה משפחה, חוץ מאחד. מוצאים את מי שלא שייך.',
      en: 'They are all from one family, except one. Find the one that does not belong.',
    },
    status: 'ready',
  },
  {
    id: 'sort-baskets',
    tier: 'free',
    title: { he: 'מסדרים לסלים', en: 'Sort into Baskets' },
    emoji: '🧺',
    subject: 'memory',
    ageMin: 3, ageMax: 6,
    blurb: {
      he: 'כל דבר הולך לסל שלו: לפי צבע, לפי מקום, ולפי מה הוא בכלל.',
      en: 'Everything goes in its own basket: by colour, by place, and by what it is.',
    },
    status: 'ready',
  },
  /* ---- Basic: bigger games with more to them ---- */
  {
    id: 'pizza-shop',
    tier: 'basic',
    title: { he: 'הפיצרייה', en: 'The Pizza Shop' },
    emoji: '🍕',
    subject: 'numbers',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'הלקוחות מזמינים, ואתם מכינים בדיוק מה שביקשו: סופרים תוספות ומגישים.',
      en: 'The customers order and you make exactly what they asked for: count the toppings and serve.',
    },
    status: 'ready',
  },
  {
    id: 'robot-code',
    tier: 'basic',
    title: { he: 'מתכנתים רובוט', en: 'Code the Robot' },
    emoji: '🤖',
    subject: 'computer',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'מתכננים מראש את כל הצעדים, לוחצים על הפעלה, והרובוט יוצא לדרך. התכנות הראשון.',
      en: 'Plan all the steps ahead, press go, and the robot sets off. A first taste of coding.',
    },
    status: 'ready',
  },
  {
    id: 'color-lab',
    tier: 'basic',
    title: { he: 'מעבדת הצבעים', en: 'The Colour Lab' },
    emoji: '🧪',
    subject: 'shapes',
    ageMin: 4, ageMax: 7,
    blurb: {
      he: 'מערבבים שני צבעים במבחנה ומגלים מה יוצא. אפשר להגיע לצבע שביקשו?',
      en: 'Mix two colours in the flask and find out what comes out. Can you make the colour asked for?',
    },
    status: 'ready',
  },
  /* ---- Pro: learning — English, maths, logic ---- */
  {
    id: 'english-words',
    tier: 'pro',
    title: { he: 'מילים ראשונות באנגלית', en: 'First English Words' },
    emoji: '🗣️',
    subject: 'english',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'שומעים מילה באנגלית ובוחרים את התמונה. אחרי כל תשובה רואים את המילה בשתי השפות.',
      en: 'Hear a word in English and pick the picture. After every answer the word is shown in both languages.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'make-ten',
    tier: 'pro',
    title: { he: 'משלימים לעשר', en: 'Make Ten' },
    emoji: '🔟',
    subject: 'math',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'הלוח של העשר מלמד לחשב בראש: כמה יש, כמה חסר, וכמה זה ביחד.',
      en: 'The ten frame teaches adding in your head: how many there are, how many are missing, and how many altogether.',
    },
    status: 'ready',
  },
  {
    id: 'what-next',
    tier: 'pro',
    title: { he: 'מה בא עכשיו?', en: 'What Comes Next?' },
    emoji: '💡',
    subject: 'logic',
    ageMin: 4, ageMax: 8,
    blurb: {
      he: 'מוצאים את החוק: סדרות של צורות, קפיצות של מספרים, ולוח שחסר בו משבצת.',
      en: 'Find the rule: patterns of shapes, jumps between numbers, and a board with one square missing.',
    },
    status: 'ready',
  },
  {
    id: 'spell-it',
    tier: 'pro',
    title: { he: 'אות אחרי אות', en: 'Spell It' },
    emoji: '🔤',
    subject: 'english',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'שומעים מילה באנגלית ומאייתים אותה: גוררים אותיות למקום, אות אחרי אות, ושומעים את שמה של כל אות.',
      en: 'Hear an English word and spell it: drag the letters into place one by one, and hear every letter\'s name.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'sentence-train',
    tier: 'pro',
    title: { he: 'רכבת המשפטים', en: 'Sentence Train' },
    emoji: '🚂',
    subject: 'english',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'מחברים מילים לקרונות ובונים משפט באנגלית. כשהוא נכון, הרכבת יוצאת לדרך וקוראת אותו בקול.',
      en: 'Hook words onto the cars and build an English sentence. When it is right the train pulls out and reads it aloud.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'number-line',
    tier: 'pro',
    title: { he: 'קפיצות על ציר המספרים', en: 'Number Line Jumps' },
    emoji: '🐸',
    subject: 'math',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'צפרדע קופצת על ציר המספרים: קדימה לחיבור, אחורה לחיסור, וקפיצות גדולות לספירה בקפיצות.',
      en: 'A frog hops along the number line: forward to add, back to take away, and big hops to count in steps.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'balance-scale',
    tier: 'pro',
    title: { he: 'המאזניים', en: 'The Balance' },
    emoji: '⚖️',
    subject: 'math',
    ageMin: 6, ageMax: 8,
    blurb: {
      he: 'שמים מספר על המאזניים ורואים מה קורה: כבד, קל, או שווה. מגלים מה באמת אומר סימן השוויון.',
      en: 'Put a number on the scale and watch: heavier, lighter, or equal. Discover what the equals sign really means.',
    },
    status: 'ready',
  },
  {
    id: 'mini-sudoku',
    tier: 'pro',
    title: { he: 'גן הסודוקו', en: 'Picture Sudoku' },
    emoji: '🧩',
    subject: 'logic',
    ageMin: 5, ageMax: 8,
    blurb: {
      he: 'כל תמונה פעם אחת בכל שורה, עמודה ותיבה. חידה חדשה בכל פעם, תמיד אפשר לפתור אותה בהיגיון, בלי לנחש.',
      en: 'One of each picture in every row, column and box. A new puzzle every time, always solvable by thinking, never by guessing.',
    },
    status: 'ready',
  },
  {
    id: 'cookie-share',
    tier: 'pro',
    title: { he: 'חולקים שווה בשווה', en: 'Fair Share' },
    emoji: '🍪',
    subject: 'math',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'מחלקים עוגיות לצלחות של החברים — אחת לך, אחת לי — עד שלכולם יש בדיוק אותו מספר.',
      en: 'Deal cookies onto the friends\' plates — one for you, one for me — until everyone has the exact same amount.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'number-rods',
    tier: 'pro',
    title: { he: 'מגדל הקוביות', en: 'Block Towers' },
    emoji: '🧱',
    subject: 'math',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'רואים מספרים בתור גובה: בונים מגדל עד הכוכב, מוצאים את החלק החסר, ומורידים קוביות ממגדל גבוה מדי.',
      en: 'See numbers as height: stack blocks to reach the star, find the missing piece, and pop blocks off a tall tower.',
    },
    sound: true,
    status: 'ready',
  },
  {
    id: 'ladybug-spots',
    tier: 'pro',
    title: { he: 'נקודות החיפושית', en: 'Ladybug Spots' },
    emoji: '🐞',
    subject: 'math',
    ageMin: 3, ageMax: 5,
    blurb: {
      he: 'לחיפושית יש שתי כנפיים: מתאימים נקודות שוות, מחברים את שתי הכנפיים, ומשלימים למספר המבוקש.',
      en: 'The ladybug has two wings: match equal spots, add both wings together, and add the missing spots.',
    },
    sound: true,
    status: 'ready',
  },
];

const subjectById = (id) => SUBJECTS.find((s) => s.id === id);
const gameById = (id) => GAMES.find((g) => g.id === id);
/* Whether a subject has anything a child can actually play right now. */
const subjectHasReady = (id) => GAMES.some((g) => g.subject === id && g.status === 'ready');

/* The Worker reads the same subject assignments as the browser. */
if (typeof module !== 'undefined') module.exports = { GAMES };
