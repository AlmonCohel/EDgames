/* The game layer — why going back no longer loses a game.

   A game used to be a page of its own: going back to the home screen threw it
   away, and opening it again started it from the first round. A child presses
   "back" by mistake all the time. So a game opened from the home screen now
   runs in a frame laid over it, and "back" — the game's own button, the
   browser's, a phone's back gesture — only hides the frame. Open the same game
   again and it is the same frame, exactly where it was left.

   - A few games stay alive at once (MAX); the one left longest ago goes first.
   - A hidden game is paused (game.html holds its timers and silences it, see
     EDPause there), so nothing carries on playing behind the home screen.
   - Opening a game pushes one history entry (#play=<id>), so the browser's back
     closes the layer instead of leaving the site, and a reload reopens it.
   - The site's tune keeps playing across, unless the game has its own sounds
     (`sound: true` in the catalog).

   game.html still works on its own — a shared link or a bookmark opens it as a
   plain page, as before. */

const EDPlayer = window.EDPlayer = (() => {
  const MAX = 4;
  const frames = new Map();   // game id -> { frame, used, profile }
  let layer = null;
  let current = null;
  let requestedGame = 0;

  function ensureLayer() {
    if (layer) return layer;
    layer = document.createElement('div');
    layer.className = 'player';
    layer.hidden = true;
    document.body.append(layer);
    return layer;
  }

  const idOf = (href) => {
    try { return new URL(href, location.href).searchParams.get('id'); } catch { return null; }
  };

  const ctl = (entry) => {
    try { return entry.frame.contentWindow.EDPause || null; } catch { return null; }
  };

  /* The layer covers the home screen, but covering it is only paint: the
     cartridges behind stayed in the tab order, so Enter on one opened a second
     game behind the game being played — and then "back" came out into that
     other game instead of the home screen. While a game is on screen the home
     screen is out of reach. The dialogs sit outside the chassis, so the plan
     dialog a denied game opens still works. */
  function reachable(on) {
    const chassis = document.querySelector('.console-chassis');
    if (!chassis) return;
    if (on) chassis.removeAttribute('inert'); else chassis.setAttribute('inert', '');
  }

  function evict() {
    while (frames.size >= MAX) {
      let oldest = null;
      frames.forEach((v, k) => { if (k !== current && (!oldest || v.used < frames.get(oldest).used)) oldest = k; });
      if (!oldest) return;
      frames.get(oldest).frame.remove();
      frames.delete(oldest);
    }
  }

  /* A game paused in the layer stays a live iframe even after its tab's sign-in
     or plan changes elsewhere (another tab, logging out, a downgrade). Drop
     any cached frame the current session can no longer play, and close the
     layer if the open game was one of them. */
  function clearLocked() {
    frames.forEach((entry, id) => {
      if (EDAuth.canPlay(gameById(id))) return;
      const wasOpen = current === id;
      entry.frame.remove();
      frames.delete(id);
      if (wasOpen) dismiss();
    });
  }

  function clearOtherProfiles() {
    const profile = EDAuth.activeProfile();
    frames.forEach((entry, id) => {
      if (entry.profile === profile) return;
      if (current === id) dismiss();
      entry.frame.remove();
      frames.delete(id);
    });
  }

  async function show(id, href) {
    const request = ++requestedGame;
    while (window.EDApp?.playerReady) {
      await EDApp.playerReady;
      if (request !== requestedGame) return;
    }
    const game = gameById(id);
    if (!EDAuth.canPlay(game)) { openLock(game); return false; }
    ensureLayer();
    const profile = EDAuth.activeProfile();
    let entry = frames.get(id);
    if (entry && entry.profile !== profile) {
      entry.frame.remove();
      frames.delete(id);
      entry = null;
    }
    if (!entry) {
      evict();
      const frame = document.createElement('iframe');
      frame.title = EDLang.pick(gameById(id).title);
      /* Clap the Beat asks for the microphone from inside the frame, and the
         full-screen button needs the frame's leave too. */
      frame.allow = 'microphone; autoplay; fullscreen';
      /* The game's full-screen button fills the screen from inside the frame. */
      frame.allowFullscreen = true;
      frame.src = href;
      frame.addEventListener('load', () => {
        try {
          if (window.EDTheme && frame.contentWindow.EDTheme) {
            frame.contentWindow.EDTheme.set(window.EDTheme.current, false);
          }
          frame.contentWindow.focus();
        } catch { /* fine */ }
      });
      layer.append(frame);
      entry = { frame, used: 0, profile };
      frames.set(id, entry);
    }
    frames.forEach((v, k) => { v.frame.hidden = k !== id; if (k !== id) { const c = ctl(v); if (c) c.pause(); } });
    entry.used = Date.now();
    current = id;
    layer.hidden = false;
    document.body.classList.add('playing');
    reachable(false);
    const c = ctl(entry);
    if (c) c.resume();
    /* Keys (the arrow and keyboard games) go to the game, not the page under it. */
    try { entry.frame.contentWindow.focus(); } catch { /* fine */ }
    if (window.EDMusic) EDMusic.want(!(game && game.sound));
  }

  function hide() {
    requestedGame++;
    if (!layer || layer.hidden) return;
    const entry = frames.get(current);
    if (entry) { const c = ctl(entry); if (c) c.pause(); }
    layer.hidden = true;
    document.body.classList.remove('playing');
    reachable(true);
    current = null;
    if (window.EDMusic) EDMusic.want(true);
    /* The game just left is now the one the "carry on" card offers. */
    if (window.EDApp && EDApp.refreshContinue) EDApp.refreshContinue();
  }

  const base = () => location.pathname + location.search;

  function open(href, { push = true } = {}) {
    const id = idOf(href);
    const game = id && gameById(id);
    if (!game) return false;
    if (!EDAuth.canPlay(game)) { openLock(game); return false; }
    /* The game already on screen has an entry of its own — a second one for the
       same game means the first "back" only lands on it and opens it again, so
       the child presses back and stays where they were. */
    if (push && current !== id) {
      try { history.pushState({ edPlay: id, href }, '', `${base()}#play=${encodeURIComponent(id)}`); }
      catch { /* file:// — the layer still works, the browser's back just leaves */ }
    }
    show(id, href);
    return true;
  }

  function close() {
    if (history.state && history.state.edPlay) history.back();
    else hide();
  }

  /* Taking the layer away because this device changed under the child — the
     plan dropped, another child was chosen, the Worker refused a paid game —
     is not the child pressing back. Stepping back there can land on an earlier
     game's entry, which brings that game up instead of the home screen, so
     this one's entry is dropped rather than walked out of. */
  function dismiss() {
    hide();
    if (history.state && history.state.edPlay) {
      try { history.replaceState(null, '', base()); } catch { /* file:// */ }
    }
  }

  function deny(id, child) {
    const entry = frames.get(id);
    if (!entry || entry.frame.contentWindow !== child) return false;
    const wasOpen = current === id;
    frames.delete(id);
    entry.frame.remove();
    if (window.EDApp && EDApp.refreshAuth) EDApp.refreshAuth();
    clearLocked();
    if (wasOpen) {
      dismiss();
      openLock(gameById(id));
    }
    return true;
  }

  /* A game that failed to load (the Worker was briefly down, offline) is not
     worth keeping: its frame shows "the game did not load" forever otherwise.
     Dropping it means opening the game again reloads game.html and retries. */
  function discard(id, child) {
    const entry = frames.get(id);
    if (!entry || entry.frame.contentWindow !== child) return false;
    frames.delete(id);
    entry.frame.remove();
    return true;
  }

  window.addEventListener('popstate', (e) => {
    const s = e.state;
    if (s && s.edPlay) show(s.edPlay, s.href);
    else hide();
  });

  /* Every link to a game on the home screen — tiles, the carry-on card, the
     "coming soon" list — opens in the layer. A click with a modifier (new tab)
     is left to the browser. */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="game.html"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(a.getAttribute('href'));
  });

  /* A reload while a game was open comes back to it. */
  function resumeFromHash() {
    const m = location.hash.match(/^#play=(.+)$/);
    if (!m) return;
    const id = decodeURIComponent(m[1]);
    if (!gameById(id)) return;
    const params = new URLSearchParams({ id });
    EDLang.stamp(params);
    const href = `game.html?${params}`;
    try { history.replaceState(null, '', base()); } catch { /* file:// */ }
    open(href);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resumeFromHash);
  else resumeFromHash();

  return { open, close, deny, discard, clearLocked, clearOtherProfiles, get current() { return current; } };
})();
