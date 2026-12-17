import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";

import CurrentGameImage from "../../../../assets/img/background.jpg";
import { ReactComponent as CloseGameIcon } from "../../../../assets/img/close-game.svg";
import { ReactComponent as ActiveGameIcon } from "../../../../assets/img/active-game.svg";
import { ReactComponent as CoinGroupIcon } from "../../../../assets/img/coin-group.svg";
import { ReactComponent as LivePlayerIcon } from "../../../../assets/img/live-player.svg";
import BalanceStatusContext from "../../../../context/BalanceStatusContext";

const GameReturnPanel: React.FC = () => {
  const navigate = useNavigate();
  const balanceContext = useContext(BalanceStatusContext);
  return (
    <div className="w-full p-1 z-10" onClick={() => navigate("/game")}>
      <div
        className={clsx(
          "w-full rounded-lg overflow-hidden",
          "flex justify-between",
          "bg-gradient-to-b from-[#60AC07]/80 via-85% via-[#305901]/80 to-[#3B7101]/80"
        )}
      >
        <img
          src={CurrentGameImage}
          className="h-20 px-2 py-1"
          alt="gameImage"
        />
        <div className={"h-20 w-full pt-2 flex flex-col justify-between"}>
          <div className="flex justify-between">
            <div>
              <div className="flex gap-2 items-center">
                <ActiveGameIcon className="w-4" />
                <div className="text-[#FFB400] text-sm">
                  Play Ruby Table
                </div>
              </div>
              <div className="flex px-4 py-1 gap-2">
                <CoinGroupIcon />
                <p className="text-[#A5B24F] text-xs">0.25-10,000 chips</p>
              </div>
            </div>
            <div className="px-2 py-1">
              <CloseGameIcon />
            </div>
          </div>
          <div className="bg-black/30 rounded-tl-md p-1 w-full grid grid-cols-2 items-center">
            <div className="flex gap-1 items-center">
              <LivePlayerIcon />
              <p className="text-white text-xs">3234</p>
            </div>
            <div className="relative flex items-start">
              <div className="flex flex-col justify-center items-center px-2">
                <div className="absolute top-[-24px] text-[#EABB25] text-md">
                  {balanceContext.balanceStatus.totalBalance} chips
                </div>
                <p className="text-white text-sm">BALANCE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameReturnPanel;
