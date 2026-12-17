import React, { useState, useContext, useEffect } from "react";
import clsx from "classnames";
import LandscapeMainboard from "./MainBoard";
import GameStatusContext from "../../../../context/GameStatusContext";
import socketEventsCode from "../../../../assets/data/SocketEventCode";
import LandscapeMainMask from "./MainMask";
import LandscapeRaceTrackBoard from "./RaceTrackBoard";
import LandscapeRaceTrackMask from "./RaceTrackMask";

import { ReactComponent as CircleMinus } from "../../../../assets/img/circle-minus.svg";
import { ReactComponent as CirclePlus } from "../../../../assets/img/circle-plus.svg";
import PortraitMainboard from "../../PortraitGame/MainPanel/MainBoard";
import PortraitMainMask from "../../PortraitGame/MainPanel/MainMask";
import PortraitRaceTrackBoard from "../../PortraitGame/MainPanel/RaceTrackBoard";
import PortraitRaceTrackMask from "../../PortraitGame/MainPanel/RaceTrackMask";
import InitialWindowSizeContext from "../../../../context/InitialWindowSizeContext";

const LandscapeMainPanel: React.FC<any> = ({ isMainBoard }) => {
  const gameStatusContext = useContext(GameStatusContext);
  const initialSizeContext = useContext(InitialWindowSizeContext);
  const [raceTrackCount, setRaceTrackCount] = useState(2);
  const [raceTrackActiveItems, setRaceTrackActiveItems] = useState([]);
  const handleCountIncrease = () => {
    setRaceTrackCount((prev) => {
      if (prev + 1 > 9) return prev;
      return prev + 1;
    });
  };

  const handleCountDecrease = () => {
    setRaceTrackCount((prev) => {
      if (prev - 1 < 1) return prev;
      return prev - 1;
    });
  };
  return (
    <>
      <div
        className={clsx(
          "h-[95%]",
          gameStatusContext.gameStatus ===
            socketEventsCode.SOCKET_GAME_FINISHED ||
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_PLACE_YOUR_BETS
            ? "landscape-origin-scale-div"
            : "landscape-scaled-div"
        )}
      >
        {isMainBoard ? (
          <div
            className={clsx(
              "landscape-board landscape-main-panel relative h-full w-fit p-2 border-4 border-[#FEE99E]/80 rounded-2xl"
            )}
          >
            <LandscapeMainboard />
            <LandscapeMainMask />
          </div>
        ) : (
          <div className={clsx("h-full w-fit flex gap-4 items-center")}>
            <div
              className={clsx(
                "landscape-board landscape-main-panel relative h-full max-w-full p-2 border-4 border-[#FEE99E]/80 rounded-full overflow-hidden"
              )}
            >
              <LandscapeRaceTrackBoard
                raceTrackActiveItems={raceTrackActiveItems}
              />
              <LandscapeRaceTrackMask
                raceTrackCount={raceTrackCount}
                setRaceTrackActiveItems={setRaceTrackActiveItems}
              />
            </div>
            <div className="flex flex-col gap-6 h-fit py-2 px-1 rounded-full bg-[#000000]/40  ">
              <button
                onClick={handleCountIncrease}
                className="w-6 h-6 rounded-full text-center hover:text-[#E9C84D] text-[#BEAB66] text-[30px] flex items-center justify-center font-bold"
              >
                <CirclePlus className="w-full fill-current" />
              </button>
              <button className="text-[#E9C84D] text-[24px] font-bold">
                {raceTrackCount}
              </button>
              <button
                onClick={handleCountDecrease}
                className="w-6 h-6 rounded-full text-center hover:text-[#E9C84D] text-[#BEAB66] text-[30px] flex items-center justify-center font-bold"
              >
                <CircleMinus className="w-full fill-current" />
              </button>
            </div>
          </div>
        )}
      </div>
      <div
        className={clsx(
          "absolute right-0 transition-transform duration-300",
          !(
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED ||
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_PLACE_YOUR_BETS
          )
            ? "translate-x-[0]"
            : "translate-x-[200%]"
        )}
      >
        {isMainBoard ? (
          <div
            style={{
              height: `${initialSizeContext.initialSize.height - 80}px`,
            }}
            className="w-fit rounded-lg border-[#C7B77C]/20 border-4 "
          >
            <PortraitMainboard />
            <PortraitMainMask />
          </div>
        ) : (
          <div
            style={{
              height: `${initialSizeContext.initialSize.height - 80}px`,
            }}
            className="flex flex-col justify-center items-center w-fit bg-[#000000]/30 rounded-full border-[#C7B77C]/20 border-4 relative overflow-hidden"
          >
            <PortraitRaceTrackBoard
              raceTrackActiveItems={raceTrackActiveItems}
            />
            <PortraitRaceTrackMask
              raceTrackCount={raceTrackCount}
              setRaceTrackActiveItems={setRaceTrackActiveItems}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default LandscapeMainPanel;
