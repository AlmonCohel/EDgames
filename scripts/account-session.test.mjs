import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

for (const action of ['setPlan', 'logout', 'deleteAccount']) {
  test(`late ${action} cannot replace a new family's session`, async () => {
    const data = new Map([['edgames-session', 'first']]);
    const localStorage = {
      getItem: key => data.get(key), setItem: (key, value) => data.set(key, value),
      removeItem: key => data.delete(key),
    };
    const window = {};
    const response = Promise.withResolvers();
    runInNewContext(readFileSync(new URL('../assets/auth.js', import.meta.url), 'utf8'), {
      window, localStorage, location: { hostname: 'localhost' }, fetch: () => response.promise,
    });
    const pending = window.EDAuth[action]('pro');
    data.set('edgames-session', 'second');
    data.set('edgames-user', '{"plan":"free"}');
    response.resolve(Response.json({ ok: true, user: { plan: 'pro' } }));
    await pending;
    assert.equal(window.EDAuth.plan(), 'free');
    assert.equal(data.get('edgames-session'), 'second');
  });
}
