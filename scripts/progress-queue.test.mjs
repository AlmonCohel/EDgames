/* Run with node --test scripts/progress-queue.test.mjs. All requests are mocked. */
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { createContext, runInContext } from 'node:vm';

const auth = readFileSync(new URL('../assets/auth.js', import.meta.url), 'utf8');
const queue = readFileSync(new URL('../assets/progress.js', import.meta.url), 'utf8');
const prefix = 'edgames-progress-event:';
const legacyKey = 'edgames-progress-queue';
const profileId = '10000000-0000-4000-8000-000000000001';
const report = (score) => ({ profileId, gameId: 'color-pop', score });
const accepted = () => Response.json({ ok: true });

class Storage {
  getItem(key) { return this[key] ?? null; }
  setItem(key, value) { this[key] = String(value); }
  removeItem(key) { delete this[key]; }
}

function startQueue(reply = accepted) {
  const localStorage = Object.assign(new Storage(), {
    'edgames-session': 'synthetic-session',
    'edgames-user': '{"plan":"basic"}',
    'edgames-active-profile': profileId,
  });
  const navigator = { onLine: false };
  const requests = [];
  const window = { addEventListener() {} };
  const context = createContext({
    window, localStorage, navigator, crypto: { randomUUID }, setInterval() {},
    location: { hostname: '127.0.0.1' },
    fetch(url, request) {
      requests.push({ url, method: request.method, body: request.body, ...JSON.parse(request.body) });
      return reply(requests.length);
    },
  });
  runInContext(auth, context);
  runInContext(queue, context);
  const progress = window.EDProgress;
  return {
    progress, requests, localStorage,
    async flush() { navigator.onLine = true; await progress.flush(); },
    saved() { return Object.keys(localStorage).filter((key) => key === legacyKey || key.startsWith(prefix)); },
  };
}

test('modern and legacy queues each drain more than twenty reports in order', async () => {
  const scores = Array.from({ length: 23 }, (_, index) => index);
  for (const legacy of [false, true]) {
    const client = startQueue();
    if (legacy) client.localStorage.setItem(legacyKey, JSON.stringify(scores.map(report)));
    else for (const score of scores) client.progress.record(profileId, 'color-pop', { score, outcome: 'pass' });
    await client.flush();
    assert.deepEqual(client.requests.map(({ entries }) => entries.length), [20, 3]);
    assert.deepEqual(client.requests.flatMap(({ entries }) => entries.map(({ score }) => score)), scores);
    assert.deepEqual(client.saved(), []);
  }
});

test('an acknowledgement preserves a report recorded while the request is pending', async () => {
  const first = Promise.withResolvers();
  const second = Promise.withResolvers();
  const sendingSecond = Promise.withResolvers();
  const client = startQueue((number) => {
    if (number === 1) return first.promise;
    sendingSecond.resolve();
    return second.promise;
  });
  client.progress.record(profileId, 'color-pop', { score: 1, outcome: 'pass' });
  const flush = client.flush();
  client.progress.record(profileId, 'color-pop', { score: 2, outcome: 'pass' });
  assert.equal(client.saved().length, 2);
  first.resolve(accepted());
  await sendingSecond.promise;
  assert.deepEqual(client.requests.map(({ entries }) => entries.map(({ score }) => score)), [[1], [2]]);
  assert.equal(client.saved().length, 1);
  second.resolve(accepted());
  await flush;
  await setImmediate();
  assert.deepEqual(client.saved(), []);
});

test('HTTP 400 drops only the refused batch and HTTP 500 keeps queued reports for a retry', async () => {
  for (const legacy of [false, true]) {
    const client = startQueue((number) => {
      if (number === 1) return new Response('', { status: 400 });
      if (number === 2) return Response.json({ ok: false, error: 'bad_progress' }, { status: 500 });
      return accepted();
    });
    const scores = Array.from({ length: 21 }, (_, index) => index);
    if (legacy) client.localStorage.setItem(legacyKey, JSON.stringify(scores.map(report)));
    else for (const score of scores) client.progress.record(profileId, 'color-pop', { score, outcome: 'pass' });
    await client.flush();
    assert.equal(client.saved().length, 1);
    await client.flush();
    assert.deepEqual(client.requests.map(({ entries }) => entries.map(({ score }) => score)),
      [scores.slice(0, 20), [20], [20]]);
    assert.deepEqual(client.saved(), []);
  }
});

test('an oversized report and malformed stored data cannot block later reports', async () => {
  const client = startQueue(() => {
    const { body } = client.requests.at(-1);
    return body.length > 10000 ? Response.json({ ok: false }, { status: 413 }) : accepted();
  });
  client.localStorage.setItem(legacyKey, 'invalid JSON');
  client.localStorage.setItem(prefix + 'invalid', 'invalid JSON');
  client.progress.record(profileId, 'color-pop', { score: 1, outcome: 'pass', wordsMet: ['a'.repeat(10000)] });
  client.progress.record(profileId, 'color-pop', { score: 2, outcome: 'pass', wordsMet: ['a'.repeat(6000)] });
  client.progress.record(profileId, 'color-pop', { score: 3, outcome: 'pass', wordsMet: ['a'.repeat(6000)] });
  await client.flush();
  assert.deepEqual(client.requests.map(({ entries }) => entries.map((entry) => entry?.score)),
    [[undefined], [1], [2], [3]]);
  assert.deepEqual(client.saved(), []);
});
