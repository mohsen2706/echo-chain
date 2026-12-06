# Echo Chain

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mohsen2706/echo-chain/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mohsen2706/echo-chain/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built for the make.fun bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

**Echo Chain** — the word chain game where every word has to echo the last one.
A word starts the chain; you type a real word that shares at least **2 letters**
with it. The shared letters glow green and score. Chain **10 echoes** before the
90-second clock runs out to win. A word that shares nothing is a strike —
**3 strikes** end the round.

## How to play

1. A starting word appears (for example `LIGHT`).
2. Type a real English word that shares at least 2 letters with it
   (`NIGHT` shares `I · G · H · T` — the echo glows green and scores).
3. Every new word must echo the word before it, so the chain keeps moving.
4. Chain 10 echoes before the 90-second clock runs out to win.
5. A word with no echo is a strike. 3 strikes end the round.

## Scoring

- Each echo scores the number of shared letters (2–5 points).
- Long words (6+ letters) earn +1.
- A hint costs −3 points.
- Your best score is saved on your device.

## Controls

| Action | Keyboard | Mouse |
| --- | --- | --- |
| Type letters | A–Z | On-screen keyboard |
| Submit a word | Enter | ENTER button |
| Erase / clear | Backspace / Esc | CLEAR button |
| Hint (−3 points) | H | HINT button |
| Pause | P | — |
| Start / play again | Space | START / PLAY AGAIN button |

Leaving the tab pauses a running game. The title screen shows the full rules,
so the game explains itself before the first word.

## The wordplay twist

Most word games ask you to *find* a hidden word. Echo Chain asks you to
*keep a chain alive*: the only thing that matters is the overlap between two
words, and every word you play becomes the next constraint. A long word is a
tempting score, but it leaves awkward letters for the next link; a short word
is safe, but it scores less. The interesting move is the one that echoes
loudly *and* leaves a friendly word behind — `TRACE` after `RACE` keeps the
`R · A · C · E` alive, while `QUIZ` after `QUICK` kills the chain. The word
list is 2,308 common English words (3–7 letters), so the vocabulary is fair
and the game is about the link, not the dictionary.

## Running it

No build step, no install, no network. Open `game/index.html` in desktop
Chrome (or serve `game/` with any static server — `node serve.ts` works) and
play with keyboard or mouse.

`?seed=N` fixes the starting word (useful for reproducing a round).
`?shot=start|play|end` stages a scene for screenshots.

## Files

- `game/index.html` — the page (canvas + status line).
- `game/src/config.js` — tuning: timer, strikes, win length, scoring, palette.
- `game/src/words.js` — the 2,308-word list and the echo helpers.
- `game/src/random.js` — seeded random (mulberry32) for reproducible rounds.
- `game/src/world.js` — the rules: submit, strikes, hints, clock, scoring.
- `game/src/input.js` — keyboard + on-screen keyboard, one action queue.
- `game/src/render.js` — all drawing: title, play, paused and game-over screens.
- `game/src/shots.js` — staged scenes used for the screenshots.
- `game/src/main.js` — boot and the one game loop.
- `screenshots/` — the three submission screenshots (how-to, round in progress,
  round complete).
- `main.ts` — the make.fun hand-in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json`.

## License

MIT — see [LICENSE](LICENSE).
