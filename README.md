# Roulette Simulator

Classic European roulette you can play in your browser, just for fun.

Pick a table, place your chips, and watch the wheel decide.
Every game uses **play money only**. There are no deposits, no withdrawals and nothing to buy, so you can enjoy the game with nothing at stake.

![A roulette table during the betting phase](docs/screenshots/game.png)

## What you get

- **A real European wheel:** 37 pockets, from 0 to 36, in the same order as a casino wheel.
- **Lucky numbers:** after betting closes, up to five lucky numbers light up. Win on one with a single-number bet and your payout is multiplied by 50 to 200.
- **Eight themed tables:** Classic, Dark Magic, Fairy Wheel, Pink Lounge, Ruby Table, Palm Table, Royal Table and Sky Lounge.
- **Every popular bet:** single numbers, splits, streets, corners, lines, dozens, columns, red or black, odd or even, and high or low. The racetrack adds neighbours, tiers, orphelins and voisins.
- **Statistics:** recent results, hot and cold numbers, and how often red, black, odd, even and each dozen came up.
- **Handy tools:** undo, double, favourite bets, repeat last bet, and table chat.
- **Plays on any screen:** desktop, tablet, and phone in landscape or portrait.

## How to play

1. Sign in with any player name. The demo password is `demo`.
2. Choose a table in the lobby.
3. Pick a chip value at the bottom of the screen.
4. Tap the board to place chips while the timer counts down. You have 45 seconds each round.
5. When betting closes, the lucky numbers are drawn and the ball lands.
6. Winnings are added to your balance straight away, and the next round begins.

You start with 5,000 chips.

![The lobby with the themed tables](docs/screenshots/lobby.png)

## Payouts

| Bet | Covers | Pays |
| --- | --- | --- |
| Single number | 1 number | 35 to 1 (times 50 to 200 on a lucky number) |
| Split | 2 numbers | 17 to 1 |
| Street | 3 numbers | 11 to 1 |
| Corner | 4 numbers | 8 to 1 |
| Line | 6 numbers | 5 to 1 |
| Dozen or column | 12 numbers | 2 to 1 |
| Red or black, odd or even, 1-18 or 19-36 | 18 numbers | 1 to 1 |

If the ball lands on 0, only bets that cover 0 win.

## Getting started

Roulette Simulator runs on your own computer and needs no internet connection.
You need [Node.js](https://nodejs.org) 18 or newer and [PostgreSQL](https://www.postgresql.org) with an empty database named `roulette`.

```bash
cd backend && npm install && npm run build && npm start
cd frontend && npm install && npm start
```

Run the two commands in separate terminal windows, then open http://localhost:3000 in your browser.
If your database uses a different login than the PostgreSQL default, the developer guide shows where to set it.

Developers can find setup options, the game protocol and known issues in the [developer guide](docs/DEVELOPMENT.md).

## License

Free to use under the MIT License. See [LICENSE](LICENSE).
