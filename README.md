[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/sriwedari577/ada-and-the-bottled-weather/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/sriwedari577/ada-and-the-bottled-weather/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# Ada and the Bottled Weather

A complete, original point-and-click adventure game, played with mouse
and keyboard in a desktop browser, from static files with no network
request. All art is painted in code on a canvas; sounds are short
WebAudio synth blips.

Ada, apprentice weather-bottler, must reopen her grandmother's floating
night-market stall before dawn. Three scenes (the stall, the canal
dock, the lighthouse steps), four story-driven puzzles solved from
dialogue clues and scene details, eight pictured inventory items,
Captain Brine — an NPC who remembers what Ada looked at, gave him, and
did — and two endings: the stall reopens at dawn, or dawn is missed.

## How to play

Serve `game/` with any static HTTP server and open `game/index.html`,
for example:

```
node serve.js
```

Click a glowing hotspot, or press Tab / arrow keys to move focus and
Enter or Space to use it. Click an inventory item to select it, then a
hotspot to use it, or another item to combine. I focuses the satchel,
H shows a hint, M toggles sound, Esc clears the selection, R restarts
after an ending.

The dawn clock runs from 03:50 to 06:00. Looking, taking and using
things cost a few minutes; resting on the bench costs 35. Finish all
four puzzles and open the stall before 06:00 — or dawdle, and dawn is
missed.

## Capture states

`game/index.html?shot=cover`, `?shot=dialogue`, `?shot=puzzle` and
`?shot=ending` put the game in deterministic states used for the
screenshots in `screenshots/`.

## Layout

- `game/index.html` — the page
- `game/src/main.js` — boot, render loop and on-screen panels
- `game/src/config.js` — sizes, clock, item catalogue, true counts
- `game/src/state.js` — the single game state
- `game/src/input.js` — mouse and keyboard, cursor verbs
- `game/src/paint.js` — shared drawing helpers and characters
- `game/src/scenes/` — one file per scene: painting and hotspots
- `game/src/puzzles/puzzles.js` — hotspot actions and puzzle solutions
- `game/src/dialogue/dialogue.js` — Captain Brine, including his memory
- `game/src/inventory/inventory.js` — selection and combining
- `game/src/hints/hints.js` — context hints
- `game/src/endings/endings.js` — the two endings and the dawn clock
- `game/src/audio/audio.js` — WebAudio synth sounds
- `game/src/shots.js` — deterministic screenshot states
- `main.ts` — copies `game/` and `screenshots/` to the output and
  writes `dossier.json` with `vendor/makefun-game.ts`
