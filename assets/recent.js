/* The last game this browser opened, which is what the big card at the top of
   the home screen offers to carry on with.

   Keep one game per child profile. The original device-wide entry still serves
   guest and free play. It has no child attached, so a family console does not
   use it as a child's history.

   Written by game.html, read by play.html, which is why it is its own file. */

const RECENT_KEY = 'edgames-last-played';
const recentKey = (profileId) => profileId ? `${RECENT_KEY}:${profileId}` : RECENT_KEY;

const EDRecent = {
  /* localStorage throws rather than returns null in a few browsers on file://
     and in private windows, and the site is meant to work from a file. */
  read() {
    const profileId = EDAuth.activeProfile();
    if (!profileId && EDAuth.hasFamily()) return null;
    try { return localStorage.getItem(recentKey(profileId)); } catch { return null; }
  },

  /* setId is optional — a game with no sets has nothing to remember beyond
     its id. Stored as id and setId joined by a separator a game id can't
     contain, so an older visit's plain id still reads back fine. */
  write(id, setId, profileId) {
    if (profileId !== EDAuth.activeProfile() || (!profileId && EDAuth.hasFamily())) return;
    const value = setId ? `${id}|${setId}` : id;
    try { localStorage.setItem(recentKey(profileId), value); } catch { /* then the card simply stays hidden */ }
  },

  /* The catalog is the authority: an id from an older visit whose game has
     since been renamed, or gone back to being built, is not offered. Nor is one
     this visitor can no longer open, after signing out or changing plan. */
  game() {
    const [id, setId] = (this.read() || '').split('|');
    const g = gameById(id);
    return g && g.status === 'ready' && EDAuth.canPlay(g) ? { ...g, lastSetId: setId } : null;
  },
};
