/* All 57 game modules, loaded and inspected without a browser.

   Six of the games have a check script of their own (scripts/check-*.mjs) that
   drives them in Chromium. Nothing looked at the other fifty-one, and nothing
   at all looked at the part of a game that is pure data: what it registers,
   what its steps are called, and which spoken lines it asks for. Those are the
   faults that show up as an empty step chip or a silent instruction, which is
   exactly what a child who cannot read yet has no way around.

     node --test test/

   A game's top level only declares its rounds and registers itself, so the
   site's furniture (EDKit, EDSound, EDVoice) is stood in for by stubs that
   answer and do nothing. No sound is made, no file is fetched, no network. */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, loadGame, read } from './browser.mjs';

const { GAMES } = load(['assets/catalog.js'], { expose: ['GAMES'] });
const ids = GAMES.map((g) => g.id);
const lines = load(['assets/voice-lines.js'], { expose: ['EDVoiceLines'] }).EDVoiceLines;

const nothingWrong = (list, why) => assert.equal(Array.from(list).join('\n  '), '', why);

/* Loaded once: fifty-seven vm contexts is the slow part of this file. */
const modules = new Map(ids.map((id) => [id, loadGame(id).module]));

test('every game registers a module with a mount', () => {
  const bad = ids.filter((id) => !modules.get(id) || typeof modules.get(id).mount !== 'function');
  nothingWrong(bad, 'the game page shows its "loaded but did not register" note');
});

test('every step has a url-safe id of its own', () => {
  const bad = [];
  ids.forEach((id) => {
    const sets = modules.get(id).sets;
    if (!sets) return;
    assert.ok(Array.isArray(sets), `${id}: sets is not a list`);
    const seen = new Set();
    sets.forEach((set, i) => {
      if (!set.id) bad.push(`${id}: step ${i} has no id`);
      else if (seen.has(set.id)) bad.push(`${id}: two steps share the id ${set.id}`);
      else if (!/^[a-z0-9-]+$/.test(set.id)) bad.push(`${id}: step id "${set.id}" is not url-safe`);
      seen.add(set.id);
    });
  });
  nothingWrong(bad, 'the step lives in ?set=, and the host picks the first match for it');
});

test('every step is named in both languages, with a picture', () => {
  const bad = [];
  ids.forEach((id) => {
    (modules.get(id).sets || []).forEach((set, i) => {
      const where = `${id}: step ${set.id || i}`;
      if (!set.emoji) bad.push(`${where} has no emoji`);
      ['he', 'en'].forEach((lang) => {
        if (!set.label || !String(set.label[lang] || '').trim()) bad.push(`${where} has no ${lang} label`);
      });
    });
  });
  nothingWrong(bad, 'an unnamed step is a blank chip above the stage');
});

/* A spoken line with no text has nothing to fall back on: the recording may not
   be made yet (voices come last on purpose), and then voice.js reads the text
   with the browser's own speech. No text means silence. */
test('every spoken line a game asks for has words in both languages', () => {
  /* Said only in the language it belongs to — checked at the call site. */
  const ONE_LANGUAGE = {
    'dots-wow-f': 'he',          // Hebrew feminine agreement, used under lang === 'he'
    'trace-ask-small': 'en',     // lower-case letters exist in English only
    'dots-ask-en': 'en',
  };
  const bad = [];
  ids.forEach((id) => {
    const source = read(`games/${id}.js`);
    const keys = new Set();
    /* Every say()/voice()/warm() call, and the plain keys inside it. A key
       built from a template (`pic-${name}`) is not one a reader can resolve,
       so those are left to the game's own check script. */
    for (const call of source.matchAll(/(?:EDVoice\.(?:say|warm)|EDKit\.voice)\(([^)]*)\)/gs)) {
      for (const quoted of call[1].matchAll(/'([a-z][a-z0-9-]{2,})'/g)) keys.add(quoted[1]);
    }
    keys.delete('he');
    keys.delete('en');
    keys.forEach((key) => {
      const only = ONE_LANGUAGE[key];
      ['he', 'en'].forEach((lang) => {
        if (only && only !== lang) return;
        /* Not a voice key at all (a css class, a game's own word) — the loose
           read of a call site catches a few, and a key no table knows in
           either language is one of those rather than a missing line. */
        if (!lines.he[key] && !lines.en[key]) return;
        if (!lines[lang][key]) bad.push(`${id}: says "${key}" but there are no ${lang} words for it`);
      });
    });
  });
  nothingWrong(bad, 'with no recording and no words, the instruction is silent');
});

test('no game module reaches past the site into the page it is mounted in', () => {
  const bad = [];
  ids.forEach((id) => {
    const source = read(`games/${id}.js`);
    /* The host owns the frame: a game that writes the title, the chips or the
       back button fights it, and the console shell around it. */
    for (const m of source.matchAll(/getElementById\('(game-[a-z-]+|back|sound-toggle|lang-toggle|set-chips|game-sets)'\)/g)) {
      bad.push(`${id}: touches #${m[1]}, which belongs to the host`);
    }
  });
  nothingWrong(bad, 'the host dresses the page; a game only gets the stage');
});
