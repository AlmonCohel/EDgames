# Marble Play shell bug hunt · 2026-12-23

## Broken game link
A link ending in `#play=%FF` threw during startup. The player now ignores the invalid escape and can still open games.
Test `a malformed play escape leaves the home screen usable`. Fix in `assets/player.js:165`.

## Back during loading
If a child went back before the game was ready, the hidden game could keep playing. It now pauses on load and resumes when reopened.
Test `a game finishing loading after Back pauses until reopened`. Fix in `assets/player.js:79–80`.

## Old account response after switching accounts
A delayed refresh could replace the new account's saved details and unlock games using the previous account's plan. An expired-session reply could instead sign the new account out. Both paths now check which session sent the request.
Tests `late refresh preserves a replacement session on success` and `late refresh preserves a replacement session on signed_out`. Fix in `assets/auth.js:118–125`.

## Offline checks
- Before fixes, `node --test test/player.test.mjs test/shell.test.mjs` had 27 passes and 4 failures, all new regressions.
- After fixes, `node --test test/*.test.mjs scripts/game-layer.test.mjs` had 57 passes and 0 failures, including all four regressions.
- `node --test worker/test/api.test.mjs` had 14 passes and 0 failures with local D1 and fake mail. Offline npx failed at setup on the first attempt. The retry used a temporary PATH wrapper to run cached Wrangler 4.176.2 with telemetry disabled.
- `node scripts/check-game-media.mjs` and `git diff --check` both exited 0.
