/* מגדל השעון / The Clock Tower Village
   Full-screen painted hillside village time-telling game for ages 5–8.

   - 4 steps × 4 randomized rounds, no saved progress:
     1. When? (Parts of the day, ages 5+): 4 round time-of-day window medallions
        (morning, noon, evening, night). Tock asks about village life; baker and
        school child appear only when the task is theirs (never mismatched).
     2. What first? (Order of the day, ages 5+): uses the 4 window medallions
        across mixed round types — (a) order 3 on the ribbon (first, then, last),
        (b) order all 4 (morning to night), (c) "What comes after/before X?" pick
        1 of 3. Both drag and tap-to-pick / tap-to-place work. Village sky follows
        each correctly placed window; wrong drops hop back with Tock's gentle
        pair comparison.
     3. O'clock (ages 6+): big clock face in center; mixed Set-it (draggable short
        hand + tap any number to jump; sky/day-night cross-fade follows hands) and
        Read-it (3 non-neighbouring hour signs).
     4. Half past (ages 7+): geared hands (turning the long hand moves the short
        hand continuously; short hand sits halfway between hours at :30); mixed
        Set-it and Read-it (3 real clock-face choices, no digits, never
        neighbouring hours).
   - Right answer: tower chimes the hour (1 warm bong per hour ~0.8 s apart, 1
     bong for half past; speech NEVER overlaps a chime), village event plays, a
     brass gear clicks into the tower. 4 gears -> cuckoo bird emerges and sings ->
     EDKit.end.
   - Wrong answer: gentle wooden hmm, Tock reads the clock as it is and guides;
     2nd wrong try glows the right target/number softly. 8 s silence repeats task.
   - Uses bg.jpg / bg-night.jpg on landscape and bg-phone.jpg / bg-phone-night.jpg
     on upright phones. Code draws only effects (sky tints, chimney smoke, chime
     rings, sparkles, soft glow, contact/cast shadows). */

