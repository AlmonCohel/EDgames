/* Game host: reads ?id=, dresses the page from the catalog, and mounts the game
   module from games/<id>.js.

   A game module registers itself:

     EDGames.register('my-game', {
       sets: [ { id, emoji, label: { he, en }, ...whatever the game needs } ],
       mount(root, ctx) { ... },   // root is the empty stage element
       unmount() { ... },          // optional — clean up timers/listeners
     });

   ctx gives the game { game, lang, set, again(), exit() } so it can send the
   child back to the grid and write its own text in the language on screen.

   A set is one run of a game: the same rules with different questions. The host
   owns the picker above the stage and hands the chosen entry back as ctx.set;
   what is inside it is the game's own business. */

window.EDGames = {
  registry: {},
  register(id, module) { this.registry[id] = module; },
};

const stage = document.getElementById('stage');
const back = document.getElementById('back');
const setRow = document.getElementById('game-sets');
const setChips = document.getElementById('set-chips');
const resetBtn = document.getElementById('game-reset');
const setsToggle = document.getElementById('sets-toggle');
const setsCurrent = document.getElementById('sets-current');

/* On a phone the step picker folds behind one button (see styles.css), so the
   title row stays one line and the game gets the screen. Picking a step, a tap
   anywhere else, or Escape folds it again. On wider screens the button is
   hidden by CSS and none of this shows. */
function openSets(open) {
  setRow.classList.toggle('is-open', open);
  setsToggle.setAttribute('aria-expanded', String(open));
}
setsToggle.addEventListener('click', () => openSets(!setRow.classList.contains('is-open')));
document.addEventListener('click', (e) => { if (!setRow.contains(e.target)) openSets(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && setRow.classList.contains('is-open')) { openSets(false); setsToggle.focus(); }
});

/* Inside the home screen's layer (see assets/player.js) "back" hides the layer
   and keeps this page alive underneath, so the game is still where the child
   left it when they come back to it. */
const embedded = Boolean(window.EDPause && EDPause.embedded);
/* Full screen (Almon, 27 Nov 2026: on a phone held sideways the browser bars
   left too little of the game). The button only shows where the browser can
   do it; iPhone Safari cannot for a page, so there it stays hidden. */
const fsBtn = document.getElementById('fullscreen-toggle');
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
function paintFullscreen() {
  const on = Boolean(fsEl());
  document.documentElement.classList.toggle('is-fullscreen', on);
  const label = EDLang.t(on ? 'game.fullscreenExit' : 'game.fullscreen');
  document.getElementById('fullscreen-label').textContent = label;
  fsBtn.setAttribute('aria-label', label);
  fsBtn.setAttribute('aria-pressed', String(on));
}
function exitFullscreen() {
  if (!fsEl()) return;
  try { (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); } catch { /* fine */ }
}
if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
  fsBtn.hidden = false;
  paintFullscreen();
  fsBtn.addEventListener('click', () => {
    if (fsEl()) { exitFullscreen(); return; }
    const el = document.documentElement;
    const go = el.requestFullscreen || el.webkitRequestFullscreen;
    try { go.call(el, { navigationUI: 'hide' })?.catch?.(() => {}); } catch { /* fine */ }
  });
  document.addEventListener('fullscreenchange', paintFullscreen);
  document.addEventListener('webkitfullscreenchange', paintFullscreen);
}

function leave() {
  exitFullscreen();
  if (embedded) { try { window.parent.EDPlayer.close(); return; } catch { /* fall through */ } }
  location.href = gridHref;
}

/* Read by game.html before the game is loaded: the site's tune plays under a
   game that makes no sounds of its own, and never on top of one that does. */
window.EDHost = (() => {
  const g = gameById(new URLSearchParams(location.search).get('id'));
  return { wantsMusic: !embedded && Boolean(g) && !g.sound };
})();

/* Every way back to the grid carries the language, so leaving a game does not
   drop the child into Hebrew. */
const gridHref = (() => {
  const qs = EDLang.stamp(new URLSearchParams()).toString();
  return qs ? `play.html?${qs}` : 'play.html';
})();

back.href = gridHref;

/* Going back through history keeps the grid's filters and scroll position;
   the href is the fallback for a game opened directly from a link. */
back.addEventListener('click', (e) => {
  if (embedded) {
    e.preventDefault();
    leave();
    return;
  }
  if (history.length > 1 && document.referrer.includes(location.host)) {
    e.preventDefault();
    exitFullscreen();
    history.back();
  }
});

/* The "all games" links on the notes below lead out the same way. */
document.addEventListener('click', (e) => {
  if (embedded && !e.defaultPrevented && e.target.closest('a[href^="play.html"]')) {
    e.preventDefault();
    leave();
  }
});

function note(emoji, heading, text, action) {
  stage.innerHTML = `
    <div class="stage-note">
      <div class="emoji" aria-hidden="true">${emoji}</div>
      <h2>${heading}</h2>
      <p>${text}</p>
      ${action ? `<a class="btn" href="${gridHref}">${action}</a>` : ''}
    </div>`;
}

