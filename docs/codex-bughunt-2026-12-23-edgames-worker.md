# Marble Play accounts Worker · 2026-12-23

## Checks

From the repo root, with cached Wrangler 4.176.2 in place of the offline npm lookup for `npx --yes wrangler@4`, I ran

```sh
node --test worker/test/*.test.mjs test/*.test.mjs scripts/*.test.mjs
node scripts/check-game-media.mjs
```

75 passed, 0 failed, 0 skipped. The 67 existing tests passed before edits. Each of the eight tests below failed against the old behavior and passed after its fix. The media check exited 0. The separate `node scripts/smoke-games.mjs` browser check could not start Chromium because macOS denied Mach port registration. No browser result.

## Plan expiry across time zones

A paid plan could end hours early or late because the Worker compared date strings. It now compares instants and uses one result for both sites.

Test — `plan expiry uses the instant across UTC offsets`
Fix — `worker/src/index.js:127`

## Two password changes from one reset link

Overlapping submissions could both report success, leaving the parent unsure which password worked. The update now checks the link again inside the transaction.

Test — `/auth/reset accepts only one overlapping submission`
Fix — `worker/src/index.js:313`

## Pending links after a password reset

An unopened Marble Words link could still sign a device back in after a reset. Reset now clears those links with the sessions.

Test — `password reset signs out pending Marble Words links too`
Fix — `worker/src/index.js:317`

## Opening a Marble Words link twice

Two overlapping requests could open two sessions from one link. The Worker now claims it in one database operation.

Test — `/chatty/redeem accepts only one overlapping submission`
Fix — `worker/src/index.js:372`

## Opening a link after switching to Free

A link created on a paid plan still opened a session after a downgrade. The Worker now checks the current plan when the link opens.

Test — `Marble Words rechecks the plan when opening a link`
Fix — `worker/src/index.js:376`

## Repeated reset requests

The eleventh request from a shared address returned an error instead of the usual acknowledgement. The Worker still suppresses excess mail.

Test — `forgot keeps the same response when the address limit is reached`
Fix — `worker/src/index.js:285`

## Wrong email field type

Sign-up silently converted a one-item list into an email and created an account. It now requires a string.

Test — `sign-up requires one email string`
Fix — `worker/src/index.js:84`

## Long passwords

Login ignored extra characters after a 200-character password. It now checks the whole entry, including Hebrew text.

Test — `login compares the entire password at the length limit`
Fix — `worker/src/index.js:254`

## Coverage

Reviewed every tracked file under `worker/` and the added retry tests.

- `src/index.js` — all helpers and routes, including input, mail, limits, events, plans, sessions, account deletion, handoffs, CORS and error handling.
- `src/pulse.js` — request wrapper, error names and reporting conditions. No live telemetry test.
- `migrations/0001_accounts.sql` and `migrations/0002_chatty_handoff.sql` — tables, constraints, indexes and cleanup behavior.
- `wrangler.toml` — entry point, bindings, origins and service configuration.
- `test/api.test.mjs` and `test/retries.test.mjs` — local D1, fake mail and controlled retries with in-memory SQLite.

This checkout has no family-profile or game-progress routes or tables. The schema stores parent accounts only.
