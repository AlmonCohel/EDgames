/* The catalog is the single source of truth for the grid and the game page, and
   nothing on either screen checks it. One entry with a subject that is not in
   SUBJECTS, or a `ready` game with no module beside it, breaks a screen rather
   than one tile: app.js reads `subjectById(game.subject).label` while filtering,
   and the game page would show its "did not load" note.

     node --test test/

   Reads source only — no browser, no network, no data. */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { load, read, repoRoot } from './browser.mjs';

const cat = load(['assets/catalog.js', 'assets/tiers.js'], {
  expose: ['GAMES', 'SUBJECTS', 'AGE_GROUPS', 'TIERS', 'PLAN_IDS', 'subjectById', 'gameById', 'subjectHasReady', 'tierById', 'tierRank', 'gameTier'],
});
const { GAMES, SUBJECTS, AGE_GROUPS } = cat;

const scenes = load(['assets/scenes.js'], { expose: ['EDScenes'] }).EDScenes;
const covers = load(['assets/covers.js'], { expose: ['EDCovers'] }).EDCovers;

const moduleFiles = readdirSync(join(repoRoot, 'games')).filter((f) => f.endsWith('.js'));

/* The arrays come out of the vm's own realm, where an Array is not this realm's
   Array and deepEqual([]) refuses them. Joining what went wrong into one line
   also puts the actual ids in the failure, which an empty-array diff does not. */
const nothingWrong = (list, why) => assert.equal(Array.from(list).join(' | '), '', why);

test('every game id is unique', () => {
  const seen = new Set();
  const twice = GAMES.map((g) => g.id).filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
  nothingWrong(twice, 'the same id twice would make gameById pick one of them');
});

test('every game names a subject that exists', () => {
  const ids = SUBJECTS.map((s) => s.id);
  const strays = GAMES.filter((g) => !ids.includes(g.subject)).map((g) => `${g.id} -> ${g.subject}`);
  nothingWrong(strays, 'app.js reads subjectById(game.subject).label while filtering, so a stray subject throws');
});

test('every game has an age range inside the catalog span', () => {
  const wrong = GAMES
    .filter((g) => !(Number.isInteger(g.ageMin) && Number.isInteger(g.ageMax) && g.ageMin <= g.ageMax && g.ageMin >= 3 && g.ageMax <= 8))
    .map((g) => `${g.id} ${g.ageMin}-${g.ageMax}`);
  nothingWrong(wrong);
});

test('every game is written in both languages', () => {
  const gaps = [];
  GAMES.forEach((g) => {
    ['title', 'blurb'].forEach((field) => {
      ['he', 'en'].forEach((lang) => {
        if (!g[field] || typeof g[field][lang] !== 'string' || !g[field][lang].trim()) gaps.push(`${g.id}.${field}.${lang}`);
      });
    });
    if (typeof g.emoji !== 'string' || !g.emoji.trim()) gaps.push(`${g.id}.emoji`);
  });
  nothingWrong(gaps);
});

test('every subject and age group is written in both languages', () => {
  const gaps = [];
  [...SUBJECTS, ...AGE_GROUPS].forEach((entry) => {
    ['he', 'en'].forEach((lang) => {
      if (!entry.label || !entry.label[lang]) gaps.push(`${entry.id}.${lang}`);
    });
  });
  nothingWrong(gaps);
});

test('every game belongs to a plan that exists', () => {
  const allowed = ['guest', ...cat.PLAN_IDS];
  const strays = GAMES.filter((g) => !allowed.includes(cat.gameTier(g))).map((g) => `${g.id} -> ${g.tier}`);
  nothingWrong(strays, 'an unknown tier ranks as guest and the game unlocks for everyone');
});

test('every game is ready or soon', () => {
  const strays = GAMES.filter((g) => !['ready', 'soon'].includes(g.status)).map((g) => `${g.id} -> ${g.status}`);
  nothingWrong(strays);
});

test('every ready game has its module file', () => {
  const missing = GAMES.filter((g) => g.status === 'ready' && !existsSync(join(repoRoot, 'games', `${g.id}.js`))).map((g) => g.id);
  nothingWrong(missing, 'the game page would load the file, fail, and show its "did not load" note');
});

test('every module registers itself under its own file name', () => {
  const wrong = [];
  moduleFiles.forEach((file) => {
    const id = file.replace(/\.js$/, '');
    const registered = [...read(`games/${file}`).matchAll(/EDGames\.register\(\s*'([^']+)'/g)].map((m) => m[1]);
    if (!registered.includes(id)) wrong.push(`${file} registers ${registered.join(', ') || 'nothing'}`);
  });
  nothingWrong(wrong, 'the host looks the module up by the catalog id, so a mismatch shows "loaded but did not register"');
});

test('every module file has a catalog entry', () => {
  const ids = GAMES.map((g) => g.id);
  const orphans = moduleFiles.map((f) => f.replace(/\.js$/, '')).filter((id) => !ids.includes(id));
  nothingWrong(orphans, 'a module with no entry can never be opened');
});

test('every game has a picture, and no artwork is left behind by a rename', () => {
  const blank = GAMES.filter((g) => !covers.has(g.id) && !scenes.has(g.id) && !SUBJECTS.some((s) => s.id === g.subject)).map((g) => g.id);
  nothingWrong(blank, 'the subject mark is the fallback, so only a stray subject can leave an empty square');

  const ids = GAMES.map((g) => g.id);
  const stale = [...read('assets/covers.js').matchAll(/^\s{4}'([a-z0-9-]+)':/gm)].map((m) => m[1]).filter((id) => !ids.includes(id));
  nothingWrong(stale, 'covers.js art for an id the catalog dropped is dead weight, and a bare gameById on it throws');
});

test('every age chip narrows the grid', () => {
  const counts = AGE_GROUPS.map((group) => {
    const lo = group.matchMin ?? group.min;
    const hi = group.matchMax ?? group.max;
    const n = GAMES.filter((g) => g.status === 'ready' && g.ageMin <= hi && g.ageMax >= lo).length;
    return { id: group.id, n };
  });
  counts.forEach(({ id, n }) => {
    assert.ok(n > 0, `the ${id} chip would empty the grid`);
    assert.ok(n < GAMES.filter((g) => g.status === 'ready').length, `the ${id} chip matches every game, so pressing it does nothing`);
  });
});

test('the catalog helpers answer for what is there and for what is not', () => {
  assert.equal(cat.gameById(GAMES[0].id).id, GAMES[0].id);
  assert.equal(cat.gameById('no-such-game'), undefined);
  assert.equal(cat.gameById(undefined), undefined);
  assert.equal(cat.subjectById(SUBJECTS[0].id).id, SUBJECTS[0].id);
  assert.equal(cat.subjectById('no-such-subject'), undefined);
  assert.equal(cat.subjectHasReady(GAMES[0].subject), true);
  assert.equal(cat.subjectHasReady('no-such-subject'), false);
});
