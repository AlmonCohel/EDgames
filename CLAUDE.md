# EDgames — Project Rules & Decisions (`CLAUDE.md`)

Read this before touching `EDgames`. Alongside `README.md` and `docs/ACCOUNTS.md`, this records Almon's design and architecture decisions so Claude, Gemini (`gemini-mac`), and the PC agents stay aligned.

> **Before building or rebuilding any game, read `docs/GAME-STANDARD.md` (set by Almon 2026-11-20).** A game is done only when `node scripts/shoot-game.mjs <id>` passes and every screenshot has been looked at. Paid voices come last, after Almon approves a game. Finished example: Whispering Woods (`docs/briefs/whispering-woods-pilot.md`). Current brief: `docs/briefs/sun-mirror-valley.md`, then in order `potion-lab.md`, `star-factory.md`, `circuit-lab.md` (Almon's 26 Nov sort: these 4 get the bigger pass; one game at a time, each waits for his OK). 8 other games get small Codex fixes (board cards); the remaining 45 stay as they are on purpose. **Second bigger-pass round (11 Dec 2026): `docs/briefs/pizza-shop.md`, then `docs/briefs/robot-code.md`.** Check section 8 (common mistakes) of the standard before every hand-over, and push a mock-up page (art) or live link (game) for Almon to review himself (section 9).

> **Name (since 2026-12-04): Marble Play** (was EDgames / הגנון של עלמון) in both languages, on the site and on the board. Chatty is now **Marble Words**. Brand names stay English in Hebrew text too ("ב-Marble Play"). Internal ids keep the old name on purpose: repo + folder `EDgames`, `edgames-api`, D1 `edgames`, `EDGames.register`, `edgames-*` localStorage keys (renaming them would sign everyone out and wipe progress).
>
> **Live address (since 2026-12-04): https://marbleplay.kids** (GitHub Pages custom domain, `CNAME` file in the repo; the old https://almoncohel.github.io/EDgames/ redirects). Chatty is at https://marblewords.kids. Domains are at Dynadot, DNS on Cloudflare: marbleplay.kids records must stay **DNS only** (grey cloud) or GitHub cannot renew its certificate. Do not delete `CNAME`. Accounts check: `node scripts/check-accounts-e2e.mjs`.
>
> **Bigger-pass status (2026-12-04):** Almon approved Sun-Mirror Valley; Potion Lab, Star Factory and Circuit Lab are live too.
>
> **Two new games (2026-12-19): The Word Garden (`word-garden`, letters) and The Night Orchestra (`night-orchestra`, music)**, briefs `docs/briefs/word-garden.md` + `docs/briefs/night-orchestra.md`, log `docs/briefs/round-3-log.md`. Gemini works in worktrees `~/Desktop/projects/edgames-gemini/<id>` on branches `gemini/<id>`; Claude reviews, merges and deploys. Almon said he does not need to approve; he is shown the mock-ups.
>
> **New game (2026-12-06): Pond in a Jar (`pond-in-a-jar`)**, brief `docs/briefs/pond-in-a-jar.md`. Gemini builds on branch `gemini/pond-in-a-jar`: art + mock-up first, wait for Almon's OK, then the game. The jar is saved in `localStorage` `edgames-pond-v1` and the frog grows one stage per real day.

## 1. Current Design & Architecture (31 October 2026)

- **Home screen (`play.html` + `assets/app.js` + `assets/styles.css`):**
  - Almon picked **Direction 1 — Console Deck (`הקונסולה`, from `mockups/v4/1-console/`)** as the live structure for `play.html`.
  - Do **not** revert `play.html` back to the old multi-row horizontal scrolling shelves or bottom tab bar.
  - Structure of `play.html`:
    1. **Top Hardware Bar (`.console-top`):** Logo link to `index.html?home=1`, `ED-DECK` LED kicker, brand title, active kid-theme badge, age segmented switcher (`#age-chips`), sound toggle (`#sound-toggle`), language toggle (`#lang-toggle`), account button (`#account-chip`), and the **Design & Settings (`#settings-toggle`)** button.
    2. **Inner Console Screen (`.console-screen` / `.deck-layout`):**
       - **Spotlight Stage (`#spotlight-stage`):** Previews the active game (defaults to `EDRecent.game()` when matching) with cover art, subject + age tag, cartridge index (`#01`), title, blurb, prev/next bumper buttons (`#prev-game`, `#next-game`), and launch button (`#spot-play`).
       - **Cartridge Bay (`#cartridge-grid`):** Numbered game cartridges (`#01–#57`) with search (`#q`) and clear-filter (`#clear`). Clicking an unselected cartridge loads it into the Spotlight Stage; clicking the selected cartridge (or `#spot-play`) launches the game in `EDPlayer` (`assets/player.js`) or opens `#lock-dialog` if locked by plan tier.
    3. **Bottom Channel Dock (`#subject-rail.channel-dock`):** Horizontal Switch-style dock of subject channels with their drawn marks (`EDGlyphs.mark`).

- **Kid Website Themes (`EDTheme` in `assets/i18n.js` + `#settings-dialog`):**
  - Almon requested 3 selectable website themes in Settings:
    - `default`: **Studio Console (`עיצוב סטודיו`)**
    - `princess`: **Princess & Fairytales (`נסיכות ואגדות 👑`)**
    - `spiderman`: **Spider-Man (`ספיידרמן 🕷️`)**
  - Stored in `localStorage` under `edgames-kid-theme` (and overridable via `?theme=`).
  - **Game frame vs. game canvas (`game.html`):** The outer wrapper of `game.html` (`body.game-deck`, `.console-top`, `.game-console-screen`, `.game-deck-bar`) is part of the Console Deck website shell and wears both the Console Deck structure and the active kid theme (`data-kid-theme`), while the inner game canvas (`#stage` and all 57 game modules in `games/*.js`) remains a clean white canvas (`#ffffff`) with standard `:root` tokens so the games' own internal graphics and colour mechanics are never altered.
- **High-Quality 60fps Illustrative World & Physics Games Standard (18–20 November 2026):**
  - **Style 1 + 3 Illustrative World Trilogy (20 November 2026 — Cartridges `#01`–`#03`):** Almon picked **Style 1 (*Arise: A Simple Story* 3D clay-and-wood sculpted diorama with warm volumetric point/rim lighting and shallow depth-of-field bokeh)** combined with **Style 3 (Painterly twilight bioluminescent nature panorama)** as the visual direction for new games (`mockups/illustrative-worlds/`, `assets/worlds/`):
    1. **The Lantern in the Whispering Woods (`whispering-woods`, `games/whispering-woods.js`, Cartridge `#01`, Ages 3–4, `nature`):** 4 steps × 4 rounds of continuous lantern-beam tracking, auditory/visual habitat discovery, and 1-to-1 tap-to-count correspondence (`1–6`), with rich multi-species woodland populations that scale smaller (`1.0x → 0.48x`) and deeper into natural bark/moss/fern camouflage (`0.60 → 0.06` base opacity outside the lantern beam) on harder steps.
    2. **The Woodland Stream Crossing (`stream-crossing`, `games/stream-crossing.js`, Cartridge `#02`, Ages 3–4, `shapes`):** 4 steps × 4 rounds teaching size seriation (Small/Medium/Large/Giant), subitizing & dot order (`1–4`), and river stone shapes with tactile water-ripple physics and Little Bear hopping stone-by-stone into his candle-lit burrow.
    3. **The Sun-Mirror Valley (`sun-mirror-valley`, `games/sun-mirror-valley.js`, Cartridge `#03`, Ages 6–8, `logic`):** 4 steps × 4 rounds of live 60fps optical ray-tracing, reflection angles, focusing lenses (`+2`, `+4`), and turquoise crystal beam-splitter prisms (`÷2` equal division and asymmetric ratios) to simultaneously power the Botanical Greenhouse Dome and the Golden Watermill.
  - **Circuit Lab (`circuit-lab`, `games/circuit-lab.js`, Cartridge `#04`, Ages 4–8, `logic`):** Full-screen sculpted clay-and-walnut workbench diorama with cut-out props (Little Inventor in 4 poses, countable 1/2/3-cell battery trays, big lever switches, light bulb, wind fan, water tray & sailboat, magnet crane & wooden box) across 4 simple steps (Light, Fan, Switches, Whole Workshop) with zero volts, meters, or switch codes.
  - **Moko's Magic Potion Lab (`potion-lab`, `games/potion-lab.js`, Cartridge `#05`)** and **The Star Factory (`star-factory`, `games/star-factory.js`, Cartridge `#06`)** provide full-scene 60fps high-DPI interactive math worlds with a 40-node shallow-water fluid wave solver, gravity-simulated pouring streams, buoyancy physics for sliced fruit pieces, subtraction drain valves, and multi-layered expressive characters (**Moko the Alchemy Monster** with 5 visual transformations and **Lumi the Star-Bot**).

## Before pushing

Run `node scripts/check-game-media.mjs` from the repo root before each push.
It reads the game content lists and checks the files under `assets/` without a
browser or network. The table shows gaps and file reuse per game, followed by
the affected entries and files without runtime references. A dash means the
game has no word or spoken picture list covered by the audit. Emoji and drawn
art count as pictures. Reusing the same file for the same word is allowed.
The check exits with status 1 only for broken media (a referenced file that is
missing, mis-cased or empty, an invalid inline picture, an unreadable game, or a
file shared by different words). Words without a recording or picture yet, and
unused design art, are listed for information: voices are added last on purpose.
Update the audit when a game adds a new content format or dynamic asset path.

Install the browser test tools once from the repo root:

```sh
npm install --no-save --package-lock=false playwright@1.64.1
npx playwright install chromium
```

Run `node scripts/check-shell-a11y.mjs` after touching the shared shell
(`index.html`, `play.html`, `account.html`, the settings dialog, or the parts
of `assets/styles.css` behind them). It serves the site locally with every
off-origin request blocked and reports, per screen and per width, how long it
took, how much it weighed, and the accessibility faults: a control with no
name, a tap area under 44 px (pressed for real with a hit test, so a
transparent overlay counts), text under WCAG AA contrast, a picture with no
reserved size, a modal that leaks the keyboard or ignores Escape. Both kid
themes are measured too, because the accent colour changes with them. A short
list inside the file holds the faults deliberately left alone, with the reason;
anything else exits 1.

Run `node scripts/smoke-games.mjs` before each push. It starts a local static
server and opens the landing page, the play page, and every ready game in the
catalog at 390 px and 1280 px. Paid games use a throwaway Pro session, and all
requests stay local. The table shows which pages opened, and the command exits
with an error if a page logs a console or JavaScript error, a request fails, or a
game never shows its first screen.

## 2. Standing Constraints

- **Vanilla HTML/CSS/JS only.** No frameworks, no build step, no TypeScript in the frontend. Must work when opened over `http://` and degrade gracefully on `file://`.
- **Bilingual (`he` RTL default, `en` LTR toggle):** Every UI string in `play.html` / `game.html` / `index.html` / `account.html` must have entries in both `UI.he` and `UI.en` in `assets/i18n.js`.
- **Persistent Game Layer (`assets/player.js`):** Opening a game from `play.html` runs it in an iframe overlay (`#play=<id>`) so pressing Back hides the frame without losing the child's progress in the round.
- **Accounts & Plans (`worker/`, `assets/auth.js`, `assets/tiers.js`):** Plan names and prices were finalized by Almon on 2026-11-08: ניצנים / Sprouts (Free, ₪0), סקרנים / Explorers (Basic, ₪19/mo or ₪149/yr; $4.99/mo or $39/yr), and אלופים / Champions (Pro, ₪29/mo or ₪229/yr; $7.99/mo or $59/yr). No early access launch perk. Payment provider is not wired yet; do not connect a real payment gateway without Almon's explicit instruction.

### Offline accounts tests

Run `node --test worker/test/*.test.mjs` with Node supporting `node:sqlite` and Wrangler 4 available. Local Wrangler can serialize simultaneous requests. The retry tests use in-memory SQLite to pause one request while another finishes. The API suite creates and removes `worker/.dev.vars`, so use a clean worktree without that file.

The family profile, progress queue and parent report checks belong to `paid-prep`. Keep them separate from main. If Chromium fails to launch during the accounts browser check, verify port 18791 is free before running the API suite. Otherwise the suite can reach a leftover local Worker with different settings.
