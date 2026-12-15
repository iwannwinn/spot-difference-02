# Mirrorlight — Eight Rooms of Almost

A spot-the-difference game with eight hand-painted canvas scenes
(Harbor Dawn, Orchard Cottage, Night Market, Alpine Cabin, Desert Oasis,
Coral Reef, Pinewick Station, Firefly Forest), nine differences per scene,
72 in total.

Features: markers on both panels, a big remaining counter, a visible
countdown with wrong-click time penalties, streak bonuses, three hints per
scene, a 2.1x magnifier lens, full keyboard play (arrows/WASD, Tab, Enter,
H, M, Esc, 1-8), a scene map with star progress, synthesized sound effects,
and a grand-finale screen. Deep link with `?scene=3` to jump into a room.

Open `game/index.html` through any static server to play. `main.ts` copies
`game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes `dossier.json`.

MIT licensed; all art, names and sounds are original.
