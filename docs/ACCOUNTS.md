# Accounts and plans

The ground work for selling EDgames. Built 2026-10-30. **No payment provider is connected and nothing is charged.**

## The plans

Each plan includes everything below it. The grid reads each game's `tier` from `assets/catalog.js`. When adding or moving a paid game, also update the Worker and module location as described below. Names and taglines are in `assets/tiers.js`.

| Plan | Id | Needs | Price | Holds |
|---|---|---|---|---|
| בלי חשבון / Guest | `guest` | nothing | ₪0 / $0 | the 40 open games (no `tier`, including Whispering Woods, Stream Crossing, Sun-Mirror Valley, Circuit Lab, Potion Lab, and Star Factory) |
| ניצנים / Sprouts | `free` | an account | ₪0 / $0 (חינם לתמיד / Free forever) | + Bubbles in Order, Who Does Not Belong?, Sort into Baskets |
| סקרנים / Explorers | `basic` | an account | ₪19/mo or ₪149/yr ($4.99/mo or $39/yr) | + The Pizza Shop, Code the Robot, The Colour Lab |
| אלופים / Champions | `pro` | an account | ₪29/mo or ₪229/yr ($7.99/mo or $59/yr) | + First English Words, Spell It, Sentence Train (English); Make Ten, Number Line Jumps, The Balance, Fair Share, Block Towers, Ladybug Spots (maths); What Comes Next?, Picture Sudoku (logic) |

Pro has eleven games (three English, six maths, two logic; five added 2026-11-07, three ages 3–5 maths games added 2026-11-08). Adding a game: README, "Adding a game", with `tier` on the entry. Plan ids must match `PLANS` in `worker/src/index.js`.

Prices and plan names were decided by Almon on 2026-11-08 (Option 2: ניצנים / Sprouts, סקרנים / Explorers, אלופים / Champions; Explorers ₪19/mo or ₪149/yr, Champions ₪29/mo or ₪229/yr).

## Decisions & Status (2026-11-08)

- **The landing page design:** stays as it is until Almon asks for a redesign.
- **Prices:** decided 2026-11-08. Sprouts ₪0, Explorers ₪19/mo (₪149/yr), Champions ₪29/mo (₪229/yr). No early access launch perk.
- **Plan names:** decided 2026-11-08. ניצנים / Sprouts, סקרנים / Explorers, אלופים / Champions. The internal ids `free`, `basic`, `pro` stay.
- **More Pro games:** 11 ready games (3 English, 6 maths, 2 logic). More are welcome when he asks.

## The pieces

| What | Where |
|---|---|
| Landing page | `index.html`, `assets/landing.js`. Shows until a visitor chooses once (`edgames-entered` in localStorage), then forwards to the games. `?home=1` always shows it; the logo on the games page links there. Links with a filter or `#play=` go straight to the games |
| The games' home screen | `play.html` (this was `index.html` until 2026-10-30) |
| Sign up, log in, forgot, reset, my account | `account.html`, `assets/account.js`, drawn per `?view=`. `?plan=` preselects, `?next=<game id>` opens that game afterwards |
| Legal | `privacy.html`, `terms.html`: both languages in one file |
| Auth client | `assets/auth.js` (`EDAuth`). The grid and carry-on card use the cached plan for their display. Paid game delivery always checks the plan on the Worker |
| API | `worker/src/index.js`, Cloudflare Worker `edgames-api`: https://edgames-api.almon-cohel.workers.dev |
| Database | D1 `edgames`, schema in `worker/migrations/` |
| Tests | `cd worker && node --test test/api.test.mjs` (a local Worker and D1, and a fake mail relay). From the project root, `node scripts/check-family-profiles.mjs` checks the family screens with synthetic profiles. |

## Progress (2026-11-29, paid prep)

One row per profile and game in D1 (`progress`, migration `0004_progress.sql`):
the last level reached, stars or score, total minutes played, when it was
last played, and for English games the words met and mastered. `GET
/me/progress?profileId=<id>` and `POST /me/progress` (a batch of entries) in
`worker/src/index.js`, both behind the account session and checking the
profile belongs to the signed-in grown-up. Level/stars/score are the newest
report, not the best one; minutes add up and word lists merge across batches.

The client queues reports in localStorage for the selected profile and sends
them in the background. The game host times visible play for every game and
splits it at midnight UTC. First-letter, build-a-word, count-the-ducks,
memory-pairs and plus-minus report completion through `ctx.reportProgress(...)`.
The host also records a reset before completion as a retry for those five games.

`GET /family/progress` returns only the signed-in grown-up's profiles. It
includes distinct games played since Monday UTC, daily minutes for the last
14 UTC dates, lifetime counts of distinct games played and finished in the
catalog's English, maths (including Numbers & counting), and logic subjects,
the latest pass for each finished level, and levels with three or more retries
since their last pass. The local review view is `account.html?view=progress-debug`.
`family_activity` (migration 0005) stores dated reports with an ID so retrying
an offline upload counts each report once. Existing lifetime totals still
count toward skills. Daily history and explicit passes start with dated
reports.

## Chatty (2026-11-11)

