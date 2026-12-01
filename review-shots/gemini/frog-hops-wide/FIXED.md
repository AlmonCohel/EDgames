# gemini/frog-hops-wide — No scroll found (no code changes needed)

Measured **Frog Hops** (`games/frog-hops.js`) on top of `origin/gemini/report-fixes-7` (`db077eb`) across `1460×640`, `1366×600`, and `1280×560` in both Hebrew (`he`) and English (`en`), across all 3 steps (`Up to 5`, `Up to 10`, `Count it yourself`).

**Result: zero scroll at every measured viewport, language, and step (`scrollHeight === innerHeight`, `diff = 0`).** No application code was changed.

This was already resolved upstream by `SHORT_WIDE` stage fitting in `assets/game-host.js` (added in `4e5162d` and expanded to `max-height: 900px` in `b0a9bb9`), which sets `stage.style.minHeight = '0'` and scales the stage via CSS `zoom` to fit inside short wide windows.

## Measurements (`document.documentElement.scrollHeight` vs `window.innerHeight`)

Measured with real Google Fonts loaded (`document.fonts.status === 'loaded'`), verified identically at both DPR 1 and DPR 2:

| Lang | Viewport | Step | `scrollHeight` | `innerHeight` | Diff | Stage `zoom` |
|---|---|---|---:|---:|---:|---:|
| `he` | `1460×640` | 1 (`עד 5`) | 640 | 640 | 0 | `0.96` |
| `he` | `1460×640` | 2 (`עד 10`) | 640 | 640 | 0 | `0.96` |
| `he` | `1460×640` | 3 (`סופרים לבד`) | 640 | 640 | 0 | `0.96` |
| `he` | `1366×600` | 1 (`עד 5`) | 600 | 600 | 0 | `0.87` |
| `he` | `1366×600` | 2 (`עד 10`) | 600 | 600 | 0 | `0.93` |
| `he` | `1366×600` | 3 (`סופרים לבד`) | 600 | 600 | 0 | `0.93` |
| `he` | `1280×560` | 1 (`עד 5`) | 560 | 560 | 0 | `0.77` |
| `he` | `1280×560` | 2 (`עד 10`) | 560 | 560 | 0 | `0.88` |
| `he` | `1280×560` | 3 (`סופרים לבד`) | 560 | 560 | 0 | `0.88` |
| `en` | `1460×640` | 1 (`Up to 5`) | 640 | 640 | 0 | `0.96` |
| `en` | `1460×640` | 2 (`Up to 10`) | 640 | 640 | 0 | `0.96` |
| `en` | `1460×640` | 3 (`Count it yourself`) | 640 | 640 | 0 | `0.96` |
| `en` | `1366×600` | 1 (`Up to 5`) | 600 | 600 | 0 | `0.87` |
| `en` | `1366×600` | 2 (`Up to 10`) | 600 | 600 | 0 | `0.93` |
| `en` | `1366×600` | 3 (`Count it yourself`) | 600 | 600 | 0 | `0.93` |
| `en` | `1280×560` | 1 (`Up to 5`) | 560 | 560 | 0 | `0.77` |
| `en` | `1280×560` | 2 (`Up to 10`) | 560 | 560 | 0 | `0.88` |
| `en` | `1280×560` | 3 (`Count it yourself`) | 560 | 560 | 0 | `0.88` |

Additional edge cases verified with zero scroll (`scrollHeight === innerHeight`, `scrollWidth === innerWidth`):
- All 3 kid themes (`default`, `princess`, `spiderman`) across all 3 short wide viewports × 2 languages × 3 steps.
- Mid-hop animation after tapping the target lily pad on all 3 short wide viewports × 2 languages.
- Embedded iframe launch via `play.html#play=frog-hops` on all 3 short wide viewports × 2 languages.
- Baseline viewports `390×844` (`scrollHeight=844`, `innerHeight=844`) and `1280×800` (`scrollHeight=800`, `innerHeight=800`).

## Verification shots committed here

- `frog-hops--he-1460x640-step1.png`, `frog-hops--he-1460x640-step2.png`
- `frog-hops--en-1460x640-step1.png`, `frog-hops--en-1460x640-step2.png`
- `frog-hops--he-1366x600-step1.png`, `frog-hops--en-1366x600-step1.png`
- `frog-hops--he-1280x560-step1.png`, `frog-hops--en-1280x560-step1.png`

## Checks run

- `node scripts/smoke-games.mjs` — **177 passed, 0 failed, 0 skipped** (`390px`, `1280px`, `844px`; `frog-hops` has no separate deep-check script)
- `node scripts/shoot-game.mjs frog-hops` — **0 errors, 0 cut-offs, 0 scroll** across all 6 sizes (`phone`, `tablet`, `laptop`, `wide`, `phone-side`, `phone-side-bars`) × 2 languages × 3 steps; screenshots inspected
- `node scripts/check-game-media.mjs` — **OK** (57 games, 0 broken media references, 0 shared files)
