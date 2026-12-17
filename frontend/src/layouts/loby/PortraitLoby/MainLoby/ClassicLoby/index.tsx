import React from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";

import { ReactComponent as GamePlayIcon } from "../../../../../assets/img/game-play.svg";
import { ReactComponent as LivePlayerIcon } from "../../../../../assets/img/live-player.svg";
import { ReactComponent as GameStarIcon } from "../../../../../assets/img/game-star.svg";
import { ReactComponent as LobyCoinGroupIcon } from "../../../../../assets/img/loby-coin-group.svg";
import { ReactComponent as ActiveGameIcon } from "../../../../../assets/img/active-game.svg";

import LogoImage from "../../../../../assets/img/logo-1.png";
import EnjoyLogoImage from "../../../../../assets/img/logo-clip.png";
import MultipleLogoImage from "../../../../../assets/img/45x.png";
import LiveGameLogo from "../../../../../assets/img/LIVE_ok.png";
import LiveGameImage from "../../../../../assets/img/background.jpg";
import DarkMagicRoom from "../../../../../assets/img/loby/DarkMagic.png";
import FairyWheelRoom from "../../../../../assets/img/loby/FairyWheel.png";
import NaughtyPinkRoom from "../../../../../assets/img/loby/NaughtyPink.png";
import HottiesRouletteRoom from "../../../../../assets/img/loby/HottiesRoulette.png";
import PalmCasinoRoom from "../../../../../assets/img/loby/PalmCasino.png";
import RoyalCasinoRoom from "../../../../../assets/img/loby/RoyalCasino.png";
import SkyLoungeRoom from "../../../../../assets/img/loby/SkyLounge.png";
import ClassicRouletteRoom from "../../../../../assets/img/loby/ClassicRoulette.png";
import { GameRoom, IGameRoomProps } from "../Room";
import GameReturnPanel from "../../GameReturn";

const ClassicLoby: React.FC = () => {
  const navigate = useNavigate();
  const gameRooms: Array<IGameRoomProps> = [
    {
      id: 1,
      roomName: "Dark Magic",
      roomShortName: "Dark",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: DarkMagicRoom,
    },
    {
      id: 2,
      roomName: "Classic Roulette",
      roomShortName: "Classic",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: ClassicRouletteRoom,
    },
    {
      id: 3,
      roomName: "Fairy Wheel",
      roomShortName: "Fairy",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: FairyWheelRoom,
    },
    {
      id: 4,
      roomName: "Pink Lounge",
      roomShortName: "Pink",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: NaughtyPinkRoom,
    },
    {
      id: 5,
      roomName: "Ruby Table",
      roomShortName: "Ruby",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: HottiesRouletteRoom,
    },
    {
      id: 6,
      roomName: "Palm Table",
      roomShortName: "Palm",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: PalmCasinoRoom,
    },
    {
      id: 7,
      roomName: "Royal Table",
      roomShortName: "Royal",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: RoyalCasinoRoom,
    },
    {
      id: 8,
      roomName: "Sky Lounge",
      roomShortName: "Sky Lounge",
      liveUser: 234,
      betLimit: "0.25 chips",
      roomImage: SkyLoungeRoom,
    },
  ];
  return (
    <>
      <div className="flex flex-col h-full relative overflow-hidden ">
        <div className="w-full">
          <div className="relative">
            <div className="w-fit z-20 relative">
              <div className="flex gap-1 items-center bg-black/60 ps-2">
                <GamePlayIcon />
                <p className="text-[#FFB400] text-[18px] font-bold">
                  Dark Bombshell Roulette
                </p>
              </div>
              <div className="flex py-1 gap-2 bg-gradient-to-r from-[#000000]/60 to-[#222222]/60">
                <div className="flex gap-1 items-center ps-4 bg-black">
                  <LobyCoinGroupIcon />
                  <p className="text-[#B2994F] text-[8px]">0.25-10,000 chips</p>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="border border-white h-3"></div>
                  <LivePlayerIcon />
                  <p className="text-white text-[8px]">3234</p>
                  <div className="border border-white h-3"></div>
                  <div className="flex">
                    <GameStarIcon />
                    <GameStarIcon />
                    <GameStarIcon />
                  </div>
                  <p className="text-white text-[8px]">Bonus Games</p>
                </div>
              </div>
              <div className="absolute bottom-[30x] right-0">
                <img src={LiveGameLogo} alt="live_game" className="w-28" />
              </div>
            </div>
            <img
              src={LogoImage}
              alt="logo"
              className="absolute z-10 top-[-36px] right-0 w-28 "
            />
          </div>
          <div className="relative">
            <img
              src={LiveGameImage}
              alt="live_game"
              className="w-full p-2 rounded-md z-0"
            />
            <div
              className={clsx(
                "absolute bottom-0 h-[50px]",
                "flex justify-between items-center p-2",
                "bg-gradient-to-r to-[#222222]/60 from-[#000000]/60"
              )}
            >
              <div className="w-[40%] flex justify-center">
                <img src={EnjoyLogoImage} alt="enjoy-bohmbshel" />
              </div>
              <button
                onClick={() => navigate("/game")}
                className={clsx(
                  "flex items-center justify-between rounded-full w-32",
                  "bg-[#FFBA00] border-2 border-[#B6752C]"
                )}
              >
                <ActiveGameIcon className="w-6" />
                <p className="text-xs text-white font-bold">Play Ruby Table</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[10px] me-1"
                  viewBox="0 0 9 9"
                >
                  <path
                    id="Polygon_116"
                    data-name="Polygon 116"
                    d="M4.5,0,9,9H0Z"
                    transform="translate(9) rotate(90)"
                    fill="#fff"
                  />
                </svg>
              </button>
              <div className="w-[30%] flex justify-center">
                <img src={MultipleLogoImage} alt="enjoy-bohmbshel" />
              </div>
            </div>
          </div>
        </div>
        <div className="text-white text-md tracking-tighter ps-2">
          Live Games to Play
        </div>
        <div className="h-full grid grid-cols-2 gap-2 overflow-y-auto px-2">
          {gameRooms.map((gameRoom) => (
            <GameRoom key={gameRoom.roomName} {...gameRoom} />
          ))}
        </div>
      </div>
      <GameReturnPanel />
    </>
  );
};

export default ClassicLoby;
