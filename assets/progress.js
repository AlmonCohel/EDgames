/* Each child's progress, queued here and sent to the Worker when there is a
   connection — a game is never made to wait on the network for this.

   Nothing is kept unless a grown-up is signed in and a profile is chosen
   (EDAuth.activeProfile()); a guest or an undecided profile has nothing of
   its own to save, on purpose (docs/ACCOUNTS.md: accounts belong to the
   grown-up). The queue lives in localStorage, keyed by profile and game, so a
   game finished offline is still there to send next time the site opens. */

const EDProgress = window.EDProgress = (() => {
  const QUEUE_KEY = 'edgames-progress-queue';
  const FLUSH_MS = 2 * 60 * 1000;

  const readQueue = () => {
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY)) || []; } catch { return []; }
  };
  const writeQueue = (queue) => {
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(queue)); } catch { /* then this tab forgets it */ }
  };

  const union = (a, b) => (a || b ? [...new Set([...(a || []), ...(b || [])])] : undefined);

  function enqueue(entry) {
    const queue = readQueue();
    const i = queue.findIndex((e) => e.profileId === entry.profileId && e.gameId === entry.gameId);
    if (i === -1) { queue.push(entry); writeQueue(queue); return; }
    queue[i] = {
      ...queue[i],
      ...entry,
      minutesPlayed: (queue[i].minutesPlayed || 0) + (entry.minutesPlayed || 0),
      wordsMet: union(queue[i].wordsMet, entry.wordsMet),
      wordsMastered: union(queue[i].wordsMastered, entry.wordsMastered),
    };
    writeQueue(queue);
  }

  /* Called by game-host.js: once for the minutes played whether or not the
     game itself has anything to say, and again by a game's own finish screen
     with whatever of level/stars/score/wordsMet/wordsMastered it has. */
  function record(gameId, details = {}) {
    const profileId = EDAuth.activeProfile();
    if (!profileId) return;
    enqueue({ profileId, gameId, ...details });
    flush();
  }

  let flushing = false;
  async function flush() {
    if (flushing || !navigator.onLine) return;
    const queue = readQueue();
    if (!queue.length) return;
    flushing = true;
    try {
      await EDAuth.familyCall('POST', '/me/progress', { entries: queue });
      writeQueue([]);
    } catch { /* still queued; the next flush tries again */ }
    flushing = false;
  }

  window.addEventListener('online', flush);
  setInterval(flush, FLUSH_MS);
  flush();

  return { record, flush };
})();
