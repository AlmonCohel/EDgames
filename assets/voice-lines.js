/* Every line the site says out loud, in both languages — the single source for
   the recordings in assets/voice/<lang>/<key>.mp3 (made by
   scripts/make-voice.mjs) and for the browser-speech fallback in voice.js.

   Keys are file names, so they stay [a-z0-9-]. Sentences that end in a letter,
   a number or a colour are recorded as an opening line plus that word, and
   played back to back (`EDVoice.say(['listen-find', 'letter-bet'])`), so a
   new letter or number never needs a new sentence.

   Hebrew letter names carry niqqud so the Hebrew voice says בֵּית, not "bayit". */

(function () {
  const HE_LETTERS = {
    'א': ['alef', 'אָלֶף'], 'ב': ['bet', 'בֵּית'], 'ג': ['gimel', 'גִּימֶל'], 'ד': ['dalet', 'דָּלֶת'],
    'ה': ['he', 'הֵא'], 'ו': ['vav', 'וָו'], 'ז': ['zayin', 'זַיִן'], 'ח': ['het', 'חֵית'],
    'ט': ['tet', 'טֵית'], 'י': ['yud', 'יוּד'], 'כ': ['kaf', 'כַּף'], 'ל': ['lamed', 'לָמֶד'],
    'מ': ['mem', 'מֵם'], 'נ': ['nun', 'נוּן'], 'ס': ['samekh', 'סָמֶךְ'], 'ע': ['ayin', 'עַיִן'],
    'פ': ['pe', 'פֵּא'], 'צ': ['tsadi', 'צָדִי'], 'ק': ['kuf', 'קוּף'], 'ר': ['resh', 'רֵישׁ'],
    'ש': ['shin', 'שִׁין'], 'ת': ['tav', 'תָּו'],
    'ך': ['kaf-sofit', 'כַּף סוֹפִית'], 'ם': ['mem-sofit', 'מֵם סוֹפִית'], 'ן': ['nun-sofit', 'נוּן סוֹפִית'],
    'ף': ['pe-sofit', 'פֵּא סוֹפִית'], 'ץ': ['tsadi-sofit', 'צָדִי סוֹפִית'],
  };
  /* Said the way the letter is named, not the way it sounds in a word. */
  const EN_LETTERS = {
    A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'eff', G: 'jee', H: 'aitch', I: 'eye',
    J: 'jay', K: 'kay', L: 'ell', M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'are',
    S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zee',
  };
  const HE_NUM = ['אֶפֶס', 'אַחַת', 'שְׁתַּיִם', 'שָׁלוֹשׁ', 'אַרְבַּע', 'חָמֵשׁ', 'שֵׁשׁ', 'שֶׁבַע', 'שְׁמוֹנֶה', 'תֵּשַׁע', 'עֶשֶׂר',
    'אַחַת עֶשְׂרֵה', 'שְׁתֵּים עֶשְׂרֵה', 'שְׁלוֹשׁ עֶשְׂרֵה', 'אַרְבַּע עֶשְׂרֵה', 'חֲמֵשׁ עֶשְׂרֵה', 'שֵׁשׁ עֶשְׂרֵה', 'שְׁבַע עֶשְׂרֵה', 'שְׁמוֹנֶה עֶשְׂרֵה', 'תְּשַׁע עֶשְׂרֵה', 'עֶשְׂרִים'];
  const EN_NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

  const he = {
    'praise-1': 'כָּל הַכָּבוֹד!', 'praise-2': 'יֹפִי!', 'praise-3': 'מְצֻיָּן!', 'praise-4': 'נֶהֱדָר!',
    'try-again': 'כִּמְעַט! נְנַסֶּה שׁוּב',
    'step-done': 'כָּל הַכָּבוֹד! סִיַּמְתֶּם אֶת הַשָּׁלָב!',

    'trace-ask': 'כּוֹתְבִים אֶת הָאוֹת',

    'animals-ask': 'מִי עוֹשֶׂה אֶת הַקּוֹל הַזֶּה?',
    'animal-cow': 'פָּרָה', 'animal-sheep': 'כִּבְשָׂה', 'animal-horse': 'סוּס', 'animal-hen': 'תַּרְנְגֹלֶת',
    'animal-duck': 'בַּרְוָז', 'animal-pig': 'חֲזִיר', 'animal-cat': 'חָתוּל', 'animal-dog': 'כֶּלֶב',
    'animal-bird': 'צִפּוֹר', 'animal-frog': 'צְפַרְדֵּעַ', 'animal-bee': 'דְּבוֹרָה', 'animal-lion': 'אַרְיֵה',

    'candles-1': 'שִׂימוּ נֵר אֶחָד עַל הָעוּגָה', 'candles-2': 'שִׂימוּ שְׁנֵי נֵרוֹת עַל הָעוּגָה',
    'candles-3': 'שִׂימוּ שְׁלוֹשָׁה נֵרוֹת עַל הָעוּגָה', 'candles-4': 'שִׂימוּ אַרְבָּעָה נֵרוֹת עַל הָעוּגָה',
    'candles-5': 'שִׂימוּ חֲמִשָּׁה נֵרוֹת עַל הָעוּגָה', 'candles-6': 'שִׂימוּ שִׁשָּׁה נֵרוֹת עַל הָעוּגָה',
    'candles-7': 'שִׂימוּ שִׁבְעָה נֵרוֹת עַל הָעוּגָה', 'candles-8': 'שִׂימוּ שְׁמוֹנָה נֵרוֹת עַל הָעוּגָה',
    'candles-9': 'שִׂימוּ תִּשְׁעָה נֵרוֹת עַל הָעוּגָה', 'candles-10': 'שִׂימוּ עֲשָׂרָה נֵרוֹת עַל הָעוּגָה',
    'candles-more': 'צָרִיךְ עוֹד נֵרוֹת!',
    'candles-more-1': 'צָרִיךְ לָשִׂים נֵר!',
    'candles-less': 'יֵשׁ יוֹתֵר מִדַּי נֵרוֹת. לוֹחֲצִים עַל נֵר כְּדֵי לְהוֹרִיד אוֹתוֹ',
    'candles-blow': 'יוֹם הֻלֶּדֶת שָׂמֵחַ! עַכְשָׁו מְכַבִּים אֶת הַנֵּרוֹת. לוֹחֲצִים עַל כָּל נֵר',
    'candles-blow-1': 'יוֹם הֻלֶּדֶת שָׂמֵחַ! עַכְשָׁו מְכַבִּים אֶת הַנֵּר. לוֹחֲצִים עַל הַנֵּר',

    'hop-to': 'קוֹפְצִים לֶעָלֶה מִסְפָּר',

    'more-ask': 'בְּאֵיזֶה סַל יֵשׁ יוֹתֵר פֵּרוֹת?',
    'less-ask': 'בְּאֵיזֶה סַל יֵשׁ פָּחוֹת פֵּרוֹת?',
    'match-ask': 'בְּאֵיזֶה סַל יֵשׁ בְּדִיּוּק',

    'dress-pink': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה וְרֻדָּה', 'dress-purple': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה סְגֻלָּה',
    'dress-blue': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה כְּחֻלָּה', 'dress-yellow': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה צְהֻבָּה',
    'dress-green': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה יְרֻקָּה', 'dress-red': 'הַנְּסִיכָה רוֹצָה שִׂמְלָה אֲדֻמָּה',
    'gem-pink': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן וְרֻדָּה', 'gem-purple': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן סְגֻלָּה',
    'gem-blue': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן כְּחֻלָּה', 'gem-yellow': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן צְהֻבָּה',
    'gem-green': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן יְרֻקָּה', 'gem-red': 'וְעַכְשָׁו כֶּתֶר עִם אֶבֶן אֲדֻמָּה',
    'shoes-pink': 'וּנְעָלַיִם וְרֻדּוֹת', 'shoes-purple': 'וּנְעָלַיִם סְגֻלּוֹת', 'shoes-blue': 'וּנְעָלַיִם כְּחֻלּוֹת',
    'shoes-yellow': 'וּנְעָלַיִם צְהֻבּוֹת', 'shoes-green': 'וּנְעָלַיִם יְרֻקּוֹת', 'shoes-red': 'וּנְעָלַיִם אֲדֻמּוֹת',
    'dress-ready': 'הַנְּסִיכָה מוּכָנָה לַנֶּשֶׁף! אֵיזֶה יֹפִי!',

    'color-red': 'אָדֹם', 'color-orange': 'כָּתֹם', 'color-yellow': 'צָהֹב', 'color-green': 'יָרֹק',
    'color-blue': 'כָּחֹל', 'color-purple': 'סָגֹל', 'color-pink': 'וָרֹד',
    'rainbow-ask': 'צוֹבְעִים אֶת הַקֶּשֶׁת בְּדִיּוּק כְּמוֹ בַּתְּמוּנָה הַקְּטַנָּה',
    'rainbow-go': 'הַקֶּשֶׁת מוּכָנָה! חַד הַקֶּרֶן יוֹצֵא לַדֶּרֶךְ!',
    'pattern-ask': 'מָה בָּא עַכְשָׁו בַּשְּׁבִיל שֶׁל חַד הַקֶּרֶן?',

    'shadow-ask': 'שֶׁל מִי הַצֵּל בַּמַּרְאָה הַקְּסוּמָה?',
    'item-crown': 'כֶּתֶר', 'item-princess': 'נְסִיכָה', 'item-prince': 'נָסִיךְ', 'item-unicorn': 'חַד קֶרֶן',
    'item-dragon': 'דְּרָקוֹן', 'item-castle': 'טִירָה', 'item-frog': 'צְפַרְדֵּעַ', 'item-shoe': 'נַעַל',
    'item-ring': 'טַבַּעַת', 'item-pumpkin': 'דְּלַעַת', 'item-fairy': 'פֵיָה', 'item-swan': 'בַּרְבּוּר',
    'item-key': 'מַפְתֵּחַ', 'item-gem': 'יַהֲלוֹם', 'item-horse': 'סוּס', 'item-apple': 'תַּפּוּחַ',
    'item-rose': 'וֶרֶד', 'item-mermaid': 'בַּת יָם',

    'build-ask': 'אֵיזוֹ צוּרָה מַתְאִימָה לַמָּקוֹם שֶׁמְּנַצְנֵץ?',
    'build-done': 'הַטִּירָה מוּכָנָה! הַנְּסִיכָה עוֹבֶרֶת לָגוּר בָּהּ!',
    'shape-square': 'רִבּוּעַ', 'shape-rect': 'מַלְבֵּן', 'shape-triangle': 'מְשֻׁלָּשׁ', 'shape-circle': 'עִגּוּל', 'shape-arch': 'קֶשֶׁת',

    'listen-find': 'מִצְאוּ אֶת הָאוֹת',
    'balloons-pop': 'מְפוֹצְצִים אֶת כָּל הַבָּלוֹנִים עִם הָאוֹת',
    'dots-ask': 'מְחַבְּרִים אֶת הַנְּקֻדּוֹת לְפִי הָאָלֶף בֵּית. מַתְחִילִים מֵאָלֶף!',
    'dots-look': 'מְחַפְּשִׂים אֶת',
    'dots-wow': 'וָאוּ! יָצָא',
    'dots-wow-f': 'וָאוּ! יָצְאָה',
    'pic-star': 'כּוֹכָב', 'pic-heart': 'לֵב', 'pic-house': 'בַּיִת', 'pic-fish': 'דָּג', 'pic-boat': 'סִירָה', 'pic-kite': 'עֲפִיפוֹן', 'pic-crown': 'כֶּתֶר', 'pic-tree': 'עֵץ',

    'bigsmall-ask': 'מִצְאוּ אֶת הָאוֹת הַקְּטַנָּה שֶׁל',
    'cat-ask': 'אֵיזוֹ אוֹת חֲסֵרָה בַּזַּחַל?',
    'cat-ask-first': 'אֵיזוֹ אוֹת חֲסֵרָה קֹדֶם בַּזַּחַל?',

    'bubbles-ask': 'מְפוֹצְצִים אֶת הַבּוּעוֹת לְפִי הַסֵּדֶר',
    'bubbles-back': 'סוֹפְרִים אָחוֹרָה וּמְפוֹצְצִים',
    'odd-ask': 'מִי לֹא שַׁיָּךְ?',
    'sort-ask': 'לְאֵיזֶה סַל זֶה הוֹלֵךְ?',

    'pizza-ask': 'הַזְמָנָה חֲדָשָׁה:',
    'pizza-more': 'חָסֵר עוֹד מַשֶּׁהוּ בַּפִּיצָה',
    'pizza-less': 'יֵשׁ יוֹתֵר מִדַּי. לוֹחֲצִים עַל תּוֹסֶפֶת כְּדֵי לְהוֹרִיד אוֹתָהּ',
    'pizza-extra': 'לֹא הִזְמִינוּ אֶת הַתּוֹסֶפֶת הַזֹּאת. לוֹחֲצִים עָלֶיהָ כְּדֵי לְהוֹרִיד אוֹתָהּ',
    'pizza-yum': 'תּוֹדָה! אֵיזוֹ פִּיצָה טְעִימָה!',
    'robot-ask': 'בּוֹנִים דֶּרֶךְ לַסּוֹלְלָה בְּחִצִּים, וְאָז מַפְעִילִים',
    'robot-bump': 'אוֹי! הָרוֹבּוֹט לֹא הִגִּיעַ. מְתַקְּנִים אֶת הַתָּכְנִית וּמְנַסִּים שׁוּב',
    'robot-win': 'הִצְלַחְתֶּם! הָרוֹבּוֹט מָצָא אֶת הַסּוֹלְלָה!',
    'lab-ask': 'מְעַרְבְּבִים שְׁנֵי צְבָעִים כְּדֵי לְקַבֵּל',
    'lab-oops': 'יָצָא צֶבַע אַחֵר. מְנַסִּים שְׁנֵי צְבָעִים אֲחֵרִים',
    'color-lightblue': 'תְּכֵלֶת', 'color-gray': 'אָפֹר',

    'words-ask': 'מַקְשִׁיבִים וּמוֹצְאִים אֶת הַתְּמוּנָה',
    'ten-ask-5': 'כַּמָּה עוֹד צָרִיךְ כְּדֵי לְהַגִּיעַ לְחָמֵשׁ?',
    'ten-ask-10': 'כַּמָּה עוֹד צָרִיךְ כְּדֵי לְהַגִּיעַ לְעֶשֶׂר?',
    'ten-sum': 'כַּמָּה זֶה בְּיַחַד?',
    'next-ask': 'מָה בָּא עַכְשָׁו?',
    'next-num': 'מָה הַמִּסְפָּר הַבָּא?',
    'next-board': 'מָה חָסֵר בַּמִּשְׁבֶּצֶת?',
  };

  /* A pizza order, spelled out because Hebrew numbers change with what they count. */
  const HE_ORDER = {
    mushroom: ['פִּטְרִיָּה אַחַת', 'פִּטְרִיּוֹת'],
    tomato: ['עַגְבָנִיָּה אַחַת', 'עַגְבָנִיּוֹת'],
    cheese: ['חֲתִיכַת גְּבִינָה אַחַת', 'חֲתִיכוֹת גְּבִינָה'],
  };
  const HE_F = { 2: 'שְׁתֵּי', 3: 'שָׁלוֹשׁ', 4: 'אַרְבַּע', 5: 'חָמֵשׁ' };
  Object.entries(HE_ORDER).forEach(([k, [one, many]]) => {
    he[`pizza-${k}-1`] = one;
    Object.entries(HE_F).forEach(([n, w]) => { he[`pizza-${k}-${n}`] = `${w} ${many}`; });
  });

  const en = {
    'praise-1': 'Well done!', 'praise-2': 'Great job!', 'praise-3': 'Excellent!', 'praise-4': 'Wonderful!',
    'try-again': "Almost! Let's try again",
    'step-done': 'Well done! You finished this step!',

    'trace-ask': 'Write the letter',
    'trace-ask-small': 'Write the small letter',

    'animals-ask': 'Who makes this sound?',
    'animal-cow': 'A cow', 'animal-sheep': 'A sheep', 'animal-horse': 'A horse', 'animal-hen': 'A hen',
    'animal-duck': 'A duck', 'animal-pig': 'A pig', 'animal-cat': 'A cat', 'animal-dog': 'A dog',
    'animal-bird': 'A bird', 'animal-frog': 'A frog', 'animal-bee': 'A bee', 'animal-lion': 'A lion',

    'candles-1': 'Put one candle on the cake',
    'candles-more': 'We need more candles!',
    'candles-more-1': 'Put a candle on the cake!',
    'candles-less': 'Too many candles. Tap a candle to take it off',
    'candles-blow': 'Happy birthday! Now blow out the candles. Tap each candle',
    'candles-blow-1': 'Happy birthday! Now blow out the candle. Tap the candle',

    'hop-to': 'Hop to lily pad number',

    'more-ask': 'Which basket has more fruit?',
    'less-ask': 'Which basket has less fruit?',
    'match-ask': 'Which basket has exactly',

    'dress-ready': 'The princess is ready for the ball! How beautiful!',
    'rainbow-ask': 'Paint the rainbow just like the little picture',
    'rainbow-go': 'The rainbow is ready! Off goes the unicorn!',
    'pattern-ask': "What comes next on the unicorn's path?",

    'shadow-ask': 'Whose shadow is in the magic mirror?',
    'item-crown': 'A crown', 'item-princess': 'A princess', 'item-prince': 'A prince', 'item-unicorn': 'A unicorn',
    'item-dragon': 'A dragon', 'item-castle': 'A castle', 'item-frog': 'A frog', 'item-shoe': 'A shoe',
    'item-ring': 'A ring', 'item-pumpkin': 'A pumpkin', 'item-fairy': 'A fairy', 'item-swan': 'A swan',
    'item-key': 'A key', 'item-gem': 'A jewel', 'item-horse': 'A horse', 'item-apple': 'An apple',
    'item-rose': 'A rose', 'item-mermaid': 'A mermaid',

    'build-ask': 'Which shape fits the sparkling spot?',
    'build-done': 'The castle is ready! The princess is moving in!',
    'shape-square': 'Square', 'shape-rect': 'Rectangle', 'shape-triangle': 'Triangle', 'shape-circle': 'Circle', 'shape-arch': 'Arch',

    'listen-find': 'Where is the letter',
    'balloons-pop': 'Pop all the balloons with the letter',
    'dots-ask': 'Join the dots in Alef-Bet order. Start with Alef!',
    'dots-ask-en': 'Join the dots in A B C order. Start with A!',
    'dots-look': 'Look for',
    'dots-wow': "Wow! It's a",
    'pic-star': 'star', 'pic-heart': 'heart', 'pic-house': 'house', 'pic-fish': 'fish', 'pic-boat': 'boat', 'pic-kite': 'kite', 'pic-crown': 'crown', 'pic-tree': 'tree',

    'bigsmall-ask': 'Find the small letter for',
    'cat-ask': 'Which letter is missing from the caterpillar?',
    'cat-ask-first': 'Which missing letter comes first?',

    'bubbles-ask': 'Pop the bubbles in order',
    'bubbles-back': 'Count backwards and pop',
    'odd-ask': 'Which one does not belong?',
    'sort-ask': 'Which basket does it go in?',

    'pizza-ask': 'A new order:',
    'pizza-more': 'Something is still missing from the pizza',
    'pizza-less': 'Too many. Tap a topping to take it off',
    'pizza-extra': 'That topping is not on this order. Tap it to take it off',
    'pizza-yum': 'Thank you! What a tasty pizza!',
    'robot-ask': 'Plan a way to the battery with the arrows, then run it',
    'robot-bump': 'Oh! The robot did not get there. Fix the plan and try again',
    'robot-win': 'You did it! The robot found the battery!',
    'lab-ask': 'Mix two colours to make',
    'lab-oops': 'That made another colour. Try two different ones',
    'color-lightblue': 'Light blue', 'color-gray': 'Grey',

    'words-ask': 'Listen and find the picture',
    'ten-ask-5': 'How many more to make five?',
    'ten-ask-10': 'How many more to make ten?',
    'ten-sum': 'How many altogether?',
    'next-ask': 'What comes next?',
    'next-num': 'What is the next number?',
    'next-board': 'What is missing from the square?',
  };

  /* English words are said in English, on the Hebrew page too. */
  ['dog', 'cat', 'fish', 'bird', 'horse', 'cow', 'duck', 'frog',
    'apple', 'banana', 'bread', 'milk', 'egg', 'cake', 'cheese', 'water',
    'ball', 'book', 'car', 'house', 'tree', 'sun', 'star', 'key'].forEach((w) => { en[`word-${w}`] = w; });

  const EN_ORDER = {
    mushroom: ['mushroom', 'mushrooms'],
    tomato: ['tomato', 'tomatoes'],
    cheese: ['piece of cheese', 'pieces of cheese'],
  };
  Object.entries(EN_ORDER).forEach(([k, [one, many]]) => {
    for (let n = 1; n <= 5; n += 1) en[`pizza-${k}-${n}`] = `${EN_NUM[n]} ${n === 1 ? one : many}`;
  });

  /* ---- the five games added 2026-11-07: Spell It, Sentence Train, Number Line
     Jumps, The Balance, Picture Sudoku ---- */
  Object.assign(he, {
    'spell-ask': 'שׁוֹמְעִים אֶת הַמִּלָּה וְכוֹתְבִים אוֹתָהּ אוֹת אַחֲרֵי אוֹת',
    'train-ask': 'מְסַדְּרִים אֶת הַמִּלִּים בָּרַכֶּבֶת',
    'bal-ask': 'אֵיזֶה מִסְפָּר יְאַזֵּן אֶת הַמֹּאזְנַיִם?',
    'bal-again': 'מִצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם',
    'sudoku-ask': 'בְּכָל שׁוּרָה, עַמּוּדָה וְתֵיבָה, כָּל תְּמוּנָה פַּעַם אַחַת',
    'sudoku-ask-nobox': 'בְּכָל שׁוּרָה וְעַמּוּדָה, כָּל תְּמוּנָה פַּעַם אַחַת',
    'sudoku-again': 'כָּל תְּמוּנָה פַּעַם אַחַת בְּכָל שׁוּרָה, עַמּוּדָה וְתֵיבָה',
    'sudoku-again-nobox': 'כָּל תְּמוּנָה פַּעַם אַחַת בְּכָל שׁוּרָה וְעַמּוּדָה',
    'sudoku-clash': 'הַתְּמוּנָה הַזֹּאת כְּבָר נִמְצֵאת כָּאן, בְּאוֹתָהּ שׁוּרָה, עַמּוּדָה אוֹ תֵּיבָה',
    'sudoku-clash-nobox': 'הַתְּמוּנָה הַזֹּאת כְּבָר נִמְצֵאת כָּאן, בְּאוֹתָהּ שׁוּרָה אוֹ עַמּוּדָה',
    'sudoku-notyet': 'זֶה מַתְאִים לַחֻקִּים, אֲבָל לֹא לַמָּקוֹם הַזֶּה. חַפְּשׂוּ מִשְׁבֶּצֶת עִם אֶפְשָׁרוּת אַחַת',
    'sudoku-hint': 'בַּמִּשְׁבֶּצֶת הַמְסֻמֶּנֶת יֵשׁ רַק אֶפְשָׁרוּת אַחַת',
    'sudoku-hint-hidden': 'תְּמוּנָה אַחַת מַתְאִימָה רַק לַמִּשְׁבֶּצֶת הַמְסֻמֶּנֶת',
    'nl-plus': 'וְעוֹד', 'nl-minus': 'פָּחוֹת',
    'nl-where': 'אֵיפֹה הַצְּפַרְדֵּעַ נוֹחֶתֶת?',
    'nl-gap': 'הַצְּפַרְדֵּעַ בְּמִסְפָּר', 'nl-to': 'וְהִיא רוֹצָה לְהַגִּיעַ לְמִסְפָּר', 'nl-howmany': 'כַּמָּה קְפִיצוֹת צָרִיךְ?',
    'share-ask': 'חַלְּקוּ אֶת הָעוּגִיּוֹת שָׁוֶה בְּשָׁוֶה בֵּין הַחֲבֵרִים',
    'share-each': 'לְכָל חָבֵר!',
    'share-howmany': 'כַּמָּה עוּגִיּוֹת קִבֵּל כָּל חָבֵר?',
    'rods-build': 'בּוֹנִים מִגְדָּל בְּדִיּוּק בְּגֹבַהּ הַכּוֹכָב',
    'rods-fit': 'אֵיזֶה חֵלֶק יַשְׁלִים אֶת הַמִּגְדָּל עַד הַכּוֹכָב?',
    'rods-take': 'הַמִּגְדָּל גָּבוֹהַּ מִדַּי! מוֹרִידִים קֻבִּיּוֹת עַד שֶׁיִּהְיוּ שָׁוִים',
    'spots-wings': 'שִׂימוּ אוֹתוֹ מִסְפַּר נְקֻדּוֹת גַּם עַל הַכָּנָף הַשְּׁנִיָּה',
    'spots-count': 'כַּמָּה נְקֻדּוֹת יֵשׁ לַחִפּוּשִׁית בְּיַחַד?',
    'spots-make': 'הוֹסִיפוּ נְקֻדּוֹת כְּדֵי שֶׁיִּהְיוּ לַחִפּוּשִׁית בְּדִיּוּק',
    'sf-fuse': 'מְחַבְּרִים קֻבִּיּוֹת אֲנֶרְגְּיָה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ',
    'sf-slice': 'הַקֻּבִּיָּה גְּדוֹלָה מִדַּי! חוֹתְכִים אוֹתָהּ בְּלֵייזֶר לְגֶשֶׁר בְּאֹרֶךְ',
    'sf-master': 'בּוֹנִים אֶת שְׁנֵי הַגְּשָׁרִים לְלוּמִי הָרוֹבּוֹט! אֶפְשָׁר לַחְתֹּךְ וּלְחַבֵּר קֻבִּיּוֹת',
    'sf-overhang': 'הַקֻּבִּיָּה אֲרֻכָּה מִדַּי! לִחְצוּ עַל הַלֵּייזֶר כְּדֵי לַחְתֹּךְ אֶת הָעֹדֶף',
    'sf-ready': 'הַגֶּשֶׁר מוּכָן! כּוֹכַב הָאוֹר יוֹצֵא לַדֶּרֶךְ!',
    'pl-pour': 'מִזְגוּ שִׁקּוּי לַקְּדֵרָה עַד קַו הַמִּסְפָּר',
    'pl-slice': 'חִתְכוּ פֵּרוֹת קְסוּמִים עַל הַקֶּרֶשׁ כְּדֵי לְהוֹסִיף לַקְּדֵרָה',
    'pl-exact': 'הַגִּיעוּ בְּדִיּוּק לַקַּו! אֶפְשָׁר לִמְזֹג וְגַם לְרוֹקֵן מֵהַבֶּרֶז',
    'pl-master': 'הָכִינוּ אֶת הַמַּתְכּוֹן הַמָּלֵא לְמוֹקוֹ: גַּם מִדַּת הַשִּׁקּוּי וְגַם פְּרוּסוֹת הַפֵּרוֹת',
    'pl-high': 'יֵשׁ יוֹתֵר מִדַּי שִׁקּוּי! פִּתְחוּ אֶת הַבֶּרֶז כְּדֵי לְרוֹקֵן קְצָת',
    'pl-feed': 'הַשִּׁקּוּי מוּכָן! תְּנוּ לְמוֹקוֹ לִשְׁתּוֹת וּתְגַלּוּ לְמָה הוּא הוֹפֵךְ!',
    'ww-find-3-owl': 'מִצְאוּ שְׁלוֹשָׁה יַנְשׁוּפִים!',
    'ww-find-4-owl': 'מִצְאוּ אַרְבָּעָה יַנְשׁוּפִים!',
    'ww-find-5-owl': 'מִצְאוּ חֲמִשָּׁה יַנְשׁוּפִים!',
    'ww-find-3-hedgehog': 'מִצְאוּ שְׁלוֹשָׁה קִפּוֹדִים!',
    'ww-find-4-hedgehog': 'מִצְאוּ אַרְבָּעָה קִפּוֹדִים!',
    'ww-find-5-hedgehog': 'מִצְאוּ חֲמִשָּׁה קִפּוֹדִים!',
    'ww-find-3-bunny': 'מִצְאוּ שְׁלוֹשָׁה אַרְנָבִים!',
    'ww-find-4-bunny': 'מִצְאוּ אַרְבָּעָה אַרְנָבִים!',
    'ww-find-5-bunny': 'מִצְאוּ חֲמִשָּׁה אַרְנָבִים!',
    'ww-find-4-frog': 'מִצְאוּ אַרְבַּע צְפַרְדְּעִים!',
    'ww-find-5-frog': 'מִצְאוּ חָמֵשׁ צְפַרְדְּעִים!',
    'ww-find-4-squirrel': 'מִצְאוּ אַרְבָּעָה סְנָאִים!',
    'ww-find-5-squirrel': 'מִצְאוּ חֲמִשָּׁה סְנָאִים!',
    'ww-find-4-dormouse': 'מִצְאוּ אַרְבָּעָה עַכְבְּרוֹנִים!',
    'ww-find-5-dormouse': 'מִצְאוּ חֲמִשָּׁה עַכְבְּרוֹנִים!',
    'ww-other-friend': 'הֵיי, זֶה חָבֵר אַחֵר! נַמְשִׁיךְ לְחַפֵּשׂ',
    'sc-size-s': 'הַדֻּבּוֹן צָרִיךְ אֶת הָאֶבֶן הַקְּטַנָּה!',
    'sc-size-m': 'הַדֻּבּוֹן צָרִיךְ אֶת הָאֶבֶן הַבֵּינוֹנִית!',
    'sc-size-l': 'הַדֻּבּוֹן צָרִיךְ אֶת הָאֶבֶן הַגְּדוֹלָה!',
    'sc-size-xl': 'הַדֻּבּוֹן צָרִיךְ אֶת הָאֶבֶן הָעֲנָקִית!',
    'sc-count-1': 'מִצְאוּ אֶת הָאֶבֶן עִם נְקֻדָּה אַחַת!',
    'sc-count-2': 'מִצְאוּ אֶת הָאֶבֶן עִם שְׁתֵּי נְקֻדּוֹת!',
    'sc-count-3': 'מִצְאוּ אֶת הָאֶבֶן עִם שָׁלוֹשׁ נְקֻדּוֹת!',
    'sc-count-4': 'מִצְאוּ אֶת הָאֶבֶן עִם אַרְבַּע נְקֻדּוֹת!',
    'sc-shape-circle': 'מִצְאוּ אֶת הָעִגּוּל!',
    'sc-shape-square': 'מִצְאוּ אֶת הָרִבּוּעַ!',
    'sc-shape-triangle': 'מִצְאוּ אֶת הַמְּשֻׁלָּשׁ!',
    'sc-shape-star': 'מִצְאוּ אֶת הַכּוֹכָב!',
    'sc-oops': 'כִּמְעַט! נְנַסֶּה אֶבֶן אַחֶרֶת',
    'sc-yay': 'כָּל הַכָּבוֹד! הַדֻּבּוֹן הִגִּיעַ הַבַּיְתָה!',
    'smv-mirror-greenhouse': 'כַּוְּנוּ אֶת הַמַּרְאָה כְּדֵי לְהָאִיר אֶת הַחֲמָמָה!',
    'smv-mirror-mill': 'כַּוְּנוּ אֶת הַמַּרְאָה אֶל טַחֲנַת הַמַּיִם!',
    'smv-crystal-greenhouse': 'סוֹבְבוּ אֶת הַגָּבִישׁ כְּדֵי לִשְׁלֹחַ אֶת הָאוֹר אֶל הַחֲמָמָה!',
    'smv-crystal-mill': 'סוֹבְבוּ אֶת הַגָּבִישׁ כְּדֵי לִשְׁלֹחַ אֶת הָאוֹר אֶל טַחֲנַת הַמַּיִם!',
    'smv-split-both': 'סוֹבְבוּ אֶת הַגָּבִישׁ כְּדֵי לְהָאִיר גַּם אֶת הַחֲמָמָה וְגַם אֶת טַחֲנַת הַמַּיִם!',
    'smv-whole-valley': 'כַּוְּנוּ אֶת הַמַּרְאָה וְאֶת הַגָּבִישׁ כְּדֵי לְהָאִיר אֶת כָּל הָעֵמֶק!',
    'smv-yay': 'כָּל הַכָּבוֹד! הָעֵמֶק כֻּלּוֹ זוֹהֵר!',
    'pl-pour-3': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל שָׁלוֹשׁ!',
    'pl-pour-4': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל אַרְבַּע!',
    'pl-pour-5': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל חָמֵשׁ!',
    'pl-pour-6': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל שֵׁשׁ!',
    'pl-pour-7': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל שֶׁבַע!',
    'pl-pour-8': 'מְמַלְּאִים שִׁקּוּי עַד הַקַּו שֶׁל שְׁמוֹנֶה!',
    'pl-cut-2': 'חוֹתְכִים אֶת הַפְּרִי לִשְׁתֵּי חֲתִיכוֹת!',
    'pl-cut-4': 'חוֹתְכִים אֶת הַפְּרִי לְאַרְבַּע חֲתִיכוֹת!',
    'pl-cut-6': 'חוֹתְכִים פֵּרוֹת לְשֵׁשׁ חֲתִיכוֹת!',
    'pl-cut-8': 'חוֹתְכִים פֵּרוֹת לִשְׁמוֹנֶה חֲתִיכוֹת!',
    'pl-exact-3': 'הַגִּיעוּ בְּדִיּוּק עַד הַקַּו שֶׁל שָׁלוֹשׁ!',
    'pl-exact-4': 'הַגִּיעוּ בְּדִיּוּק עַד הַקַּו שֶׁל אַרְבַּע!',
    'pl-exact-5': 'הַגִּיעוּ בְּדִיּוּק עַד הַקַּו שֶׁל חָמֵשׁ!',
    'pl-exact-6': 'הַגִּיעוּ בְּדִיּוּק עַד הַקַּו שֶׁל שֵׁשׁ!',
    'pl-exact-7': 'הַגִּיעוּ בְּדִיּוּק עַד הַקַּו שֶׁל שֶׁבַע!',
    'pl-too-much': 'אוֹפְּס, קְצָת יוֹתֵר מִדַּי! נְנַסֶּה שׁוּב',
    'pl-yay': 'וָאוּ! תִּרְאוּ לְמָה מוֹקוֹ הָפַךְ!',
    'sf-build-3': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ שָׁלוֹשׁ!',
    'sf-build-4': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ אַרְבַּע!',
    'sf-build-5': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ חָמֵשׁ!',
    'sf-build-6': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ שֵׁשׁ!',
    'sf-build-7': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ שֶׁבַע!',
    'sf-build-8': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ שְׁמוֹנֶה!',
    'sf-build-9': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ תֵּשַׁע!',
    'sf-build-10': 'בְּנוּ גֶּשֶׁר בְּאֹרֶךְ עֶשֶׂר!',
    'sf-split-3': 'חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שָׁלוֹשׁ!',
    'sf-split-4': 'חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ אַרְבַּע!',
    'sf-split-5': 'חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ חָמֵשׁ!',
    'sf-split-6': 'חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שֵׁשׁ!',
    'sf-split-7': 'חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שֶׁבַע!',
    'sf-try-again': 'כִּמְעַט! בּוֹאוּ נְנַסֶּה אֹרֶךְ אַחֵר',
    'sf-yay': 'כָּל הַכָּבוֹד! הַכּוֹכָב הִגִּיעַ לְלוּמִי!',
    'cl-light-bulb': 'הַדְלִיקוּ אֶת הַנּוּרָה! חַבְּרוּ אֶת הַחוּט וְסִגְרוּ אֶת הַמַּפְסֵק.',
    'cl-blow-boat': 'הַפְעִילוּ אֶת הַמְּאַוְרֵר כְּדֵי שֶׁהַסִּירָה תָּשׁוּט!',
    'cl-lift-box': 'הַפְעִילוּ אֶת הַמַּגְנֵט כְּדֵי לְהָרִים אֶת הַקֻּפְסָה!',
    'cl-only-bulb': 'הַדְלִיקוּ רַק אֶת הַנּוּרָה!',
    'cl-only-fan': 'הַפְעִילוּ רַק אֶת הַמְּאַוְרֵר וְהַסִּירָה!',
    'cl-only-crane': 'הַפְעִילוּ רַק אֶת הַמָּנוֹף עִם הַמַּגְנֵט!',
    'cl-cells-2-bulb': 'שִׂימוּ שְׁתֵּי סוֹלְלוֹת כְּדֵי לְהַדְלִיק אֶת הַנּוּרָה חָזָק!',
    'cl-cells-3-bulb': 'שִׂימוּ שָׁלוֹשׁ סוֹלְלוֹת כְּדֵי שֶׁהַנּוּרָה תָּאִיר בְּאוֹר גָּדוֹל!',
    'cl-cells-2-fan': 'שִׂימוּ שְׁתֵּי סוֹלְלוֹת כְּדֵי שֶׁהַמְּאַוְרֵר יָשִׁיט אֶת הַסִּירָה!',
    'cl-cells-3-crane': 'הַקֻּפְסָה כְּבֵדָה! שִׂימוּ שָׁלוֹשׁ סוֹלְלוֹת כְּדֵי לְהָרִים אוֹתָהּ!',
    'cl-gap-hint': 'הֵמְּם, יֵשׁ רֶוַח בַּחוּט! בּוֹאוּ נְחַבֵּר אוֹתוֹ.',
    'cl-wrong-switch': 'הֵמְּם, זֹאת מְכוֹנָה אַחֶרֶת! נְנַסֶּה אֶת הַמַּפְסֵק הַשֵּׁנִי.',
    'cl-need-more-cells': 'כִּמְעַט! צָרִיךְ עוֹד סוֹלְלָה אַחַת.',
    'cl-yay': 'וָאוּ! זֶה עוֹבֵד! כָּל הַכָּבוֹד!',
  });
  Object.assign(en, {
    'spell-ask': 'Listen to the word and spell it',
    'train-ask': 'Put the words on the train',
    'bal-ask': 'Which number balances the scale?',
    'bal-again': 'Find the number that balances the scale',
    'sudoku-ask': 'In every row, column and box, each picture once',
    'sudoku-ask-nobox': 'In every row and column, each picture once',
    'sudoku-again': 'One of each picture in every row, column and box',
    'sudoku-again-nobox': 'One of each picture in every row and column',
    'sudoku-clash': 'That picture is already here, in the same row, column or box',
    'sudoku-clash-nobox': 'That picture is already here, in the same row or column',
    'sudoku-notyet': 'It follows the rules, but not for this square. Look for a square with only one choice',
    'sudoku-hint': 'The marked square has only one choice',
    'sudoku-hint-hidden': 'One picture can only go in the marked square',
    'nl-plus': 'plus', 'nl-minus': 'minus',
    'nl-where': 'Where does the frog land?',
    'nl-gap': 'The frog is on number', 'nl-to': 'and wants to reach number', 'nl-howmany': 'How many hops does it need?',
    'num-30': 'thirty', 'num-40': 'forty',
    'share-ask': 'Share the cookies equally between the friends',
    'share-each': 'for each friend!',
    'share-howmany': 'How many cookies did each friend get?',
    'rods-build': 'Build a tower just as tall as the star',
    'rods-fit': 'Which piece completes the tower up to the star?',
    'rods-take': 'The tower is too tall! Take blocks off until they match',
    'spots-wings': 'Put the same number of spots on the other wing',
    'spots-count': 'How many spots does the ladybug have altogether?',
    'spots-make': 'Add spots so the ladybug has exactly',
    'sf-fuse': 'Fuse energy blocks to build a bridge of length',
    'sf-slice': 'The block is too big! Slice it with the laser for a bridge of length',
    'sf-master': 'Build both bridges for Lumi the robot! You can slice and fuse the blocks',
    'sf-overhang': 'The block is too long! Tap the laser line to slice off the extra',
    'sf-ready': 'The bridge is ready! Here comes the star orb!',
    'pl-pour': 'Pour potion into the cauldron up to number',
    'pl-slice': 'Slice magic fruit on the board to add to the cauldron',
    'pl-exact': 'Reach the exact line! Use the flasks and the drain tap',
    'pl-master': 'Brew the full recipe for Moko: match both the potion level and the fruit slices',
    'pl-high': 'Too much potion! Open the drain tap to let some out',
    'pl-feed': 'The potion is ready! Give it to Moko to drink and see what happens!',
    'ww-find-3-owl': 'Find three owls!',
    'ww-find-4-owl': 'Find four owls!',
    'ww-find-5-owl': 'Find five owls!',
    'ww-find-3-hedgehog': 'Find three hedgehogs!',
    'ww-find-4-hedgehog': 'Find four hedgehogs!',
    'ww-find-5-hedgehog': 'Find five hedgehogs!',
    'ww-find-3-bunny': 'Find three bunnies!',
    'ww-find-4-bunny': 'Find four bunnies!',
    'ww-find-5-bunny': 'Find five bunnies!',
    'ww-find-4-frog': 'Find four frogs!',
    'ww-find-5-frog': 'Find five frogs!',
    'ww-find-4-squirrel': 'Find four squirrels!',
    'ww-find-5-squirrel': 'Find five squirrels!',
    'ww-find-4-dormouse': 'Find four little mice!',
    'ww-find-5-dormouse': 'Find five little mice!',
    'ww-other-friend': 'Hi there, other friend! Let us keep looking',
    'sc-size-s': 'Little Bear needs the small stone!',
    'sc-size-m': 'Little Bear needs the medium stone!',
    'sc-size-l': 'Little Bear needs the big stone!',
    'sc-size-xl': 'Little Bear needs the giant stone!',
    'sc-count-1': 'Find the stone with one dot!',
    'sc-count-2': 'Find the stone with two dots!',
    'sc-count-3': 'Find the stone with three dots!',
    'sc-count-4': 'Find the stone with four dots!',
    'sc-shape-circle': 'Find the circle!',
    'sc-shape-square': 'Find the square!',
    'sc-shape-triangle': 'Find the triangle!',
    'sc-shape-star': 'Find the star!',
    'sc-oops': 'Almost! Let us try another stone',
    'sc-yay': 'Yay! Little Bear made it home!',
    'smv-mirror-greenhouse': 'Turn the mirror to shine light on the greenhouse!',
    'smv-mirror-mill': 'Turn the mirror toward the watermill!',
    'smv-crystal-greenhouse': 'Turn the crystal to send the light to the greenhouse!',
    'smv-crystal-mill': 'Turn the crystal to send the light to the watermill!',
    'smv-split-both': 'Turn the crystal so both the greenhouse and the watermill light up!',
    'smv-whole-valley': 'Turn the mirror and the crystal to light up the whole valley!',
    'smv-yay': 'Well done! The whole valley is glowing!',
    'pl-pour-3': 'Fill up to three!',
    'pl-pour-4': 'Fill up to four!',
    'pl-pour-5': 'Fill up to five!',
    'pl-pour-6': 'Fill up to six!',
    'pl-pour-7': 'Fill up to seven!',
    'pl-pour-8': 'Fill up to eight!',
    'pl-cut-2': 'Cut the fruit into two pieces!',
    'pl-cut-4': 'Cut the fruit into four pieces!',
    'pl-cut-6': 'Cut fruit to make six pieces!',
    'pl-cut-8': 'Cut fruit to make eight pieces!',
    'pl-exact-3': 'Bring the potion right to three!',
    'pl-exact-4': 'Bring the potion right to four!',
    'pl-exact-5': 'Bring the potion right to five!',
    'pl-exact-6': 'Bring the potion right to six!',
    'pl-exact-7': 'Bring the potion right to seven!',
    'pl-too-much': 'Hmm, a little too much! Let us try again',
    'pl-yay': 'Wow! Look what Moko turned into!',
    'sf-build-3': 'Build a bridge 3 long!',
    'sf-build-4': 'Build a bridge 4 long!',
    'sf-build-5': 'Build a bridge 5 long!',
    'sf-build-6': 'Build a bridge 6 long!',
    'sf-build-7': 'Build a bridge 7 long!',
    'sf-build-8': 'Build a bridge 8 long!',
    'sf-build-9': 'Build a bridge 9 long!',
    'sf-build-10': 'Make the bridge 10 long!',
    'sf-split-3': 'Split the block to build a bridge 3 long!',
    'sf-split-4': 'Split the block to build a bridge 4 long!',
    'sf-split-5': 'Split the block to build a bridge 5 long!',
    'sf-split-6': 'Split the block to build a bridge 6 long!',
    'sf-split-7': 'Split the block to build a bridge 7 long!',
    'sf-try-again': 'Almost! Let us try another length',
    'sf-yay': 'Yay! The star rolled all the way to Lumi!',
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
    'cl-gap-hint': 'Hmm, there is a gap in the wire! Let us join it.',
    'cl-wrong-switch': 'Hmm, that turned on another machine! Let us try another switch.',
    'cl-need-more-cells': 'Almost! We need another battery.',
    'cl-yay': 'Wow! It works! Well done!',
  });
  he['num-30'] = 'שְׁלוֹשִׁים'; he['num-40'] = 'אַרְבָּעִים';
  [[2, 3, 4, 5], [3, 3, 4, 5], [4, 3, 4, 5], [5, 3, 4], [10, 3, 4]].forEach(([sz, ...ks]) => ks.forEach((k) => {
    he[`nl-skip-${sz}-${k}`] = `קוֹפְצִים קְפִיצוֹת שֶׁל ${HE_NUM[sz]}, ${HE_NUM[k]} פְּעָמִים. אֵיפֹה נוֹחֲתִים?`;
    en[`nl-skip-${sz}-${k}`] = `Hop by ${EN_NUM[sz]}, ${EN_NUM[k]} times. Where do you land?`;
  }));
  const PRO_WORDS = ["cat", "dog", "sun", "hat", "bus", "pig", "bee", "fox", "key", "egg", "frog", "fish", "milk", "tree", "bird", "cake", "star", "duck", "ship", "bear", "apple", "horse", "house", "plane", "bread", "snake", "mouse", "tiger", "lemon", "sheep"];
  const PRO_SENTENCES = [
    "The cat sleeps",
    "I like milk",
    "The dog runs",
    "I see a bird",
    "A fish can swim",
    "The sun is hot",
    "We eat bread",
    "The frog can jump high",
    "I have a red ball",
    "The bird is in the tree",
    "My mom has a car",
    "The cake is very big",
    "The horse eats an apple",
    "We go to the park",
    "The little cat is on the bed",
    "I can see a big yellow star",
    "The duck swims in the blue water",
    "We eat cheese and bread for lunch",
    "My dog likes to run in the park",
    "The bear sleeps in a little house"
  ];
  PRO_WORDS.forEach((w) => { en[`word-${w}`] = w; });
  PRO_SENTENCES.forEach((sentence) => {
    const slug = (x) => x.toLowerCase().replace(/[^a-z]/g, '');
    en[`sent-${slug(sentence)}`] = `${sentence}.`;
    sentence.split(' ').forEach((w) => { en[`sw-${slug(w)}`] = w === 'I' ? 'I' : w.toLowerCase(); });
  });

  const COLOURS = { pink: 'pink', purple: 'purple', blue: 'blue', yellow: 'yellow', green: 'green', red: 'red', orange: 'orange' };
  Object.keys(COLOURS).forEach((c) => {
    en[`color-${c}`] = c[0].toUpperCase() + c.slice(1);
    if (c === 'orange') return;
    en[`dress-${c}`] = `The princess wants a ${c} dress`;
    en[`gem-${c}`] = `Now a crown with a ${c} jewel`;
    en[`shoes-${c}`] = `And ${c} shoes`;
  });
  for (let n = 2; n <= 10; n += 1) en[`candles-${n}`] = `Put ${EN_NUM[n]} candles on the cake`;

  const heLetterKey = {};
  Object.entries(HE_LETTERS).forEach(([ch, [key, name]]) => { heLetterKey[ch] = `letter-${key}`; he[`letter-${key}`] = name; });
  const enLetterKey = {};
  Object.entries(EN_LETTERS).forEach(([ch, name]) => {
    enLetterKey[ch] = `letter-${ch.toLowerCase()}`;
    enLetterKey[ch.toLowerCase()] = `letter-${ch.toLowerCase()}`;
    en[`letter-${ch.toLowerCase()}`] = name;
  });
  HE_NUM.forEach((w, n) => { he[`num-${n}`] = w; });
  EN_NUM.forEach((w, n) => { en[`num-${n}`] = w; });

  /* The key for a letter: Hebrew letters are said in Hebrew and Latin ones in
     English, whatever language the page is in — the letter decides. */
  function letter(ch) {
    if (heLetterKey[ch]) return { key: heLetterKey[ch], lang: 'he' };
    if (enLetterKey[ch]) return { key: enLetterKey[ch], lang: 'en' };
    return null;
  }

  const lines = { he, en, letter, num: (n) => `num-${n}` };
  if (typeof window !== 'undefined') window.EDVoiceLines = lines;
  if (typeof module !== 'undefined') module.exports = lines;
})();
