import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { createRequire } from 'node:module';

const garden = readFileSync(new URL('../games/word-garden.js', import.meta.url), 'utf8');
const voices = createRequire(import.meta.url)('../assets/voice-lines.js');
const { GARDEN_ITEMS, RHYMES_HE } = runInNewContext(
  garden.slice(garden.indexOf('const ART'), garden.indexOf('const TEXT')) +
  '({ GARDEN_ITEMS, RHYMES_HE })');

test('Hebrew ev rhyme matches the spoken ending of כלב', () => {
  const pair = RHYMES_HE.find(p => p.anchor === 'dog');
  const ending = id => voices.he[GARDEN_ITEMS[id].voice].slice(-2);
  assert.equal(ending(pair.target), ending(pair.anchor));
});

// Substitute one content row in a child process, leaving all real assets intact.
function audit(before, after, game = 'word-garden') {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
    import fs from 'node:fs';
    import { syncBuiltinESMExports } from 'node:module';
    const read = fs.readFileSync;
    fs.readFileSync = (file, ...args) => {
      const value = read(file, ...args);
      return String(file).endsWith('/games/' + ${JSON.stringify(game)} + '.js')
        ? value.replace(${JSON.stringify(before)}, ${JSON.stringify(after)}) : value;
    };
    syncBuiltinESMExports();
    await import('./scripts/check-game-media.mjs');
  `], { cwd: new URL('../', import.meta.url), encoding: 'utf8' });
  assert.equal(result.stderr, '');
  return result;
}

test('audit catches a shared Word Garden picture', () => {
  const result = audit('img: ART.grownBall,', 'img: ART.grownApple,');
  assert.equal(result.status, 1);
  assert.match(result.stdout, /grown-apple.png: en\/apple, en\/ball/);
});

test('audit catches a missing Word Garden recording key', () => {
  const result = audit("'wg-w-ball'", "'wg-w-absent'");
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Missing or empty file: assets\/voice\/he\/wg-w-absent.mp3/);
});

test('ABC Caterpillar offers two wrong leaves even at the alphabet edges', () => {
  const source = readFileSync(new URL('../games/abc-caterpillar.js', import.meta.url), 'utf8');
  const { ABC, SETS } = runInNewContext(source.slice(source.indexOf('const ABC'), source.indexOf('const TEXT')) + '({ ABC, SETS })');
  const choices = runInNewContext(`(run, gapAt, filled) => {
    ${source.slice(source.indexOf('const want ='), source.indexOf('wrap.innerHTML ='))}
    return [want(), ...decoys()];
  }`, { ABC, EDKit: { shuffle: list => [...list] } });
  for (const set of SETS) {
    for (let start = set.from; start <= set.to - set.len; start++) {
      const run = ABC.slice(start, start + set.len);
      for (let i = 1; i < run.length; i++) {
        const layouts = set.gaps === 1 ? [[i]] : run.slice(i + 1).map((_, j) => [i, i + j + 1]);
        for (const gaps of layouts) gaps.forEach((gap, filled) => {
          const options = choices(run, gaps, filled);
          assert.equal(new Set(options).size, 3, run.join('') + ' missing ' + run[gap]);
          assert.ok(options.every(letter => ABC.includes(letter)));
          assert.ok(options.every(letter => !run.some((ch, k) => ch === letter && !gaps.slice(filled).includes(k))));
        });
      }
    }
  }
});

test('unreadable candle sets leave the rest of the media report intact', () => {
  const result = audit('const SETS', 'const OTHER', 'birthday-candles');
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Could not audit source: Cannot find SETS in birthday-candles/);
  assert.match(result.stdout, /word-garden\s+60\s+0\s+0/);
});
