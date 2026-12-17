import React, { useContext, useEffect, useState } from "react";
import { PortraitMenu } from "../../../components/Game/GameMenu";
import PortraitMainPanel from "./MainPanel";
import clsx from "classnames";
import GameStatusContext from "../../../context/GameStatusContext";
import socketEventsCode from "../../../assets/data/SocketEventCode";

const PortraitPanel: React.FC = () => {
  const gameContext = useContext(GameStatusContext);
  const [isMainBoard, setIsMainBoard] = useState<boolean>(true);
  const [isBoardReduced, setIsBoardReduced] = useState<boolean>(false);
  const [isBonusGame, setIsBonusGame] = useState<boolean>(false);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [bonusWinNumber, setBonusWinNumber] = useState<number>(0);

  useEffect(() => {
    var menuElement = document.getElementById("portraitboard");
    if (menuElement) {
      if (isBonusGame) {
        menuElement.style.transitionDuration = "500ms";
        menuElement.style.transform = `translate(calc(calc(100% - 40px) * -1)`;
        dragBoardElement(menuElement);
      } else {
        menuElement.style.transitionDuration = "500ms";
        menuElement.style.transform = `translate(0)`;
        closeDragBoardElement(menuElement);
      }
    }
  }, [isBonusGame]);

  const dragBoardElement = (element: HTMLElement | null) => {
    let startX: number;
    const dragStart = (e: any) => {
      startX = e.targetTouches[0].clientX;
    };
    const dragBoard = (e: any) => {
      const currentX: number = e.targetTouches[0].clientX;
      var boardElement = document.getElementById("portraitboard");
      const boardWidth = boardElement?.offsetWidth || 0;
      if (currentX > startX && currentX - startX + 40 < boardWidth) {
        if (boardElement) {
          boardElement.style.transitionDuration = "50ms";
          boardElement.style.transform = `translate(calc(calc(100% - ${
            40 + currentX - startX
          }px) * -1))`;
        }
      }
    };
    const dragEnd = () => {
      var boardElement = document.getElementById("portraitboard");
      if (boardElement) {
        boardElement.style.transitionDuration = "500ms";
        boardElement.style.transform = `translate(calc(calc(100% - 40px) * -1))`;
      }
    };
    if (element && isBonusGame) {
      element.ontouchstart = dragStart;
      element.ontouchmove = dragBoard;
      element.ontouchend = dragEnd;
    } else {
      var boardElement = document.getElementById("portraitboard");
      if (boardElement) {
        boardElement.style.transitionDuration = "500ms";
        boardElement.style.transform = `translate(0)`;
      }
    }
  };

  const closeDragBoardElement = (element: HTMLElement | null) => {
    if (element && !isBonusGame) {
      element.ontouchstart = null;
      element.ontouchmove = null;
      element.ontouchend = null;
    }
  };

  useEffect(() => {
    if (gameContext.gameStatus.indexOf("BONUSGAME") >= 0) setIsBonusGame(true);
    else setIsBonusGame(false);
    if (
      gameContext.gameStatus !== socketEventsCode.SOCKET_BONUSGAME_BET &&
      gameContext.gameStatus !== socketEventsCode.SOCKET_BONUSGAME_WIN
    )
      setSelectedNumber(null);
    if (gameContext.gameStatus === socketEventsCode.SOCKET_BONUSGAME_WIN) {
      setBonusWinNumber(Math.floor(Math.random() * 3) + 1);
    }
  }, [gameContext.gameStatus]);

  const handleSelectBonusNumber = (value: number) => {
    setSelectedNumber(value);
  };
  return (
    <div className="w-full h-[calc(100%-20px)] pt-4 pb-10">
      <div
        className={clsx(
          "transition-opacity duration-300",
          gameContext.gameStatus === socketEventsCode.SOCKET_BONUSGAME_BET ||
            gameContext.gameStatus === socketEventsCode.SOCKET_BONUSGAME_WIN
            ? "opacity-100"
            : "scale-y-0 opacity-0"
        )}
      >
        <h1
          className={clsx(
            "absolute text-white text-[56px] bottom-1/3 right-1/2 transition-opacity duration-300",
            gameContext.gameStatus === socketEventsCode.SOCKET_BONUSGAME_WIN
              ? "opacity-100"
              : "opacity-0"
          )}
        >
          {bonusWinNumber}
        </h1>
        <button
          disabled={
            selectedNumber !== 1 &&
            gameContext.gameStatus !== socketEventsCode.SOCKET_BONUSGAME_BET
          }
          className={clsx(
            "rounded-full w-12 h-12",
            "text-3xl",
            "transition-all duration-300",
            "absolute z-0 left-[40%] bottom-[30%]",
            "disabled:bg-slate-100/20 disabled:text-gray-400",
            selectedNumber === 1
              ? "bg-white/80 text-gray-700"
              : "bg-white/30 text-white "
          )}
          onClick={() => handleSelectBonusNumber(1)}
        >
          1
        </button>
        <button
          disabled={
            selectedNumber !== 2 &&
            gameContext.gameStatus !== socketEventsCode.SOCKET_BONUSGAME_BET
          }
          className={clsx(
            "rounded-full w-12 h-12",
            "text-3xl",
            "transition-all duration-300",
            "absolute z-0 left-[10%] bottom-[50%]",
            "disabled:bg-slate-100/20 disabled:text-gray-400",
            selectedNumber === 2
              ? "bg-white/80 text-gray-700"
              : "bg-white/30 text-white "
          )}
          onClick={() => handleSelectBonusNumber(2)}
        >
          2
        </button>
        <button
          disabled={
            selectedNumber !== 3 &&
            gameContext.gameStatus !== socketEventsCode.SOCKET_BONUSGAME_BET
          }
          className={clsx(
            "rounded-full w-12 h-12",
            "text-3xl",
            "transition-all duration-300",
            "absolute z-0 bottom-[48%] right-[2%]",
            "disabled:bg-slate-100/20 disabled:text-gray-400",
            selectedNumber === 3
              ? "bg-white/80 text-gray-700"
              : "bg-white/30 text-white "
          )}
          onClick={() => handleSelectBonusNumber(3)}
        >
          3
        </button>
      </div>
      <div className="flex justify-between h-full w-full">
        <div
          id="portraitboard"
          className={clsx(
            "w-full h-full flex justify-center items-start transition-transform duration-500",
            !isBonusGame ? "-translate-x-[calc(100%-40px)]" : "translate-x-0"
          )}
        >
          <PortraitMainPanel
            isMainBoard={isMainBoard}
            isBoardReduced={isBoardReduced}
          />
          {isBonusGame && (
            <div className="absolute z-20 bg-transparent w-full h-full"></div>
          )}
        </div>
        <PortraitMenu
          isMainBoard={isMainBoard}
          setIsMainBoard={setIsMainBoard}
          isBoardReduced={isBoardReduced}
          setIsBoardReduced={setIsBoardReduced}
        />
      </div>
    </div>
  );
};

export default PortraitPanel;
