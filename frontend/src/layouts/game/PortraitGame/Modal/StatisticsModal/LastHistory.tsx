import React, { useEffect, useContext } from "react";
import clsx from "classnames";

import GameStatusContext from "../../../../../context/GameStatusContext";
import TokenStatusContext from "../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../context/BalanceStatusContext";
import GlobalActiveItemsContext from "../../../../../context/GlobalActiveItemsContext";
import socketEventsCode from "../../../../../assets/data/SocketEventCode";

interface ILastHistoryProps {
  selectedHistory: Array<any>;
}
const LastHistory: React.FC<ILastHistoryProps> = ({ selectedHistory }) => {
  const gameStausContext = useContext(GameStatusContext);
  const balanceStatusContext = useContext(BalanceStatusContext);
  const tokenStatusContext = useContext(TokenStatusContext);
  const globalActiveItemsContext = useContext(GlobalActiveItemsContext);

  const redData = [
    1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
  ];
  const blackData = [
    2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35,
  ];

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

  const getClassAttribute = (winNumber: number, luckyNumbers: Array<any>) => {
    let className = "";
    const luckyNumber = luckyNumbers?.filter(
      (item) => item.number === winNumber
    );
    className = "text-white bg-[#E9C84D]/60 border";
    // if (luckyNumber?.length > 0) {
    //   className = "text-white bg-gradient-to-b from-[#755D1D]/95 to-[#AC8621]/95 border";
    // } else {
    if (redData.indexOf(winNumber) !== -1)
      className = "text-[red] bg-transparent border";
    else if (blackData.indexOf(winNumber) !== -1)
      className = "text-white bg-transparent border";
    else className = "text-green-600 bg-transparent border";
    // }
    return className;
  };

  const checkLuckyNumber = (luckyNumber: any, winNumber: number) => {
    const filterNumbers = luckyNumber?.filter(
      (lucky: any) => lucky.number === winNumber
    );
    return filterNumbers?.length > 0 ? filterNumbers[0] : null;
  };

  return (
    <div className="grid grid-cols-12 gap-1 px-2 py-1 max-h-full overflow-y-auto relative">
      {selectedHistory
        .slice(12, selectedHistory.length)
        .map((history: any, index: number) => (
          <button
            onMouseEnter={() => handleMouseEnterEvent(history.winNumber)}
            onMouseLeave={() => handleMouseLeaveEvent()}
            onClick={() => handleTokenSelect(history.winNumber)}
            className={clsx(
              "relative w-full h-full my-1 flex justify-center items-center text-xs hover:bg-[#7C6820] border-[#746140]/60 transition-colors duration-300",
              getClassAttribute(history.winNumber, history.luckyNumber)
            )}
            key={index}
          >
            {history.winNumber}
            <p
              className={clsx(
                "absolute bottom-[-2px]",
                "flex items-center h-3",
                "text-[8px] text-[#F2B700] font-[Helvetica] font-bold",
                "bg-gradient-to-b from-[#382904]/0 to-[#B68609]/80"
              )}
            >
              {checkLuckyNumber(history.luckyNumber, history.winNumber)
                ? "x" +
                  checkLuckyNumber(history.luckyNumber, history.winNumber)
                    ?.multiple
                : null}
            </p>
          </button>
        ))}
    </div>
  );
};

export default LastHistory;
