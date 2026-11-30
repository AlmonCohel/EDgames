# Family screens: Almon's picks (FINAL 2026-11-30)

Open `index.html` in a browser (tabs "1 · Who's playing?" and "2 · Parent page").
Build ONLY option **C** of each. A and B are rejected (an earlier note said A; that is replaced).

- Who's playing? = **C · The console knows who's playing**: no separate picker screen. The console opens straight to the games. A yellow player chip in the console top bar shows the active child (avatar + nickname + ▾). Tapping it opens a dropdown: one row per child profile (avatar on their colour, nickname, "last game"), the active one outlined in console orange, a "+ ילד נוסף" row (max 5) and a "🔒 אזור הורים" row. Each child has their own console colour theme (reuse the existing kid themes / --console-* tokens), so switching child recolours the console. Free/guest users see no chip.
- Parent page = **C · The week strip**: console bar in parents mode ("ED-DECK · אזור הורים"), children as a segmented switch like the age filter, then 7 day columns (Sun–Sat; on a phone the days become rows): minutes that day (or "didn't play" as a dashed empty day), the covers of the games played, and highlights such as a new level or new English words. Under it, summary chips: favourite game, what's new this week, one thing to do together. Today's column outlined in console orange.
- Every card straight, console card style. No yellow or tilted sticky notes.
- Use the real console CSS (assets/styles.css --console-* tokens), not the landing-page look.