(function () {
  const ART = {
    bg: 'assets/worlds/clock-tower/bg.jpg',
    bgNight: 'assets/worlds/clock-tower/bg-night.jpg',
    bgPhone: 'assets/worlds/clock-tower/bg-phone.jpg',
    bgPhoneNight: 'assets/worlds/clock-tower/bg-phone-night.jpg',
    clockFace: 'assets/worlds/clock-tower/clock-face.png',
    handShort: 'assets/worlds/clock-tower/hand-short.png',
    handLong: 'assets/worlds/clock-tower/hand-long.png',
    gear: 'assets/worlds/clock-tower/gear.png',
    cuckooOut: 'assets/worlds/clock-tower/cuckoo-out.png',
    cuckooSinging: 'assets/worlds/clock-tower/cuckoo-singing.png',
    tockWaiting: 'assets/worlds/clock-tower/tock-waiting.png',
    tockPointing: 'assets/worlds/clock-tower/tock-pointing.png',
    tockHmm: 'assets/worlds/clock-tower/tock-hmm.png',
    tockCheering: 'assets/worlds/clock-tower/tock-cheering.png',
    tockHooting: 'assets/worlds/clock-tower/tock-hooting.png',
    bakerStanding: 'assets/worlds/clock-tower/villager-baker-standing.png',
    bakerHappy: 'assets/worlds/clock-tower/villager-baker-happy.png',
    schoolStanding: 'assets/worlds/clock-tower/villager-school-standing.png',
    schoolHappy: 'assets/worlds/clock-tower/villager-school-happy.png',
    winMorning: 'assets/worlds/clock-tower/window-morning.png',
    winNoon: 'assets/worlds/clock-tower/window-noon.png',
    winEvening: 'assets/worlds/clock-tower/window-evening.png',
    winNight: 'assets/worlds/clock-tower/window-night.png',
  };

  /* Natural pixel dimensions for accurate aspect ratios (from style.md). */
  const IMG_DIM = {
    [ART.clockFace]: [736, 736],
    [ART.handShort]: [130, 420],
    [ART.handLong]: [129, 534],
    [ART.gear]: [289, 290],
    [ART.cuckooOut]: [232, 266],
    [ART.cuckooSinging]: [293, 265],
    [ART.tockWaiting]: [213, 319],
    [ART.tockPointing]: [273, 319],
    [ART.tockHmm]: [207, 330],
    [ART.tockCheering]: [310, 321],
    [ART.tockHooting]: [276, 320],
    [ART.bakerStanding]: [207, 379],
    [ART.bakerHappy]: [310, 379],
    [ART.schoolStanding]: [168, 352],
    [ART.schoolHappy]: [260, 348],
    [ART.winMorning]: [419, 420],
    [ART.winNoon]: [419, 420],
    [ART.winEvening]: [419, 420],
    [ART.winNight]: [420, 419],
  };

  const SETS = [
    { id: 'when',   emoji: '🌅', label: { he: 'מתי?',      en: 'When?'      }, mode: 'step1' },
    { id: 'order',  emoji: '🔄', label: { he: 'מה קודם?',  en: 'What first?' }, mode: 'step2' },
    { id: 'oclock', emoji: '🕰️', label: { he: 'שעה עגולה', en: "O'clock"    }, mode: 'step3' },
    { id: 'half',   emoji: '🕧', label: { he: 'וחצי',      en: 'Half past'  }, mode: 'step4' },
  ];

  const POD_ORDER = ['morning', 'noon', 'evening', 'night'];

  const POD_META = {
    morning: {
      id: 'morning',
      art: ART.winMorning,
      voice: 'ct-pod-morning',
      mins: 420, // 7:00
      he: 'בוקר',
      en: 'Morning',
    },
    noon: {
      id: 'noon',
      art: ART.winNoon,
      voice: 'ct-pod-noon',
      mins: 720, // 12:00
      he: 'צהריים',
      en: 'Noon',
    },
    evening: {
      id: 'evening',
      art: ART.winEvening,
      voice: 'ct-pod-evening',
      mins: 1080, // 18:00
      he: 'ערב',
      en: 'Evening',
    },
    night: {
      id: 'night',
      art: ART.winNight,
      voice: 'ct-pod-night',
      mins: 1320, // 22:00
      he: 'לילה',
      en: 'Night',
    },
  };

  /* Literal voice tables so scripts/check-game-media.mjs verifies every key. */
  const TIME_VOICE = {
    '1:00': 'ct-t-1-00',   '2:00': 'ct-t-2-00',   '3:00': 'ct-t-3-00',   '4:00': 'ct-t-4-00',
    '5:00': 'ct-t-5-00',   '6:00': 'ct-t-6-00',   '7:00': 'ct-t-7-00',   '8:00': 'ct-t-8-00',
    '9:00': 'ct-t-9-00',   '10:00': 'ct-t-10-00', '11:00': 'ct-t-11-00', '12:00': 'ct-t-12-00',
    '1:30': 'ct-t-1-30',   '2:30': 'ct-t-2-30',   '3:30': 'ct-t-3-30',   '4:30': 'ct-t-4-30',
    '5:30': 'ct-t-5-30',   '6:30': 'ct-t-6-30',   '7:30': 'ct-t-7-30',   '8:30': 'ct-t-8-30',
    '9:30': 'ct-t-9-30',   '10:30': 'ct-t-10-30', '11:30': 'ct-t-11-30', '12:30': 'ct-t-12-30',
  };

  const HOUR_VOICE = {
    1: 'ct-h-1', 2: 'ct-h-2', 3: 'ct-h-3', 4: 'ct-h-4',
    5: 'ct-h-5', 6: 'ct-h-6', 7: 'ct-h-7', 8: 'ct-h-8',
    9: 'ct-h-9', 10: 'ct-h-10', 11: 'ct-h-11', 12: 'ct-h-12',
  };

  /* Step 2 pairwise comparison voice keys (dropped X in slot expecting Y). */
  const STEP2_CMP_VOICE = {
    'noon:morning':    'ct-s2-cmp-noon-morning',
    'evening:morning': 'ct-s2-cmp-evening-morning',
    'night:morning':   'ct-s2-cmp-night-morning',
    'evening:noon':    'ct-s2-cmp-evening-noon',
    'night:noon':      'ct-s2-cmp-night-noon',
    'night:evening':   'ct-s2-cmp-night-evening',
    'morning:noon':    'ct-s2-cmp-morning-noon',
    'morning:evening': 'ct-s2-cmp-morning-evening',
    'morning:night':   'ct-s2-cmp-morning-night',
    'noon:evening':    'ct-s2-cmp-noon-evening',
    'noon:night':      'ct-s2-cmp-noon-night',
    'evening:night':   'ct-s2-cmp-evening-night',
  };

  /* Step 1 tasks: baker appears ONLY for morning bread; school child ONLY for
     morning school & evening coming home; no mismatched villager ever shown. */
  const STEP1_POOL = [
    {
      id: 'baker',
      pod: 'morning',
      villager: 'baker',
      effect: 'smoke',
      mins: 420, // 7:00
      askVoice: 'ct-s1-ask-baker',
      okVoice: 'ct-s1-ok-baker',
      he: 'האופה אופה לחם טרי כשהשמש עולה! מתי זה?',
      en: 'The baker bakes fresh bread as the sun comes up! When is it?',
    },
    {
      id: 'school',
      pod: 'morning',
      villager: 'school',
      effect: 'bell',
      mins: 480, // 8:00
      askVoice: 'ct-s1-ask-school',
      okVoice: 'ct-s1-ok-school',
      he: 'הולכים לבית הספר עם התיק! מתי זה?',
      en: 'Time to walk to school with a backpack! When is it?',
    },
    {
      id: 'sunrise',
      pod: 'morning',
      villager: null,
      effect: null,
      mins: 420,
      askVoice: 'ct-s1-ask-sunrise',
      okVoice: 'ct-s1-ok-sunrise',
      he: 'מתי השמש עולה מעל הכפר?',
      en: 'When does the sun come up over the village?',
    },
    {
      id: 'lunch',
      pod: 'noon',
      villager: null,
      effect: null,
      mins: 720, // 12:00
      askVoice: 'ct-s1-ask-lunch',
      okVoice: 'ct-s1-ok-lunch',
      he: 'מתי אוכלים ארוחת צהריים בפארק?',
      en: 'When do we eat lunch in the park?',
    },
    {
      id: 'sunhigh',
      pod: 'noon',
      villager: null,
      effect: null,
      mins: 780, // 13:00
      askVoice: 'ct-s1-ask-sunhigh',
      okVoice: 'ct-s1-ok-sunhigh',
      he: 'מתי השמש הכי גבוהה בשמיים הכחולים?',
      en: 'When is the sun right up high in the blue sky?',
    },
    {
      id: 'home',
      pod: 'evening',
      villager: 'school',
      effect: null,
      mins: 1080, // 18:00
      askVoice: 'ct-s1-ask-home',
      okVoice: 'ct-s1-ok-home',
      he: 'חוזרים הביתה כשהשמיים נהיים כתומים! מתי זה?',
      en: 'Coming home as the sky turns orange! When is it?',
    },
    {
      id: 'sunset',
      pod: 'evening',
      villager: null,
      effect: null,
      mins: 1080,
      askVoice: 'ct-s1-ask-sunset',
      okVoice: 'ct-s1-ok-sunset',
      he: 'מתי השמש שוקעת וצובעת את השמיים בכתום?',
      en: 'When does the sun go down and paint the sky orange?',
    },
    {
      id: 'sleep',
      pod: 'night',
      villager: null,
      effect: null,
      mins: 1260, // 21:00
      askVoice: 'ct-s1-ask-sleep',
      okVoice: 'ct-s1-ok-sleep',
      he: 'מתי כולם הולכים לישון מתחת לכוכבים?',
      en: 'When does everyone go to sleep under the stars?',
    },
    {
      id: 'moon',
      pod: 'night',
      villager: null,
      effect: null,
      mins: 1320, // 22:00
      askVoice: 'ct-s1-ask-moon',
      okVoice: 'ct-s1-ok-moon',
      he: 'מתי הירח עולה והאורות בבתים נדלקים?',
      en: 'When do the moon and the cottage lights come on?',
    },
  ];

  /* Step 2 before/after question bank */
  const STEP2_BA_POOL = [
    {
      id: 'after-morning', relation: 'after', anchor: 'morning', answer: 'noon',
      askVoice: 'ct-s2-after-morning', okVoice: 'ct-s2-ok-after-morning',
      he: 'מה בא אחרי הבוקר?', en: 'What comes after morning?',
    },
    {
      id: 'after-noon', relation: 'after', anchor: 'noon', answer: 'evening',
      askVoice: 'ct-s2-after-noon', okVoice: 'ct-s2-ok-after-noon',
      he: 'מה בא אחרי הצהריים?', en: 'What comes after noon?',
    },
    {
      id: 'after-evening', relation: 'after', anchor: 'evening', answer: 'night',
      askVoice: 'ct-s2-after-evening', okVoice: 'ct-s2-ok-after-evening',
      he: 'מה בא אחרי הערב?', en: 'What comes after evening?',
    },
    {
      id: 'before-noon', relation: 'before', anchor: 'noon', answer: 'morning',
      askVoice: 'ct-s2-before-noon', okVoice: 'ct-s2-ok-before-noon',
      he: 'מה בא לפני הצהריים?', en: 'What comes before noon?',
    },
    {
      id: 'before-evening', relation: 'before', anchor: 'evening', answer: 'noon',
      askVoice: 'ct-s2-before-evening', okVoice: 'ct-s2-ok-before-evening',
      he: 'מה בא לפני הערב?', en: 'What comes before evening?',
    },
    {
      id: 'before-night', relation: 'before', anchor: 'night', answer: 'evening',
      askVoice: 'ct-s2-before-night', okVoice: 'ct-s2-ok-before-night',
      he: 'מה בא לפני הלילה?', en: 'What comes before night?',
    },
  ];

  /* Step 3 & Step 4 story tasks mapped to matching villagers & natural village sky. */
  const STEP3_SET_POOL = [
    { hour: 7,  mins: 420,  villager: 'baker',  effect: 'smoke', askVoice: 'ct-set-baker',  he: 'האופה פותח את המאפייה! כוונו לשעה שבע.',          en: "The baker opens the bakery! Set the clock to seven o'clock." },
    { hour: 8,  mins: 480,  villager: 'school', effect: 'bell',  askVoice: 'ct-set-school', he: 'פעמון בית הספר מצלצל! כוונו לשעה שמונה.',          en: "The school bell rings! Set the clock to eight o'clock." },
    { hour: 12, mins: 720,  villager: null,     effect: null,    askVoice: 'ct-set-lunch',  he: 'הגיע הזמן לארוחת צהריים! כוונו לשעה שתים עשרה.',   en: "Time for lunch in the village! Set the clock to twelve o'clock." },
    { hour: 6,  mins: 1080, villager: 'school', effect: null,    askVoice: 'ct-set-home',   he: 'זמן לחזור הביתה! כוונו לשעה שש.',                  en: "Time to walk home! Set the clock to six o'clock." },
    { hour: 9,  mins: 1260, villager: null,     effect: null,    askVoice: 'ct-set-sleep',  he: 'זמן שכולם ילכו לישון! כוונו לשעה תשע.',            en: "Time for everyone to sleep! Set the clock to nine o'clock." },
    { hour: 3,  mins: 900,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו את השעון לשעה שלוש.',         en: "Tock needs your help! Set the clock to three o'clock." },
    { hour: 5,  mins: 1020, villager: 'school', effect: null,    askVoice: 'ct-set-home',   he: 'זמן לחזור הביתה! כוונו לשעה חמש.',                 en: "Time to walk home! Set the clock to five o'clock." },
    { hour: 10, mins: 600,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו את השעון לשעה עשר.',          en: "Tock needs your help! Set the clock to ten o'clock." },
    { hour: 4,  mins: 960,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו את השעון לשעה ארבע.',         en: "Tock needs your help! Set the clock to four o'clock." },
    { hour: 2,  mins: 840,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו את השעון לשעה שתיים.',        en: "Tock needs your help! Set the clock to two o'clock." },
    { hour: 1,  mins: 780,  villager: null,     effect: null,    askVoice: 'ct-set-lunch',  he: 'הגיע הזמן לארוחת צהריים! כוונו לשעה אחת.',         en: "Time for lunch in the village! Set the clock to one o'clock." },
    { hour: 11, mins: 660,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו את השעון לשעה אחת עשרה.',     en: "Tock needs your help! Set the clock to eleven o'clock." },
  ];

  const STEP4_HALF_POOL = [
    { hour: 7,  minute: 30, mins: 450,  villager: 'baker',  effect: 'smoke', askVoice: 'ct-set-baker',  he: 'האופה פותח את המאפייה! כוונו לשבע וחצי.',         en: 'The baker opens the bakery! Set the clock to half past seven.' },
    { hour: 8,  minute: 30, mins: 510,  villager: 'school', effect: 'bell',  askVoice: 'ct-set-school', he: 'פעמון בית הספר מצלצל! כוונו לשמונה וחצי.',        en: 'The school bell rings! Set the clock to half past eight.' },
    { hour: 12, minute: 30, mins: 750,  villager: null,     effect: null,    askVoice: 'ct-set-lunch',  he: 'זמן לארוחת צהריים! כוונו לשתים עשרה וחצי.',       en: 'Time for lunch in the village! Set the clock to half past twelve.' },
    { hour: 5,  minute: 30, mins: 1050, villager: 'school', effect: null,    askVoice: 'ct-set-home',   he: 'זמן לחזור הביתה! כוונו לחמש וחצי.',               en: 'Time to walk home! Set the clock to half past five.' },
    { hour: 9,  minute: 30, mins: 1290, villager: null,     effect: null,    askVoice: 'ct-set-sleep',  he: 'זמן שכולם ילכו לישון! כוונו לתשע וחצי.',          en: 'Time for everyone to sleep! Set the clock to half past nine.' },
    { hour: 3,  minute: 30, mins: 930,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לשלוש וחצי.',                en: 'Tock needs your help! Set the clock to half past three.' },
    { hour: 1,  minute: 30, mins: 810,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לאחת וחצי.',                 en: 'Tock needs your help! Set the clock to half past one.' },
    { hour: 4,  minute: 30, mins: 990,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לארבע וחצי.',                en: 'Tock needs your help! Set the clock to half past four.' },
    { hour: 6,  minute: 30, mins: 1110, villager: 'school', effect: null,    askVoice: 'ct-set-home',   he: 'זמן לחזור הביתה! כוונו לשש וחצי.',                en: 'Time to walk home! Set the clock to half past six.' },
    { hour: 10, minute: 30, mins: 630,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לעשר וחצי.',                 en: 'Tock needs your help! Set the clock to half past ten.' },
    { hour: 2,  minute: 30, mins: 870,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לשתיים וחצי.',               en: 'Tock needs your help! Set the clock to half past two.' },
    { hour: 11, minute: 30, mins: 690,  villager: null,     effect: null,    askVoice: 'ct-set-tock',   he: 'טוק צריך עזרה! כוונו לאחת עשרה וחצי.',            en: 'Tock needs your help! Set the clock to half past eleven.' },
  ];

  const HE_HOURS = ['', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר', 'אחת עשרה', 'שתים עשרה'];
  const EN_HOURS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

  const TEXT = {
    he: {
      hearAgain: 'לשמוע שוב',
      infoLabel: 'הוראות להורים',
      tip: 'מקשיבים לטוק הינשוף: בוחרים את זמן היום בחלון, מסדרים את זמני היום על הסרט בגרירה או בהקשה, או מסובבים את מחוגי השעון (או מקישים על מספר) ורואים את היום זז בכפר. ארבעה גלגלי שיניים מעירים את הקוקייה!',
      done: 'ארבעה גלגלי שיניים במגדל! ציפור הקוקייה יצאה ושמחה לשיר לכל הכפר!',
      order3: 'סדרו את שלושת זמני היום מראשון לאחרון!',
      order4: 'סדרו את כל היום מהבוקר עד הלילה!',
      read3: 'הסתכלו על השעון הגדול! מה השעה?',
      read4: (h, m) => `איזה שעון מראה ${m === 30 ? `${HE_HOURS[h]} וחצי` : `השעה ${HE_HOURS[h]}`}?`,
      slotLabels3: ['ראשון', 'אחר כך', 'אחרון'],
      slotLabels4: ['1', '2', '3', '4'],
    },
    en: {
      hearAgain: 'Hear again',
      infoLabel: 'Parent note',
      tip: 'Listen to Tock the owl: tap the matching time-of-day window, drag or tap-to-place windows in order, or turn the clock hands (or tap any hour number) and watch the day move over the village. Four gears wake the cuckoo bird!',
      done: 'Four gears in the clock tower! The little wooden cuckoo came out and sang!',
      order3: 'Put the three times of day in order from first to last!',
      order4: 'Put the whole day in order from morning to night!',
      read3: 'Look at the big clock! What time is it?',
      read4: (h, m) => `Which clock shows ${m === 30 ? `half past ${EN_HOURS[h]}` : `${EN_HOURS[h]} o'clock`}?`,
      slotLabels3: ['First', 'Then', 'Last'],
      slotLabels4: ['1', '2', '3', '4'],
    },
  };

  /* ---- Time & Sky Math (exact match to approved mockups/clock-tower/index.html) ---- */
  function skyBlend(mins) {
    const h = (((mins % 1440) + 1440) % 1440) / 60;
    let night = 0;
    if (h < 5.0 || h >= 20.5) night = 1;
    else if (h < 6.8) night = 1 - (h - 5.0) / 1.8;
    else if (h >= 18.8) night = (h - 18.8) / 1.7;

    let morning = 0;
    if (h >= 5.2 && h <= 9.2) {
      morning = h < 7.0 ? (h - 5.2) / 1.8 : (9.2 - h) / 2.2;
    }
    let evening = 0;
    if (h >= 16.0 && h <= 19.6) {
      evening = h < 18.0 ? (h - 16.0) / 2.0 : (19.6 - h) / 1.6;
    }
    let phase = 'noon';
    if (night > 0.55) phase = 'night';
    else if (morning > 0.35) phase = 'morning';
    else if (evening > 0.35) phase = 'evening';
    return {
      night: Math.max(0, Math.min(1, night)),
      morning: Math.max(0, morning),
      evening: Math.max(0, evening),
      phase,
    };
  }

  function minsToClock(mins) {
    const snapped = (((Math.round(mins / 30) * 30) % 720) + 720) % 720;
    const h = Math.floor(snapped / 60);
    const hour = h === 0 ? 12 : h;
    const minute = snapped % 60;
    return { hour, minute };
  }

  function handAngles(mins) {
    const m = ((mins % 720) + 720) % 720;
    return {
      shortDeg: (m / 60) * 30,
      longDeg: (m % 60) * 6,
    };
  }

  function timeKey(hour, minute) {
    return `${hour}:${minute === 30 ? '30' : '00'}`;
  }

  function hourDist12(a, b) {
    const d = Math.abs(a - b) % 12;
    return Math.min(d, 12 - d);
  }

  function angularDist(a, b) {
    const d = Math.abs(((a - b) % 360 + 540) % 360 - 180);
    return d;
  }

  /* Pick 2 distractor hours so NO pair among the 3 choices are neighbouring hours (gap >= 2 on 12h dial). */
  function pickNonNeighbourHours(targetHour) {
    const pool = EDKit.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => hourDist12(h, targetHour) >= 2));
    for (let i = 0; i < pool.length; i += 1) {
      for (let j = i + 1; j < pool.length; j += 1) {
        if (hourDist12(pool[i], pool[j]) >= 2) {
          return [pool[i], pool[j]];
        }
      }
    }
    return [((targetHour + 3) % 12) || 12, ((targetHour + 7) % 12) || 12];
  }

  /* Pick neutral starting clock minutes at least 3 hours away from target (Section 8 #1). */
  function pickNeutralStartMins(targetHour, targetMinute, step) {
    const candidates = EDKit.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => hourDist12(h, targetHour) >= 3));
    const h = candidates[0] || ((targetHour + 4) % 12) || 12;
    const m = step === 4 && targetMinute === 0 ? 30 : 0;
    /* Start in bright daytime around 10:00..15:00 if possible, or matching hour in daytime half. */
    const h24 = (h >= 7 && h <= 11) ? h : (h === 12 ? 12 : h + 12);
    return h24 * 60 + m;
  }

  /* ---- Warm Web Audio Clockwork Effects (never buzzers, never overlap speech) ---- */
  function sfxTick() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([760, 260], { seconds: 0.04, wave: 'triangle', gain: 0.09 });
  }

  function sfxTap() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([420, 560], { seconds: 0.08, wave: 'triangle', gain: 0.10 });
  }

  function sfxSlotSnap() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([340, 520], { seconds: 0.09, wave: 'triangle', gain: 0.12 });
    EDSound.note(784, { seconds: 0.18, wave: 'sine', gain: 0.09, delay: 0.05 });
  }

  function sfxGearClick() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([260, 190], { seconds: 0.07, wave: 'triangle', gain: 0.14 });
    EDSound.note([640, 880], { seconds: 0.14, wave: 'sine', gain: 0.10, delay: 0.07 });
    EDSound.note(1046.5, { seconds: 0.22, wave: 'sine', gain: 0.08, delay: 0.14 });
  }

  function sfxGentleHmm() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    EDSound.note([330, 275], { seconds: 0.17, wave: 'triangle', gain: 0.085 });
  }

  function sfxTowerBong() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    /* Warm low wooden-brass tower bell with soft overtones */
    EDSound.note(261.63, { seconds: 0.72, wave: 'sine', gain: 0.16 });
    EDSound.note(523.25, { seconds: 0.50, wave: 'sine', gain: 0.06 });
    EDSound.note(783.99, { seconds: 0.30, wave: 'triangle', gain: 0.025 });
  }

  function sfxSchoolBell() {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    [880, 1174.66, 880, 1174.66].forEach((f, i) => {
      EDSound.note(f, { seconds: 0.22, wave: 'sine', gain: 0.09, delay: i * 0.14 });
    });
  }

  function sfxCuckooNote(delay = 0) {
    if (!window.EDSound || EDSound.quiet()) return;
    EDSound.wake();
    /* Classic warm wooden two-note cuckoo call (E5 -> C5) */
    EDSound.note(659.25, { seconds: 0.20, wave: 'sine', gain: 0.14, delay });
    EDSound.note(523.25, { seconds: 0.30, wave: 'sine', gain: 0.15, delay: delay + 0.22 });
  }

  /* ---- Round Builders (4 distinct randomized rounds per step, no consecutive repeats) ---- */
  function buildStep1Rounds() {
    /* Pick one task for each of the 4 parts of day in random order (all 4 skies shown!). */
    const pods = EDKit.shuffle([...POD_ORDER]);
    let prevAnsSlot = -1;
    return pods.map((pod) => {
      const task = EDKit.pick(STEP1_POOL.filter((item) => item.pod === pod));
      /* Shuffle 4 windows so the right answer is never in the same position twice in a row. */
      let order = EDKit.shuffle([...POD_ORDER]);
      let tries = 0;
      while (order.indexOf(pod) === prevAnsSlot && tries < 10) {
        order = EDKit.shuffle([...POD_ORDER]);
        tries += 1;
      }
      prevAnsSlot = order.indexOf(pod);
      return {
        step: 1,
        roundType: 'when',
        task,
        answerPod: pod,
        windowOrder: order,
      };
    });
  }

  function buildStep2Rounds() {
    /* Mixed round types: (a) order3, (b) order4, (c) beforeAfter — 4 distinct rounds,
       never the same type/question twice in a row. */
    const order3Subsets = EDKit.shuffle([
      ['morning', 'noon', 'evening'],
      ['morning', 'noon', 'night'],
      ['morning', 'evening', 'night'],
      ['noon', 'evening', 'night'],
    ]);
    const baItems = EDKit.shuffle([...STEP2_BA_POOL]);

    /* Always include 1 order3, 1 order4, and 2 beforeAfter (or 2 order3, 1 order4, 1 beforeAfter) in varied order. */
    const extraIsOrder3 = Math.random() < 0.5;
    const rawTypes = extraIsOrder3
      ? ['order3', 'beforeAfter', 'order4', 'order3']
      : ['order3', 'beforeAfter', 'order4', 'beforeAfter'];
    /* Shuffle ensuring no identical type back-to-back */
    let types = EDKit.shuffle(rawTypes);
    let tries = 0;
    while (types.some((t, i) => i > 0 && types[i - 1] === t) && tries < 20) {
      types = EDKit.shuffle(rawTypes);
      tries += 1;
    }

    let o3Idx = 0;
    let baIdx = 0;
    let prevBaAnsSlot = -1;

    return types.map((rtype) => {
      if (rtype === 'order3') {
        const expected = order3Subsets[o3Idx++ % order3Subsets.length];
        /* Scramble tray so it does NOT start already in the exact right order! */
        let tray = EDKit.shuffle([...expected]);
        let t = 0;
        while (tray.every((v, i) => v === expected[i]) && t < 12) {
          tray = EDKit.shuffle([...expected]);
          t += 1;
        }
        return {
          step: 2,
          roundType: 'order3',
          expected,
          tray,
        };
      }
      if (rtype === 'order4') {
        const expected = [...POD_ORDER];
        let tray = EDKit.shuffle([...expected]);
        let t = 0;
        while (tray.every((v, i) => v === expected[i]) && t < 12) {
          tray = EDKit.shuffle([...expected]);
          t += 1;
        }
        return {
          step: 2,
          roundType: 'order4',
          expected,
          tray,
        };
      }
      /* beforeAfter: pick 1 of 3 windows (includes answer + 2 distractors, never same slot twice in a row) */
      const q = baItems[baIdx++ % baItems.length];
      const others = EDKit.shuffle(POD_ORDER.filter((p) => p !== q.answer && p !== q.anchor));
      const distractorPool = [...others, q.anchor].slice(0, 2);
      let choices = EDKit.shuffle([q.answer, distractorPool[0], distractorPool[1]]);
      let t = 0;
      while (choices.indexOf(q.answer) === prevBaAnsSlot && t < 10) {
        choices = EDKit.shuffle([q.answer, distractorPool[0], distractorPool[1]]);
        t += 1;
      }
      prevBaAnsSlot = choices.indexOf(q.answer);
      return {
        step: 2,
        roundType: 'beforeAfter',
        question: q,
        answerPod: q.answer,
        choices,
      };
    });
  }

  function buildStep3Rounds() {
    /* 4 rounds with 4 distinct hours: Round 0 is always Set-it (big hero clock matching mockup),
       followed by 1 more Set-it and 2 Read-it in randomized order! */
    const picked = EDKit.shuffle([...STEP3_SET_POOL]).slice(0, 4);
    const restTypes = EDKit.shuffle(['read', 'set', 'read']);
    const types = ['set', ...restTypes];
    let prevReadSlot = -1;

    return picked.map((item, idx) => {
      const rtype = types[idx];
      if (rtype === 'set') {
        return {
          step: 3,
          roundType: 'set',
          story: item,
          targetHour: item.hour,
          targetMinute: 0,
          targetMins: item.mins,
          startMins: pickNeutralStartMins(item.hour, 0, 3),
        };
      }
      const [d1, d2] = pickNonNeighbourHours(item.hour);
      let hours = EDKit.shuffle([item.hour, d1, d2]);
      let t = 0;
      while (hours.indexOf(item.hour) === prevReadSlot && t < 10) {
        hours = EDKit.shuffle([item.hour, d1, d2]);
        t += 1;
      }
      prevReadSlot = hours.indexOf(item.hour);
      return {
        step: 3,
        roundType: 'read',
        story: item,
        targetHour: item.hour,
        targetMinute: 0,
        targetMins: item.mins,
        choices: hours.map((h) => ({ id: String(h), hour: h, minute: 0, isAnswer: h === item.hour })),
      };
    });
  }

  function buildStep4Rounds() {
    /* 4 rounds mixing half-past (:30, 3 rounds) and o'clock (:00, 1 round) with distinct hours.
       Round 0 is always Set-it half-past (big geared hero clock); remaining 3 mix Set-it and Read-it. */
    const halfs = EDKit.shuffle([...STEP4_HALF_POOL]);
    const usedHours = new Set();
    const chosen = [];
    for (const h of halfs) {
      if (chosen.length < 3 && !usedHours.has(h.hour)) {
        usedHours.add(h.hour);
        chosen.push(h);
      }
    }
    /* Add 1 o'clock round with a fresh hour so child checks both hands */
    const oclockCandidates = EDKit.shuffle(STEP3_SET_POOL.filter((x) => !usedHours.has(x.hour)));
    const oc = oclockCandidates[0] || STEP3_SET_POOL[0];
    const oclockItem = { ...oc, minute: 0 };

    /* Order: round 0 is Set-it half-past; rounds 1..3 include 2 Read-it + 1 Set-it */
    const tailItems = EDKit.shuffle([chosen[1], chosen[2], oclockItem]);
    const tailTypes = EDKit.shuffle(['read', 'set', 'read']);
    const items = [chosen[0], ...tailItems];
    const types = ['set', ...tailTypes];
    let prevReadSlot = -1;

    return items.map((item, idx) => {
      const rtype = types[idx];
      const minute = item.minute || 0;
      if (rtype === 'set') {
        return {
          step: 4,
          roundType: 'set',
          story: item,
          targetHour: item.hour,
          targetMinute: minute,
          targetMins: item.mins,
          startMins: pickNeutralStartMins(item.hour, minute, 4),
        };
      }
      /* Read-it with 3 real clock-face choices (no digits!):
         - right answer (e.g. 7:30)
         - same hour, flipped :00/:30 (e.g. 7:00)
         - non-neighbouring hour >= 2 away (e.g. 10:30) */
      const [otherHour] = pickNonNeighbourHours(item.hour);
      const cRight = { id: timeKey(item.hour, minute), hour: item.hour, minute, isAnswer: true };
      const cFlip = { id: timeKey(item.hour, minute === 30 ? 0 : 30), hour: item.hour, minute: minute === 30 ? 0 : 30, isAnswer: false };
      const cOther = { id: timeKey(otherHour, minute), hour: otherHour, minute, isAnswer: false };
      let choices = EDKit.shuffle([cRight, cFlip, cOther]);
      let t = 0;
      while (choices.findIndex((c) => c.isAnswer) === prevReadSlot && t < 10) {
        choices = EDKit.shuffle([cRight, cFlip, cOther]);
        t += 1;
      }
      prevReadSlot = choices.findIndex((c) => c.isAnswer);
      return {
        step: 4,
        roundType: 'read',
        story: item,
        targetHour: item.hour,
        targetMinute: minute,
        targetMins: item.mins,
        choices,
      };
    });
  }

  /* ---- CSS (matches approved mockups/clock-tower/index.html exactly + live play FX) ---- */
  const CSS = `
    .ct-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #2b2119;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      direction: ltr;
      font-family: 'Fredoka', 'Heebo', system-ui, sans-serif;
    }

    /* Warm blurred village backdrop for ultra-wide screens (keeps full vertical tower uncropped) */
    .ct-backdrop {
      position: absolute;
      inset: -18px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .ct-backdrop img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(18px) brightness(0.76) saturate(0.92);
    }
    .ct-backdrop .ct-bg-night { opacity: 0; transition: opacity 0.45s ease; }

    /* World layer aligned pixel-for-pixel to bg.jpg / bg-night.jpg or bg-phone.jpg / bg-phone-night.jpg */
    .ct-world {
      position: absolute;
      z-index: 1;
      overflow: hidden;
      container-type: inline-size;
    }
    .ct-stage.is-wide-feather .ct-world {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
    }
    .ct-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
      pointer-events: none;
    }
    .ct-world-night {
      opacity: 0;
      transition: opacity 0.45s ease;
    }

    /* Code effects only: sky atmosphere wash (morning rose, noon glow, evening tangerine, night moonlight) */
    .ct-sky-tint {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      transition: background 0.45s ease, opacity 0.45s ease;
    }

    .ct-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .ct-layer--tower { z-index: 4; }
    .ct-layer--fx { z-index: 16; }

    /* Foreground interactive play layer (exact visible screen on portrait phone, world-aligned on landscape) */
    .ct-play {
      position: absolute;
      inset: 0;
      z-index: 10;
      pointer-events: none;
      container-type: inline-size;
    }
    .ct-play > * { pointer-events: auto; }
    .ct-play .ct-piece,
    .ct-play .ct-g-shadow,
    .ct-play .ct-sparkle,
    .ct-play .ct-chime-ring,
    .ct-play .ct-ribbon-bar,
    .ct-play .ct-ribbon-arrow,
    .ct-play .ct-anchor-wrap {
      pointer-events: none;
    }

    /* Mini clock seated neatly inside the tower's blank recess */
    .ct-tower-clock {
      position: absolute;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .ct-tower-clock .cf-base {
      width: 100%;
      height: 100%;
      display: block;
      filter: brightness(0.95) saturate(0.94) sepia(0.06);
    }

    /* Tower progress gears (up to 4 interlocking brass gears with distinct flip/tilt/scale) */
    .ct-gear {
      position: absolute;
      pointer-events: none;
      z-index: 6;
    }
    .ct-gear img {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0.35cqw 0.5cqw 0.5cqw rgba(36, 20, 8, 0.55));
    }
    .ct-gear.is-new {
      animation: ct-gear-in 0.55s cubic-bezier(0.22, 1.26, 0.36, 1) both;
    }
    .ct-gear.is-new img {
      filter: drop-shadow(0 0 1.2cqw rgba(255, 224, 120, 0.95)) drop-shadow(0.3cqw 0.4cqw 0.4cqw rgba(36, 20, 8, 0.45));
    }

    /* Cuckoo emerging from the tower's arched wooden cuckoo door */
    .ct-cuckoo {
      position: absolute;
      z-index: 8;
      pointer-events: none;
      transform-origin: 50% 85%;
    }
    .ct-cuckoo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 0.5cqw 0.8cqw rgba(30, 16, 6, 0.55));
    }
    .ct-cuckoo.is-pop { animation: ct-cuckoo-pop 0.45s cubic-bezier(0.22, 1.3, 0.36, 1) both; }
    .ct-cuckoo.is-sing { animation: ct-cuckoo-sing 0.44s ease-in-out infinite alternate; }

    /* Grounded art piece (Tock & villagers) matching approved mockup lighting + night preservation */
    .ct-piece {
      position: absolute;
      pointer-events: none;
    }
    .ct-piece > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: saturate(0.96) contrast(0.97) sepia(0.04);
      transition: filter 0.35s ease;
    }
    .ct-stage.is-night .ct-piece > img {
      /* Section 8 #4: darken gently at night while preserving warm natural clay colors */
      filter: brightness(0.84) saturate(0.92) sepia(0.10) drop-shadow(0 0 6px rgba(255, 204, 120, 0.22));
    }
    .ct-piece.flip > img { transform: scaleX(-1); }
    .ct-piece.is-hop { animation: ct-hop 0.52s cubic-bezier(0.22, 0.9, 0.36, 1); }
    .ct-piece.is-hmm { animation: ct-wobble 0.55s ease; }

    /* Dual-layer ground shadow: tight contact + softer lower-right cast matching upper-left sun */
    .ct-g-shadow {
      position: absolute;
      pointer-events: none;
    }
    .ct-g-shadow::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(44, 24, 10, 0.62) 0%, rgba(44, 24, 10, 0.26) 56%, transparent 76%);
      transform: scale(1, 0.55);
    }
    .ct-g-shadow::after {
      content: '';
      position: absolute;
      left: 16%;
      top: 18%;
      width: 112%;
      height: 84%;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(52, 30, 14, 0.34) 0%, rgba(52, 30, 14, 0.12) 58%, transparent 78%);
      filter: blur(2px);
    }

    /* Big clock assembly (exact hand pivots from style.md & approved mockup) */
    .ct-big-clock {
      position: absolute;
      z-index: 12;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      touch-action: none;
    }
    .ct-big-clock::before {
      content: '';
      position: absolute;
      inset: 2%;
      border-radius: 50%;
      box-shadow: 8px 12px 22px rgba(38, 20, 8, 0.48), 0 4px 8px rgba(38, 20, 8, 0.36);
      pointer-events: none;
    }
    .ct-big-clock .cf-img {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 100%;
      display: block;
      filter: saturate(0.97) contrast(0.98) sepia(0.03);
      pointer-events: none;
    }
    .ct-big-clock.is-interactive { cursor: grab; }
    .ct-big-clock.is-interactive:active { cursor: grabbing; }
    .ct-big-clock.is-chime { animation: ct-clock-pulse 0.32s ease; }

    .ct-hand {
      position: absolute;
      pointer-events: none;
      will-change: transform;
    }
    .ct-hand img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(3px 4px 4px rgba(46, 24, 10, 0.42));
    }
    /* Exact measured brass ring pivots from style.md, sized to clear digits 1-12 cleanly */
    .ct-hand--long {
      z-index: 3;
      height: 31.0%;
      width: 7.49%;
      left: calc(50% - 7.49% * 0.4933);
      top: calc(50% - 31.0% * 0.8729);
      transform-origin: 49.33% 87.29%;
    }
    .ct-hand--short {
      z-index: 4;
      height: 24.8%;
      width: 7.68%;
      left: calc(50% - 7.68% * 0.4974);
      top: calc(50% - 24.8% * 0.8386);
      transform-origin: 49.74% 83.86%;
    }

    /* Invisible tap-to-jump number targets on the big clock face (with soft hint glow on 2nd wrong try) */
    .ct-hour-hit {
      position: absolute;
      z-index: 5;
      width: 17%;
      height: 17%;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      transform: translate(-50%, -50%);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .ct-hour-hit:focus-visible {
      outline: 3px solid #ffe494;
      outline-offset: 2px;
    }
    .ct-hour-hit.is-hint {
      background: radial-gradient(circle, rgba(255, 232, 128, 0.82) 0%, rgba(255, 206, 84, 0.45) 56%, transparent 76%);
      box-shadow: 0 0 18px rgba(255, 224, 110, 0.9);
      animation: ct-hint-glow 1.1s ease-in-out infinite alternate;
    }

    /* Step 1 & Step 2 round window medallion buttons */
    .ct-win-btn {
      position: absolute;
      z-index: 13;
      border: 0;
      padding: 0;
      background: transparent;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      cursor: pointer;
      touch-action: none;
      transition: transform 0.2s cubic-bezier(0.22, 1.18, 0.36, 1), opacity 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .ct-win-btn:focus-visible {
      outline: 3px solid #ffe494;
      outline-offset: 4px;
    }
    .ct-win-btn img {
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
      filter: saturate(0.96) contrast(0.97) drop-shadow(4px 7px 8px rgba(38, 22, 10, 0.52));
      transition: filter 0.2s ease;
    }
    .ct-win-btn:active { transform: translate(-50%, -50%) scale(0.95); }
    .ct-win-btn.is-selected {
      transform: translate(-50%, -50%) scale(1.07);
      z-index: 16;
    }
    .ct-win-btn.is-selected img,
    .ct-win-btn.is-lit img {
      filter: brightness(1.07) drop-shadow(0 0 14px rgba(255, 224, 118, 0.96)) drop-shadow(3px 6px 8px rgba(38, 22, 10, 0.48));
    }
    .ct-win-btn.is-hint img {
      transform-origin: center center;
      filter: brightness(1.06) drop-shadow(0 0 16px rgba(255, 228, 124, 0.96)) drop-shadow(3px 6px 8px rgba(38, 22, 10, 0.44));
      animation: ct-hint-img-pulse 1.05s ease-in-out infinite alternate;
    }
    .ct-win-btn.is-wrong { animation: ct-win-wobble 0.45s ease; }
    .ct-win-btn.is-hop-back { animation: ct-hop-back 0.42s cubic-bezier(0.22, 1.18, 0.36, 1); }
    .ct-win-btn.is-placed { visibility: hidden; pointer-events: none; }

    /* Step 2 ribbon bar & circular slots under the tower clock */
    .ct-ribbon-bar {
      position: absolute;
      z-index: 11;
      border-radius: 999px;
      background: linear-gradient(180deg, rgba(64, 38, 18, 0.78), rgba(40, 22, 10, 0.84));
      border: 2px solid rgba(244, 201, 115, 0.52);
      box-shadow: 0 8px 20px rgba(24, 12, 4, 0.46), inset 0 1px 0 rgba(255, 238, 190, 0.25);
      backdrop-filter: blur(4px);
    }
    .ct-ribbon-arrow {
      position: absolute;
      z-index: 12;
      transform: translate(-50%, -50%);
      color: #f4c973;
      font: 800 clamp(1.1rem, 2.5vw, 1.7rem)/1 system-ui, sans-serif;
      text-shadow: 0 2px 6px rgba(20, 10, 2, 0.8);
    }
    .ct-slot-btn {
      position: absolute;
      z-index: 12;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      border: 3px solid rgba(244, 201, 115, 0.78);
      background: radial-gradient(circle, rgba(255, 240, 198, 0.16) 0%, rgba(44, 24, 10, 0.56) 100%);
      box-shadow: inset 0 3px 10px rgba(20, 10, 2, 0.55), 0 4px 12px rgba(20, 10, 2, 0.35);
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
      transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .ct-slot-btn:focus-visible { outline: 3px solid #ffe494; outline-offset: 4px; }
    .ct-slot-btn.is-hover {
      transform: translate(-50%, -50%) scale(1.08);
      border-color: #fff2b2;
      box-shadow: 0 0 18px rgba(255, 224, 118, 0.85), inset 0 2px 8px rgba(255, 240, 180, 0.35);
    }
    .ct-slot-btn.is-hint {
      border-color: #ffe88c;
      box-shadow: 0 0 18px rgba(255, 224, 118, 0.92);
      animation: ct-hint-glow 1.05s ease-in-out infinite alternate;
    }
    .ct-slot-btn.is-hint::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 3px solid rgba(255, 234, 138, 0.85);
      box-shadow: 0 0 18px rgba(255, 224, 118, 0.85);
      pointer-events: none;
      animation: ct-hint-img-pulse 1.05s ease-in-out infinite alternate;
    }
    .ct-slot-btn.is-filled {
      border-color: rgba(255, 224, 128, 0.9);
      background: transparent;
      box-shadow: 0 4px 14px rgba(20, 10, 2, 0.45);
      cursor: default;
    }
    .ct-slot-btn img {
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }
    .ct-slot-btn.is-just-placed img { animation: ct-pop-in 0.38s cubic-bezier(0.22, 1.25, 0.36, 1); }
    .ct-slot-num {
      font: 800 clamp(1.3rem, 3.6vw, 2rem)/1 'Fredoka', 'Heebo', sans-serif;
      color: #fff2cc;
      text-shadow: 0 2px 6px rgba(24, 12, 4, 0.85);
      pointer-events: none;
    }
    .ct-slot-tag {
      position: absolute;
      bottom: -22px;
      left: 50%;
      transform: translateX(-50%);
      white-space: nowrap;
      font: 700 0.78rem/1 'Heebo', 'Fredoka', sans-serif;
      color: #fff3d2;
      background: rgba(34, 18, 8, 0.82);
      border: 1px solid rgba(244, 201, 115, 0.45);
      border-radius: 99px;
      padding: 3px 9px;
      pointer-events: none;
    }

    /* Step 2 before/after anchor medallion */
    .ct-anchor-wrap {
      position: absolute;
      z-index: 12;
      transform: translate(-50%, -50%);
      border-radius: 50%;
    }
    .ct-anchor-wrap img {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0 6px 12px rgba(24, 12, 4, 0.55));
    }

    /* Step 3 Read-it wooden hour signs (warm honey-oak & cream enamel matching clock-face.png) */
    .ct-num-sign {
      position: absolute;
      z-index: 13;
      transform: translate(-50%, -50%);
      border-radius: 24px;
      border: 4px solid #8a5628;
      background: radial-gradient(circle at 38% 30%, #fff8e6 0%, #f3e0b8 72%, #e2c58f 100%);
      box-shadow:
        inset 0 0 0 3px rgba(212, 162, 86, 0.7),
        0 8px 18px rgba(34, 18, 6, 0.52),
        0 4px 0 #5f3817;
      color: #4a2810;
      font: 800 clamp(2rem, 5.2vw, 3.1rem)/1 'Fredoka', 'Heebo', sans-serif;
      display: grid;
      place-items: center;
      cursor: pointer;
      padding: 0;
      transition: transform 0.16s ease, box-shadow 0.16s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .ct-num-sign:active { transform: translate(-50%, -46%) scale(0.95); }
    .ct-num-sign:focus-visible { outline: 3px solid #ffe494; outline-offset: 4px; }
    .ct-num-sign.is-lit {
      border-color: #f4c973;
      box-shadow: 0 0 22px rgba(255, 224, 118, 0.95), 0 6px 16px rgba(34, 18, 6, 0.45);
      transform: translate(-50%, -50%) scale(1.07);
    }
    .ct-num-sign.is-hint {
      border-color: #ffd86b;
      box-shadow: 0 0 22px rgba(255, 224, 118, 0.95), 0 6px 16px rgba(34, 18, 6, 0.45);
      animation: ct-hint-glow 1.05s ease-in-out infinite alternate;
    }
    .ct-num-sign.is-hint::after {
      content: '';
      position: absolute;
      inset: -5px;
      border-radius: 28px;
      border: 3px solid rgba(255, 234, 138, 0.88);
      box-shadow: 0 0 18px rgba(255, 224, 118, 0.85);
      pointer-events: none;
      animation: ct-hint-img-pulse 1.05s ease-in-out infinite alternate;
    }
    .ct-num-sign.is-wrong { animation: ct-win-wobble 0.45s ease; }

    /* Step 4 Read-it real clock-face choice buttons (no digits!) */
    .ct-clock-choice {
      position: absolute;
      z-index: 13;
      transform: translate(-50%, -50%);
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
      transition: transform 0.18s ease, filter 0.18s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .ct-clock-choice:focus-visible { outline: 3px solid #ffe494; outline-offset: 4px; }
    .ct-clock-choice:active { transform: translate(-50%, -50%) scale(0.95); }
    .ct-clock-choice .cf-img {
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
      filter: drop-shadow(5px 8px 12px rgba(36, 18, 6, 0.55));
    }
    .ct-clock-choice.is-lit .cf-img,
    .ct-clock-choice.is-hint .cf-img {
      filter: brightness(1.06) drop-shadow(0 0 18px rgba(255, 224, 118, 0.96)) drop-shadow(4px 6px 10px rgba(36, 18, 6, 0.5));
    }
    .ct-clock-choice.is-hint::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 3px solid rgba(255, 234, 138, 0.88);
      box-shadow: 0 0 20px rgba(255, 224, 118, 0.88);
      pointer-events: none;
      animation: ct-hint-img-pulse 1.05s ease-in-out infinite alternate;
    }
    .ct-clock-choice.is-wrong { animation: ct-win-wobble 0.45s ease; }

    /* Code effects only: bakery chimney smoke, chime ripples, golden sparkles */
    .ct-smoke {
      position: absolute;
      z-index: 5;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle at 40% 38%, rgba(255, 250, 240, 0.88) 0%, rgba(238, 226, 210, 0.56) 55%, transparent 78%);
      filter: blur(1.5px);
      animation: ct-smoke-rise 2.4s ease-out forwards;
    }
    .ct-chime-ring {
      position: absolute;
      z-index: 16;
      border-radius: 50%;
      pointer-events: none;
      border: 3px solid rgba(255, 232, 140, 0.9);
      box-shadow: 0 0 14px rgba(255, 218, 96, 0.6);
      transform: translate(-50%, -50%);
      animation: ct-chime-expand 0.72s ease-out forwards;
    }
    .ct-sparkle {
      position: absolute;
      z-index: 18;
      width: 22px;
      height: 22px;
      pointer-events: none;
      background: radial-gradient(circle, #fffef0 0%, #ffd25a 48%, transparent 76%);
      clip-path: polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%);
      animation: ct-sparkle-pop 0.82s ease-out forwards;
    }

    /* Floating top HUD (matches Word Garden & Treehouse Hide) */
    .ct-hud-top {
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
    .ct-hud-left, .ct-hud-right {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .ct-hud-right {
      position: relative;
      flex-direction: column;
      align-items: flex-end;
    }
    .ct-say-btn {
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
    .ct-say-btn:active { transform: scale(0.94); }
    .ct-say-btn.nudge { animation: kit-nudge 1s ease infinite; }

    .ct-dots-pill {
      background: rgba(34, 20, 10, 0.72);
      backdrop-filter: blur(6px);
      border: 1.5px solid rgba(246, 201, 108, 0.48);
      border-radius: 99px;
      padding: 8px 12px;
      box-shadow: 0 3px 10px rgba(20, 10, 4, 0.36);
    }
    .ct-dots-pill .kit-dots { gap: 8px; }
    .ct-dots-pill .kit-dot { width: 12px; height: 12px; background: rgba(255, 244, 210, 0.30); }
    .ct-dots-pill .kit-dot.done { background: #ffd86b; box-shadow: 0 0 8px rgba(255, 216, 107, 0.85); }

    .ct-info-btn {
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
    .ct-parent-note {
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
    .ct-parent-note[hidden] { display: none; }
    .ct-parent-note h2 { margin: 0 0 6px; font-size: 1rem; color: #f6c96c; }
    .ct-parent-note p { margin: 0; color: #dfd4be; font-size: 0.86rem; }

    /* End-of-step overlay (uses EDKit.end) */
    .ct-end-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(24, 14, 6, 0.76);
      backdrop-filter: blur(7px);
      z-index: 35;
      padding: 18px;
    }
    .ct-end-overlay[hidden] { display: none; }
    .ct-end-overlay .kit-end {
      background: rgba(42, 26, 13, 0.96);
      border: 2px solid rgba(246, 201, 108, 0.65);
      border-radius: 26px;
      padding: 24px 26px;
      color: #fbf6ec;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.62);
      max-width: 400px;
      width: 100%;
    }
    .ct-end-overlay .kit-end p { color: #e2d5be; }
    .ct-end-overlay .btn--ghost {
      color: #fbf6ec;
      background: rgba(255, 255, 255, 0.09);
      border: 1.5px solid rgba(255, 255, 255, 0.36);
      box-shadow: none;
    }

    @keyframes ct-gear-in {
      0%   { opacity: 0; transform: scale(0.35) rotate(-90deg); }
      70%  { opacity: 1; transform: scale(1.14) rotate(12deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    @keyframes ct-cuckoo-pop {
      0%   { opacity: 0; transform: scale(0.3) translateY(25%); }
      75%  { opacity: 1; transform: scale(1.12) translateY(-6%); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes ct-cuckoo-sing {
      from { transform: translateY(0) rotate(-4deg) scale(1); }
      to   { transform: translateY(-5%) rotate(5deg) scale(1.06); }
    }
    @keyframes ct-hop {
      0%, 100% { transform: translateY(0); }
      40%      { transform: translateY(-10%); }
      75%      { transform: translateY(0); }
    }
    @keyframes ct-wobble {
      0%, 100% { transform: rotate(0deg); }
      25%      { transform: rotate(-6deg); }
      75%      { transform: rotate(6deg); }
    }
    @keyframes ct-win-wobble {
      0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
      25%      { transform: translate(-50%, -50%) rotate(-7deg); }
      75%      { transform: translate(-50%, -50%) rotate(7deg); }
    }
    @keyframes ct-hop-back {
      0%   { transform: translate(-50%, -55%) scale(1.05); }
      60%  { transform: translate(-50%, -49%) scale(0.98); }
      100% { transform: translate(-50%, -50%) scale(1); }
    }
    @keyframes ct-pop-in {
      0%   { transform: scale(0.55); opacity: 0.4; }
      70%  { transform: scale(1.10); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes ct-clock-pulse {
      0%, 100% { transform: translate(-50%, -50%) scale(1); }
      45%      { transform: translate(-50%, -50%) scale(1.03); }
    }
    @keyframes ct-smoke-rise {
      0%   { opacity: 0.85; transform: translate(0, 0) scale(0.75); }
      100% { opacity: 0; transform: translate(26px, -68px) scale(1.55); }
    }
    @keyframes ct-chime-expand {
      0%   { opacity: 0.92; transform: translate(-50%, -50%) scale(0.45); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(1.85); }
    }
    @keyframes ct-sparkle-pop {
      0%   { transform: scale(0.3) rotate(0deg); opacity: 0; }
      30%  { transform: scale(1.18) rotate(24deg); opacity: 1; }
      100% { transform: scale(0.55) rotate(62deg) translateY(-14px); opacity: 0; }
    }
    @keyframes ct-hint-glow {
      from { opacity: 0.78; box-shadow: 0 0 12px rgba(255, 224, 110, 0.72); }
      to   { opacity: 1;    box-shadow: 0 0 24px rgba(255, 232, 132, 0.98); }
    }
    @keyframes ct-hint-img-pulse {
      from { transform: scale(1); }
      to   { transform: scale(1.06); }
    }

    @media (max-height: 440px) and (orientation: landscape) {
      .ct-hud-top { top: 6px; left: 8px; right: 8px; }
      .ct-say-btn { width: 44px; height: 44px; font-size: 20px; }
      .ct-info-btn { width: 38px; height: 38px; font-size: 16px; }
      .ct-dots-pill { padding: 6px 10px; }
      .ct-slot-tag { display: none; }
      .ct-end-overlay .kit-end { padding: 14px 18px; }
      .ct-end-overlay .kit-end .kit-stars { font-size: 32px; }
      .ct-end-overlay .kit-end h2 { font-size: 1.3rem; margin: 6px 0 4px; }
      .ct-end-overlay .kit-end p { margin-bottom: 12px; font-size: 0.9rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .ct-cuckoo.is-sing, .ct-hour-hit.is-hint, .ct-win-btn.is-hint img,
      .ct-slot-btn.is-hint, .ct-slot-btn.is-hint::after,
      .ct-num-sign.is-hint, .ct-num-sign.is-hint::after,
      .ct-clock-choice.is-hint::after,
      .ct-say-btn.nudge { animation: none; }
    }
  `;

  let cleanupFn = null;

  function mount(root, ctx) {
    EDKit.style('ct-style', CSS);

    const lang = ctx.lang === 'en' ? 'en' : 'he';
    const dir = lang === 'he' ? 'rtl' : 'ltr';
    const t = TEXT[lang] || TEXT.he;
    const mode = (ctx.set && ctx.set.mode) || 'step1';
    const tm = EDKit.timers();

    if (window.EDVoice) {
      EDVoice.warm(['ct-cuckoo-done', 'ct-hmm-says', 'ct-s2-order3', 'ct-s3-read-ask'], lang);
    }

    root.innerHTML = `
      <div class="ct-stage" id="ct-stage">
        <div class="ct-backdrop" aria-hidden="true">
          <img id="ct-backdrop-day" src="${ART.bg}" alt="">
          <img id="ct-backdrop-night" class="ct-bg-night" src="${ART.bgNight}" alt="">
        </div>

        <div class="ct-world" id="ct-world">
          <img class="ct-bg-img" id="ct-bg-day" src="${ART.bg}" alt="" draggable="false">
          <img class="ct-bg-img ct-world-night" id="ct-bg-night" src="${ART.bgNight}" alt="" draggable="false">
          <div class="ct-sky-tint" id="ct-sky-tint" aria-hidden="true"></div>
          <div class="ct-layer ct-layer--tower" id="ct-tower"></div>
          <div class="ct-layer ct-layer--fx" id="ct-fx"></div>
        </div>

        <div class="ct-play" id="ct-play"></div>

        <div class="ct-hud-top" dir="${dir}">
          <div class="ct-hud-left">
            <button type="button" class="ct-say-btn" id="ct-say" aria-label="${t.hearAgain}">🔊</button>
            <div class="ct-dots-pill" id="ct-dots-pill"></div>
          </div>
          <div class="ct-hud-right">
            <button type="button" class="ct-info-btn" id="ct-info-btn" aria-expanded="false" aria-label="${t.infoLabel}">?</button>
            <div class="ct-parent-note" id="ct-parent-note" hidden>
              <h2 id="ct-ask-text"></h2>
              <p>${t.tip}</p>
            </div>
          </div>
        </div>

        <div class="ct-end-overlay" id="ct-end" dir="${dir}" hidden></div>
      </div>
    `;

    const stageEl = root.querySelector('#ct-stage');
    const backdropDay = root.querySelector('#ct-backdrop-day');
    const backdropNight = root.querySelector('#ct-backdrop-night');
    const worldEl = root.querySelector('#ct-world');
    const bgDay = root.querySelector('#ct-bg-day');
    const bgNight = root.querySelector('#ct-bg-night');
    const skyTint = root.querySelector('#ct-sky-tint');
    const towerLayer = root.querySelector('#ct-tower');
    const fxLayer = root.querySelector('#ct-fx');
    const playLayer = root.querySelector('#ct-play');
    const sayBtn = root.querySelector('#ct-say');
    const dotsPill = root.querySelector('#ct-dots-pill');
    const infoBtn = root.querySelector('#ct-info-btn');
    const parentNote = root.querySelector('#ct-parent-note');
    const askTextEl = root.querySelector('#ct-ask-text');
    const endOverlay = root.querySelector('#ct-end');

    const LANDSCAPE_AR = 2560 / 1440;
    const PORTRAIT_AR = 1440 / 2560;

    let rounds = [];
    let roundIdx = 0;
    let round = null;
    let roundGen = 0;
    let isPortrait = false;
    let stageW = 1280;
    let stageH = 800;

    /* Per-step progress */
    let gears = 0;
    let newGearIdx = -1;
    let cuckooState = 'closed'; // 'closed' | 'out' | 'singing'

    /* Per-round live state */
    let phase = 'answer'; // 'answer' | 'celebrating' | 'cuckoo' | 'end'
    let busy = false;
    let wrongCount = 0;
    let currentTaskText = '';
    let currentAskKeys = [];
    let speakingNow = false;
    let idleTimer = null;
    let settleTimer = null;

    /* Visual scene state */
    let skyMins = 720;          // 0..1439 (neutral noon daylight at start of Step 1/2)
    let clockMins = 720;        // live hands minutesOfDay (Steps 3 & 4)
    let towerMiniMins = 610;    // neutral 10:10 on tower mini clock (gives nothing away)
    let tockPose = ART.tockWaiting;
    let tockAnim = '';
    let villagerHappy = false;
    let litWinId = null;        // highlighted right window/choice
    let wrongWinId = null;      // wobbled wrong window/choice
    let hintTarget = null;      // window id, choice id, slot idx, or { hour, longTarget } on 2nd wrong try

    /* Step 2 state */
    let placedSlots = [];       // array of pod | null per slot
    let justPlacedSlot = -1;
    let selectedWinId = null;   // tap-to-pick selection
    let hopBackWinId = null;
    let dragGhost = null;
    let activeDrag = null;

    /* Keep references to all literal voice keys used dynamically or standalone */
    const _allVoiceRefs = [
      'ct-s1-wrong-that', 'ct-listen-again', 'ct-s2-order3', 'ct-s2-order4',
      'ct-s2-ok-order', 'ct-s2-slot-ok', 'ct-s3-read-ask', 'ct-s4-read-ask',
      'ct-s3-ok-pre', 'ct-s3-ok-mid', 'ct-s4-ok-half', 'ct-hmm-says',
      'ct-short-goes', 'ct-we-need', 'ct-long-on-6', 'ct-long-on-12',
      'ct-half-hint', 'ct-s3-read-wrong', 'ct-cuckoo-done',
      ...Object.values(TIME_VOICE),
      ...Object.values(HOUR_VOICE),
      ...Object.values(STEP2_CMP_VOICE),
    ];

    /* ---- Speech, Timers, & Chime Sequencing (speech NEVER overlaps a chime) ---- */
    function sleep(ms) {
      return new Promise((resolve) => tm.later(resolve, ms));
    }

    function clearIdleTimer() {
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
    }

    function clearSettleTimer() {
      if (settleTimer) {
        clearTimeout(settleTimer);
        settleTimer = null;
      }
    }

    function stopAllAudio() {
      speakingNow = false;
      clearSettleTimer();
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

    function scheduleIdleReplay() {
      clearIdleTimer();
      const gen = roundGen;
      idleTimer = setTimeout(() => {
        if (gen !== roundGen || phase !== 'answer' || busy || speakingNow) return;
        repeatCurrentTask();
      }, 8000);
    }

    async function repeatCurrentTask() {
      if (phase !== 'answer' || busy) return;
      const gen = roundGen;
      clearIdleTimer();
      const heard = await speak(currentAskKeys, gen);
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Sky & Visual Effects ---- */
    function applySky(mins) {
      skyMins = ((mins % 1440) + 1440) % 1440;
      const { night, morning, evening } = skyBlend(skyMins);
      stageEl.classList.toggle('is-night', night > 0.55);
      bgNight.style.opacity = night.toFixed(3);
      backdropNight.style.opacity = night.toFixed(3);
      if (morning > 0.04) {
        skyTint.style.background = `linear-gradient(180deg, rgba(255,158,172,${(0.34 * morning).toFixed(3)}) 0%, rgba(255,204,148,${(0.20 * morning).toFixed(3)}) 50%, transparent 100%)`;
      } else if (evening > 0.04) {
        skyTint.style.background = `linear-gradient(180deg, rgba(238,108,30,${(0.54 * evening).toFixed(3)}) 0%, rgba(248,152,54,${(0.32 * evening).toFixed(3)}) 50%, rgba(92,42,22,${(0.24 * evening).toFixed(3)}) 100%)`;
      } else if (night > 0.55) {
        skyTint.style.background = 'radial-gradient(ellipse 55% 42% at 75% 18%, rgba(255, 240, 186, 0.12) 0%, transparent 70%)';
      } else {
        skyTint.style.background = 'radial-gradient(ellipse 68% 58% at 14% 6%, rgba(255, 245, 202, 0.10) 0%, transparent 72%)';
      }
    }

    function spawnChimneySmoke() {
      /* Exact chimney top in bg.jpg (7.2%, 42.4%) & bg-phone.jpg (near left edge 10%, 45%) */
      const pts = isPortrait
        ? [[11.5, 44.5, 24], [14.5, 41.0, 30], [17.5, 37.5, 34]]
        : [[7.4, 41.5, 26], [8.8, 38.0, 32], [10.4, 34.5, 38]];
      pts.forEach(([x, y, sz], i) => {
        tm.later(() => {
          const el = document.createElement('div');
          el.className = 'ct-smoke';
          el.style.cssText = `left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;`;
          fxLayer.appendChild(el);
          tm.later(() => el.remove(), 2450);
        }, i * 320);
      });
    }

    function spawnChimeRingWorld(wx, wy, sizePx = 86) {
      const el = document.createElement('div');
      el.className = 'ct-chime-ring';
      el.style.cssText = `left:${wx}%;top:${wy}%;width:${sizePx}px;height:${sizePx}px;`;
      fxLayer.appendChild(el);
      tm.later(() => el.remove(), 760);
    }

    function spawnPlaySparkles(pts) {
      pts.forEach(([x, y, s]) => {
        const el = document.createElement('div');
        el.className = 'ct-sparkle';
        el.style.cssText = `left:${x}%;top:${y}%;transform:scale(${s || 1});`;
        playLayer.appendChild(el);
        tm.later(() => el.remove(), 860);
      });
    }

    /* Play N tower bongs (~0.78 s apart), pulsing chime rings on every bong.
       Strictly awaited BEFORE any speech so speech NEVER overlaps a chime! */
    async function playTowerChime(count, gen) {
      stopAllAudio();
      const total = Math.max(1, count);
      const clockEl = playLayer.querySelector('[data-clock-face]');
      for (let i = 0; i < total; i += 1) {
        if (gen !== roundGen) return false;
        sfxTowerBong();
        /* Visual bong pulse on tower & big clock */
        if (isPortrait) spawnChimeRingWorld(50, 39.7, 94);
        else spawnChimeRingWorld(41.0, 35.1, 108);
        if (clockEl) {
          clockEl.classList.remove('is-chime');
          void clockEl.offsetWidth;
          clockEl.classList.add('is-chime');
        }
        await sleep(i < total - 1 ? 780 : 620);
      }
      return gen === roundGen;
    }

    /* ---- Tower Layer: Mini Clock, 4 Interlocking Brass Gears, Cuckoo Bird ---- */
    function renderTowerLayer() {
      const parts = [];
      const showMiniClock = !round || round.step === 1 || round.step === 2 || (round.step === 4 && round.roundType === 'read');
      if (showMiniClock) {
        const { shortDeg, longDeg } = handAngles(towerMiniMins);
        const style = isPortrait
          ? 'left:50.0%;top:39.7%;width:15.4%;aspect-ratio:1/1;'
          : 'left:41.0%;top:35.1%;height:13.6%;aspect-ratio:1/1;';
        parts.push(`
          <div class="ct-tower-clock" style="${style}">
            <img class="cf-base" src="${ART.clockFace}" alt="">
            <div class="ct-hand ct-hand--long" style="transform:rotate(${longDeg}deg);"><img src="${ART.handLong}" alt=""></div>
            <div class="ct-hand ct-hand--short" style="transform:rotate(${shortDeg}deg);"><img src="${ART.handShort}" alt=""></div>
          </div>
        `);
      }

      /* Up to 4 interlocking brass gears seated solidly on the tower roof eaves/cornice,
         each with distinct flip, rotation, and scale (88–110%), never floating in sky! */
      const gearSpecs = isPortrait
        ? [
            { x: 38.2, y: 31.2, w: 6.2, rot: -14, sx: 1,  sc: 0.90 },
            { x: 43.2, y: 27.6, w: 6.6, rot: 22,  sx: -1, sc: 1.06 },
            { x: 56.8, y: 27.6, w: 6.4, rot: 46,  sx: 1,  sc: 0.94 },
            { x: 61.8, y: 31.2, w: 6.8, rot: -30, sx: -1, sc: 1.08 },
          ]
        : [
            { x: 34.2, y: 23.4, w: 3.1, rot: -14, sx: 1,  sc: 0.90 },
            { x: 37.4, y: 19.6, w: 3.4, rot: 22,  sx: -1, sc: 1.06 },
            { x: 45.0, y: 19.6, w: 3.2, rot: 46,  sx: 1,  sc: 0.94 },
            { x: 47.4, y: 23.4, w: 3.5, rot: -30, sx: -1, sc: 1.08 },
          ];
      for (let i = 0; i < Math.min(4, gears); i += 1) {
        const g = gearSpecs[i];
        const isNew = i === newGearIdx;
        parts.push(`
          <div class="ct-gear ${isNew ? 'is-new' : ''}" style="left:${g.x}%;top:${g.y}%;width:${g.w}%;aspect-ratio:1/1;transform:translate(-50%,-50%);">
            <img src="${ART.gear}" alt="" style="transform:rotate(${g.rot}deg) scale(${g.sx * g.sc}, ${g.sc});">
          </div>
        `);
      }

      /* Wooden Cuckoo emerging from the arched cuckoo door at the top of the tower */
      if (cuckooState !== 'closed') {
        const cArt = cuckooState === 'singing' ? ART.cuckooSinging : ART.cuckooOut;
        const cCls = cuckooState === 'singing' ? 'is-sing' : 'is-pop';
        const cStyle = isPortrait
          ? 'left:50.0%;top:28.4%;height:7.6%;width:15.5%;transform:translate(-50%,-50%);'
          : 'left:41.3%;top:19.6%;height:10.4%;width:7.2%;transform:translate(-50%,-50%);';
        parts.push(`<div class="ct-cuckoo ${cCls}" style="${cStyle}"><img src="${cArt}" alt=""></div>`);
      }

      towerLayer.innerHTML = parts.join('');
    }

    /* ---- Grounded Character Helper (matches approved mockup exact sizing & shadows) ---- */
    function charPieceHtml({ src, left, top, width, height, z = 11, flip = false, anim = '', shadow = true }) {
      const shW = (width != null ? width * 0.86 : height * 0.54);
      const shH = Math.max(2.6, shW * 0.24);
      const shLeft = left + (width - shW) * 0.5;
      const shTop = top + height * 0.93 - shH * 0.45;
      const shHtml = shadow
        ? `<div class="ct-g-shadow" style="left:${shLeft.toFixed(2)}%;top:${shTop.toFixed(2)}%;width:${shW.toFixed(2)}%;height:${shH.toFixed(2)}%;z-index:${z - 1};"></div>`
        : '';
      return `
        ${shHtml}
        <div class="ct-piece ${flip ? 'flip ' : ''}${anim}" style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%;width:${width.toFixed(2)}%;height:${height.toFixed(2)}%;z-index:${z};">
          <img src="${src}" alt="" draggable="false">
        </div>`;
    }

    function villagerSrc(type, happy) {
      if (type === 'baker') return happy ? ART.bakerHappy : ART.bakerStanding;
      if (type === 'school') return happy ? ART.schoolHappy : ART.schoolStanding;
      return null;
    }

    function renderCharactersHtml(villagerType, layoutMode) {
      const vSrc = villagerSrc(villagerType, villagerHappy);
      const out = [];

      if (isPortrait) {
        if (layoutMode === 'step1') {
          /* Grounded solidly on the cobblestone step right in front of the tower door (feet at y=64.2%) */
          if (vSrc) {
            const isBaker = villagerType === 'baker';
            out.push(charPieceHtml({
              src: vSrc,
              left: villagerHappy ? 22 : 26,
              top: isBaker ? 48.0 : 49.6,
              height: isBaker ? 16.2 : 14.6,
              width: villagerHappy ? 26 : 19,
              z: 11,
              anim: villagerHappy ? 'is-hop' : '',
            }));
            out.push(charPieceHtml({
              src: tockPose,
              left: 56,
              top: 51.0,
              height: 13.2,
              width: 22,
              z: 11,
              flip: true,
              anim: tockAnim,
            }));
          } else {
            out.push(charPieceHtml({
              src: tockPose,
              left: 39,
              top: 50.8,
              height: 13.4,
              width: 22,
              z: 11,
              anim: tockAnim,
            }));
          }
        } else if (layoutMode === 'step2') {
          /* Tock perched neatly on the oak tree branch above the ribbon (no flat ground shadow on leaves) */
          out.push(charPieceHtml({
            src: tockPose,
            left: 71,
            top: 32.5,
            height: 11.5,
            width: 20,
            z: 12,
            flip: true,
            shadow: false,
            anim: tockAnim,
          }));
        } else if (layoutMode === 'clock-set') {
          /* Big clock at cy=51.8% (below cuckoo door & gears); villager & Tock on open lower cobblestones */
          if (vSrc) {
            const isBaker = villagerType === 'baker';
            out.push(charPieceHtml({
              src: vSrc,
              left: villagerHappy ? 13 : 17,
              top: isBaker ? 73.2 : 74.6,
              height: isBaker ? 19.6 : 18.0,
              width: villagerHappy ? 29 : 21,
              z: 11,
              anim: villagerHappy ? 'is-hop' : '',
            }));
          }
          out.push(charPieceHtml({
            src: tockPose,
            left: vSrc ? 58 : 38,
            top: 76.2,
            height: 16.2,
            width: 26,
            z: 11,
            flip: Boolean(vSrc),
            anim: tockAnim,
          }));
        } else if (layoutMode === 'read3') {
          /* Big clock at y=36%, Tock & villager standing neatly on cobbles around y=55%..68%, choices below at y=80% */
          if (vSrc) {
            out.push(charPieceHtml({
              src: vSrc,
              left: 14,
              top: 53.5,
              height: 15.0,
              width: 21,
              z: 11,
              anim: villagerHappy ? 'is-hop' : '',
            }));
          }
          out.push(charPieceHtml({
            src: tockPose,
            left: vSrc ? 64 : 68,
            top: 56.0,
            height: 13.0,
            width: 22,
            z: 11,
            flip: true,
            anim: tockAnim,
          }));
        } else if (layoutMode === 'read4') {
          /* 3 mini clocks in upper/mid triangle; villager & Tock grounded on open lower cobbles */
          if (vSrc) {
            out.push(charPieceHtml({
              src: vSrc,
              left: 16,
              top: 74.0,
              height: 17.5,
              width: 24,
              z: 11,
              anim: villagerHappy ? 'is-hop' : '',
            }));
          }
          out.push(charPieceHtml({
            src: tockPose,
            left: vSrc ? 59 : 39,
            top: 76.2,
            height: 15.0,
            width: 24,
            z: 11,
            flip: Boolean(vSrc),
            anim: tockAnim,
          }));
        }
        return out.join('');
      }

      /* LANDSCAPE (1280x800, 1024x768, 1460x640, 844x390, 800x310)
         All coordinates inside visible x [16%..86%] so nothing is ever cut off even on 4:3 tablet! */
      if (layoutMode === 'step1') {
        if (vSrc) {
          const isBaker = villagerType === 'baker';
          out.push(charPieceHtml({
            src: vSrc,
            left: villagerHappy ? 31.5 : 33.5,
            top: isBaker ? 50.0 : 52.0,
            height: isBaker ? 23.2 : 21.0,
            width: villagerHappy ? 12.2 : 9.2,
            z: 11,
            anim: villagerHappy ? 'is-hop' : '',
          }));
          out.push(charPieceHtml({
            src: tockPose,
            left: 53.5,
            top: 54.5,
            height: 18.6,
            width: 10.6,
            z: 11,
            flip: true,
            anim: tockAnim,
          }));
        } else {
          out.push(charPieceHtml({
            src: tockPose,
            left: 44.5,
            top: 54.0,
            height: 19.2,
            width: 11.0,
            z: 11,
            anim: tockAnim,
          }));
        }
      } else if (layoutMode === 'step2') {
        /* Clear of the Step 2 ribbon & tray on the right cobbles (visible on 4:3 tablet too!) */
        out.push(charPieceHtml({
          src: tockPose,
          left: 74.5,
          top: 53.5,
          height: 20.5,
          width: 11.2,
          z: 12,
          flip: true,
          anim: tockAnim,
        }));
      } else if (layoutMode === 'clock-set') {
        /* Exact approved mockup proportions: Baker/School on left cobbles, Tock on right cobbles */
        if (vSrc) {
          const isBaker = villagerType === 'baker';
          out.push(charPieceHtml({
            src: vSrc,
            left: villagerHappy ? 18.5 : 20.5,
            top: isBaker ? 61.5 : 64.5,
            height: isBaker ? 24.5 : 21.8,
            width: villagerHappy ? 12.2 : 9.2,
            z: 11,
            anim: villagerHappy ? 'is-hop' : '',
          }));
        }
        out.push(charPieceHtml({
          src: tockPose,
          left: 69.0,
          top: 66.5,
          height: 20.0,
          width: 11.4,
          z: 11,
          flip: true,
          anim: tockAnim,
        }));
      } else if (layoutMode === 'read3') {
        if (vSrc) {
          const isBaker = villagerType === 'baker';
          out.push(charPieceHtml({
            src: vSrc,
            left: 19.5,
            top: isBaker ? 52.5 : 55.5,
            height: isBaker ? 23.0 : 20.5,
            width: 10.5,
            z: 11,
            anim: villagerHappy ? 'is-hop' : '',
          }));
        }
        out.push(charPieceHtml({
          src: tockPose,
          left: 69.5,
          top: 57.5,
          height: 19.2,
          width: 11.0,
          z: 11,
          flip: true,
          anim: tockAnim,
        }));
      } else if (layoutMode === 'read4') {
        /* Cleanly below the 3 clock choices on the wide foreground cobblestones (zero overlap!) */
        if (vSrc) {
          out.push(charPieceHtml({
            src: vSrc,
            left: 20.5,
            top: 72.0,
            height: 21.2,
            width: 10.0,
            z: 11,
            anim: villagerHappy ? 'is-hop' : '',
          }));
        }
        out.push(charPieceHtml({
          src: tockPose,
          left: vSrc ? 69.5 : 44.5,
          top: 74.0,
          height: 18.5,
          width: 10.4,
          z: 11,
          flip: Boolean(vSrc),
          anim: tockAnim,
        }));
      }

      return out.join('');
    }

    /* ---- Big Interactive / Display Clock HTML ---- */
    function buildBigClockHtml({ cx, cy, sizeCss, mins, interactive }) {
      const { shortDeg, longDeg } = handAngles(mins);
      let hits = '';
      if (interactive) {
        for (let h = 1; h <= 12; h += 1) {
          const rad = (h * 30 - 90) * (Math.PI / 180);
          const hx = 50 + Math.cos(rad) * 30.2;
          const hy = 50 + Math.sin(rad) * 29.8;
          const isHint = Boolean(
            hintTarget && (
              hintTarget.hour === h ||
              hintTarget.longNum === h
            )
          );
          hits += `<button type="button" class="ct-hour-hit ${isHint ? 'is-hint' : ''}" data-hour-btn="${h}" aria-label="${h}" style="left:${hx.toFixed(2)}%;top:${hy.toFixed(2)}%;"></button>`;
        }
      } else if (hintTarget && hintTarget.hour) {
        /* Read-it Step 3 soft number highlight on the big clock face on 2nd wrong try */
        const h = hintTarget.hour;
        const rad = (h * 30 - 90) * (Math.PI / 180);
        const hx = 50 + Math.cos(rad) * 30.2;
        const hy = 50 + Math.sin(rad) * 29.8;
        hits += `<div class="ct-hour-hit is-hint" style="left:${hx.toFixed(2)}%;top:${hy.toFixed(2)}%;pointer-events:none;"></div>`;
      }
      return `
        <div class="ct-big-clock ${interactive ? 'is-interactive' : ''}" data-clock-face="1" style="left:${cx}%;top:${cy}%;${sizeCss}">
          <img class="cf-img" src="${ART.clockFace}" alt="" draggable="false">
          <div class="ct-hand ct-hand--long" data-hand="long" style="transform:rotate(${longDeg}deg);"><img src="${ART.handLong}" alt="" draggable="false"></div>
          <div class="ct-hand ct-hand--short" data-hand="short" style="transform:rotate(${shortDeg}deg);"><img src="${ART.handShort}" alt="" draggable="false"></div>
          ${hits}
        </div>`;
    }

    function updateLiveClockDom() {
      const clockEl = playLayer.querySelector('[data-clock-face]');
      if (!clockEl) return;
      const { shortDeg, longDeg } = handAngles(clockMins);
      const hShort = clockEl.querySelector('[data-hand="short"]');
      const hLong = clockEl.querySelector('[data-hand="long"]');
      if (hShort) hShort.style.transform = `rotate(${shortDeg}deg)`;
      if (hLong) hLong.style.transform = `rotate(${longDeg}deg)`;
      applySky(clockMins);
    }

    /* ---- Main Scene Renderer (all 4 steps, portrait phone + all landscape sizes) ---- */
    function renderScene() {
      if (!round) return;
      if (activeDrag) cleanupDragGhost();
      renderTowerLayer();
      const parts = [];

      /* ---- STEP 1: Parts of the day (4 round windows) ---- */
      if (round.step === 1) {
        parts.push(renderCharactersHtml(round.task.villager, 'step1'));
        const positions = isPortrait
          ? [
              { cx: 30, cy: 71.5, size: 'width:86px;height:86px;' },
              { cx: 70, cy: 71.5, size: 'width:86px;height:86px;' },
              { cx: 30, cy: 85.0, size: 'width:86px;height:86px;' },
              { cx: 70, cy: 85.0, size: 'width:86px;height:86px;' },
            ]
          : [
              { cx: 24.5, cy: 84.5, size: 'height:19.5%;aspect-ratio:1/1;' },
              { cx: 41.5, cy: 84.5, size: 'height:19.5%;aspect-ratio:1/1;' },
              { cx: 58.5, cy: 84.5, size: 'height:19.5%;aspect-ratio:1/1;' },
              { cx: 75.5, cy: 84.5, size: 'height:19.5%;aspect-ratio:1/1;' },
            ];
        round.windowOrder.forEach((pod, idx) => {
          const p = positions[idx];
          const meta = POD_META[pod];
          const cls = [
            'ct-win-btn',
            litWinId === pod ? 'is-lit' : '',
            wrongWinId === pod ? 'is-wrong' : '',
            hintTarget === pod ? 'is-hint' : '',
          ].filter(Boolean).join(' ');
          parts.push(`
            <button type="button" class="${cls}" data-win-id="${pod}" aria-label="${meta[lang]}"
              style="left:${p.cx}%;top:${p.cy}%;${p.size}">
              <img src="${meta.art}" alt="" draggable="false">
            </button>`);
        });
        playLayer.innerHTML = parts.join('');
        wireStep1();
        return;
      }

      /* ---- STEP 2: Order of the day (uses the 4 window medallions) ---- */
      if (round.step === 2) {
        parts.push(renderCharactersHtml(null, 'step2'));

        if (round.roundType === 'order3' || round.roundType === 'order4') {
          const count = round.expected.length;
          const isRtl = lang === 'he';
          const slotLabels = count === 3 ? t.slotLabels3 : t.slotLabels4;
          const arrowChar = isRtl ? '←' : '→';

          let slotCoords;
          let trayCoords;
          let ribbonStyle = '';

          if (isPortrait) {
            if (count === 3) {
              /* 3 horizontal slots (86x86px, >= 11.5% from left/right edges!) */
              const xs = isRtl ? [77.5, 50, 22.5] : [22.5, 50, 77.5];
              slotCoords = xs.map((cx) => ({ cx, cy: 55.5, size: 'width:86px;height:86px;' }));
              trayCoords = [22.5, 50, 77.5].map((cx) => ({ cx, cy: 78.5, size: 'width:86px;height:86px;' }));
              ribbonStyle = 'left:9%;width:82%;top:49.2%;height:12.6%;';
              parts.push(`<div class="ct-ribbon-bar" style="${ribbonStyle}"></div>`);
              parts.push(`<div class="ct-ribbon-arrow" style="left:36.2%;top:55.5%;">${arrowChar}</div>`);
              parts.push(`<div class="ct-ribbon-arrow" style="left:63.8%;top:55.5%;">${arrowChar}</div>`);
            } else {
              /* 4 slots in clean 2x2 grid below tower clock & Tock (72x72px, >= 20% from edges!) */
              const row1 = isRtl ? [70, 30] : [30, 70];
              const row2 = isRtl ? [70, 30] : [30, 70];
              slotCoords = [
                { cx: row1[0], cy: 52.0, size: 'width:72px;height:72px;' },
                { cx: row1[1], cy: 52.0, size: 'width:72px;height:72px;' },
                { cx: row2[0], cy: 62.5, size: 'width:72px;height:72px;' },
                { cx: row2[1], cy: 62.5, size: 'width:72px;height:72px;' },
              ];
              trayCoords = [
                { cx: 30, cy: 75.0, size: 'width:72px;height:72px;' },
                { cx: 70, cy: 75.0, size: 'width:72px;height:72px;' },
                { cx: 30, cy: 86.2, size: 'width:72px;height:72px;' },
                { cx: 70, cy: 86.2, size: 'width:72px;height:72px;' },
              ];
              parts.push('<div class="ct-ribbon-bar" style="left:13%;width:74%;top:46.2%;height:22.0%;border-radius:28px;"></div>');
              parts.push(`<div class="ct-ribbon-arrow" style="left:50%;top:52.0%;">${arrowChar}</div>`);
              parts.push(`<div class="ct-ribbon-arrow" style="left:50%;top:62.5%;">${arrowChar}</div>`);
            }
          } else {
            /* Landscape: single horizontal ribbon lower over the cobbles, keeping tower & Tock clear! */
            const xsBase = count === 3 ? [24.0, 42.0, 60.0] : [19.5, 34.5, 49.5, 64.5];
            const xs = isRtl ? [...xsBase].reverse() : xsBase;
            const sz = count === 3 ? 'height:16.5%;aspect-ratio:1/1;' : 'height:15.5%;aspect-ratio:1/1;';
            const rowCy = count === 3 ? 63.0 : 63.5;
            slotCoords = xs.map((cx) => ({ cx, cy: rowCy, size: sz }));
            trayCoords = xsBase.map((cx) => ({ cx, cy: 85.5, size: sz }));
            ribbonStyle = count === 3
              ? 'left:16.5%;width:51.0%;top:53.0%;height:20.0%;'
              : 'left:13.5%;width:57.0%;top:53.8%;height:19.4%;';
            parts.push(`<div class="ct-ribbon-bar" style="${ribbonStyle}"></div>`);
            for (let i = 0; i < xsBase.length - 1; i += 1) {
              const mid = (xsBase[i] + xsBase[i + 1]) / 2;
              parts.push(`<div class="ct-ribbon-arrow" style="left:${mid}%;top:${rowCy}%;">${arrowChar}</div>`);
            }
          }

          /* Render ribbon slots */
          round.expected.forEach((expPod, idx) => {
            const sc = slotCoords[idx];
            const filledPod = placedSlots[idx];
            const isHintSlot = hintTarget && hintTarget.slotIdx === idx;
            const cls = [
              'ct-slot-btn',
              filledPod ? 'is-filled' : '',
              justPlacedSlot === idx ? 'is-just-placed' : '',
              isHintSlot ? 'is-hint' : '',
            ].filter(Boolean).join(' ');
            parts.push(`
              <button type="button" class="${cls}" data-slot-idx="${idx}" aria-label="${slotLabels[idx]}"
                style="left:${sc.cx}%;top:${sc.cy}%;${sc.size}">
                ${filledPod
                  ? `<img src="${POD_META[filledPod].art}" alt="" draggable="false">`
                  : `<span class="ct-slot-num">${idx + 1}</span>`}
                ${count === 3 ? `<span class="ct-slot-tag">${slotLabels[idx]}</span>` : ''}
              </button>`);
          });

          /* Render unplaced tray medallions */
          round.tray.forEach((pod, idx) => {
            const tc = trayCoords[idx];
            const meta = POD_META[pod];
            const isPlaced = placedSlots.includes(pod);
            const isHintWin = hintTarget && hintTarget.winId === pod;
            const cls = [
              'ct-win-btn',
              isPlaced ? 'is-placed' : '',
              selectedWinId === pod ? 'is-selected' : '',
              hopBackWinId === pod ? 'is-hop-back' : '',
              isHintWin ? 'is-hint' : '',
            ].filter(Boolean).join(' ');
            parts.push(`
              <button type="button" class="${cls}" data-win-id="${pod}" aria-label="${meta[lang]}"
                style="left:${tc.cx}%;top:${tc.cy}%;${tc.size}">
                <img src="${meta.art}" alt="" draggable="false">
              </button>`);
          });

          playLayer.innerHTML = parts.join('');
          wireStep2Order();
          return;
        }

        /* Step 2 type (c): Before / After pick 1 of 3 */
        const q = round.question;
        const isRtl = lang === 'he';
        const arrowChar = isRtl ? '←' : '→';
        /* Reading order: for "after", anchor comes first -> ? slot; for "before", ? slot comes first -> anchor! */
        const slotFirst = q.relation === 'before';
        const leftIsSlot = isRtl ? !slotFirst : slotFirst;
        const leftX = isPortrait ? 31 : 33;
        const rightX = isPortrait ? 69 : 55;
        const arrowX = isPortrait ? 50 : 44;
        const rowY = isPortrait ? 55.5 : 63.0;
        const anchorSize = isPortrait ? 'width:90px;height:90px;' : 'height:16.8%;aspect-ratio:1/1;';
        const slotX = leftIsSlot ? leftX : rightX;
        const anchorX = leftIsSlot ? rightX : leftX;
        const filledAns = placedSlots[0];

        parts.push(`<div class="ct-ribbon-bar" style="${isPortrait ? 'left:12%;width:76%;top:48.5%;height:14%;' : 'left:24.5%;width:39.0%;top:52.8%;height:20.4%;'}"></div>`);
        parts.push(`<div class="ct-ribbon-arrow" style="left:${arrowX}%;top:${rowY}%;">${arrowChar}</div>`);
        parts.push(`
          <div class="ct-anchor-wrap" style="left:${anchorX}%;top:${rowY}%;${anchorSize}">
            <img src="${POD_META[q.anchor].art}" alt="" draggable="false">
          </div>`);
        parts.push(`
          <button type="button" class="ct-slot-btn ${filledAns ? 'is-filled is-just-placed' : ''}" data-slot-idx="0" aria-label="?"
            style="left:${slotX}%;top:${rowY}%;${anchorSize}">
            ${filledAns
              ? `<img src="${POD_META[filledAns].art}" alt="" draggable="false">`
              : '<span class="ct-slot-num">?</span>'}
          </button>`);

        const choiceCoords = isPortrait
          ? [
              { cx: 22.5, cy: 78.5, size: 'width:86px;height:86px;' },
              { cx: 50.0, cy: 78.5, size: 'width:86px;height:86px;' },
              { cx: 77.5, cy: 78.5, size: 'width:86px;height:86px;' },
            ]
          : [
              { cx: 26, cy: 85.5, size: 'height:16.8%;aspect-ratio:1/1;' },
              { cx: 44, cy: 85.5, size: 'height:16.8%;aspect-ratio:1/1;' },
              { cx: 62, cy: 85.5, size: 'height:16.8%;aspect-ratio:1/1;' },
            ];
        round.choices.forEach((pod, idx) => {
          const cc = choiceCoords[idx];
          const meta = POD_META[pod];
          const cls = [
            'ct-win-btn',
            filledAns === pod ? 'is-placed' : '',
            litWinId === pod ? 'is-lit' : '',
            wrongWinId === pod ? 'is-wrong' : '',
            hintTarget === pod ? 'is-hint' : '',
          ].filter(Boolean).join(' ');
          parts.push(`
            <button type="button" class="${cls}" data-win-id="${pod}" aria-label="${meta[lang]}"
              style="left:${cc.cx}%;top:${cc.cy}%;${cc.size}">
              <img src="${meta.art}" alt="" draggable="false">
            </button>`);
        });

        playLayer.innerHTML = parts.join('');
        wireStep2BeforeAfter();
        return;
      }

      /* ---- STEP 3 & STEP 4: Set-it (Big Hero Clock) ---- */
      if (round.roundType === 'set') {
        parts.push(renderCharactersHtml(round.story.villager, 'clock-set'));
        const clockSpec = isPortrait
          ? { cx: 50, cy: 51.8, sizeCss: 'width:72%;aspect-ratio:1/1;' }
          : { cx: 46.5, cy: round.step === 4 ? 50.5 : 49.0, sizeCss: 'height:51.5%;aspect-ratio:1/1;' };
        parts.push(buildBigClockHtml({ ...clockSpec, mins: clockMins, interactive: true }));
        playLayer.innerHTML = parts.join('');
        wireBigClock();
        return;
      }

      /* ---- STEP 3 Read-it (Big Clock + 3 Non-Neighbouring Wooden Number Signs) ---- */
      if (round.step === 3 && round.roundType === 'read') {
        parts.push(renderCharactersHtml(round.story.villager, 'read3'));
        const clockSpec = isPortrait
          ? { cx: 50, cy: 36.2, sizeCss: 'width:72%;aspect-ratio:1/1;' }
          : { cx: 46.5, cy: 43.0, sizeCss: 'height:46.5%;aspect-ratio:1/1;' };
        parts.push(buildBigClockHtml({ ...clockSpec, mins: round.targetMins, interactive: false }));

        const signCoords = isPortrait
          ? [
              { cx: 22.5, cy: 79.5, size: 'width:86px;height:86px;' },
              { cx: 50.0, cy: 79.5, size: 'width:86px;height:86px;' },
              { cx: 77.5, cy: 79.5, size: 'width:86px;height:86px;' },
            ]
          : [
              { cx: 31.5, cy: 82.0, size: 'height:17.5%;aspect-ratio:1.12/1;' },
              { cx: 46.5, cy: 82.0, size: 'height:17.5%;aspect-ratio:1.12/1;' },
              { cx: 61.5, cy: 82.0, size: 'height:17.5%;aspect-ratio:1.12/1;' },
            ];
        round.choices.forEach((c, idx) => {
          const sc = signCoords[idx];
          const cls = [
            'ct-num-sign',
            litWinId === c.id ? 'is-lit' : '',
            wrongWinId === c.id ? 'is-wrong' : '',
            hintTarget && hintTarget.choiceId === c.id ? 'is-hint' : '',
          ].filter(Boolean).join(' ');
          parts.push(`
            <button type="button" class="${cls}" data-choice-id="${c.id}" aria-label="${c.hour}"
              style="left:${sc.cx}%;top:${sc.cy}%;${sc.size}">
              ${c.hour}
            </button>`);
        });
        playLayer.innerHTML = parts.join('');
        wireReadChoices();
        return;
      }

      /* ---- STEP 4 Read-it (3 Real Clock-Face Choices, No Digits!) ---- */
      if (round.step === 4 && round.roundType === 'read') {
        parts.push(renderCharactersHtml(round.story.villager, 'read4'));
        const choiceCoords = isPortrait
          ? [
              { cx: 50.0, cy: 44.0, size: 'width:124px;height:124px;' },
              { cx: 29.0, cy: 62.5, size: 'width:124px;height:124px;' },
              { cx: 71.0, cy: 62.5, size: 'width:124px;height:124px;' },
            ]
          : [
              { cx: 29.0, cy: 53.0, size: 'height:29.5%;aspect-ratio:1/1;' },
              { cx: 50.0, cy: 53.0, size: 'height:29.5%;aspect-ratio:1/1;' },
              { cx: 71.0, cy: 53.0, size: 'height:29.5%;aspect-ratio:1/1;' },
            ];
        round.choices.forEach((c, idx) => {
          const cc = choiceCoords[idx];
          const { shortDeg, longDeg } = handAngles(c.hour * 60 + c.minute);
          const cls = [
            'ct-clock-choice',
            litWinId === c.id ? 'is-lit' : '',
            wrongWinId === c.id ? 'is-wrong' : '',
            hintTarget && hintTarget.choiceId === c.id ? 'is-hint' : '',
          ].filter(Boolean).join(' ');
          parts.push(`
            <button type="button" class="${cls}" data-choice-id="${c.id}" aria-label="${c.id}"
              style="left:${cc.cx}%;top:${cc.cy}%;${cc.size}">
              <img class="cf-img" src="${ART.clockFace}" alt="" draggable="false">
              <div class="ct-hand ct-hand--long" style="transform:rotate(${longDeg}deg);"><img src="${ART.handLong}" alt="" draggable="false"></div>
              <div class="ct-hand ct-hand--short" style="transform:rotate(${shortDeg}deg);"><img src="${ART.handShort}" alt="" draggable="false"></div>
            </button>`);
        });
        playLayer.innerHTML = parts.join('');
        wireReadChoices();
      }
    }

    /* ---- Layout Engine (portrait phone vs landscape / wide / tablet) ---- */
    function applyLayout() {
      stageW = stageEl.clientWidth || window.innerWidth || 1280;
      stageH = stageEl.clientHeight || window.innerHeight || 800;
      const wasPortrait = isPortrait;
      isPortrait = stageH > stageW * 1.15;
      stageEl.classList.toggle('is-portrait', isPortrait);

      const daySrc = isPortrait ? ART.bgPhone : ART.bg;
      const nightSrc = isPortrait ? ART.bgPhoneNight : ART.bgNight;
      if (!bgDay.src.endsWith(daySrc)) bgDay.src = daySrc;
      if (!bgNight.src.endsWith(nightSrc)) bgNight.src = nightSrc;
      if (!backdropDay.src.endsWith(daySrc)) backdropDay.src = daySrc;
      if (!backdropNight.src.endsWith(nightSrc)) backdropNight.src = nightSrc;

      const ar = stageW / stageH;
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
        /* Play layer maps 1:1 to visible phone screen so clock >= 70% width & targets >= 10% from edges */
        playLayer.style.left = '0px';
        playLayer.style.top = '0px';
        playLayer.style.width = `${stageW}px`;
        playLayer.style.height = `${stageH}px`;
      } else {
        wh = stageH;
        ww = wh * LANDSCAPE_AR;
        wl = (stageW - ww) / 2;
        wt = 0;
        wideFeather = (stageW - ww) > 6;
        /* Play layer shares exact world frame on landscape (and all elements sit within x 16%..84%) */
        playLayer.style.left = `${wl.toFixed(1)}px`;
        playLayer.style.top = `${wt.toFixed(1)}px`;
        playLayer.style.width = `${ww.toFixed(1)}px`;
        playLayer.style.height = `${wh.toFixed(1)}px`;
      }

      stageEl.classList.toggle('is-wide-feather', wideFeather);
      worldEl.style.left = `${wl.toFixed(1)}px`;
      worldEl.style.top = `${wt.toFixed(1)}px`;
      worldEl.style.width = `${ww.toFixed(1)}px`;
      worldEl.style.height = `${wh.toFixed(1)}px`;

      applySky(skyMins);
      if (wasPortrait !== isPortrait || round) renderScene();
    }

    /* ---- Interaction: Step 1 (Tap 1 of 4 windows) ---- */
    function wireStep1() {
      playLayer.querySelectorAll('[data-win-id]').forEach((btn) => {
        btn.addEventListener('click', () => handleStep1Pick(btn.dataset.winId));
      });
    }

    async function handleStep1Pick(pod) {
      if (busy || phase !== 'answer' || !round || round.step !== 1) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      if (pod === round.answerPod) {
        phase = 'celebrating';
        litWinId = pod;
        wrongWinId = null;
        hintTarget = null;
        villagerHappy = true;
        tockPose = ART.tockCheering;
        tockAnim = 'is-hop';
        towerMiniMins = round.task.mins;
        applySky(round.task.mins);
        renderScene();

        if (round.task.effect === 'smoke') spawnChimneySmoke();
        if (round.task.effect === 'bell') {
          sfxSchoolBell();
          spawnChimeRingWorld(isPortrait ? 87 : 76.8, isPortrait ? 43.8 : 34.4, 78);
        }

        /* Single warm tower chime -> gear click -> spoken reason (zero overlap!) */
        const okChime = await playTowerChime(1, gen);
        if (!okChime) return;

        gears = Math.min(4, gears + 1);
        newGearIdx = gears - 1;
        sfxGearClick();
        renderTowerLayer();
        spawnPlaySparkles([[35, 34, 1.0], [50, 28, 1.2], [65, 34, 1.0]]);

        await sleep(360);
        if (gen !== roundGen) return;
        await speak([round.task.okVoice], gen);
        if (gen !== roundGen) return;
        await sleep(380);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Wrong window in Step 1: gentle wobble, Tock hmm, explain what that window shows */
      wrongCount += 1;
      wrongWinId = pod;
      tockPose = ART.tockHmm;
      tockAnim = 'is-hmm';
      if (wrongCount >= 2) hintTarget = round.answerPod;
      sfxGentleHmm();
      renderScene();

      const speakPromise = speak(['ct-s1-wrong-that', POD_META[pod].voice, 'ct-listen-again', round.task.askVoice], gen);
      await sleep(560);
      if (gen !== roundGen) return;
      wrongWinId = null;
      tockPose = ART.tockWaiting;
      tockAnim = '';
      renderScene();
      busy = false;

      const heard = await speakPromise;
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Interaction: Step 2 Order (Drag AND Tap-to-Pick / Tap-to-Place) ---- */
    function cleanupDragGhost() {
      if (dragGhost) {
        dragGhost.remove();
        dragGhost = null;
      }
      playLayer.querySelectorAll('.ct-slot-btn.is-hover').forEach((s) => s.classList.remove('is-hover'));
      activeDrag = null;
    }

    function wireStep2Order() {
      playLayer.querySelectorAll('[data-slot-idx]').forEach((slotEl) => {
        slotEl.addEventListener('click', () => {
          const idx = Number(slotEl.dataset.slotIdx);
          if (selectedWinId && !placedSlots[idx]) {
            const winId = selectedWinId;
            selectedWinId = null;
            handleStep2OrderPlace(winId, idx);
          }
        });
      });

      playLayer.querySelectorAll('[data-win-id]').forEach((winEl) => {
        const pod = winEl.dataset.winId;
        winEl.addEventListener('pointerdown', (e) => {
          if (activeDrag || e.button > 0 || busy || phase !== 'answer' || placedSlots.includes(pod)) return;
          e.preventDefault();
          clearIdleTimer();
          winEl.setPointerCapture(e.pointerId);
          const r = winEl.getBoundingClientRect();
          activeDrag = {
            pod,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            rect: r,
            moved: false,
            el: winEl,
          };
        });

        winEl.addEventListener('pointermove', (e) => {
          if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
          const dx = e.clientX - activeDrag.startX;
          const dy = e.clientY - activeDrag.startY;
          if (!activeDrag.moved && Math.hypot(dx, dy) >= 9) {
            activeDrag.moved = true;
            selectedWinId = null;
            sfxTap();
            const g = document.createElement('div');
            g.style.cssText = `position:fixed;left:${activeDrag.rect.left}px;top:${activeDrag.rect.top}px;width:${activeDrag.rect.width}px;height:${activeDrag.rect.height}px;pointer-events:none;z-index:70;transform:scale(1.1);filter:drop-shadow(0 12px 16px rgba(20,10,2,0.55));`;
            g.innerHTML = `<img src="${POD_META[pod].art}" style="width:100%;height:100%;display:block;" alt="">`;
            document.body.appendChild(g);
            dragGhost = g;
            winEl.style.opacity = '0.32';
          }
          if (activeDrag.moved && dragGhost) {
            dragGhost.style.left = `${activeDrag.rect.left + dx}px`;
            dragGhost.style.top = `${activeDrag.rect.top + dy}px`;
            const under = document.elementFromPoint(e.clientX, e.clientY);
            const slot = under && under.closest('[data-slot-idx]');
            playLayer.querySelectorAll('.ct-slot-btn').forEach((s) => {
              s.classList.toggle('is-hover', s === slot && !placedSlots[Number(s.dataset.slotIdx)]);
            });
          }
        });

        const finishPtr = (e, cancelled) => {
          if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
          const wasMoved = activeDrag.moved;
          activeDrag.el.style.opacity = '';
          cleanupDragGhost();
          if (cancelled) return;
          if (!wasMoved) {
            /* Tap-to-pick! */
            sfxTap();
            selectedWinId = selectedWinId === pod ? null : pod;
            renderScene();
            if (selectedWinId) {
              speak([POD_META[pod].voice], roundGen).then((heard) => {
                if (phase === 'answer' && heard) scheduleIdleReplay();
              });
            }
            return;
          }
          const under = document.elementFromPoint(e.clientX, e.clientY);
          const slot = under && under.closest('[data-slot-idx]');
          if (slot) {
            const idx = Number(slot.dataset.slotIdx);
            if (!placedSlots[idx]) handleStep2OrderPlace(pod, idx);
          } else {
            /* Dropped outside a slot -> return gently */
            hopBackWinId = pod;
            renderScene();
            tm.later(() => {
              hopBackWinId = null;
              const el = playLayer.querySelector('.ct-win-btn.is-hop-back');
              if (el) el.classList.remove('is-hop-back');
            }, 440);
            scheduleIdleReplay();
          }
        };

        winEl.addEventListener('pointerup', (e) => finishPtr(e, false));
        winEl.addEventListener('pointercancel', (e) => finishPtr(e, true));
        winEl.addEventListener('click', (e) => {
          if (e.detail === 0 && !busy && phase === 'answer' && !placedSlots.includes(pod)) {
            sfxTap();
            selectedWinId = selectedWinId === pod ? null : pod;
            renderScene();
          }
        });
      });
    }

    async function handleStep2OrderPlace(pod, slotIdx) {
      if (busy || phase !== 'answer' || !round || round.step !== 2) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      const expectedPod = round.expected[slotIdx];
      if (pod === expectedPod) {
        /* Right slot! Move village sky smoothly to that time of day! */
        placedSlots[slotIdx] = pod;
        justPlacedSlot = slotIdx;
        selectedWinId = null;
        if (hintTarget && hintTarget.slotIdx === slotIdx) hintTarget = null;
        tockPose = ART.tockCheering;
        tockAnim = 'is-hop';
        towerMiniMins = POD_META[pod].mins;
        applySky(POD_META[pod].mins);
        sfxSlotSnap();
        renderScene();
        spawnPlaySparkles([[50, 48, 1.0], [38, 52, 0.9], [62, 52, 0.9]]);

        const allDone = placedSlots.every((v) => v != null);
        if (allDone) {
          phase = 'celebrating';
          /* Sweep the village sky cleanly across the completed sequence! */
          for (let i = 0; i < round.expected.length; i += 1) {
            if (gen !== roundGen) return;
            applySky(POD_META[round.expected[i]].mins);
            towerMiniMins = POD_META[round.expected[i]].mins;
            renderTowerLayer();
            await sleep(420);
          }
          if (gen !== roundGen) return;

          const okChime = await playTowerChime(1, gen);
          if (!okChime) return;

          gears = Math.min(4, gears + 1);
          newGearIdx = gears - 1;
          sfxGearClick();
          renderTowerLayer();
          spawnPlaySparkles([[35, 34, 1.0], [50, 26, 1.2], [65, 34, 1.0]]);

          await sleep(320);
          if (gen !== roundGen) return;
          await speak(['ct-s2-ok-order', ...round.expected.map((p) => POD_META[p].voice)], gen);
          if (gen !== roundGen) return;
          await sleep(360);
          if (gen !== roundGen) return;
          advanceRound();
          return;
        }

        await sleep(360);
        if (gen !== roundGen) return;
        justPlacedSlot = -1;
        tockPose = ART.tockWaiting;
        tockAnim = '';
        renderScene();
        busy = false;
        const heard = await speak(['ct-s2-slot-ok', POD_META[pod].voice], gen);
        if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
        return;
      }

      /* Wrong slot: medallion hops back with Tock's gentle pair question ("Hmm, does evening come before morning?") */
      wrongCount += 1;
      hopBackWinId = pod;
      tockPose = ART.tockHmm;
      tockAnim = 'is-hmm';
      if (wrongCount >= 2) {
        const nextEmpty = placedSlots.findIndex((v) => v == null);
        if (nextEmpty >= 0) hintTarget = { slotIdx: nextEmpty, winId: round.expected[nextEmpty] };
      }
      sfxGentleHmm();
      renderScene();

      const cmpKey = STEP2_CMP_VOICE[`${pod}:${expectedPod}`];
      const speakPromise = speak([cmpKey || 'ct-listen-again'], gen);
      await sleep(520);
      if (gen !== roundGen) return;
      hopBackWinId = null;
      tockPose = ART.tockWaiting;
      tockAnim = '';
      renderScene();
      busy = false;

      const heard = await speakPromise;
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Interaction: Step 2 Before/After (Tap OR Drag into ? slot) ---- */
    function wireStep2BeforeAfter() {
      playLayer.querySelectorAll('[data-win-id]').forEach((winEl) => {
        const pod = winEl.dataset.winId;
        winEl.addEventListener('pointerdown', (e) => {
          if (activeDrag || e.button > 0 || busy || phase !== 'answer') return;
          e.preventDefault();
          clearIdleTimer();
          winEl.setPointerCapture(e.pointerId);
          const r = winEl.getBoundingClientRect();
          activeDrag = { pod, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, rect: r, moved: false, el: winEl };
        });

        winEl.addEventListener('pointermove', (e) => {
          if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
          const dx = e.clientX - activeDrag.startX;
          const dy = e.clientY - activeDrag.startY;
          if (!activeDrag.moved && Math.hypot(dx, dy) >= 9) {
            activeDrag.moved = true;
            sfxTap();
            const g = document.createElement('div');
            g.style.cssText = `position:fixed;left:${activeDrag.rect.left}px;top:${activeDrag.rect.top}px;width:${activeDrag.rect.width}px;height:${activeDrag.rect.height}px;pointer-events:none;z-index:70;transform:scale(1.1);filter:drop-shadow(0 12px 16px rgba(20,10,2,0.55));`;
            g.innerHTML = `<img src="${POD_META[pod].art}" style="width:100%;height:100%;display:block;" alt="">`;
            document.body.appendChild(g);
            dragGhost = g;
            winEl.style.opacity = '0.32';
          }
          if (activeDrag.moved && dragGhost) {
            dragGhost.style.left = `${activeDrag.rect.left + dx}px`;
            dragGhost.style.top = `${activeDrag.rect.top + dy}px`;
            const under = document.elementFromPoint(e.clientX, e.clientY);
            const slot = under && under.closest('[data-slot-idx]');
            playLayer.querySelectorAll('.ct-slot-btn').forEach((s) => s.classList.toggle('is-hover', s === slot));
          }
        });

        const finishPtr = (e, cancelled) => {
          if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
          const wasMoved = activeDrag.moved;
          activeDrag.el.style.opacity = '';
          cleanupDragGhost();
          if (cancelled) return;
          if (!wasMoved) {
            handleStep2BeforeAfterPick(pod);
            return;
          }
          const under = document.elementFromPoint(e.clientX, e.clientY);
          const slot = under && under.closest('[data-slot-idx]');
          if (slot) handleStep2BeforeAfterPick(pod);
          else scheduleIdleReplay();
        };

        winEl.addEventListener('pointerup', (e) => finishPtr(e, false));
        winEl.addEventListener('pointercancel', (e) => finishPtr(e, true));
        winEl.addEventListener('click', (e) => {
          if (e.detail === 0 && !busy && phase === 'answer') handleStep2BeforeAfterPick(pod);
        });
      });
    }

    async function handleStep2BeforeAfterPick(pod) {
      if (busy || phase !== 'answer' || !round || round.roundType !== 'beforeAfter') return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      if (pod === round.answerPod) {
        phase = 'celebrating';
        placedSlots[0] = pod;
        litWinId = pod;
        wrongWinId = null;
        hintTarget = null;
        tockPose = ART.tockCheering;
        tockAnim = 'is-hop';
        towerMiniMins = POD_META[pod].mins;
        applySky(POD_META[pod].mins);
        sfxSlotSnap();
        renderScene();

        const okChime = await playTowerChime(1, gen);
        if (!okChime) return;

        gears = Math.min(4, gears + 1);
        newGearIdx = gears - 1;
        sfxGearClick();
        renderTowerLayer();
        spawnPlaySparkles([[35, 34, 1.0], [50, 26, 1.2], [65, 34, 1.0]]);

        await sleep(320);
        if (gen !== roundGen) return;
        await speak([round.question.okVoice], gen);
        if (gen !== roundGen) return;
        await sleep(360);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      wrongCount += 1;
      wrongWinId = pod;
      tockPose = ART.tockHmm;
      tockAnim = 'is-hmm';
      if (wrongCount >= 2) hintTarget = round.answerPod;
      sfxGentleHmm();
      renderScene();

      const cmpKey = STEP2_CMP_VOICE[`${pod}:${round.answerPod}`];
      const speakPromise = speak([cmpKey || 'ct-s1-wrong-that', round.question.askVoice], gen);
      await sleep(520);
      if (gen !== roundGen) return;
      wrongWinId = null;
      tockPose = ART.tockWaiting;
      tockAnim = '';
      renderScene();
      busy = false;

      const heard = await speakPromise;
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Interaction: Step 3 & Step 4 Big Clock (Geared Drag + Tap Number to Jump) ---- */
    function wireBigClock() {
      const clockEl = playLayer.querySelector('[data-clock-face]');
      if (!clockEl) return;

      let dragging = false;
      let dragPointerId = null;
      let startX = 0;
      let startY = 0;
      let moved = false;
      let prevAngle = 0;
      let dragMode = 'short'; // 'short' | 'long'
      let lastSnapTick = Math.round(clockMins / (round.step === 4 ? 30 : 60));

      function angleAndDist(e) {
        const r = clockEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        let deg = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 90;
        if (deg < 0) deg += 360;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy) / (r.width / 2);
        return { deg, dist };
      }

      clockEl.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || busy || phase !== 'answer') return;
        e.preventDefault();
        clearIdleTimer();
        clearSettleTimer();
        try { clockEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        dragging = true;
        dragPointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        moved = false;

        const { deg, dist } = angleAndDist(e);
        prevAngle = deg;

        if (round.step === 3) {
          dragMode = 'short';
        } else {
          /* Step 4 geared hands: decide whether child grabbed long hand or short hand */
          const { shortDeg, longDeg } = handAngles(clockMins);
          const dLong = angularDist(deg, longDeg);
          const dShort = angularDist(deg, shortDeg);
          if (dLong <= 26 && dShort <= 26) {
            dragMode = dist > 0.50 ? 'long' : 'short';
          } else if (dLong <= 32 && dLong <= dShort + 10) {
            dragMode = 'long';
          } else if (dShort <= 32) {
            dragMode = 'short';
          } else {
            /* Dragging outer ring turns geared long hand; inner turns short hand */
            dragMode = dist > 0.48 ? 'long' : 'short';
          }
        }
      });

      clockEl.addEventListener('pointermove', (e) => {
        if (!dragging || e.pointerId !== dragPointerId || busy || phase !== 'answer') return;
        if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) >= 8) {
          moved = true;
        }
        if (!moved) return;

        const { deg } = angleAndDist(e);
        let delta = deg - prevAngle;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        prevAngle = deg;

        if (round.step === 3) {
          /* Step 3: short hand moves continuously (30 deg = 60 min); long hand stays on 12! */
          clockMins = ((clockMins + delta * 2) % 1440 + 1440) % 1440;
          /* Keep long hand strictly on 12 while visually sweeping short hand cleanly */
          const shortDeg = (((clockMins % 720) / 60) * 30);
          const hShort = clockEl.querySelector('[data-hand="short"]');
          if (hShort) hShort.style.transform = `rotate(${shortDeg}deg)`;
          applySky(clockMins);
          const snap = Math.round(clockMins / 60);
          if (snap !== lastSnapTick) {
            lastSnapTick = snap;
            sfxTick();
          }
        } else {
          /* Step 4: GEARED HANDS!
             Turning long hand moves short hand at 1/12 rate (6 deg = 1 min);
             turning short hand moves long hand at 12x rate (30 deg = 60 min). */
          const deltaMins = dragMode === 'long' ? (delta / 6) : (delta * 2);
          clockMins = ((clockMins + deltaMins) % 1440 + 1440) % 1440;
          updateLiveClockDom();
          const snap = Math.round(clockMins / 30);
          if (snap !== lastSnapTick) {
            lastSnapTick = snap;
            sfxTick();
          }
        }
      });

      function finishClockPtr(e, cancelled) {
        if (!dragging || e.pointerId !== dragPointerId) return;
        dragging = false;
        dragPointerId = null;
        if (cancelled || busy || phase !== 'answer') return;

        if (!moved) {
          /* Tap on a number 1..12 jumps the short hand straight to that hour! */
          const { deg, dist } = angleAndDist(e);
          if (dist < 0.14) return;
          const tapped = Math.round(deg / 30) % 12;
          const tappedHour = tapped === 0 ? 12 : tapped;
          jumpShortHandToHour(tappedHour);
          return;
        }

        /* Snap cleanly on release: nearest hour in Step 3, nearest half-hour (:00 or :30) in Step 4 */
        const stepSnap = round.step === 4 ? 30 : 60;
        clockMins = ((Math.round(clockMins / stepSnap) * stepSnap) % 1440 + 1440) % 1440;
        sfxTick();
        updateLiveClockDom();
        evaluateClockAfterInput();
      }

      clockEl.addEventListener('pointerup', (e) => finishClockPtr(e, false));
      clockEl.addEventListener('pointercancel', (e) => finishClockPtr(e, true));

      /* Keyboard / synthetic click support on the 12 hour buttons */
      clockEl.querySelectorAll('[data-hour-btn]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          if (e.detail === 0 && !busy && phase === 'answer') {
            jumpShortHandToHour(Number(btn.dataset.hourBtn));
          }
        });
      });
    }

    function jumpShortHandToHour(tappedHour) {
      if (busy || phase !== 'answer' || !round) return;
      clearIdleTimer();
      clearSettleTimer();
      const cur = minsToClock(clockMins);
      const keepMin = round.step === 4 ? cur.minute : 0;
      /* Map tapped hour to a natural sky hour (keeping day/night feel alive as child taps numbers) */
      const h24 = tappedHour === 12
        ? 12
        : (tappedHour >= 6 && tappedHour <= 11 ? tappedHour : tappedHour + 12);
      clockMins = ((h24 * 60 + keepMin) % 1440 + 1440) % 1440;
      sfxTick();
      updateLiveClockDom();
      evaluateClockAfterInput();
    }

    function evaluateClockAfterInput() {
      if (busy || phase !== 'answer' || !round || round.roundType !== 'set') return;
      const gen = roundGen;
      const cur = minsToClock(clockMins);
      const isRight = cur.hour === round.targetHour && cur.minute === round.targetMinute;

      if (isRight) {
        clearSettleTimer();
        settleTimer = setTimeout(() => {
          if (gen === roundGen && phase === 'answer' && !busy) {
            handleClockSetRight();
          }
        }, 240);
        return;
      }

      /* Wrong time: give a short grace pause (longer in Step 4 if hour is right & child is about to drag long hand) */
      const delay = (round.step === 4 && cur.hour === round.targetHour) ? 1650 : 880;
      clearSettleTimer();
      settleTimer = setTimeout(() => {
        if (gen === roundGen && phase === 'answer' && !busy) {
          handleClockSetWrong();
        }
      }, delay);
    }

    async function handleClockSetRight() {
      if (busy || phase !== 'answer' || !round) return;
      const gen = roundGen;
      clearIdleTimer();
      clearSettleTimer();
      stopAllAudio();
      busy = true;
      phase = 'celebrating';

      hintTarget = null;
      villagerHappy = true;
      tockPose = ART.tockHooting;
      tockAnim = 'is-hop';
      /* Glide sky to the story's canonical time of day (e.g. morning for bakery, night for sleep) */
      clockMins = round.targetMins;
      applySky(round.targetMins);
      renderScene();

      if (round.story.effect === 'smoke') spawnChimneySmoke();
      if (round.story.effect === 'bell') {
        spawnChimeRingWorld(isPortrait ? 87 : 76.8, isPortrait ? 43.8 : 34.4, 82);
      }

      /* Tower chimes the hour: 1 bong per hour (~0.8s apart), 1 bong for half past! */
      const bongs = round.targetMinute === 30 ? 1 : round.targetHour;
      const okChime = await playTowerChime(bongs, gen);
      if (!okChime) return;

      /* Brass gear clicks into the tower */
      gears = Math.min(4, gears + 1);
      newGearIdx = gears - 1;
      tockPose = ART.tockCheering;
      sfxGearClick();
      renderScene();
      spawnPlaySparkles([[32, 28, 1.0], [50, 24, 1.2], [68, 28, 1.0]]);

      await sleep(360);
      if (gen !== roundGen) return;

      /* Speak the reason AFTER the chime finishes (zero overlap!) */
      const reasonKeys = round.targetMinute === 30
        ? ['ct-s4-ok-half', HOUR_VOICE[round.targetHour], TIME_VOICE[timeKey(round.targetHour, 30)]]
        : ['ct-s3-ok-pre', HOUR_VOICE[round.targetHour], 'ct-s3-ok-mid', TIME_VOICE[timeKey(round.targetHour, 0)]];
      await speak(reasonKeys, gen);
      if (gen !== roundGen) return;
      await sleep(380);
      if (gen !== roundGen) return;
      advanceRound();
    }

    async function handleClockSetWrong() {
      if (busy || phase !== 'answer' || !round) return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      wrongCount += 1;
      const cur = minsToClock(clockMins);
      tockPose = ART.tockHmm;
      tockAnim = 'is-hmm';
      if (wrongCount >= 2) {
        hintTarget = {
          hour: round.targetHour,
          longNum: round.step === 4 ? (round.targetMinute === 30 ? 6 : 12) : null,
        };
      }
      sfxGentleHmm();
      renderScene();

      /* Tock reads the clock as it is and tells where the hands go */
      const curKey = TIME_VOICE[timeKey(cur.hour, cur.minute)];
      const ansKey = TIME_VOICE[timeKey(round.targetHour, round.targetMinute)];
      let keys;
      if (round.step === 3) {
        keys = ['ct-hmm-says', curKey, 'ct-short-goes', HOUR_VOICE[round.targetHour]];
      } else if (round.targetMinute === 30 && cur.hour === round.targetHour && cur.minute === 0) {
        keys = ['ct-hmm-says', curKey, 'ct-we-need', ansKey, 'ct-long-on-6'];
      } else if (round.targetMinute === 0 && cur.minute === 30) {
        keys = ['ct-hmm-says', curKey, 'ct-we-need', ansKey, 'ct-long-on-12'];
      } else if (round.targetMinute === 30) {
        keys = ['ct-hmm-says', curKey, 'ct-we-need', ansKey, 'ct-half-hint'];
      } else {
        keys = ['ct-hmm-says', curKey, 'ct-short-goes', HOUR_VOICE[round.targetHour]];
      }

      const speakPromise = speak(keys, gen);
      await sleep(620);
      if (gen !== roundGen) return;
      tockPose = ART.tockPointing;
      tockAnim = '';
      renderScene();
      busy = false;

      const heard = await speakPromise;
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Interaction: Step 3 & Step 4 Read-it (3 choices) ---- */
    function wireReadChoices() {
      playLayer.querySelectorAll('[data-choice-id]').forEach((btn) => {
        btn.addEventListener('click', () => handleReadChoice(btn.dataset.choiceId));
      });
    }

    async function handleReadChoice(choiceId) {
      if (busy || phase !== 'answer' || !round || round.roundType !== 'read') return;
      const gen = roundGen;
      clearIdleTimer();
      stopAllAudio();
      busy = true;

      const choice = round.choices.find((c) => c.id === choiceId);
      if (!choice) { busy = false; return; }

      if (choice.isAnswer) {
        phase = 'celebrating';
        litWinId = choice.id;
        wrongWinId = null;
        hintTarget = null;
        villagerHappy = true;
        tockPose = ART.tockHooting;
        tockAnim = 'is-hop';
        applySky(round.targetMins);
        towerMiniMins = round.targetMins;
        renderScene();

        if (round.story.effect === 'smoke') spawnChimneySmoke();

        const bongs = round.targetMinute === 30 ? 1 : round.targetHour;
        const okChime = await playTowerChime(bongs, gen);
        if (!okChime) return;

        gears = Math.min(4, gears + 1);
        newGearIdx = gears - 1;
        tockPose = ART.tockCheering;
        sfxGearClick();
        renderScene();
        spawnPlaySparkles([[32, 28, 1.0], [50, 24, 1.2], [68, 28, 1.0]]);

        await sleep(340);
        if (gen !== roundGen) return;
        const reasonKeys = round.targetMinute === 30
          ? ['ct-s4-ok-half', HOUR_VOICE[round.targetHour], TIME_VOICE[timeKey(round.targetHour, 30)]]
          : ['ct-s3-ok-pre', HOUR_VOICE[round.targetHour], 'ct-s3-ok-mid', TIME_VOICE[timeKey(round.targetHour, 0)]];
        await speak(reasonKeys, gen);
        if (gen !== roundGen) return;
        await sleep(380);
        if (gen !== roundGen) return;
        advanceRound();
        return;
      }

      /* Wrong Read-it choice */
      wrongCount += 1;
      wrongWinId = choice.id;
      tockPose = ART.tockHmm;
      tockAnim = 'is-hmm';
      if (wrongCount >= 2) {
        const rightChoice = round.choices.find((c) => c.isAnswer);
        hintTarget = {
          choiceId: rightChoice ? rightChoice.id : null,
          hour: round.targetHour,
        };
      }
      sfxGentleHmm();
      renderScene();

      const wrongTimeVoice = TIME_VOICE[timeKey(choice.hour, choice.minute)];
      const ansTimeVoice = TIME_VOICE[timeKey(round.targetHour, round.targetMinute)];
      const keys = round.step === 3
        ? ['ct-s3-read-wrong', wrongTimeVoice, 'ct-listen-again', 'ct-s3-read-ask']
        : ['ct-hmm-says', wrongTimeVoice, 'ct-we-need', ansTimeVoice];

      const speakPromise = speak(keys, gen);
      await sleep(560);
      if (gen !== roundGen) return;
      wrongWinId = null;
      tockPose = ART.tockWaiting;
      tockAnim = '';
      renderScene();
      busy = false;

      const heard = await speakPromise;
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    /* ---- Round Lifecycle & 4-Gear Cuckoo Celebration ---- */
    async function startRound(idx) {
      clearIdleTimer();
      clearSettleTimer();
      cleanupDragGhost();
      tm.clear();
      stopAllAudio();
      roundGen += 1;
      const gen = roundGen;

      roundIdx = idx;
      round = rounds[idx];
      phase = 'answer';
      busy = false;
      wrongCount = 0;
      newGearIdx = -1;
      cuckooState = 'closed';
      villagerHappy = false;
      litWinId = null;
      wrongWinId = null;
      hintTarget = null;
      tockPose = round.roundType === 'set' ? ART.tockPointing : ART.tockWaiting;
      tockAnim = '';
      selectedWinId = null;
      hopBackWinId = null;
      justPlacedSlot = -1;

      dotsPill.innerHTML = EDKit.dots(rounds.length, idx);

      if (round.step === 1) {
        /* Neutral bright daylight & neutral 10:10 tower clock (Section 8 #1: zero giveaway) */
        towerMiniMins = 610;
        applySky(720);
        currentTaskText = round.task[lang];
        currentAskKeys = [round.task.askVoice];
      } else if (round.step === 2) {
        if (round.roundType === 'order3' || round.roundType === 'order4') {
          placedSlots = round.expected.map(() => null);
          towerMiniMins = 610;
          applySky(720);
          currentTaskText = round.roundType === 'order3' ? t.order3 : t.order4;
          currentAskKeys = [round.roundType === 'order3' ? 'ct-s2-order3' : 'ct-s2-order4'];
        } else {
          placedSlots = [null];
          const anchorMeta = POD_META[round.question.anchor];
          towerMiniMins = anchorMeta.mins;
          applySky(anchorMeta.mins);
          currentTaskText = round.question[lang];
          currentAskKeys = [round.question.askVoice];
        }
      } else if (round.roundType === 'set') {
        clockMins = round.startMins;
        applySky(clockMins);
        currentTaskText = round.story[lang];
        currentAskKeys = [round.story.askVoice, TIME_VOICE[timeKey(round.targetHour, round.targetMinute)]];
      } else if (round.step === 3 && round.roundType === 'read') {
        clockMins = round.targetMins;
        applySky(round.targetMins);
        currentTaskText = t.read3;
        currentAskKeys = ['ct-s3-read-ask'];
      } else if (round.step === 4 && round.roundType === 'read') {
        towerMiniMins = 610;
        applySky(720);
        currentTaskText = t.read4(round.targetHour, round.targetMinute);
        currentAskKeys = ['ct-s4-read-ask', TIME_VOICE[timeKey(round.targetHour, round.targetMinute)]];
      }

      askTextEl.textContent = currentTaskText;
      renderScene();

      const heard = await speak(currentAskKeys, gen);
      if (gen === roundGen && phase === 'answer' && heard) scheduleIdleReplay();
    }

    async function advanceRound() {
      const gen = roundGen;
      if (roundIdx + 1 < rounds.length) {
        startRound(roundIdx + 1);
        return;
      }

      /* 4 gears collected -> Cuckoo bird emerges from tower door & sings -> EDKit.end! */
      clearIdleTimer();
      clearSettleTimer();
      phase = 'cuckoo';
      busy = true;
      dotsPill.innerHTML = EDKit.dots(rounds.length, rounds.length);
      tockPose = ART.tockCheering;
      tockAnim = 'is-hop';
      cuckooState = 'out';
      renderScene();
      spawnChimeRingWorld(isPortrait ? 50 : 41.3, isPortrait ? 29.8 : 20.6, 110);
      spawnPlaySparkles([[38, 22, 1.0], [50, 18, 1.25], [62, 22, 1.0]]);

      await sleep(340);
      if (gen !== roundGen) return;

      /* Cuckoo sings two joyful "cuck-oo!" calls (no voice overlap!) */
      cuckooState = 'singing';
      renderTowerLayer();
      sfxCuckooNote(0);
      spawnChimeRingWorld(isPortrait ? 50 : 41.3, isPortrait ? 29.8 : 20.6, 128);
      await sleep(660);
      if (gen !== roundGen) return;

      cuckooState = 'out';
      renderTowerLayer();
      await sleep(160);
      if (gen !== roundGen) return;

      cuckooState = 'singing';
      renderTowerLayer();
      sfxCuckooNote(0);
      spawnChimeRingWorld(isPortrait ? 50 : 41.3, isPortrait ? 29.8 : 20.6, 138);
      await sleep(740);
      if (gen !== roundGen) return;

      await speak(['ct-cuckoo-done'], gen);
      if (gen !== roundGen) return;
      await sleep(360);
      if (gen !== roundGen) return;

      phase = 'end';
      endOverlay.hidden = false;
      EDKit.end(endOverlay, ctx, lang, t.done);
    }

    /* ---- Debug Hook: stageEl._ctDebug.getState() ---- */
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

    function getDebugChoices() {
      if (!round) return [];
      if (round.step === 1) {
        return round.windowOrder.map((pod) => {
          const sel = `[data-win-id="${pod}"]`;
          return { id: pod, isAnswer: pod === round.answerPod, selector: sel, rect: rectInfo(sel) };
        });
      }
      if (round.step === 2) {
        const list = round.roundType === 'beforeAfter' ? round.choices : round.tray;
        return list.map((pod) => {
          const sel = `[data-win-id="${pod}"]`;
          return {
            id: pod,
            isAnswer: round.roundType === 'beforeAfter' ? pod === round.answerPod : true,
            placed: placedSlots.includes(pod),
            selector: sel,
            rect: rectInfo(sel),
          };
        });
      }
      if (round.roundType === 'read') {
        return round.choices.map((c) => {
          const sel = `[data-choice-id="${c.id}"]`;
          return { id: c.id, hour: c.hour, minute: c.minute, isAnswer: c.isAnswer, selector: sel, rect: rectInfo(sel) };
        });
      }
      return [];
    }

    function getDebugSlots() {
      if (!round || round.step !== 2) return [];
      if (round.roundType === 'beforeAfter') {
        const sel = '[data-slot-idx="0"]';
        return [{ idx: 0, expected: round.answerPod, filled: Boolean(placedSlots[0]), filledWith: placedSlots[0] || null, selector: sel, rect: rectInfo(sel) }];
      }
      return round.expected.map((exp, idx) => {
        const sel = `[data-slot-idx="${idx}"]`;
        return { idx, expected: exp, filled: Boolean(placedSlots[idx]), filledWith: placedSlots[idx] || null, selector: sel, rect: rectInfo(sel) };
      });
    }

    function getDebugClockNumbers() {
      if (!round || round.roundType !== 'set') return [];
      const out = [];
      for (let h = 1; h <= 12; h += 1) {
        const sel = `[data-hour-btn="${h}"]`;
        out.push({ hour: h, selector: sel, rect: rectInfo(sel) });
      }
      return out;
    }

    function getDebugAnswer() {
      if (!round) return null;
      if (round.step === 1) {
        const sel = `[data-win-id="${round.answerPod}"]`;
        return { pod: round.answerPod, selector: sel, rect: rectInfo(sel) };
      }
      if (round.step === 2) {
        if (round.roundType === 'beforeAfter') {
          const sel = `[data-win-id="${round.answerPod}"]`;
          return { pod: round.answerPod, relation: round.question.relation, anchor: round.question.anchor, selector: sel, rect: rectInfo(sel) };
        }
        return { order: [...round.expected] };
      }
      if (round.roundType === 'set') {
        return { hour: round.targetHour, minute: round.targetMinute };
      }
      const right = round.choices.find((c) => c.isAnswer);
      const sel = right ? `[data-choice-id="${right.id}"]` : null;
      return { id: right && right.id, hour: round.targetHour, minute: round.targetMinute, selector: sel, rect: sel ? rectInfo(sel) : null };
    }

    stageEl._ctDebug = {
      getState: () => {
        const curHands = minsToClock(clockMins);
        const { shortDeg, longDeg } = handAngles(clockMins);
        return {
          step: round ? round.step : 1,
          mode,
          lang,
          isPortrait,
          round: roundIdx,
          roundIdx,
          totalRounds: rounds.length,
          roundType: round ? round.roundType : null,
          phase,
          busy,
          wrongCount,
          gears,
          cuckooOut: cuckooState !== 'closed',
          endVisible: !endOverlay.hidden,
          skyPhase: skyBlend(skyMins).phase,
          task: currentTaskText,
          answer: getDebugAnswer(),
          hands: {
            hour: curHands.hour,
            minute: curHands.minute,
            minutesOfDay: Math.round(clockMins),
            shortDeg: Math.round(shortDeg),
            longDeg: Math.round(longDeg),
          },
          clockRect: rectInfo('[data-clock-face]'),
          clockNumbers: getDebugClockNumbers(),
          choices: getDebugChoices(),
          slots: getDebugSlots(),
          voiceKeyCount: _allVoiceRefs.length,
        };
      },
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
    gears = 0;
    cuckooState = 'closed';
    if (mode === 'step1') rounds = buildStep1Rounds();
    else if (mode === 'step2') rounds = buildStep2Rounds();
    else if (mode === 'step3') rounds = buildStep3Rounds();
    else rounds = buildStep4Rounds();

    applyLayout();
    startRound(0);

    cleanupFn = () => {
      roundGen += 1;
      clearIdleTimer();
      clearSettleTimer();
      cleanupDragGhost();
      tm.clear();
      stopAllAudio();
      if (ro) ro.disconnect();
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

  EDGames.register('clock-tower', { sets: SETS, mount, unmount });
})();
