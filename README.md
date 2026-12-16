# Night Market Twins

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/andriseptiansss/spot-difference-rebuild-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/andriseptiansss/spot-difference-rebuild-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for the [make.fun spot the difference bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

I drew three little scenes on a canvas and hid the changes in plain sight. First one's a noodle stall at night, cat sitting by the crates. Then a small station with pigeons on the platform. Last one's a greenhouse corner. Five differences in the first scene, six in the second, seven in the third. I kept missing the cat's collar myself when I tested it, which felt about right.

Click either picture when you spot something. A green ring marks it on both sides. Wrong clicks take 5 seconds off the clock, and that stings more than you'd think near the end. You've got 3 hints per scene. Press H and a dashed ring pulses around one you haven't found. Hints cost 40 points. Quick finds in a row pay extra.

Keys: H for a hint, P pauses, R restarts the scene, M turns the beeps off. Arrow keys move a crosshair if you'd rather not use the mouse, Tab switches sides, Enter marks the spot.

## Run it

Serve the game folder with any static server and open it in a browser:

```
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080. No build step, nothing loads from the network.

To hand it in the make.fun way:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`.

## Files

- `game/index.html` is the page, just a canvas.
- `game/src/levels.js` holds the three scenes and where each difference sits.
- `game/src/draw.js` paints the scenes. Left side is the original, right side gets the changes.
- `game/src/game.js` runs the clock, score, clicks and screens.
- `game/src/sound.js` makes the little beeps.
- `main.ts` is the hand-in program.
- `screenshots/` has four shots I took of the game running.

MIT license, see LICENSE.
