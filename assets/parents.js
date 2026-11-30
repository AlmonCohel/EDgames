(() => {
  const byId = (id) => document.getElementById(`parents-${id}`);
  const t = (key) => EDLang.t(`parents.${key}`);
  const fill = (key, values) => t(key).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const strong = (value) => `<strong><bdi>${esc(value)}</bdi></strong>`;
  const dateFormat = new Intl.DateTimeFormat(EDLang.current === 'he' ? 'he' : 'en-GB', {
    day: 'numeric', month: 'short', timeZone: 'UTC',
  });
  const weekdays = new Intl.DateTimeFormat(EDLang.current, { weekday: 'long', timeZone: 'UTC' });
  const minutesFormat = new Intl.NumberFormat(EDLang.current, {
    style: 'unit', unit: 'minute', unitDisplay: 'short', maximumFractionDigits: 2,
  });
  const dayMs = 86400000;
  const gameName = (game) => EDLang.pick(game.title);

  // These are the step IDs sent by the games that report completion.
  const steps = {
    'first-letter': ['three', 'four', 'similar'],
    'build-a-word': ['short', 'longer', 'spare'],
    'count-the-ducks': ['few', 'ten', 'only'],
    'memory-pairs': ['three', 'six', 'eight'],
    'plus-minus': ['plus', 'minus', 'numbers'],
  };

  function levelText(pass) {
    const number = (steps[pass.gameId]?.indexOf(pass.level) ?? -1) + 1;
    return number ? fill('levelPassed', { number }) : t('levelPassedUnknown');
  }

  function gameChip(game) {
    const art = EDCovers.has(game.id)
      ? EDCovers.art(game.id).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')
      : EDScenes.picture(game);
    return `<li class="parents-game"><span class="parents-cover" aria-hidden="true">${art}</span><bdi>${esc(gameName(game))}</bdi></li>`;
  }

  function renderDay(date, today, minutes, games, passes) {
    const future = date > today;
    const played = minutes > 0 || games.length > 0 || passes.length > 0;
    const status = future ? t('upcoming') : played ? minutesFormat.format(minutes) : t('noPlay');
    const current = date === today ? ' aria-current="date"' : '';
    const highlights = passes.map(pass => {
      const game = gameById(pass.gameId);
      const text = game ? fill('gameLevelPassed', {
        game: `<bdi>${esc(gameName(game))}</bdi>`,
        level: esc(levelText(pass)),
      }) : esc(levelText(pass));
      return `<li>${text}</li>`;
    }).join('');
    return `<li class="parents-day${played ? '' : ' parents-day-empty'}"${current}>
      <div class="parents-day-header">
        <time datetime="${date}"><strong>${weekdays.format(new Date(date))}</strong> ${dateFormat.format(new Date(date))}</time>
        <span class="parents-day-time">${status}</span>
      </div>
      ${games.length ? `<ul class="parents-game-list" role="list">${games.map(gameChip).join('')}</ul>` : ''}
      ${highlights ? `<ul class="parents-highlights" role="list">${highlights}</ul>` : ''}
    </li>`;
  }

  function renderSummary(onlyGame, latest) {
    const favourite = onlyGame ? fill('onlyGame', { game: strong(gameName(onlyGame)) }) : t('favouriteUnavailable');
    const game = latest && gameById(latest.gameId);
    const level = game
      ? fill('gameLevelPassed', { game: strong(gameName(game)), level: esc(levelText(latest)) })
      : latest ? esc(levelText(latest)) : t('noLevel');
    const subject = (game || onlyGame)?.subject;
    const idea = ({
      numbers: 'togetherCount', math: 'togetherCount', english: 'togetherEnglish', logic: 'togetherMemory',
    })[subject] || 'togetherDefault';

    byId('summary').innerHTML = `
      <div class="parents-card"><dt>${t('favourite')}</dt><dd>${favourite}</dd></div>
      <div class="parents-card"><dt>${t('newThisWeek')}</dt><dd>${level}<small>${t('wordsUnavailable')}</small></dd></div>
      <div class="parents-card"><dt>${t('together')}</dt><dd>${t(idea)}</dd></div>`;
  }

  function renderWeek(child, weekStartsOn) {
    // The API dates and pass timestamps are UTC. Display Sunday–Saturday;
    // the API's distinct game list covers Monday through its latest UTC date.
    const today = child.minutesPerDay.at(-1).date;
    const end = new Date(today);
    const sunday = end.getTime() - end.getUTCDay() * dayMs;
    const dates = Array.from({ length: 7 }, (_, i) => new Date(sunday + i * dayMs).toISOString().slice(0, 10));
    const minutes = new Map(child.minutesPerDay.map(day => [day.date, day.minutes]));
    const passes = child.finished.filter(({ passedAt }) => {
      const date = passedAt.slice(0, 10);
      return date >= dates[0] && date <= today;
    }).sort((a, b) => b.passedAt.localeCompare(a.passedAt));
    const weeklyIds = weekStartsOn >= dates[0] ? child.gamesPlayedThisWeek : [];
    const knownIds = new Set([...weeklyIds, ...passes.map(pass => pass.gameId)]);
    const games = [...knownIds].map(gameById).filter(Boolean);
    const dated = new Set();

    byId('week').innerHTML = dates.map(date => {
      const dayPasses = passes.filter(pass => pass.passedAt.startsWith(date));
      const ids = new Set(dayPasses.map(pass => pass.gameId));
      const total = minutes.get(date) ?? 0;
      // A single game in the API's week makes its daily minutes attributable.
      if (total > 0 && date >= weekStartsOn && weeklyIds.length === 1) ids.add(weeklyIds[0]);
      ids.forEach(id => dated.add(id));
      return renderDay(date, today, total, [...ids].map(gameById).filter(Boolean), dayPasses);
    }).join('');
    const undated = games.filter(game => !dated.has(game.id));
    byId('games').innerHTML = undated.map(gameChip).join('');
    byId('week-games').hidden = undated.length === 0;
    byId('title').innerHTML = fill('childWeek', { child: `<bdi>${esc(child.nickname)}</bdi>` });
    byId('dates').textContent = dateFormat.formatRange(new Date(dates[0]), new Date(dates[6]));
    byId('dates').hidden = false;
    byId('total').textContent = minutesFormat.format(dates.reduce((sum, date) => sum + (minutes.get(date) ?? 0), 0));
    byId('total').hidden = false;
    // Sunday minutes are outside the API list for the displayed week. Even
    // with a dated pass, other Sunday games may have contributed minutes.
    const onlyGame = knownIds.size === 1 && !minutes.get(dates[0]) ? games[0] : null;
    renderSummary(onlyGame, passes[0]);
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
      renderWeek(child, weekStartsOn);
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
  EDCovers.inject();
  EDScenes.inject();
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
