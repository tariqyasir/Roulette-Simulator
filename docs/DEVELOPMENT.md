# Roulette Simulator: developer guide

The game is a real-time game server plus a responsive web client.
It began as a live-dealer table driven by a physical wheel controller and a video stream.
This version replaces both with software, so the whole game runs on one machine with no network access.
A **wheel simulator** sends the same messages the hardware controller sent.

| Folder      | What it is                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------- |
| `backend/`  | Game server: Node, Express, `ws` WebSocket server, Sequelize on PostgreSQL, wheel simulator |
| `frontend/` | Web client: React 18 (Create React App), Tailwind, d3 statistics, desktop/tablet/mobile layouts |

## Setup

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

## Round flow

Rounds are pushed over the WebSocket in this order:
1. Place your bets
2. Ball started (45 s countdown)
3. Betting closing, then bets closed
4. Bonus round (lucky numbers)
5. Winning number, with payouts
6. Result

The server stores bets and settles them when the winning number arrives, then broadcasts the results to every player.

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
- **Payout screen mismatch.** The in-game screen lists a straight-up bet as `29-499:1`. The server actually pays 35 to 1, times the multiplier on a lucky number.
- **Stub favourites.** `getFavouriteData` always returns an empty list.
- **Open admin controls.** The admin controls (`12`) are not authenticated.
- **No automated tests.**

## Assets

- **Raster art:** every raster image (backgrounds, lobby cards, logos, badges) is generated from code by `frontend/scripts/generate-art.cjs`. The repository holds no photos or third-party artwork.
- **Icons:** the SVG icons and chips come from the original project design.
- **Fonts:** Montserrat, Poppins and Oswald come from `@fontsource` under the SIL Open Font License, so no font is loaded from the network.
