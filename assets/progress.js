/* Each report is saved before sending. Separate keys keep an acknowledgement
   in one game frame from clearing reports another frame just queued. */
const EDProgress = window.EDProgress = (() => {
  const LEGACY_KEY = 'edgames-progress-queue';
  const PREFIX = 'edgames-progress-event:';
  const FLUSH_MS = 2 * 60 * 1000;
  const MINUTE_MS = 60000;
  const DAY_MS = 24 * 60 * MINUTE_MS;
  let flushing = false;
  let queuedDuringFlush = false;

  function enqueue(profileId, gameId, details) {
    const eventId = crypto.randomUUID();
    const entry = { ...details, eventId, profileId, gameId };
    localStorage.setItem(PREFIX + eventId, JSON.stringify(entry));
    if (flushing) queuedDuringFlush = true;
  }

  function record(profileId, gameId, details) {
    if (!profileId || EDAuth.activeProfile() !== profileId) return;
    try { enqueue(profileId, gameId, { ...details, playedAt: new Date().toISOString() }); } catch { return; }
    void flush();
  }

  function recordTime(profileId, gameId, startedAt, stoppedAt) {
    if (!profileId || EDAuth.activeProfile() !== profileId) return;
    try {
      for (let from = startedAt; from < stoppedAt;) {
        const midnight = (Math.floor(from / DAY_MS) + 1) * DAY_MS;
        const to = Math.min(stoppedAt, midnight, from + 180 * MINUTE_MS);
        enqueue(profileId, gameId, {
          playedAt: new Date(from).toISOString(),
          minutesPlayed: (to - from) / MINUTE_MS,
        });
        from = to;
      }
    } catch { /* storage is unavailable */ }
    void flush();
  }

  async function flush() {
    if (flushing || !navigator.onLine || !EDAuth.user()) return;
    flushing = true;
    queuedDuringFlush = false;
    try {
      let legacy = localStorage.getItem(LEGACY_KEY);
      while (legacy) {
        const pending = JSON.parse(legacy);
        if (pending.length) await EDAuth.saveProgress(pending.splice(0, 20));
        if (localStorage.getItem(LEGACY_KEY) !== legacy) break;
        legacy = pending.length ? JSON.stringify(pending) : null;
        if (legacy) localStorage.setItem(LEGACY_KEY, legacy);
        else localStorage.removeItem(LEGACY_KEY);
      }
      const pending = Object.keys(localStorage).filter((key) => key.startsWith(PREFIX))
        .map((key) => [key, localStorage.getItem(key)]).filter(([, value]) => value)
        .sort((a, b) => JSON.parse(a[1]).playedAt.localeCompare(JSON.parse(b[1]).playedAt));
      while (pending.length) {
        const batch = [];
        let length = 20;
        while (pending.length && batch.length < 20 && length + pending[0][1].length + 1 <= 10000) {
          const item = pending.shift();
          batch.push(item);
          length += item[1].length + 1;
        }
        if (!batch.length) break;
        await EDAuth.saveProgress(batch.map(([, value]) => JSON.parse(value)));
        for (const [key] of batch) localStorage.removeItem(key);
      }
    } catch { queuedDuringFlush = false; /* still queued; the next flush tries again */ }
    flushing = false;
    if (queuedDuringFlush) void flush();
  }

  window.addEventListener('online', flush);
  setInterval(flush, FLUSH_MS);
  void flush();

  return { record, recordTime, flush };
})();
