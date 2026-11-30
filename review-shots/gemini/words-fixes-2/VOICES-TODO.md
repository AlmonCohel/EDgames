# Voice Lines Needing New or Updated Recordings

Every voice line (file id + exact new text) whose text changed in `bf979bd` (`gemini/words-fixes`) or in this branch (`gemini/words-fixes-2`), plus voice-only nikud/gender fixes from `review-shots/words-check/REPORT.md`.

Entries marked **(new)** require adding the key to `assets/voice-lines.js`, generating the MP3, and wiring the new key in the game file. All other entries replace existing files in `assets/voice/<lang>/<key>.mp3` and their text in `assets/voice-lines.js`.

---

## From `bf979bd` (`gemini/words-fixes`)

### `birthday-candles`
- `he/candles-blow`: `יוֹם הֻלֶּדֶת שָׂמֵחַ! עַכְשָׁו מְכַבִּים אֶת הַנֵּרוֹת. לוֹחֲצִים עַל כָּל נֵר`
- `en/candles-blow`: `Happy birthday! Now blow out the candles. Tap each candle`
- `he/candles-more-1` *(new, for `want === 1`)*: `צָרִיךְ לָשִׂים נֵר!`
- `en/candles-more-1` *(new, for `want === 1`)*: `Put a candle on the cake!`
- `he/candles-blow-1` *(new, for `want === 1`)*: `יוֹם הֻלֶּדֶת שָׂמֵחַ! עַכְשָׁו מְכַבִּים אֶת הַנֵּר. לוֹחֲצִים עַל הַנֵּר`
- `en/candles-blow-1` *(new, for `want === 1`)*: `Happy birthday! Now blow out the candle. Tap the candle`

### `cookie-share`
- `he/share-howmany`: `כַּמָּה עוּגִיּוֹת קִבֵּל כָּל חָבֵר?`

### `mini-sudoku`
- `he/sudoku-ask`: `בְּכָל שׁוּרָה, עַמּוּדָה וְתֵיבָה, כָּל תְּמוּנָה פַּעַם אַחַת`
- `he/sudoku-again`: `כָּל תְּמוּנָה פַּעַם אַחַת בְּכָל שׁוּרָה, עַמּוּדָה וְתֵיבָה`
- `he/sudoku-notyet`: `זֶה מַתְאִים לַחֻקִּים, אֲבָל לֹא לַמָּקוֹם הַזֶּה. חַפְּשׂוּ מִשְׁבֶּצֶת עִם אֶפְשָׁרוּת אַחַת`
- `he/sudoku-ask-nobox` *(new, for 3×3 set)*: `בְּכָל שׁוּרָה וְעַמּוּדָה, כָּל תְּמוּנָה פַּעַם אַחַת`
- `en/sudoku-ask-nobox` *(new, for 3×3 set)*: `In every row and column, each picture once`
- `he/sudoku-again-nobox` *(new, for 3×3 set)*: `כָּל תְּמוּנָה פַּעַם אַחַת בְּכָל שׁוּרָה וְעַמּוּדָה`
- `en/sudoku-again-nobox` *(new, for 3×3 set)*: `One of each picture in every row and column`
- `he/sudoku-clash-nobox` *(new, for 3×3 set)*: `הַתְּמוּנָה הַזֹּאת כְּבָר נִמְצֵאת כָּאן, בְּאוֹתָהּ שׁוּרָה אוֹ עַמּוּדָה`
- `en/sudoku-clash-nobox` *(new, for 3×3 set)*: `That picture is already here, in the same row or column`
- `he/sudoku-hint-hidden` *(new, for hidden-single hint)*: `תְּמוּנָה אַחַת מַתְאִימָה רַק לַמִּשְׁבֶּצֶת הַמְסֻמֶּנֶת`
- `en/sudoku-hint-hidden` *(new, for hidden-single hint)*: `One picture can only go in the marked square`

