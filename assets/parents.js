(() => {
  const byId = (id) => document.getElementById(`parents-${id}`);
  const t = (key) => EDLang.t(`parents.${key}`);
  const fill = (key, values) => t(key).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const strong = (value) => `<strong><bdi>${esc(value)}</bdi></strong>`;
  const dateFormat = new Intl.DateTimeFormat(EDLang.current === 'he' ? 'he' : 'en-GB', {
    day: 'numeric', month: 'short', timeZone: 'UTC',
  });
  const dateText = (day) => dateFormat.format(new Date(day));
  const units = Object.fromEntries(['day', 'hour', 'minute'].map((unit) => [
    unit, new Intl.NumberFormat(EDLang.current, { style: 'unit', unit, unitDisplay: 'long', maximumFractionDigits: 2 }),
  ]));
  const timeFormat = new Intl.ListFormat(EDLang.current);
  const gameName = (id) => EDLang.pick(gameById(id)?.title);

  // These are the step IDs sent by the games that report completion.
  const steps = {
    'first-letter': ['three', 'four', 'similar'],
    'build-a-word': ['short', 'longer', 'spare'],
    'count-the-ducks': ['few', 'ten', 'only'],
    'memory-pairs': ['three', 'six', 'eight'],
    'plus-minus': ['plus', 'minus', 'numbers'],
  };

  function duration(total) {
    const hours = Math.floor(total / 60);
    const minutes = Math.round((total - hours * 60) * 100) / 100;
    if (!hours) return units.minute.format(minutes);
    return timeFormat.format(minutes ? [units.hour.format(hours), units.minute.format(minutes)] : [units.hour.format(hours)]);
  }

  function renderSummary(child, weekStart) {
    const week = child.minutesPerDay.filter(({ date }) => date >= weekStart);
    const weekPasses = child.finished.filter(({ passedAt }) => passedAt.slice(0, 10) >= weekStart);
    const days = new Set([
      ...week.filter(({ minutes }) => minutes > 0).map(({ date }) => date),
      ...weekPasses.map(({ passedAt }) => passedAt.slice(0, 10)),
    ]);
    const total = week.reduce((sum, { minutes }) => sum + minutes, 0);
    const games = child.gamesPlayedThisWeek;
    const onlyGame = games.length === 1 && gameName(games[0]);
    const latest = weekPasses.reduce((last, pass) => !last || pass.passedAt > last.passedAt ? pass : last, null);
    const activity = days.size || games.length
      ? fill('activity', { days: strong(units.day.format(days.size)), time: strong(duration(total)) })
      : t('noActivity');
    const favourite = onlyGame ? fill('onlyGame', { game: strong(onlyGame) }) : t('favouriteUnavailable');
    const title = latest && gameName(latest.gameId);
    const step = latest && (steps[latest.gameId]?.indexOf(latest.level) ?? -1) + 1;
    const level = step ? fill('level', { number: step }) : latest?.level;
    const newest = title && level ? fill('newest', { level: strong(level), game: strong(title) }) : t('noLevel');

    byId('summary-title').innerHTML = fill('summary', { child: `<bdi>${esc(child.nickname)}</bdi>` });
    byId('summary').innerHTML = `<p>${activity}</p>${games.length ? `<p>${favourite}</p>` : ''}<p>${newest}</p>`;
  }

  function renderMinutes(days, weekStart) {
    const peak = Math.max(1, ...days.map(({ minutes }) => minutes));
    const bars = days.map(({ date, minutes }, i) => {
      const current = i === days.length - 1 ? ' aria-current="date"' : '';
      const earlier = date < weekStart ? ' data-earlier' : '';
      const zero = minutes === 0 ? ' data-zero' : '';
      const height = minutes ? Math.max(3, minutes / peak * 100) : 0;
      return `<li${current}${earlier}${zero} style="--bar-height:${height}%"></li>`;
    }).join('');
    const list = days.map(({ date, minutes }) =>
      `<li><time datetime="${esc(date)}">${dateText(date)}</time><span>${units.minute.format(minutes)}</span></li>`).join('');
    const firstDate = days[0] ? dateText(days[0].date) : '';
    const lastDate = days.at(-1) ? dateText(days.at(-1).date) : '';
    byId('minutes').innerHTML = `
      <ul class="parents-bars" aria-hidden="true">${bars}</ul>
      <div class="parents-chart-labels" aria-hidden="true">
        <span>${firstDate}</span><span>${t('today')} · ${lastDate}</span>
      </div>
      <details>
        <summary class="parents-detail-toggle">${t('dailyDetails')}</summary>
        <ul class="parents-daily-list">${list}</ul>
      </details>`;
  }

  function renderSkills(skills) {
    byId('skills').innerHTML = ['maths', 'english', 'logic'].map((area) => {
      const { played, finished } = skills[area];
      const filled = played ? Math.round(6 * finished / played) : 0;
      const cells = Array.from({ length: 6 }, (_, i) => i < filled ? '<i class="filled"></i>' : '<i></i>').join('');
      return `<li class="${area}">
        <span>${EDLang.t(`progress.${area}`)}</span>
        <span class="parents-cells" aria-hidden="true">${cells}</span>
        <span>${fill('completed', { finished, played })}</span>
      </li>`;
    }).join('');
  }

  function renderReport({ profiles, weekStartsOn }) {
    const children = byId('children');
    const buttons = profiles.map((child) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'age-btn';
      button.setAttribute('aria-controls', 'parents-report');
      button.innerHTML = `<span aria-hidden="true">${EDAuth.profileAvatars[child.avatar] || '🙂'}</span><bdi>${esc(child.nickname)}</bdi>`;
      return button;
    });

    function select(index) {
      const child = profiles[index];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      const end = child.minutesPerDay.at(-1)?.date;
      byId('dates').textContent = end ? dateFormat.formatRange(new Date(weekStartsOn), new Date(end)) : '';
      byId('dates').hidden = !end;
      renderSummary(child, weekStartsOn);
      renderMinutes(child.minutesPerDay, weekStartsOn);
      renderSkills(child.skills);
    }

    children.replaceChildren(...buttons);
    buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
    select(Math.max(0, profiles.findIndex(({ id }) => id === EDAuth.activeProfile())));
    children.hidden = false;
    byId('report').hidden = false;
  }

  async function load() {
    const status = byId('status');
    status.textContent = EDLang.t('auth.busy');
    byId('retry').hidden = true;
    try {
      const data = await EDAuth.familyProgress();
      if (data.profiles.length) {
        renderReport(data);
        byId('state').hidden = true;
      } else {
        status.textContent = EDLang.t('family.empty');
        byId('add').hidden = false;
      }
    } catch (error) {
      const signedOut = error.code === 'signed_out';
      status.textContent = signedOut ? EDLang.t('auth.error.signed_out') : t('loadError');
      byId('login').hidden = !signedOut;
      byId('retry').hidden = signedOut;
    }
  }

  EDLang.applyStatic();
  EDGlyphs.inject();
  EDLang.mountToggle();
  for (const id of ['back', 'login', 'add']) {
    const link = byId(id);
    const url = new URL(link.href);
    EDLang.stamp(url.searchParams);
    link.href = url.href;
  }
  byId('retry').addEventListener('click', load);
  void load();
})();
