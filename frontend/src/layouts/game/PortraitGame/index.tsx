import React, { useContext, useEffect, useState } from "react";
import clsx from "classnames";

import GamePanel from "./GamePanel";

import ProcessImage from "../../../assets/img/04.png";
import { useVisualViewport } from "../../../assets/utils/visualViewport";
import InitialWindowSizeContext from "../../../context/InitialWindowSizeContext";
import GameStatusContext from "../../../context/GameStatusContext";
import socketEventsCode from "../../../assets/data/SocketEventCode";
import moment from "moment-timezone";

const PortraitGame: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [process, setProcess] = useState(0);
  const [isBonusGame, setIsBonusGame] = useState<boolean>(false);
  const [timeCode, setTimeCode] = useState<string>('');

  const gameStatusContext = useContext(GameStatusContext);
  const initialSizeContext = useContext(InitialWindowSizeContext);
  const viewPort = useVisualViewport();

  useEffect(() => {
    if (isLoading) {
      initialSizeContext.setInitialSize(viewPort.visualViewport);
    }
  }, [viewPort.visualViewport, isLoading]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = moment().tz('Europe/Kiev');
      const timeString = now.format('H:mm:ss');
      setTimeCode(timeString);
    }, 1000);

    return () => clearInterval(interval);
  }, [])

  useEffect(() => {
    console.log("gameStatusContext.gameStatus", gameStatusContext.gameStatus);
    if (gameStatusContext.gameStatus.indexOf("BONUSGAME") >= 0)
      setIsBonusGame(true);
    else setIsBonusGame(false);
  }, [gameStatusContext.gameStatus]);

  useEffect(() => {
    let intervalID: any;
    if (isLoading === true) {
      intervalID = setInterval(() => {
        setProcess((prev: number) => {
          if (prev < 100)
            return Math.min(100, prev + (Math.random() + 0.3) * 50);
          return 100;
        });
      }, 1000);
    }
    return () => {
      clearInterval(intervalID);
    };
  }, [isLoading]);

  useEffect(() => {
    if (process === 100) {
      setTimeout(() => {
        setIsLoading(false);
      }, 200);
    }
  }, [process]);

  return (
    <div
      className="w-screen relative"
      style={{ height: `${initialSizeContext.initialSize.height}px` }}
    >
      {isLoading ? (
        <div className="portrait-loading w-full h-full flex flex-col items-center justify-between">
          <div className="w-full h-full flex justify-center absolute top-[80%]">
            <div className="w-full flex justify-center">
              <div className=" w-full max-w-[210px] flex h-1 rounded-lg overflow-visible relative">
                <div
                  style={{
                    width: `${process}%`,
                  }}
                  className={clsx(
                    "transition-all transform duration-300",
                    `h-1 rounded-l-lg`,
                    "bg-[#D49C3A]"
                  )}
                ></div>
                <div
                  style={{
                    width: `${100 - process}%`,
                  }}
                  className={clsx(
                    "transition-all transform duration-300 overflow-visible relative",
                    `h-1 rounded-r-lg`,
                    "bg-[#790909]"
                  )}
                ></div>
                <img
                  style={{
                    left: `${(210 * process) / 100}px`,
                  }}
                  className="absolute transition-all transform duration-300 w-20 h-20 top-[2px] -translate-x-1/2 -translate-y-1/2"
                  src={ProcessImage}
                  alt="process"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="absolute z-10 top-5 w-full flex justify-between">
            <p className="text-pink-600  text-sm">{gameStatusContext.gameStatus.replace('SOCKET_', '')}</p>
            <p className="text-pink-600 text-sm font-bold">{timeCode}</p>

          </div>
          <div className="absolute w-full h-full top-0 left-0 flex flex-col z-0">
            <div
              style={{
                height: `50%`,
              }}
              className="portrait-background1"
            ></div>
            <div className="portrait-background h-[120vh]"></div>
            {/* {gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED && (
              <div
                style={{ height: `${initialSizeContext.initialSize.height}px` }}
                className=" absolute blur-background w-full h-full"
              ></div>
            )} */}
          </div>
          <div
            className={clsx(
              "absolute w-full h-full top-0 left-0 flex flex-col z-0 bonusgame-background transition-opacity duration-500",
              isBonusGame ? "opacity-100" : "opacity-0"
            )}
          ></div>
          <GamePanel />
        </>
      )}
    </div>
  );
};

export default PortraitGame;
