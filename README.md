# Starforge Station — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/wenliZ1996/starforge-station/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/wenliZ1996/starforge-station/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)'s
"Make the best spot the difference game" bounty.

The station scanner duplicated every deck scan — and introduced ten
glitches into each copy. Compare the original and duplicated scans side
by side, ring every glitch in both, and restore the station before the
scanner dims.

![Docking Bay, mid-game](screenshots/1-docking-bay.jpg)

## The decks

1. **Docking Bay** — the rocket SF-9, its cat pilot, a ringed planet,
   cargo crates and the supervisor cat.
2. **Hydroponics Dome** — dawn over the O₂ garden: a giant bloom,
   bees, a watering bot, a pond frog and spotted mushrooms.
3. **Command Bridge** — a hologram planet, the captain's chair, the
   officer robot and one mug of cocoa.

Every scene is painted from code on canvas: the game ships no image or
sound files, loads nothing from the network, and runs offline from
static files in a desktop browser.

## How to play

Open `game/index.html` in a desktop browser (or serve the folder, e.g.
`python3 -m http.server -d game`).

- **Click** a glitch in either scan. Found glitches are ringed in both
  copies, catalogued below the scans, and counted down in the big
  "still hidden" counter between them.
- **Arrows / WASD** move the scanner reticle, **Tab** switches scans,
  **Enter** marks. **1–3** jump between decks.
- **H** hint: the scanner lamp circles one hidden glitch (−50).
- **B** blink compare: the original flickers into the duplicate so
  changes jump out (−40). Three hints and three blinks per deck.
- **P** pause (scans covered, clock stopped), **R** restart,
  **M** mute the synthesised chimes.
- Wrong clicks cost 5 seconds and 25 points and break your streak.
  Streaks pay +25 per link, and finishing early banks a time bonus and
  up to three stars per deck.

## Layout

- `game/index.html`, `game/styles.css` — the scanner console.
- `game/src/decks.js` — the three deck scans and their ten glitches each.
- `game/src/paint.js` — shared canvas painting helpers.
- `game/src/main.js` — game state, marking, timer, hints, rendering.
- `game/src/audio.js` — WebAudio chimes, no audio files.
- `screenshots/` — real browser renders (`?shot=cover|dome|bridge|win`
  poses the same moments).
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in program:
  `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the game, screenshots and
  `dossier.json` to `out/`.

## License

MIT — see [LICENSE](LICENSE).
