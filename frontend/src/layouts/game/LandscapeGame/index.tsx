import React, { useContext, useEffect, useState } from "react";
import clsx from "classnames";

import GocLogo from "../../../assets/img/Group 16387.png";
import ProcessImage from "../../../assets/img/04.png";
import LiveLogo from "../../../assets/img/LIVE_ok.png";
import GamePanel from "./GamePanel";
import InitialWindowSizeContext from "../../../context/InitialWindowSizeContext";
import { useVisualViewport } from "../../../assets/utils/visualViewport";
import GameStatusContext from "../../../context/GameStatusContext";
import socketEventsCode from "../../../assets/data/SocketEventCode";

const LandscapeGame: React.FC = () => {
  const initialSizeContext = useContext(InitialWindowSizeContext);
  const gameStatusContext = useContext(GameStatusContext);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [process, setProcess] = useState<number>(0);

  const viewPort = useVisualViewport();

  useEffect(() => {
    if (isLoading) {
      initialSizeContext.setInitialSize(viewPort.visualViewport);
    }
  }, [viewPort.visualViewport, isLoading]);

  useEffect(() => {
    let intervalID: any;
    if (isLoading === true) {
      intervalID = setInterval(() => {
        setProcess((prev: number) => {
          if (prev < 100) return Math.min(100, prev + ((Math.random() + 0.3) * 50));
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
      }, 200)
    }
  }, [process]);

  return (
    <div
      className="w-screen relative overflow-hidden"
      style={{ height: `${initialSizeContext.initialSize.height}px` }}
    >
      {isLoading ? (
        <div className="landscape-loading  w-full h-full relative">
          <div className="w-full absolute bottom-0 flex justify-center pb-8">
            <div className=" w-full max-w-[250px] flex h-1 rounded-lg overflow-visible relative">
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
                  left: `${(250 * process) / 100}px`,
                }}
                className="absolute transition-all transform duration-300 w-20 h-20 top-[2px] -translate-x-1/2 -translate-y-1/2"
                src={ProcessImage}
                alt="process"
              />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="landscape-background absolute w-full h-full z-[-1]"></div>
          {(
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED
          ) && (
            <div
              style={{ height: `${initialSizeContext.initialSize.height}px` }}
              className=" absolute blur-background w-full h-full"
            ></div>
          )}
          <GamePanel />
        </>
      )}
    </div>
  );
};

export default LandscapeGame;
