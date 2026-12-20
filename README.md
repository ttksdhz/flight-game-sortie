# Skyline Sortie

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![make.fun rank](https://make.fun/badge/best-flight-game-20261219-1200/ttksdhz/flight-game-sortie/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard)
[![make.fun reward](https://make.fun/badge/best-flight-game-20261219-1200/ttksdhz/flight-game-sortie/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

A complete little flight game in a single HTML file. Chase view over a
procedural valley — meadows, pine woods, a lake, snow-capped hills — with a
lit HUD (compass tape, speed and altitude tapes, throttle / fuel / airframe
gauges, artificial horizon). Thread six amber rings in order, mind the fuel
and the airframe, then bring her home and land on the strip.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network requests, no build step.

- **Steer** — `W A S D`, arrow keys, or move the mouse
- **Throttle** — `Shift` / `Ctrl`, `F` / `V`, or the mouse wheel
- **Brake** — `Space`
- **Pause** — `P` · **Mute** — `M` · **Start / fly again** — `Enter` or click

## The sortie

1. Follow the amber marker and thread each ring in order — 200 points, or 300
   for a dead-centre pass.
2. Fuel burns faster at full throttle; a stall (under ~66 kt) drops the nose.
3. Rough arrivals damage the airframe; flying into terrain ends the sortie.
4. After the last ring, turn home and land on the runway: aligned, gentle
   sink rate, under ~180 kt. Landing, leftover fuel, time and a clean
   airframe all add to the score, graded D to S.

Engine sound is synthesized with WebAudio and starts on your first key press
or click.

## Screenshots

`?shot=start|play|end&seed=1` on `game/index.html` renders the title, a
mid-sortie frame, and the debrief for screenshots.

## License

MIT — see [LICENSE](LICENSE).
