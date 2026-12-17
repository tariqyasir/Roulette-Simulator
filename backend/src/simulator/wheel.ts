import crypto from "crypto";
import WebSocket from "ws";

/**
 * Wheel simulator.
 *
 * Stands in for the physical roulette wheel controller. It connects to the
 * game server's WebSocket like the real controller bridge did and sends the
 * same messages (status_code / seq_status / speed / win_number), so the game
 * server cannot tell it apart from the hardware.
 *
 * Round, as the real controller drove it:
 *   1        new round          -> SOCKET_PLACE_YOUR_BETS (first game only)
 *   2 speed  wheel speed        -> SOCKET_PLACE_YOUR_BETS
 *   2 "000"  ball launched      -> SOCKET_BALL_STARTED (clients count down)
 *   3        betting closing    -> SOCKET_BET_CLOSING
 *   3        betting closed     -> SOCKET_BET_CLOSED (clients send bets)
 *   4        bonus round        -> SOCKET_BONUS_ROUND (lucky numbers)
 *   5 n      ball landed on n   -> SOCKET_GAME_WINNUMBER_RECEIVED / FINISHED
 */

export interface WheelTiming {
  betMs: number; // betting window, from ball launch to betting closed
  closingMs: number; // "closing" warning before betting closes
  bonusMs: number; // delay from betting closed to the bonus round
  spinMs: number; // from betting closed to the winning number
  pauseMs: number; // pause between rounds
}

export const defaultTiming: WheelTiming = {
  betMs: 45000,
  closingMs: 5000,
  bonusMs: 2000,
  spinMs: 12000,
  pauseMs: 6000,
};

/** Small seeded PRNG (mulberry32), so a seed replays the same numbers. */
const seededRandom = (seed: string) => {
  let state = crypto.createHash("sha256").update(seed).digest().readUInt32LE(0);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export class WheelSimulator {
  private ws: WebSocket | null = null;
  private timers: NodeJS.Timeout[] = [];
  private stopped = false;
  private nextNumber: () => number;
  round = 0;

  constructor(
    private url: string,
    private timing: WheelTiming = defaultTiming,
    seed = ""
  ) {
    if (seed) {
      const random = seededRandom(seed);
      this.nextNumber = () => Math.floor(random() * 37);
    } else {
      this.nextNumber = () => crypto.randomInt(0, 37);
    }
  }

  start() {
    this.stopped = false;
    this.connect();
  }

  stop() {
    this.stopped = true;
    this.clearTimers();
    this.ws?.close();
  }

  private connect() {
    const ws = new WebSocket(this.url);
    this.ws = ws;
    let started = false;
    const begin = () => {
      if (started) return;
      started = true;
      this.runRound();
    };
    ws.on("open", () => {
      console.log(`[wheel] connected to ${this.url}`);
      // Fallback in case the greeting never arrives.
      this.at(3000, begin);
    });
    // The server only starts reading a connection's messages after it has
    // sent its greeting (status, then history); anything sent earlier is
    // dropped. Start the first round once the history arrives.
    ws.on("message", (data) => {
      if (!started && String(data).includes('"history"')) begin();
    });
    ws.on("close", () => {
      this.clearTimers();
      if (!this.stopped) {
        console.log("[wheel] disconnected, retrying in 2s");
        setTimeout(() => this.connect(), 2000);
      }
    });
    ws.on("error", (err) => console.error(`[wheel] ${err.message}`));
  }

  private send(message: Record<string, string>) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ seq_status: "1", ...message }));
    }
  }

  private at(ms: number, fn: () => void) {
    this.timers.push(setTimeout(fn, ms));
  }

  private clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  private runRound() {
    const t = this.timing;
    const winNumber = this.nextNumber();
    this.round += 1;
    const closingAt = Math.max(0, t.betMs - t.closingMs);

    this.send({ status_code: "1" });
    // A wheel-speed reading re-announces the betting phase; the server opens
    // the next game as soon as the previous one settles, so code 1 alone
    // does not broadcast it after the first round.
    this.at(100, () => this.send({ status_code: "2", speed: "032" }));
    this.at(200, () => this.send({ status_code: "2", speed: "000" }));
    this.at(closingAt, () => this.send({ status_code: "3" }));
    this.at(t.betMs, () => this.send({ status_code: "3" }));
    this.at(t.betMs + t.bonusMs, () => this.send({ status_code: "4" }));
    this.at(t.betMs + t.spinMs, () => {
      console.log(`[wheel] round ${this.round}: ${winNumber}`);
      this.send({ status_code: "5", win_number: String(winNumber) });
    });
    this.at(t.betMs + t.spinMs + t.pauseMs, () => {
      this.clearTimers();
      this.runRound();
    });
  }
}

// Run on its own: npm run simulate (connects to WHEEL_URL or the local server)
if (require.main === module) {
  const port = process.env["PORT"] ?? 8080;
  const url = process.env["WHEEL_URL"] ?? `ws://127.0.0.1:${port}`;
  new WheelSimulator(url, defaultTiming, process.env["SIMULATOR_SEED"] ?? "").start();
}
