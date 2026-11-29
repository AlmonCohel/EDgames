/* The plan dialog is shared by the grid and a directly opened game. */
function openLock(game) {
  const tier = tierById(gameTier(game));
  const dialog = document.getElementById('lock-dialog');
  const signedIn = Boolean(EDAuth.user());
  const q = new URLSearchParams({ view: signedIn ? 'account' : 'signup', plan: tier.id, next: game.id });
  EDLang.stamp(q);
  document.getElementById('lock-cover').innerHTML = EDCovers.has(game.id) ? EDCovers.art(game.id) : EDScenes.picture(game);
  document.getElementById('lock-title').textContent = EDLang.t('lock.title').replace('{plan}', EDLang.pick(tier.name));
  document.getElementById('lock-text').textContent = EDLang.t('lock.text');
  const go = document.getElementById('lock-go');
  go.textContent = EDLang.t(signedIn ? 'lock.upgrade' : 'lock.signup');
  go.href = `account.html?${q}`;
  dialog.showModal();
}

document.addEventListener('click', (event) => {
  if (event.target.closest('#lock-close')) document.getElementById('lock-dialog').close();
});
