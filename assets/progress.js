/* Each report is saved before sending. Separate keys keep an acknowledgement
   in one game frame from clearing reports another frame just queued. */
const EDProgress = window.EDProgress = (() => {
  const LEGACY_KEY = 'edgames-progress-queue';
  const PREFIX = 'edgames-progress-event:';
  const BATCH_LIMIT = 20;
  const BODY_LIMIT = 10000;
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

  function parse(value) {
    try { return JSON.parse(value); } catch { return null; }
  }

  function batchSize(pending, sizeOf) {
    let length = '{"entries":[]}'.length;
    let count = 0;
    for (const item of pending.slice(0, BATCH_LIMIT)) {
      length += sizeOf(item) + (count ? 1 : 0);
      if (length > BODY_LIMIT) break;
      count++;
    }
    // An entry that cannot fit by itself must not block the reports behind it.
    return Math.max(1, count);
  }

  async function sendBatch(entries) {
    try {
      await EDAuth.saveProgress(entries);
    } catch (err) {
      if (err.status !== 400 && !(err.status === 413 && entries.length === 1)) throw err;
    }
  }

  async function flush() {
    if (flushing || !navigator.onLine || !EDAuth.user()) return;
    flushing = true;
    queuedDuringFlush = false;
    try {
      let legacy = localStorage.getItem(LEGACY_KEY);
      while (legacy) {
        const entries = parse(legacy);
        const pending = Array.isArray(entries) ? entries : [];
        if (pending.length) {
          await sendBatch(pending.splice(0, batchSize(pending, (entry) => JSON.stringify(entry).length)));
        }
        if (localStorage.getItem(LEGACY_KEY) !== legacy) break;
        legacy = pending.length ? JSON.stringify(pending) : null;
        if (legacy) localStorage.setItem(LEGACY_KEY, legacy);
        else localStorage.removeItem(LEGACY_KEY);
      }
      const pending = Object.keys(localStorage).filter((key) => key.startsWith(PREFIX))
        .map((key) => ({ key, value: localStorage.getItem(key) })).filter(({ value }) => value)
        .map((item) => ({ ...item, entry: parse(item.value) }));
      const playedAt = ({ entry }) => typeof entry?.playedAt === 'string' ? entry.playedAt : '';
      pending.sort((a, b) => playedAt(a).localeCompare(playedAt(b)));
      while (pending.length) {
        const batch = pending.splice(0, batchSize(pending, ({ entry }) => JSON.stringify(entry).length));
        await sendBatch(batch.map(({ entry }) => entry));
        for (const { key, value } of batch) {
          if (localStorage.getItem(key) === value) localStorage.removeItem(key);
        }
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
