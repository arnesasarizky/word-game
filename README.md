[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/arnesasarizky/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/arnesasarizky/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# BLENDSMITH

An original word game for the make.fun bounty
**u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01** — "Build a Word Game People Want to Play".

## The game

Two everyday words melt into one new word. Your job: find the pair, forge the blend.

- **Read the clue.** It describes one brand-new word (e.g. "the meal at 11 a.m.").
- **Pick TWO tiles** from a 3×3 grid — the two words that melt into it
  (breakfast + lunch = **brunch**). Click, or press 1–9.
- **Forge it.** A right pair scores 100 + a streak bonus. A wrong pair costs 5 seconds.
- **10 rounds, 90 seconds.** Every board hides exactly ONE true blend — the other
  tiles are decoys, and some of them look like they belong together.

The twist is the wordplay itself: portmanteau-forging, not another Wordle clone.
40 hand-written blend puzzles, a blend book of every word you forge, best streak
and accuracy on the game-over screen, instant restart (R), synthesized WebAudio
bleeps — no external assets, no network requests, fully offline.

## Play

Serve `game/` from any static server and open `index.html`, e.g.:

```sh
cd game && python3 -m http.server 8080
```

Keyboard (1–9 to pick tiles, Enter to continue, R to restart, Esc for menu)
+ mouse.

## Layout

- `game/index.html` + `game/style.css` — the page and its warm paper-and-ink look.
- `game/src/` — one job per file: `config`, `data` (40 blend puzzles),
  `rng` (seeded shuffle), `game` (pure rules), `render`, `input`, `audio`,
  `shots` (deterministic screenshot states), `main` (bootstrap).
- `main.ts` — the entry program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-game.ts`.
- `screenshots/` — 4 real renders of the game's own code.

## License

MIT — see `LICENSE`.
