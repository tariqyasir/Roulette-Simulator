import React, { useState, useEffect, useContext } from "react";
import clsx from "classnames";

import { ReactComponent as HotIcon } from "../../../../../../assets/img/hot-statistics.svg";
import { ReactComponent as ColdIcon } from "../../../../../../assets/img/cold-statistics.svg";

import { CircularBarplot } from "./CircularBarplot";
import GameStatusContext from "../../../../../../context/GameStatusContext";
import TokenStatusContext from "../../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../../context/BalanceStatusContext";
import GlobalActiveItemsContext from "../../../../../../context/GlobalActiveItemsContext";
import socketEventsCode from "../../../../../../assets/data/SocketEventCode";
import { useWindowSize } from "@uidotdev/usehooks";

interface IHotColdProps {
  selectedHistory: Array<any>;
}
const redData = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const blackData = [
  2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35,
];
const betNumberList = [
  20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15, 19, 4, 21, 2, 25,
  17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1,
];
const HotCold: React.FC<IHotColdProps> = ({ selectedHistory }) => {
  const size = useWindowSize();
  const [sortedBetHistory, setSortedBetHistory] = useState<Array<any>>([]);
  const [betHistory, setBetHistory] = useState<Array<any>>([]);
  const gameStausContext = useContext(GameStatusContext);
  const balanceStatusContext = useContext(BalanceStatusContext);
  const tokenStatusContext = useContext(TokenStatusContext);
  const globalActiveItemsContext = useContext(GlobalActiveItemsContext);
  const [maxCount, setMaxCount] = useState<number>(0);

  const [chartWidth, setChartWidth] = useState<number>(250);

  useEffect(() => {
    if (size.width) {
      const newWidth = size.width - 70;
      if (newWidth < 300) {
        setChartWidth(newWidth);
      } else setChartWidth(300);
    }
  }, [size]);

  useEffect(() => {
    let calcBet = Array.from({ length: 37 }, () => 0);
    let max = 0;
    selectedHistory.forEach((history) => {
      calcBet[history.winNumber]++;
      if (max < calcBet[history.winNumber]) max = calcBet[history.winNumber];
    });
    let newBetHistory: Array<any> = [];
    let newSortHistory: Array<any> = [];
    betNumberList.forEach((number) => {
      newBetHistory.push({ name: String(number), value: calcBet[number] });
      newSortHistory.push({ name: String(number), value: calcBet[number] });
    });
    setBetHistory(newBetHistory);
    newSortHistory.sort(
      (historyA: any, historyB: any) => historyB.value - historyA.value
    );
    setMaxCount(max);
    setSortedBetHistory(newSortHistory);
  }, [selectedHistory]);

  const getClassAttribute = (winNumber: number) => {
    let className = "";
    if (redData.indexOf(winNumber) !== -1)
      className = "text-red-600";
    else if (blackData.indexOf(winNumber) !== -1)
      className = "text-white";
    else className = "text-green-600";
    return className;
  };

  const handleMouseEnterEvent = (value: number) => {
    (gameStausContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameStausContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED) &&
      globalActiveItemsContext.setGlobalActiveItems([value]);
  };

  const handleMouseLeaveEvent = () => {
    globalActiveItemsContext.setGlobalActiveItems([]);
  };

  const handleTokenSelect = (value: number) => {
    if (
      gameStausContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameStausContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      if (
        Number(balanceStatusContext.balanceStatus.totalBalance) >=
        Number(tokenStatusContext.tokenStatus.currentToken)
      ) {
        const newSelectedToken: Array<any> =
          tokenStatusContext.tokenStatus.selectedToken;

        newSelectedToken.push([
          {
            value: [value],
            amount: tokenStatusContext.tokenStatus.currentToken,
            type: "mainboard",
          },
        ]);
        tokenStatusContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));
        balanceStatusContext.setBalanceStatus((prev: any) => ({
          ...prev,
          totalBalance:
            prev.totalBalance -
            Number(tokenStatusContext.tokenStatus.currentToken),
          betBalance:
            prev.betBalance +
            Number(tokenStatusContext.tokenStatus.currentToken),
        }));
      }
    }
  };

  return (
    <div className="relative flex items-center h-full">
      <div className="flex justify-between w-full max-w-[350px]:px-6 pt-6">
        <div className="flex flex-col items-center border border-[#C80300]/50 p-1 h-fit w-fit">
          <div className="w-6 h-6 flex justify-center items-center bg-[#BC1108]/40">
            <HotIcon className="w-4" />
          </div>
          {sortedBetHistory.slice(0, 5).map((history: any, index) => (
            <button
              className={clsx(
                "relative w-6 h-8 mt-1 flex justify-center items-center text-sm",
                "bg-[#7E631C]/20 transition-colors duration-300",
                getClassAttribute(Number(history.name))
              )}
              onMouseEnter={() => handleMouseEnterEvent(Number(history.name))}
              onMouseLeave={() => handleMouseLeaveEvent()}
              onClick={() => handleTokenSelect(Number(history.name))}
              key={index}
            >
              {history.name}
            </button>
          ))}
        </div>
        <div className="flex flex-col border border-[#0098FD]/60 p-1 items-center h-fit w-fit">
          <div className="w-6 h-6 flex justify-center items-center bg-[#0098FD]/30">
            <ColdIcon className="w-4" />
          </div>
          {sortedBetHistory.slice(32, 37).map((history: any, index) => (
            <button
              className={clsx(
                "relative w-6 h-8 mt-1 flex justify-center items-center text-sm",
                "bg-[#7E631C]/20 transition-colors duration-300",
                getClassAttribute(Number(history.name))
              )}
              onMouseEnter={() => handleMouseEnterEvent(Number(history.name))}
              onMouseLeave={() => handleMouseLeaveEvent()}
              onClick={() => handleTokenSelect(Number(history.name))}
              key={index}
            >
              {history.name}
            </button>
          ))}
        </div>
      </div>
      <div className="absolute top-1/2 transform -translate-y-1/2 flex justify-center w-full max-w-[350px]:px-6 pt-6">
        <div className="flex justify-center items-center">
          <CircularBarplot
            data={betHistory}
            width={chartWidth}
            height={chartWidth}
            sortedBetHistory={sortedBetHistory}
            maxCount={maxCount}
          />
      </div>
      </div>
    </div>
  );
};

export default HotCold;
