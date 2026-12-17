import { Op } from "sequelize";
import BetDataSchema from "../db/BetData.model";
import GameSchema from "../db/Game.model";

export const calculateBetResult = async (winNumber: number) => {
  const liveGame: any = await GameSchema.findOne({
    where: {
      isCurrent: true,
    },
  });

  if (liveGame !== null) {
    const betData = await BetDataSchema.findAll({
      where: {
        gameId: liveGame.gameId,
      },
    });
    const resultData: any[] = [];
    betData?.forEach((personalBetData: any) => {
      let sum = 0;

      personalBetData.betData.forEach((betList: any) =>
        betList.forEach((data: any) => {
          if (data.value?.indexOf(winNumber) !== -1) {
            let profit =
              Number((36 / data.value.length).toFixed(0)) * data.amount;
            liveGame.luckyNumber.forEach((luckyData: any) => {
              if (
                data.value.length === 1 &&
                data.value[0] === winNumber &&
                luckyData.number === winNumber
              ) {
                profit *= luckyData.multiple;
              }
            });
            sum += profit;
          }
        })
      );
      if (sum !== 0) {
        resultData.push({ user: personalBetData.userId, result: sum });
      }
    });
    return resultData;
  }
};

export const addBetData = async (betData: any, userId: string) => {
  const liveGame: any = await GameSchema.findOne({
    where: {
      isCurrent: true,
    },
  });

  if (liveGame !== null)
    BetDataSchema.create({
      userId,
      gameId: liveGame.gameId,
      betData,
    });
};

export const fetchBetHistory = async () => {
  const recentGameData: any = await GameSchema.findAll({
    where: {
      winNumber: { [Op.not]: null },
    },
    limit: 500,
    order: [["createdAt", "DESC"]],
  });
  return recentGameData;
};
