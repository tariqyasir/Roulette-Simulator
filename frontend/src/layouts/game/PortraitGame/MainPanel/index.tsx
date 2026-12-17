import React, { useContext, useEffect, useState } from "react";
import clsx from "classnames";
import GameStatusContext from "../../../../context/GameStatusContext";
import PortraitMainboard from "./MainBoard";
import PortraitMainMask from "./MainMask";
import socketEventsCode from "../../../../assets/data/SocketEventCode";
import PortraitRaceTrackBoard from "./RaceTrackBoard";
import PortraitRaceTrackMask from "./RaceTrackMask";

import { ReactComponent as CircleMinus } from "../../../../assets/img/circle-minus.svg";
import { ReactComponent as CirclePlus } from "../../../../assets/img/circle-plus.svg";

const PortraitMainPanel: React.FC<any> = ({ isMainBoard, isBoardReduced }) => {
  const gameStatusContext = useContext(GameStatusContext);
  const [raceTrackCount, setRaceTrackCount] = useState(2);
  const [raceTrackActiveItems, setRaceTrackActiveItems] = useState([]);
  const [isBonusGame, setIsBonusGame] = useState<boolean>(false);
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
  useEffect(() => {
    if (gameStatusContext.gameStatus.indexOf("BONUSGAME") >= 0) setIsBonusGame(true);
    else setIsBonusGame(false);
  }, [gameStatusContext.gameStatus]);
  return (
    <div
      className={clsx(
        " w-fit h-full relative z-10",
        isBonusGame ? "origin-bottom-right	":"origin-bottom",
        gameStatusContext.gameStatus ===
          socketEventsCode.SOCKET_GAME_FINISHED ||
          gameStatusContext.gameStatus ===
            socketEventsCode.SOCKET_PLACE_YOUR_BETS
          ? isBoardReduced ? "portrait-origin-reduced-div" : "portrait-origin-scale-div"
          : "portrait-scaled-div"
      )}
    >
      {isMainBoard ? (
        <div className="portrait-board w-fit h-full  rounded-lg border-[#C7B77C]/20 border-4 ">
          <PortraitMainboard />
          <PortraitMainMask />
        </div>
      ) : (
        <div className="w-fit h-full flex gap-2 items-center">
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
          <div className="portrait-board flex flex-col justify-center items-center w-full h-full bg-[#000000]/30 rounded-full border-[#C7B77C]/20 border-4 relative overflow-hidden">
            <PortraitRaceTrackBoard
              raceTrackActiveItems={raceTrackActiveItems}
            />
            <PortraitRaceTrackMask
              raceTrackCount={raceTrackCount}
              setRaceTrackActiveItems={setRaceTrackActiveItems}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PortraitMainPanel;
