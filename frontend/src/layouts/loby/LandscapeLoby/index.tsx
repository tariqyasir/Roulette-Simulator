import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";

import { ReactComponent as ActiveGameIcon } from "../../../assets/img/active-game.svg";
import { ReactComponent as GamePlayIcon } from "../../../assets/img/game-play.svg";
import { ReactComponent as LivePlayerIcon } from "../../../assets/img/live-player.svg";
import { ReactComponent as GameStarIcon } from "../../../assets/img/game-star.svg";
import { ReactComponent as LobyCoinGroupIcon } from "../../../assets/img/loby-coin-group.svg";

import LogoImage from "../../../assets/img/logo-1.png";
import LiveGameLogo from "../../../assets/img/LIVE_ok.png";
import EnjoyLogoImage from "../../../assets/img/logo-clip.png";
import MultipleLogoImage from "../../../assets/img/45x.png";

import PortraitLobyHeader from "./Header";
import GameReturnPanel from "./GameReturn";
import ScrollLoby from "./MainLoby/ScrollLoby";
import ClassicLoby from "./MainLoby/ClassicLoby";
import InitialWindowSizeContext from "../../../context/InitialWindowSizeContext";

const LandscapeLobyPage: React.FC = () => {
  const [viewMode, setViewMode] = useState("scroll");
  const initialSizeContext = useContext(InitialWindowSizeContext)
  const navigate = useNavigate();
  return (
    <div className="flex flex-col justify-between" style={{ height: `${initialSizeContext.initialSize.height}px`}}>
      <div className="grid grid-cols-2 items-end">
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
        </div>
        <PortraitLobyHeader viewMode={viewMode} setViewMode={setViewMode} />
      </div>
      {viewMode === "scroll" ? <ScrollLoby /> : <ClassicLoby />}
      <div className="grid grid-cols-2 relative">
        <div
          className={clsx(
            "bottom-0 h-[50px]",
            "flex justify-between items-center p-2 z-10"
          )}
        >
          {viewMode === "scroll" ? <></> : <div></div>}
          <div className="flex justify-center items-center">
            {viewMode === "scroll" ? (
              <>
                <img
                  src={EnjoyLogoImage}
                  alt="enjoy-bohmbshel"
                  className="w-56"
                />
              </>
            ) : (
              <>
                <img
                  src={EnjoyLogoImage}
                  alt="enjoy-bohmbshel"
                  className="absolute w-48 top-[-54px]"
                />
                <button
                  className={clsx(
                    "flex items-center justify-between rounded-full w-32",
                    "bg-[#FFBA00] border-2 border-[#B6752C]"
                  )}
                  onClick={() => navigate('/game')}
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
              </>
            )}
          </div>
          <div className="w-[30%] flex justify-center">
            <img src={MultipleLogoImage} alt="enjoy-bohmbshel" />
          </div>
        </div>
        <GameReturnPanel />
      </div>
    </div>
  );
};

export default LandscapeLobyPage;
