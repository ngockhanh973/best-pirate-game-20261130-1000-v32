# Velvet Meridian — a pirate game of dusk, charts and one good broadside

**Identity: VELVETDUSK.** A plum dusk sky over a deep teal charted sea, parchment
panels, and one gold cannon arc as the single bold note. The same dusk look runs
through all four shots: one sea, one ship, one enemy, one chart.

## The game

You are the Velvet Meridian, a three-sailed merchantman turned privateer, working
the six ports of a hand-drawn chart. One voyage, four beats:

1. **Sail** — helm the ship under a dusk moon. The first broadside misses: the
   arc bends with the heel and the shot goes wide.
2. **Port** — at Copperlaw Reach, pick 1 of 3: cacao (+12 crates, −180g, heel
   14° → 20°), powder (+8 kegs, −140g, reload 3.6s → 1.6s), or crew (+6 hands,
   −200g). The cacao load is the voyage that pays.
3. **Battle** — dump six crates overboard to level the guns (heel 20° → 9°,
   speed 7.8 → 8.4 kn), then fire. Two volleys, powder 8 → 6, and the gold arc
   drops straight onto the rings: prize +1,400g, enemy hull 42%, one kill.
4. **Tally** — the ledger adds up: 1,240 − 180 + 1,400 + 640 − 240 = **2,860g**,
   and the next voyage offers three new headings.

## Controls

- **WASD / arrows** — helm (heel and speed)
- **D** — sail on to the next scene
- **1 / 2 / 3** — pick a port card, **Enter** to buy
- **C** — dump cargo to level the guns
- **Space** — fire the guns
- **R** — restart the voyage

## The canon (every number on screen comes from here)

Gold 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240). Prize =
100 hull × 14g. Cargo = 18×35 + 2×5 = 640. Wages = 24×10 = 240. Heel
14° → 20° → 9°. Wind NW 14 kt → W 18 kt. Ballast 44t/120t (37%) → 60t/120t
(50%). Cacao 12 → 24 → 18. Powder 8 → 6. Hull 100% → 31%. Ports 1/6 → 2/6.
Kills 0 → 1.

## Screenshots

The four pictures under `screenshots/` are renders of this game's own code:
each one stages the same key sequence a player presses (`?shot=1` … `?shot=4`),
so no shot is drawn separately from the game. Shot 3 is the after-battle
state — GOLD 2,460, CACAO 18, POWDER 6 — reached by playing D, 1, Enter, D,
C, Space.

## Play

Open `game/index.html` in a desktop browser. No network requests, no build
step — plain static files. `main.ts` (Node 22) copies `game/` and
`screenshots/` to the output directory and writes the dossier.

## Tokens

Sea deep `#0B3233`, sea `#0E3F3E`, dusk plum `#2E1838`, horizon ember
`#E07B39`, parchment `#F2E2B6`, ink `#2A1A12`, gold `#E8B34B`, crimson
`#C0392B`, sail cream `#F6EED6`. Type is Georgia/serif throughout; boldness is
spent in exactly one place — the thick gold cannon arc.
