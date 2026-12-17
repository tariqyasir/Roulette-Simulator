# Roulette Simulator

A **play-money** European roulette game: a real-time game server plus a responsive web client.
It began as a live-dealer table driven by a physical wheel controller and a video stream.
This version replaces both with software, so the whole game runs on one machine with no network access.
A **wheel simulator** sends the same messages the hardware controller sent.

There is no real money anywhere: balances are chips, and there are no deposits, withdrawals or payments.

| Folder      | What it is                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------- |
| `backend/`  | Game server: Node, Express, `ws` WebSocket server, Sequelize on PostgreSQL, wheel simulator |
| `frontend/` | Web client: React 18 (Create React App), Tailwind, d3 statistics, desktop/tablet/mobile layouts |

## Features

- European wheel with 37 pockets. You can bet on the main board (straight, split, street, corner, line, columns, dozens, even-money) and on the racetrack (neighbours, tiers, orphelins, voisins, zero).
- **Lucky numbers.** After betting closes, 1 to 5 random numbers get a 50x to 200x multiplier on straight-up bets.
- Round flow is pushed over a WebSocket: place your bets, ball started (45 s countdown), betting closing, bets closed, bonus round, winning number, result.
- The server stores bets and pays them out when the winning number arrives. Results are broadcast to every player.
- **Statistics:** recent results, hot and cold numbers, plus red/black, odd/even and dozen distributions.
- **Player tools:** favourite and last bets, undo, double, chip selector, bet limits, chat, and an admin view.
- **Layouts:** desktop/tablet, landscape mobile and portrait mobile.

## Quick start

Requirements: Node 18 or newer, and PostgreSQL 13 or newer running locally.

```bash
# 1. Database (any local PostgreSQL works)
createdb roulette            # or: psql -c 'create database roulette'

# 2. Game server + wheel simulator, on ws://localhost:8080
cd backend
cp env.sample .env           # edit DB_URL if your user/password differ
npm install
npm run build && npm start   # or: npm run dev

# 3. Web client, on http://localhost:3000
cd ../frontend
npm install
npm start                    # or: npm run build, then serve build/
```

Open http://localhost:3000. Sign in with any player name and the demo password `demo`, pick a table, and place chips while the betting window is open.
The tables are created on first start.

## Configuration

`backend/.env` (see `backend/env.sample`, every value has a default):

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `8080` | HTTP and WebSocket port |
| `DB_URL` | `postgres://postgres:postgres@localhost:5432/roulette` | PostgreSQL connection |
| `DB_SSL` | `false` | `true` only for a hosted database |
| `SIMULATOR` | `on` | `off` runs the server without the built-in wheel |
| `SIMULATOR_SEED` | empty | Any text; the same seed replays the same winning numbers |
| `SIMULATOR_BET_MS` / `SIMULATOR_SPIN_MS` / `SIMULATOR_PAUSE_MS` | `45000` / `12000` / `6000` | Round timing |

`frontend/.env.local` (see `frontend/env.sample`): `REACT_APP_WS_URL` (default `ws://localhost:8080`) and `REACT_APP_DEMO_PASSWORD` (default `demo`).

## The wheel protocol

The wheel is just another WebSocket client of the game server.
The simulator (`backend/src/simulator/wheel.ts`) starts with the server. It can also run on its own with `npm run simulate`. Each round it sends:

| Message | Meaning | Server broadcasts |
| --- | --- | --- |
| `{status_code: "1"}` | new round | `SOCKET_PLACE_YOUR_BETS` (first game) |
| `{status_code: "2", speed: "032"}` | wheel speed reading | `SOCKET_PLACE_YOUR_BETS` |
| `{status_code: "2", speed: "000"}` | ball launched | `SOCKET_BALL_STARTED` |
| `{status_code: "3"}`, twice | betting closing, then closed | `SOCKET_BET_CLOSING`, `SOCKET_BET_CLOSED` |
| `{status_code: "4"}` | bonus round | `SOCKET_BONUS_ROUND` with lucky numbers |
| `{status_code: "5", win_number: "17"}` | ball landed | `SOCKET_GAME_WINNUMBER_RECEIVED` with payouts, then `SOCKET_GAME_FINISHED` |
| `{status_code: "6"}` | wheel offline | `SOCKET_SERVER_DIED` |

Every message also carries `seq_status`.
Players send `10` (bets, when betting closes), `11` (chat), `13`/`14` (save/load favourite bets), and the admin view sends `12`.

## Known issues

These come from the original code and are left as found:

- **Dropped messages.** The server reads a connection's messages only after it has sent that client its greeting (status, then history). Anything sent earlier is dropped, so the simulator waits for the greeting.
- **No server-side balance.** The balance lives in the browser, the server never checks funds, and the player id comes from the client. The demo login only gates the UI.
- **Bets can be lost.** Bets are sent once, when betting closes, with no acknowledgement. A disconnect at that moment loses them.
- **Duplicate winning number.** Settlement runs every time a winning number arrives. A repeated message settles and closes the next game too.
- **Unverifiable randomness.** Lucky numbers use `Math.random`, and outcomes are not committed in advance.
- **Stub favourites.** `getFavouriteData` always returns an empty list.
- **Open admin controls.** The admin controls (`12`) are not authenticated.
- **No automated tests.**

## Assets and license

- **Code:** MIT, see `LICENSE`.
- **Raster art:** every raster image (backgrounds, lobby cards, logos, badges) is generated from code by `frontend/scripts/generate-art.cjs`. The repository holds no photos or third-party artwork.
- **Icons:** the SVG icons and chips come from the original project design.
- **Fonts:** Montserrat, Poppins and Oswald come from `@fontsource` under the SIL Open Font License, so no font is loaded from the network.
