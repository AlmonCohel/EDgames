import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../src/index.js';

// Local Wrangler may serialize requests. Pause the first read until a retry
// completes so the same interleaving is exercised on every run.
for (const [path, table, field, column] of [
  ['/auth/reset', 'reset_tokens', 'token', 'token_hash'],
  ['/chatty/redeem', 'handoffs', 'code', 'code_hash'],
]) {
  test(path + ' accepts only one overlapping submission', async t => {
    const db = new DatabaseSync(':memory:');
    t.after(() => db.close());
    for (const file of ['0001_accounts', '0002_chatty_handoff']) {
      db.exec(readFileSync(new URL('../migrations/' + file + '.sql', import.meta.url), 'utf8'));
    }
    db.exec(`INSERT INTO users (id,email,password_hash,plan,plan_since,lang,terms_version,terms_accepted_at,created_at)
      VALUES ('1','retry@example.com','unused','pro','2026','he','1','2026','2026')`);
    const hash = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fixture'))).toString('hex');
    db.prepare(`INSERT INTO ${table} (${column},user_id,expires_at) VALUES (?,'1','2099-01-01')`).run(hash);

    let retry;
    const DB = {
      prepare(sql) {
        const stmt = db.prepare(sql);
        return { bind: (...args) => ({
          async first() {
            const row = stmt.get(...args);
            if (!retry && sql.includes('FROM ' + table)) {
              retry = submit('סיסמה חדשה שתיים');
              await retry;
            }
            return row;
          },
          run: () => ({ meta: { changes: stmt.run(...args).changes } }),
        }) };
      },
      batch: statements => statements.map(statement => statement.run()),
    };
    async function submit(password) {
      const request = new Request('https://local.invalid' + path, {
        method: 'POST', body: JSON.stringify({ [field]: 'fixture', password }),
      });
      return (await worker.fetch(request, { DB })).json();
    }
    const first = await submit('סיסמה חדשה אחת');
    const second = await (retry || submit('סיסמה חדשה שתיים'));
    assert.deepEqual([first, second].map(r => r.error || 'ok').sort(), ['bad_token', 'ok']);
  });
}
