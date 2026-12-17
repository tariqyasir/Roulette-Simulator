import httpServer from "./app";
import config from "./config";
import sequelize from "./config/db";
import "./db/Game.model";
import "./db/BetData.model";
import "./db/FavouriteData.model";
import "./db/User.model";
import { WheelSimulator, defaultTiming } from "./simulator/wheel";

const startServer = async () => {
  try {
    await sequelize.sync();
    httpServer.listen(config.port, () => {
      console.log(
        `🚀 Listening on ${config.port} with NODE_ENV=${config.nodeEnv} 🚀`
      );
      if (config.simulator.enabled) {
        const timing = {
          ...defaultTiming,
          betMs: config.simulator.betMs,
          spinMs: config.simulator.spinMs,
          pauseMs: config.simulator.pauseMs,
        };
        new WheelSimulator(
          `ws://127.0.0.1:${config.port}`,
          timing,
          config.simulator.seed
        ).start();
      }
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
};

startServer();