Chatty (English lessons, `english-kids` repo, https://chatty-b6b.pages.dev) comes with **Explorers and Champions only**. The dock on `play.html` has a Chatty channel (`#chatty-key`, `openChatty` in `assets/app.js`): a paid plan gets a one-time link from `POST /chatty/handoff` and goes there signed in; anyone else sees the lock dialog with both plans. Chatty's server trades the code at `POST /chatty/redeem` (one use, two minutes, table `handoffs`, migration 0002) for its own session and checks `/me` (`user.chatty`) before serving lesson videos and sheets. Chatty keeps its own look; the switch of design is on purpose. `CHATTY_PLANS` in `worker/src/index.js` decides which plans include it.

## Paid game delivery

The basic and pro modules live in `worker/paid-games/`. Cloudflare Workers Static Assets packages them with the existing Worker at no additional storage cost. The requests that check sessions count toward the Worker's request limits. The `PAID_GAMES` binding serves those files after authorization, and `run_worker_first = true` sends every request through the Worker. This uses the existing D1 session and plan lookup. [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/binding/) · [Billing and limits](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)

`GET /games/<id>.js` needs the bearer session and checks its current plan, including the plan's expiry date. Basic opens basic games. Pro opens both tiers. An absent or ended session receives 401. A session whose plan falls short receives 403. Both bring up the existing plan dialog. A successful download uses `Cache-Control: private, no-store`. A loaded game can keep running if the connection drops. A fresh paid game launch needs the Worker.

When adding or moving a ready basic or pro game, keep its tier in `assets/catalog.js` and in `PAID_GAME_TIERS` in `worker/src/index.js` in sync. Put its module in `worker/paid-games/<id>.js`. Guest and free modules belong in `games/<id>.js`. The local API tests check that every paid entry has a matching module and that each tier gets the right response.

GitHub Pages builds the public site with Jekyll and excludes `worker/` in `_config.yml`. The existing Netlify configuration also rejects `/worker/*` requests. Keep the Worker tree outside any public site's output and use a private source repository for paid modules before charging. Previous public copies and copies made by eligible players may still exist.

## Deploying

`cd worker && npx wrangler@4 d1 migrations apply edgames --remote && npx wrangler@4 deploy`, then push `main` for the site (GitHub Pages). The Brain's deploy target runs all of that.

Worker secrets: `MAIL_RELAY_URL`, `MAIL_RELAY_SECRET`. These point at Tally's mail relay (`tally/mail-relay`), so reset mail goes out from the owner's Google account, with the sender name set to the site's. If Tally's relay is redeployed to a new URL or changes secret, update both here too.

## How it works

- **Accounts belong to the grown-up.** Email and password only for sign-in. The paid-prep family view (`account.html?view=family`) lets a grown-up add up to five profiles with a nickname, fixed avatar and age band. The player chip on the console lets Basic and Pro accounts switch between those profiles. It remembers the active profile for the current sign-in and saves each child's console theme in that browser. The privacy wording for this feature is marked as a draft for review in `privacy.html`.
- **Passwords:** PBKDF2-SHA256, 100,000 rounds (the most Workers allows), the count stored with each hash. 30 logins in 3 bursts of 10 on the live Worker: none failed, about 0.8s each, mostly network and D1.
- **Sessions:** a random token in localStorage, sent as `Authorization: Bearer`, SHA-256 in D1, 90 days. A bearer token because the site and the API are on different domains and browsers block third-party cookies. CORS allows only `ALLOWED_ORIGINS`.
- **Limits:** 8 wrong passwords per email per 15 minutes, 40 per address; 10 sign-ups per address per hour; 3 reset mails per email per hour. Stored hashed, cleared after a day.
- **The audit log** is the `events` table: signup, login, login_failed, plan_change, reset_requested, password_reset, account_deleted. No email in it, and `user_id` is cleared when an account is deleted.
- **Guest and free games load without the API.** Guests can play from a file. A signed-in device can open free games using its last known plan when the Worker is unavailable. Only a clear "session ended" answer signs anyone out.

## Before charging real money

1. **Publish the paid lock from private source.** Prepare private hosting for the Worker source and a filtered public site as described above. Verify that the former public module URLs and the Worker source paths return 404 on the published site.
2. **Connect a provider.** `requestPlan` in `worker/src/index.js` is the seam: for a paid plan, return the provider's checkout URL instead of granting it, and let a new webhook route call `applyPlan(..., 'active', ...)`. `users` already has `billing_provider`, `billing_ref` and `plan_expires_at`, and a plan past its date counts as free. Stripe does not onboard Israeli sellers (see `english-kids/README.md` for the candidates: Grow, Cardcom, PayPlus, Lemon Squeezy, Paddle).
3. **Move the early-access users.** Everyone on a paid plan now has `plan_status = 'early_access'`. `terms.html` promises notice, no charge without their confirmation, and a move to Free if they do not confirm. That needs a way to email them (only reset mail exists now).
4. **Add a parent gate.** A locked tile only says "call a grown-up". Add a check a small child cannot pass before any payment screen.
5. **Have a lawyer read `privacy.html` and `terms.html`.** They were written without one and name no legal entity, only an email. Children's data and consumer-cancellation rules are the points to check.
