import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { useWindowSize } from "@uidotdev/usehooks";
import { isMobile } from "react-device-detect";

import { Navigation, Pagination, Mousewheel, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { ReactComponent as GamePlayIcon } from "../../../../../assets/img/game-play.svg";
import { ReactComponent as LivePlayerIcon } from "../../../../../assets/img/live-player.svg";
import { ReactComponent as GameStarIcon } from "../../../../../assets/img/game-star.svg";
import { ReactComponent as LobyCoinGroupIcon } from "../../../../../assets/img/loby-coin-group.svg";

import LogoImage from "../../../../../assets/img/logo-1.png";
import LiveGameLogo from "../../../../../assets/img/LIVE_ok.png";
import DarkMagicRoom from "../../../../../assets/img/loby/DarkMagic.png";
import FairyWheelRoom from "../../../../../assets/img/loby/FairyWheel.png";
import NaughtyPinkRoom from "../../../../../assets/img/loby/NaughtyPink.png";
import HottiesRouletteRoom from "../../../../../assets/img/loby/HottiesRoulette.png";
import PalmCasinoRoom from "../../../../../assets/img/loby/PalmCasino.png";
import RoyalCasinoRoom from "../../../../../assets/img/loby/RoyalCasino.png";
import SkyLoungeRoom from "../../../../../assets/img/loby/SkyLounge.png";
import ClassicRouletteRoom from "../../../../../assets/img/loby/ClassicRoulette.png";
import { IGameRoomProps } from "../Room";
import GameReturnPanel from "../../GameReturn";

const ScrollLoby: React.FC = () => {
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
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const size = useWindowSize();

  const [carouselSize, setCarouselSize] = useState<number>(0);
  useEffect(() => {
    if (size.height) {
      const expectedCount = Math.floor((size.height - 220) / 90);
      if (expectedCount > gameRooms.length) setCarouselSize(gameRooms.length);
      else setCarouselSize(expectedCount);
    }
  }, [size]);
  return (
    <div className="h-full relative overflow-hidden">
      <div className="absolute h-full w-full flex flex-col justify-between">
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
        <GameReturnPanel />
      </div>
      <div className="h-full w-full">
        <Swiper
          direction={"vertical"}
          slidesPerView={1}
          mousewheel={true}
          thumbs={{ swiper: thumbsSwiper }}
          navigation={true}
          modules={[Navigation, Mousewheel, Pagination, Thumbs]}
          className="h-full"
        >
          {gameRooms.map((roomInfo: IGameRoomProps) => (
            <SwiperSlide key={roomInfo.id}>
              <div className="h-full w-full flex justify-center">
                <img
                  src={roomInfo.roomImage}
                  alt="roomImage"
                  className="h-full"
                />
                <div className={clsx("absolute", "bottom-[86px]")}>
                  <button
                    onClick={() => navigate("/game")}
                    className="rounded-full bg-[#000000] pb-1 w-[250px]"
                  >
                    <p className="w-full bg-[#FFBA00] border border-[#FFECAF] rounded-full relative text-xl font-bold text-white pb-3">
                      {`Play ${roomInfo.roomShortName}`}
                    </p>
                    <p className="absolute bottom-1 right-14 flex gap-1 items-center text-[#380202] text-xs font-bold">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11.305"
                        height="11.318"
                        viewBox="0 0 11.305 11.318"
                      >
                        <g
                          id="_010-poker_chip"
                          data-name="010-poker chip"
                          transform="translate(0 0)"
                        >
                          <path
                            id="Path_7653"
                            data-name="Path 7653"
                            d="M193.883,2.183a9.123,9.123,0,0,0,2.34.271,9.242,9.242,0,0,0,2.35-.271c.788-.217,1.187-.535,1.187-.945s-.4-.731-1.184-.955A8.943,8.943,0,0,0,196.223,0a8.838,8.838,0,0,0-2.342.283c-.778.223-1.172.545-1.172.955s.4.728,1.175.945Z"
                            transform="translate(-188.455 0)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7654"
                            data-name="Path 7654"
                            d="M322.43,108.681c-.224,0-.445-.006-.662-.018a4.932,4.932,0,0,1,.98.942,8.815,8.815,0,0,0,2.031-.267c.788-.217,1.187-.535,1.187-.945v-.443a3.346,3.346,0,0,1-1.011.436A9.907,9.907,0,0,1,322.43,108.681Z"
                            transform="translate(-314.662 -105.564)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7655"
                            data-name="Path 7655"
                            d="M385.609,180.658a4.862,4.862,0,0,1,.389.9,7.524,7.524,0,0,0,1.211-.215c.788-.217,1.187-.535,1.187-.945v-.443a3.345,3.345,0,0,1-1.011.436A8.907,8.907,0,0,1,385.609,180.658Z"
                            transform="translate(-377.092 -175.972)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7656"
                            data-name="Path 7656"
                            d="M410.428,252.611a4.909,4.909,0,0,1,.072.843c0,.024,0,.048,0,.072a7.084,7.084,0,0,0,.98-.188c.788-.217,1.187-.535,1.187-.945v-.443a3.346,3.346,0,0,1-1.011.436A8.012,8.012,0,0,1,410.428,252.611Z"
                            transform="translate(-401.362 -246.381)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7657"
                            data-name="Path 7657"
                            d="M1.558,335H.292a4.215,4.215,0,0,0,.614,1.886l1.023-.744A2.962,2.962,0,0,1,1.558,335Z"
                            transform="translate(-0.292 -327.595)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7658"
                            data-name="Path 7658"
                            d="M247.821,142.6l-.391,1.2a3,3,0,0,1,.971.707l1.023-.743A4.265,4.265,0,0,0,247.821,142.6Z"
                            transform="translate(-241.967 -139.448)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7659"
                            data-name="Path 7659"
                            d="M309.042,220.4a2.961,2.961,0,0,1,.372,1.143h1.266a4.215,4.215,0,0,0-.614-1.886Z"
                            transform="translate(-302.217 -214.803)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7660"
                            data-name="Path 7660"
                            d="M309.042,336.143l1.023.744A4.215,4.215,0,0,0,310.68,335h-1.266A2.963,2.963,0,0,1,309.042,336.143Z"
                            transform="translate(-302.217 -327.595)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7662"
                            data-name="Path 7662"
                            d="M1.93,220.4l-1.023-.743a4.215,4.215,0,0,0-.614,1.886H1.558A2.962,2.962,0,0,1,1.93,220.4Z"
                            transform="translate(-0.292 -214.803)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7663"
                            data-name="Path 7663"
                            d="M247.431,411.663l.391,1.2a4.265,4.265,0,0,0,1.6-1.167l-1.023-.743A3,3,0,0,1,247.431,411.663Z"
                            transform="translate(-241.968 -401.872)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7664"
                            data-name="Path 7664"
                            d="M147.813,129.26a2.987,2.987,0,0,1,.6.061l.391-1.2a4.251,4.251,0,0,0-1.984,0l.391,1.2A2.987,2.987,0,0,1,147.813,129.26Z"
                            transform="translate(-143.582 -125.171)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7665"
                            data-name="Path 7665"
                            d="M147.814,452.308a2.987,2.987,0,0,1-.6-.061l-.391,1.2a4.249,4.249,0,0,0,1.984,0l-.391-1.2A2.986,2.986,0,0,1,147.814,452.308Z"
                            transform="translate(-143.583 -442.25)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7666"
                            data-name="Path 7666"
                            d="M47.741,143.8l-.391-1.2a4.265,4.265,0,0,0-1.6,1.167l1.023.743A3,3,0,0,1,47.741,143.8Z"
                            transform="translate(-44.741 -139.448)"
                            fill="#541d02"
                          />
                          <path
                            id="Path_7667"
                            data-name="Path 7667"
                            d="M46.768,410.956l-1.023.743a4.265,4.265,0,0,0,1.6,1.167l.391-1.2A3,3,0,0,1,46.768,410.956Z"
                            transform="translate(-44.74 -401.872)"
                            fill="#541d02"
                          />
                        </g>
                      </svg>
                      {"0.25-5,000 chips"}
                    </p>
                    <p className="absolute right-2 top-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="32"
                        viewBox="0 0 40.334 40.314"
                      >
                        <defs>
                          <linearGradient
                            id="linear-gradient"
                            x1="-3.414"
                            y1="1.214"
                            x2="-3.414"
                            y2="0.858"
                            gradientUnits="objectBoundingBox"
                          >
                            <stop offset="0" stopColor="#d8b034" />
                            <stop offset="0.234" stopColor="#fce33a" />
                            <stop offset="0.545" stopColor="#ceb23e" />
                            <stop offset="0.735" stopColor="#fde43a" />
                            <stop offset="1" stopColor="#b6752c" />
                          </linearGradient>
                          <linearGradient
                            id="linear-gradient-2"
                            x1="-3.236"
                            y1="1.486"
                            x2="-3.237"
                            y2="1.008"
                            gradientUnits="objectBoundingBox"
                          >
                            <stop offset="0" stopColor="#d7b571" />
                            <stop offset="0.504" stopColor="#f6f1dd" />
                            <stop offset="0.542" stopColor="#221007" />
                            <stop offset="0.629" stopColor="#6a491e" />
                            <stop offset="0.764" stopColor="#5d3d16" />
                            <stop offset="1" stopColor="#eab758" />
                          </linearGradient>
                          <radialGradient
                            id="radial-gradient"
                            cx="0.5"
                            cy="0.5"
                            fx="0.5013615489006042"
                            fy="0.6428051590919495"
                            r="0.5"
                            gradientTransform="translate(-0.002 0.001)"
                            gradientUnits="objectBoundingBox"
                          >
                            <stop offset="0" stopColor="#deb100" />
                            <stop offset="1" />
                          </radialGradient>
                        </defs>
                        <g
                          id="Goldlbelwart-03"
                          transform="translate(-1.408 -1.408)"
                        >
                          <g id="g975" transform="translate(0 0)">
                            <path
                              id="path839"
                              d="M62.767,43.6A20.162,20.162,0,0,0,42.6,63.757h0A20.162,20.162,0,0,0,62.767,83.914h0A20.162,20.162,0,0,0,82.934,63.757h0A20.162,20.162,0,0,0,62.767,43.6Z"
                              transform="translate(-41.192 -42.192)"
                              fill="url(#linear-gradient)"
                            />
                            <ellipse
                              id="ellipse854_00000150097808336496502990000014945281484647106952_"
                              cx="18.543"
                              cy="18.534"
                              rx="18.543"
                              ry="18.534"
                              transform="translate(3.032 3.032)"
                              fill="url(#linear-gradient-2)"
                            />
                            <ellipse
                              id="ellipse840"
                              cx="17.233"
                              cy="17.223"
                              rx="17.233"
                              ry="17.223"
                              transform="translate(4.342 4.342)"
                              fill="#6a491e"
                            />
                            <ellipse
                              id="ellipse841"
                              cx="16.724"
                              cy="16.714"
                              rx="16.724"
                              ry="16.714"
                              transform="translate(4.851 4.851)"
                              fill="url(#radial-gradient)"
                            />
                            <path
                              id="path917"
                              d="M99.183,83.933a.333.333,0,1,1-.333-.333A.33.33,0,0,1,99.183,83.933ZM97.374,84A.335.335,0,1,1,97,83.708.336.336,0,0,1,97.374,84Zm-1.8.264a.336.336,0,1,1-.4-.254A.348.348,0,0,1,95.574,84.265Zm-1.76.479a.337.337,0,1,1-.43-.205A.338.338,0,0,1,93.814,84.744Zm-1.692.675a.337.337,0,1,1-.45-.156A.34.34,0,0,1,92.122,85.419Zm-1.594.861a.339.339,0,1,1-.469-.1A.336.336,0,0,1,90.528,86.28Zm-1.5,1.037a.334.334,0,1,1-.469-.049A.329.329,0,0,1,89.031,87.316Zm-1.369,1.2a.339.339,0,1,1-.479.01A.331.331,0,0,1,87.662,88.519Zm-1.213,1.35a.335.335,0,1,1-.469.059.331.331,0,0,1,.469-.059Zm-1.066,1.477a.335.335,0,1,1-.46.117A.328.328,0,0,1,85.383,91.346ZM84.5,92.93a.339.339,0,1,1-.45.166A.353.353,0,0,1,84.5,92.93Zm-.694,1.682a.334.334,0,1,1-.421.215A.329.329,0,0,1,83.808,94.613Zm-.5,1.751a.34.34,0,1,1-.4.264A.336.336,0,0,1,83.31,96.363Zm-.293,1.8a.334.334,0,1,1-.362.3A.325.325,0,0,1,83.016,98.163Zm-.1,1.809a.333.333,0,1,1-.323.342A.336.336,0,0,1,82.918,99.972Zm.117,1.819a.336.336,0,1,1-.284.381A.34.34,0,0,1,83.036,101.791Zm.323,1.79a.338.338,0,1,1-.245.411.352.352,0,0,1,.245-.411Zm.528,1.741a.341.341,0,1,1-.2.44A.348.348,0,0,1,83.887,105.322Zm.724,1.672a.333.333,0,1,1-.137.45A.327.327,0,0,1,84.61,106.994Zm.9,1.575a.338.338,0,1,1-.088.469A.352.352,0,0,1,85.51,108.569Zm1.086,1.467a.34.34,0,1,1-.029.479A.331.331,0,0,1,86.6,110.036Zm1.242,1.33a.339.339,0,1,1,.02.479A.34.34,0,0,1,87.838,111.366Zm1.379,1.174a.337.337,0,1,1,.078.469.331.331,0,0,1-.078-.469Zm1.506,1.017a.337.337,0,1,1,.127.46A.344.344,0,0,1,90.723,113.557Zm1.614.841a.335.335,0,1,1,.176.44A.346.346,0,0,1,92.337,114.4Zm1.7.645a.337.337,0,1,1,.225.421.346.346,0,0,1-.225-.421Zm1.76.45a.338.338,0,1,1,.274.391A.348.348,0,0,1,95.8,115.493Zm1.809.245a.333.333,0,1,1,.313.352A.33.33,0,0,1,97.608,115.738Zm1.819.039a.333.333,0,1,1,.352.313A.33.33,0,0,1,99.428,115.777Zm1.809-.166a.338.338,0,1,1,.391.274A.343.343,0,0,1,101.237,115.611Zm1.78-.381a.337.337,0,1,1,.421.225A.323.323,0,0,1,103.017,115.229Zm1.721-.567a.335.335,0,1,1,.44.176.346.346,0,0,1-.44-.176Zm1.653-.773a.337.337,0,1,1,.46.127A.335.335,0,0,1,106.391,113.889Zm1.545-.949a.337.337,0,1,1,.469.078A.343.343,0,0,1,107.936,112.941Zm1.438-1.125a.339.339,0,1,1,.479.02A.34.34,0,0,1,109.374,111.816Zm1.291-1.271a.34.34,0,1,1,.479-.029A.339.339,0,0,1,110.665,110.545Zm1.144-1.418a.338.338,0,1,1,.469-.088.354.354,0,0,1-.469.088Zm.968-1.535a.333.333,0,1,1,.45-.137A.341.341,0,0,1,112.778,107.591Zm.792-1.643a.341.341,0,1,1,.44-.2A.34.34,0,0,1,113.57,105.948Zm.6-1.721a.352.352,0,0,1-.245-.411.347.347,0,0,1,.411-.245.352.352,0,0,1,.245.411A.331.331,0,0,1,114.166,104.227Zm.4-1.77a.336.336,0,1,1,.381-.284A.333.333,0,0,1,114.567,102.456Zm.2-1.809a.333.333,0,1,1,.342-.323A.324.324,0,0,1,114.763,100.647Zm-.02-1.819a.334.334,0,1,1,.3-.362A.325.325,0,0,1,114.743,98.828Zm-.215-1.8a.34.34,0,1,1,.264-.4A.344.344,0,0,1,114.528,97.028Zm-.43-1.77a.334.334,0,1,1,.215-.421.337.337,0,0,1-.215.421Zm-.616-1.712a.339.339,0,1,1,.166-.45.349.349,0,0,1-.166.45Zm-.822-1.624a.335.335,0,1,1,.117-.46A.328.328,0,0,1,112.66,91.923Zm-.988-1.526a.335.335,0,1,1,.059-.469.339.339,0,0,1-.059.469ZM110.509,89a.339.339,0,1,1,.01-.479A.34.34,0,0,1,110.509,89Zm-1.32-1.262a.33.33,0,0,1-.469.049.339.339,0,0,1-.049-.469.334.334,0,0,1,.518.421Zm-1.447-1.1a.339.339,0,1,1-.1-.469.334.334,0,0,1,.1.469Zm-1.565-.929a.337.337,0,1,1-.156-.45A.324.324,0,0,1,106.176,85.713Zm-1.653-.743a.337.337,0,1,1-.205-.43A.342.342,0,0,1,104.523,84.969Zm-1.741-.548a.336.336,0,1,1-.254-.4A.323.323,0,0,1,102.782,84.422ZM101,84.069a.335.335,0,1,1-.293-.372A.339.339,0,0,1,101,84.069Z"
                              transform="translate(-77.275 -78.28)"
                              fill="#fff"
                            />
                          </g>
                          <path
                            id="Polygon_116"
                            data-name="Polygon 116"
                            d="M9.5,0,19,15H0Z"
                            transform="translate(31.863 12.063) rotate(90)"
                            fill="#ffc72e"
                          />
                        </g>
                      </svg>
                    </p>
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={clsx("absolute top-0 right-2", "h-full z-10")}>
        <div
          style={{ height: `${(size.height || window.innerHeight) - 220}px` }}
          className="bg-gradient-to-r from-[#292929] to-[#545454] rounded-full py-2 overflow-y-auto"
        >
          <Swiper
            direction={"vertical"}
            modules={[Navigation, Pagination, Thumbs]}
            slidesPerView={carouselSize}
            className="gameRoomNameSwiper"
            onSwiper={setThumbsSwiper}
          >
            {gameRooms.map((roomInfo: IGameRoomProps) => (
              <SwiperSlide key={roomInfo.id}>
                <div
                  className={clsx(
                    "rounded-full h-20 w-fit flex justify-center items-center py-1 room-name-panel",
                    "transition-colors duration-300",
                    "bg-black/30 text-[#706F6D]"
                  )}
                >
                  <p
                    style={{ writingMode: "vertical-rl" }}
                    className="text-[10px]"
                  >
                    {roomInfo.roomShortName}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default ScrollLoby;
