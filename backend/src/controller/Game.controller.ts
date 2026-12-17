import socketEventsCode from "../config/websocket";
import GameSchema from "../db/Game.model";
import { calculateBetResult } from "./BetData.controller";
import getLuckyNumbersArray from "../config/luckyNumber";

export const checkGameStarted = async () => {
  const liveGame = await GameSchema.findOne({
    where: {
      isCurrent: true,
    },
  });
  if (liveGame !== null) return true;
  else return false;
};

export const createNewGame = async () => {
  const liveGame = await GameSchema.findOne({
    where: {
      isCurrent: true,
    },
  });
  console.log("check create new game")
  console.log(liveGame)
  if (liveGame !== null) return;
  else await GameSchema.create({});
};

export const checkGameStatusUpdated = async (status: string) => {
  const liveGame: any = await GameSchema.findOne({
    where: {
      isCurrent: true,
    },
  });
  if (liveGame === null) {
    if (status === socketEventsCode.SOCKET_GAME_FINISHED) return true;
    else return false;
  } else if (liveGame.gameStatus === status) return true;
  return false;
};

export const gameStatusUpdate = async (status: string, winNumber?: string) => {
  if (status === socketEventsCode.SOCKET_BONUS_ROUND) {
    const luckyNumber = getLuckyNumbersArray();

    await GameSchema.update(
      {
        gameStatus: status,
        luckyNumber: luckyNumber,
      },
      {
        where: {
          isCurrent: true,
        },
      }
    );
    return luckyNumber;
  } else if (status === socketEventsCode.SOCKET_GAME_FINISHED) {
    const result = await calculateBetResult(Number(winNumber));
    await GameSchema.update(
      {
        gameStatus: status,
        winNumber: winNumber,
        isCurrent: false,
      },
      {
        where: {
          isCurrent: true,
        },
      }
    );
    return result;
  } else {
    await GameSchema.update(
      { gameStatus: status },
      {
        where: {
          isCurrent: true,
        },
      }
    );
  }
};

export const getCurrentStatus = async () => {
  const liveGame: any = await GameSchema.findOne({
    where: { isCurrent: true },
  });
  if (liveGame !== null) return liveGame.gameStatus;
  return null;
};
