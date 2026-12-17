import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { useWindowSize } from "@uidotdev/usehooks";

import { Navigation, Pagination, Mousewheel, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { ReactComponent as ActiveGameIcon } from "../../../../../assets/img/active-game.svg";
import DarkMagicRoom from "../../../../../assets/img/loby/DarkMagic.png";
import FairyWheelRoom from "../../../../../assets/img/loby/FairyWheel.png";
import NaughtyPinkRoom from "../../../../../assets/img/loby/NaughtyPink.png";
import HottiesRouletteRoom from "../../../../../assets/img/loby/HottiesRoulette.png";
import PalmCasinoRoom from "../../../../../assets/img/loby/PalmCasino.png";
import RoyalCasinoRoom from "../../../../../assets/img/loby/RoyalCasino.png";
import SkyLoungeRoom from "../../../../../assets/img/loby/SkyLounge.png";
import ClassicRouletteRoom from "../../../../../assets/img/loby/ClassicRoulette.png";
import { IGameRoomProps } from "../Room";

const ScrollLoby = () => {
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
              </div>
              <div className="absolute left-3/4 bottom-0 transform -translate-x-1/2">
                <button
                  className={clsx(
                    "flex items-center justify-between rounded-full w-56",
                    "bg-[#FFBA00] border-2 border-[#B6752C]"
                  )}
                  onClick={() => navigate("/game")}
                >
                  <ActiveGameIcon className="w-8" />
                  <p className="text-md text-white font-bold">Play {roomInfo.roomShortName}</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 me-1"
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
