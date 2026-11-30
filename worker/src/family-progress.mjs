const DAY_MS = 86400000;
const AREAS = new Map([['english', 'english'], ['math', 'maths'], ['numbers', 'maths'], ['logic', 'logic']]);

export function progressDates(at) {
  const end = Date.parse(at.slice(0, 10));
  const date = (daysAgo) => new Date(end - daysAgo * DAY_MS).toISOString().slice(0, 10);
  const days = Array.from({ length: 14 }, (_, i) => date(13 - i));
  const weekStart = date((new Date(end).getUTCDay() + 6) % 7);
  return { days, weekStart };
}

export function summarizeProgress({ days, weekStart }, daily, games, levels, subjects) {
  const activity = new Map(days.map((day) => [day, { minutes: 0, gameIds: new Set() }]));
  const thisWeek = new Set();
  const skills = { english: { played: 0, finished: 0 }, maths: { played: 0, finished: 0 }, logic: { played: 0, finished: 0 } };
  const finished = [];
  const stuck = [];
  const finishedGames = new Set();

  for (const { gameId, level, passedAt, retries } of levels) {
    if (passedAt) {
      finished.push({ gameId, level, passedAt });
      finishedGames.add(gameId);
    }
    if (retries >= 3) stuck.push({ gameId, level, retries });
  }
  for (const { gameId, day, minutesPlayed } of daily) {
    const entry = activity.get(day);
    if (!entry) continue;
    entry.minutes += minutesPlayed;
    entry.gameIds.add(gameId);
    if (day >= weekStart) thisWeek.add(gameId);
  }
  for (const { gameId } of games) {
    const area = AREAS.get(subjects.get(gameId));
    if (!area) continue;
    skills[area].played += 1;
    if (finishedGames.has(gameId)) skills[area].finished += 1;
  }

  return {
    gamesPlayedThisWeek: [...thisWeek].sort(),
    minutesPerDay: [...activity].map(([date, { minutes }]) => ({ date, minutes: Math.round(minutes * 100) / 100 })),
    gamesPerDay: [...activity].map(([date, { gameIds }]) => ({ date, gameIds: [...gameIds].sort() })),
    skills,
    finished,
    stuck,
  };
}