/* A locked game opened by its address, or by a reload after a change of plan.
   Leaves the home screen's layer, because signing up is not a thing to do in a
   frame the back button closes. */
function lockedNote(game) {
  const tier = tierById(gameTier(game));
  const q = new URLSearchParams({ view: EDAuth.user() ? 'account' : 'signup', plan: tier.id, next: game.id });
  EDLang.stamp(q);
  stage.innerHTML = `
    <div class="stage-note">
      <div class="emoji" aria-hidden="true">🔒</div>
      <h2>${EDLang.t('lock.title').replace('{plan}', EDLang.pick(tier.name))}</h2>
      <p>${EDLang.t('lock.text')}</p>
      <a class="btn" target="_top" href="account.html?${q}">${EDLang.t(EDAuth.user() ? 'lock.upgrade' : 'lock.signup')}</a>
    </div>`;
}

function dressPage(game) {
  const subject = subjectById(game.subject);
  const title = EDLang.pick(game.title);
  document.title = `${title} — ${EDLang.t('brand.name')}`;
  document.getElementById('game-title').textContent = title;
  document.getElementById('game-badges').innerHTML = `
    <span class="badge badge--age">${EDLang.t('card.age')} <span class="num">${game.ageMin}–${game.ageMax}</span></span>
    <span class="badge">${EDLang.pick(subject.label)}</span>`;
  /* The game's own drawing on its subject's colour, the same pair the tile on
     the home screen wears, so arriving here looks like the card that was
     pressed. */
  document.getElementById('game-mark').innerHTML = EDCovers.has(game.id) ? EDCovers.art(game.id) : EDScenes.picture(game);
  document.getElementById('game-header').dataset.subject = game.subject;
  stage.dataset.subject = game.subject;
  document.body.classList.toggle('game-fullscreen', Boolean(game.fullscreen));
}

/* ---- Sets ---- */

/* The set on screen lives in the URL, so one a child likes can be bookmarked,
   and the language toggle — which reloads the page — comes back to it. */
function readSetIndex(sets) {
  const wanted = new URLSearchParams(location.search).get('set');
  const i = sets.findIndex((s) => s.id === wanted);
  return i === -1 ? 0 : i;
}

function writeSetId(id) {
  const p = new URLSearchParams(location.search);
  p.set('set', id);
  /* Rewriting the URL is refused when the site is opened as a file, and the
     site is meant to work from a file — the picker still works without it. */
  try { history.replaceState(null, '', `?${p}`); } catch { /* file:// */ }
}