### `potion-lab`
- `he/pl-cut-6`: `חוֹתְכִים פֵּרוֹת לְשֵׁשׁ חֲתִיכוֹת!`
- `he/pl-cut-8`: `חוֹתְכִים פֵּרוֹת לִשְׁמוֹנֶה חֲתִיכוֹת!`
- `he/pl-too-much`: `אוֹפְּס, קְצָת יוֹתֵר מִדַּי! נְנַסֶּה שׁוּב`
- `en/pl-feed`: `The potion is ready! Give it to Moko to drink and see what happens!`

### `spell-it`
- `he/spell-ask`: `שׁוֹמְעִים אֶת הַמִּלָּה וְכוֹתְבִים אוֹתָהּ אוֹת אַחֲרֵי אוֹת`

### `star-factory`
- `he/sf-build-10`: `בְּנוּ גֶּשֶׁר בְּאֹרֶךְ עֶשֶׂר!`
- `he/sf-split-3`: `חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שָׁלוֹשׁ!`
- `he/sf-split-4`: `חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ אַרְבַּע!`
- `he/sf-split-5`: `חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ חָמֵשׁ!`
- `he/sf-split-6`: `חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שֵׁשׁ!`
- `he/sf-split-7`: `חִתְכוּ אֶת הַקֻּבִּיָּה כְּדֵי לִבְנוֹת גֶּשֶׁר בְּאֹרֶךְ שֶׁבַע!`

### `sun-mirror-valley`
- `he/smv-split-both`: `סוֹבְבוּ אֶת הַגָּבִישׁ כְּדֵי לְהָאִיר גַּם אֶת הַחֲמָמָה וְגַם אֶת טַחֲנַת הַמַּיִם!`
- `en/smv-split-both`: `Turn the crystal so both the greenhouse and the watermill light up!`
- `he/smv-yay`: `כָּל הַכָּבוֹד! הָעֵמֶק כֻּלּוֹ זוֹהֵר!`

---

## From `gemini/words-fixes-2` (this branch & voice-only REPORT items)

### `abc-caterpillar`
- `he/cat-ask-first` *(new, for 2-gap rounds)*: `אֵיזוֹ אוֹת חֲסֵרָה קֹדֶם בַּזַּחַל?`
- `en/cat-ask-first` *(new, for 2-gap rounds)*: `Which missing letter comes first?`

### `alefbet-dots`
- `he/dots-wow-f` *(new, for feminine `pic-boat` = `סִירָה`; or replace `he/dots-wow` with gender-neutral `וָאוּ! תִּרְאוּ —`)*: `וָאוּ! יָצְאָה`

### `balance-scale`
- `he/bal-again`: `מִצְאוּ אֶת הַמִּסְפָּר שֶׁיְּאַזֵּן אֶת הַמֹּאזְנַיִם`

### `odd-one-out`
- `en/odd-ask`: `Which one does not belong?`

### `pizza-shop`
- `he/pizza-extra` *(new, for unordered toppings)*: `לֹא הִזְמִינוּ אֶת הַתּוֹסֶפֶת הַזֹּאת. לוֹחֲצִים עָלֶיהָ כְּדֵי לְהוֹרִיד אוֹתָהּ`
- `en/pizza-extra` *(new, for unordered toppings)*: `That topping is not on this order. Tap it to take it off`

### `stream-crossing`
- `he/sc-count-1`: `מִצְאוּ אֶת הָאֶבֶן עִם נְקֻדָּה אַחַת!`
- `he/sc-count-2`: `מִצְאוּ אֶת הָאֶבֶן עִם שְׁתֵּי נְקֻדּוֹת!`
- `he/sc-count-3`: `מִצְאוּ אֶת הָאֶבֶן עִם שָׁלוֹשׁ נְקֻדּוֹת!`
- `he/sc-count-4`: `מִצְאוּ אֶת הָאֶבֶן עִם אַרְבַּע נְקֻדּוֹת!`
