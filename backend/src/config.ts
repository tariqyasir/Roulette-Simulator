import dotenv from "dotenv";
dotenv.config();

/**
 * Pattern for config is:
 * key: process.env['KEY'] ?? default
 */
const config = {
  name: "roulette-simulator-backend",
  nodeEnv: process.env["NODE_ENV"] ?? "development",
  port: Number(process.env["PORT"] ?? 8080),
  jwtKey: process.env["JWT_SECRET"] ?? "change-me",
  postgreURL:
    process.env["DB_URL"] ??
    "postgres://postgres:postgres@localhost:5432/roulette",
  dbSsl: process.env["DB_SSL"] === "true",
  // Wheel simulator, used in place of the physical wheel controller.
  simulator: {
    enabled: process.env["SIMULATOR"] !== "off",
    seed: process.env["SIMULATOR_SEED"] ?? "",
    betMs: Number(process.env["SIMULATOR_BET_MS"] ?? 45000),
    spinMs: Number(process.env["SIMULATOR_SPIN_MS"] ?? 12000),
    pauseMs: Number(process.env["SIMULATOR_PAUSE_MS"] ?? 6000),
  },
  clientOrigins: {
    development: process.env["DEV_ORIGIN"] ?? "*",
    production: process.env["PROD_ORIGIN"] ?? "none",
  },
};

export default config;