function buildSetChips(sets, onPick) {
  setChips.replaceChildren(...sets.map((set, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<span class="emoji" aria-hidden="true">${set.emoji}</span>${EDLang.pick(set.label)}`;
    b.addEventListener('click', () => { openSets(false); onPick(i); });
    return b;
  }));
  document.getElementById('set-label').hidden = false;
  setsToggle.hidden = false;
  setsToggle.setAttribute('aria-label', EDLang.t('game.sets.label'));
}

function markSet(index) {
  const chips = setChips.querySelectorAll('.chip');
  chips.forEach((c, i) => c.setAttribute('aria-pressed', String(i === index)));
  if (chips[index]) setsCurrent.innerHTML = chips[index].innerHTML;
  chips[index]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  markChipsMore();
}

/* On a narrow phone the full-screen games' step chips sit on one sliding row
   (styles.css). Fade whichever end still has chips hidden past it, so a parent
   can see they can slide forward or back (30 Nov 2026; both ends 1 Dec 2026). */
function markChipsMore() {
  const before = Math.abs(setChips.scrollLeft);
  const after = setChips.scrollWidth - setChips.clientWidth - before;
  setChips.classList.toggle('has-prev', before > 2);
  setChips.classList.toggle('has-more', after > 2);
}
setChips.addEventListener('scroll', markChipsMore, { passive: true });
window.addEventListener('resize', markChipsMore);
document.fonts?.ready?.then(markChipsMore);

function loadModule(game) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `games/${game.id}.js`;
    s.onload = resolve;
    s.onerror = () => reject(new Error('script failed to load'));
    document.body.append(s);
  });
}

async function start() {
  EDLang.applyStatic();
  EDLang.mountToggle();

  const id = new URLSearchParams(location.search).get('id');
  const game = id && gameById(id);

  if (!game) {
    document.getElementById('game-title').textContent = EDLang.t('game.missing.title');
    note('🧭', EDLang.t('game.missing.heading'), EDLang.t('game.missing.text'), EDLang.t('game.allGames'));
    return;
  }

  dressPage(game);

  if (game.status !== 'ready') {
    note('🚧', EDLang.t('game.soon.heading'), EDLang.t('game.soon.text'), EDLang.t('game.allGames'));
    return;
  }

  if (!EDAuth.canPlay(game)) {
    lockedNote(game);
    return;
  }

  note('⏳', EDLang.t('game.loading.heading'), EDLang.t('game.loading.text'));

  try {
    await loadModule(game);
  } catch {
    note('😕', EDLang.t('game.failed.heading'), EDLang.t('game.failed.text'), EDLang.t('game.allGames'));
    return;
  }

  const module = window.EDGames.registry[game.id];
  if (!module || typeof module.mount !== 'function') {
    note('😕', EDLang.t('game.failed.heading'), EDLang.t('game.unregistered'), EDLang.t('game.allGames'));
    return;
  }

  const sets = Array.isArray(module.sets) && module.sets.length ? module.sets : null;
  let index = sets ? readSetIndex(sets) : 0;

  function play() {
    if (typeof module.unmount === 'function') module.unmount();
    stage.innerHTML = '';
    if (sets) {
      markSet(index);
      writeSetId(sets[index].id);
    }
    /* Remembered for the card at the top of the home screen — on every play,
       not just the first, so "again" and the set picker keep it true to
       whichever set is on screen when the child leaves. */
    EDRecent.write(game.id, sets ? sets[index].id : null);
    module.mount(stage, {
      game,
      lang: EDLang.current,
      set: sets ? sets[index] : null,
      /* "Again" moves on to the next set rather than replaying the one just
         finished — that is what makes three runs in a row three different
         games. The picker above the stage is how you go back to one on
         purpose. */
      again: () => { if (sets) index = (index + 1) % sets.length; play(); },
      exit: leave,
    });
    /* Sized before the first frame on a phone held sideways, so nothing moves
       under a finger that is already on it. */
    fitStage();
  }

  if (sets) buildSetChips(sets, (i) => { index = i; play(); });
  /* Back to the start of this step — the same set, from its first round. */
  resetBtn.hidden = false;
  /* On a phone the button shows only its icon, so it carries its words here. */
  resetBtn.setAttribute('aria-label', EDLang.t('game.reset'));
  resetBtn.title = EDLang.t('game.reset');
  resetBtn.addEventListener('click', () => {
    if (window.EDVoice) EDVoice.stop();
    if (window.EDSound) EDSound.hush();
    play();
  });
  play();

  window.addEventListener('pagehide', () => {
    if (typeof module.unmount === 'function') module.unmount();
  });
}

/* Phone held sideways (Almon, 27 Nov 2026). styles.css gives the game the
   screen under one thin row; here a game taller than that space is shrunk
   (CSS zoom) until all of it fits, so a child never has to scroll to reach it.
   The full-screen games draw to whatever size they get and are left alone.
   It re-checks when the screen turns and when the game changes what it shows
   (a new round, the end screen). */
const SIDEWAYS = window.matchMedia('(max-height: 520px) and (orientation: landscape)');
/* Short wide screens too (30 Nov 2026): a laptop with the browser bars showing
   (about 1460x640) left too little height for the stage's 440 px floor, so
   every game page scrolled 20-100 px. Same fit, same rule. */
const SHORT_WIDE = window.matchMedia('(min-width: 641px) and (max-height: 900px)');
/* And phones held upright: on small phones (iPhone SE, 375x667) about 15
   games ran 10-170 px below the screen. */
const UPRIGHT = window.matchMedia('(max-width: 640px) and (orientation: portrait)');
let fitTimer = 0;
let fitting = false;
function fitStage() {
  fitTimer = 0;
  if (fitting) return;
  const st = stage.style;
  if (!(SIDEWAYS.matches || SHORT_WIDE.matches || UPRIGHT.matches) || document.body.classList.contains('game-fullscreen')) {
    st.zoom = ''; st.height = ''; st.minHeight = '';
    return;
  }
  fitting = true;
  try {
    st.minHeight = '0';
    const top = stage.getBoundingClientRect().top;
    /* Below the stage: 8 px on a sideways phone; on a laptop the screen's
       bottom padding and the console's. */
    const below = SIDEWAYS.matches ? 8 : UPRIGHT.matches ? 14 : 40;
    const avail = Math.max(120, window.innerHeight - top - below);
    /* The game at its own height, at the width it would get at this size.
       Shrinking makes it a little wider, and wider can mean shorter. */
    let zoom = 1;
    for (let i = 0; i < 4; i++) {
      st.zoom = String(zoom);
      st.height = 'auto';
      const need = stage.getBoundingClientRect().height;
      if (need <= avail + 1) break;
      zoom = Math.max(0.45, Math.floor(zoom * (avail / need) * 100) / 100);
    }
    st.zoom = zoom === 1 ? '' : String(zoom);
    st.height = `${avail / zoom}px`;
  } finally {
    fitting = false;
  }
}
/* A game that animates by adding and removing elements changes all the time,
   so a check already waiting is never pushed back; it just runs. */
function fitSoon(ms = 120) {
  if (fitTimer) return;
  fitTimer = setTimeout(fitStage, ms);
}
SIDEWAYS.addEventListener?.('change', () => fitSoon(0));
SHORT_WIDE.addEventListener?.('change', () => fitSoon(0));
UPRIGHT.addEventListener?.('change', () => fitSoon(0));
window.addEventListener('resize', () => fitSoon());
new MutationObserver(() => fitSoon(60)).observe(stage, { childList: true, subtree: true });
stage.addEventListener('load', () => fitSoon(), true);

start();
fitSoon(0);
