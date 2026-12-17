import React from "react";
import HeaderTitle from "../../../assets/img/loby/HeaderTitle.png";
import LogoImage from "../../../assets/img/loby/Logo.png";
import MainBG1 from "../../../assets/img/loby/MainBG1.png";
import MainBG2 from "../../../assets/img/loby/MainBG2.png";
import MainBG3 from "../../../assets/img/loby/MainBG3.png";

import { IRoomProps, Room } from "../../../components/Loby/Room";

import DarkMagicRoom from "../../../assets/img/loby/DarkMagic.png";
import FairyWheelRoom from "../../../assets/img/loby/FairyWheel.png";
import NaughtyPinkRoom from "../../../assets/img/loby/NaughtyPink.png";
import HottiesRouletteRoom from "../../../assets/img/loby/HottiesRoulette.png";
import PalmCasinoRoom from "../../../assets/img/loby/PalmCasino.png";
import RoyalCasinoRoom from "../../../assets/img/loby/RoyalCasino.png";
import SkyLoungeRoom from "../../../assets/img/loby/SkyLounge.png";
import ClassicRouletteRoom from "../../../assets/img/loby/ClassicRoulette.png";
import Carousel from "../../../components/Loby/Carousel";

const TabletLobyPage: React.FC = () => {
  const gameRooms: Array<IRoomProps> = [
    {
      id: 1,
      roomName: "Dark Magic",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: DarkMagicRoom,
    },
    {
      id: 2,
      roomName: "Classic Roulette",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: ClassicRouletteRoom,
    },
    {
      id: 3,
      roomName: "Fairy Wheel",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: FairyWheelRoom,
    },
    {
      id: 4,
      roomName: "Pink Lounge",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: NaughtyPinkRoom,
    },
    {
      id: 5,
      roomName: "Ruby Table",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: HottiesRouletteRoom,
    },
    {
      id: 6,
      roomName: "Palm Table",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: PalmCasinoRoom,
    },
    {
      id: 7,
      roomName: "Royal Table",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: RoyalCasinoRoom,
    },
    {
      id: 8,
      roomName: "Sky Lounge",
      liveUser: 234,
      betLimit: "0.25-5,000 chips",
      roomImage: SkyLoungeRoom,
    },
  ];
  return (
    <div className="loby-container w-screen overflow-x-hidden relative">
      <img
        src={LogoImage}
        loading="lazy"
        alt="logo"
        className="absolute z-20 top-8 md:top-10 lg:top-12 left-8 md:left-10 lg:left-12 w-[48px] md:w-[54px] lg:w-[60px]"
      />
      <div className="z-0 loby-panel w-full">
        <Carousel interval={5000}>
          <div>
            <div
              className=" w-full pt-6 pb-2 flex justify-center"
              style={{
                backgroundImage:
                  "radial-Gradient(#84076080, #2B021F80, #00000080)",
              }}
            >
              <div className="flex flex-col items-center text-center">
                <h1 className="text-sm text-[#F0C867]">
                  GAME ON THE CHAIN.COM
                </h1>
                <p className="text-xs text-[#EFD69B] py-2">Presents</p>
                <img
                  src={HeaderTitle}
                  alt="logo"
                  className="!w-[33vw] border-b border-[#695648]"
                  loading="lazy"
                />
                <h1 className="text-sm md:text-md lg:text-lg xl:text-xl text-[#9E8264]">
                  A play-money roulette table driven by a simulated wheel
                </h1>
              </div>
            </div>
            <img src={MainBG1} alt="MainBG1" className="w-full" />
          </div>

          <div>
            <div
              className=" w-full pt-6 pb-2 flex justify-center"
              style={{
                backgroundImage:
                  "radial-Gradient(#84076080, #2B021F80, #00000080)",
              }}
            >
              <div className="flex flex-col items-center text-center">
                <h1 className="text-sm text-[#F0C867]">
                  GAME ON THE CHAIN.COM
                </h1>
                <p className="text-xs text-[#EFD69B] py-2">Presents</p>
                <img
                  src={HeaderTitle}
                  alt="logo"
                  className="!w-[33vw] border-b border-[#695648]"
                  loading="lazy"
                />
                <h1 className="text-sm md:text-md lg:text-lg xl:text-xl text-[#9E8264]">
                  A play-money roulette table driven by a simulated wheel
                </h1>
              </div>
            </div>
            <img src={MainBG1} alt="MainBG1" className="w-full" />
          </div>
          <div>
            <div
              className=" w-full pt-6 pb-2 flex justify-center"
              style={{
                backgroundImage:
                  "radial-Gradient(#84076080, #2B021F80, #00000080)",
              }}
            >
              <div className="flex flex-col items-center text-center">
                <h1 className="text-sm text-[#F0C867]">
                  GAME ON THE CHAIN.COM
                </h1>
                <p className="text-xs text-[#EFD69B] py-2">Presents</p>
                <img
                  src={HeaderTitle}
                  alt="logo"
                  className="!w-[33vw] border-b border-[#695648]"
                  loading="lazy"
                />
                <h1 className="text-sm md:text-md lg:text-lg xl:text-xl text-[#9E8264]">
                  A play-money roulette table driven by a simulated wheel
                </h1>
              </div>
            </div>
            <img src={MainBG1} alt="MainBG1" className="w-full" />
          </div>
        </Carousel>
      </div>
      <div className="w-full container mx-auto relative">
        <div className="w-full absolute top-[-100px] md:top-[-160px] lg:top-[-200px] xl:top-[-280px]">
          <div className="w-full flex flex-col px-2 py-8 gap-8 bg-gradient-to-b from-[#420101]/50 to-[#000000]/50 rounded-lg ">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {gameRooms.map((gameRoom) => (
                <Room key={gameRoom.roomName} {...gameRoom} />
              ))}
            </div>
            <div className="w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#CDA026]/60 to-[#45340D]/60 pt-1">
              <img
                className="w-full rounded-lg"
                src={MainBG2}
                alt="maing-bg-2 pt-1"
                loading="lazy"
              />
              <div className="flex gap-4 px-4 py-1">
                <h1 className="text-[#FFB400] font-bold">
                  My Metaworld Casino
                </h1>
                <p className="text-[#7B5F1B] font-semibold"> Coming Soon...</p>
              </div>
            </div>
            <div className="w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#CDA026]/60 to-[#45340D]/60 pt-1">
              <img
                className="w-full rounded-lg"
                src={MainBG3}
                loading="lazy"
                alt="maing-bg-2"
              />
              <div className="flex gap-4 px-4 py-1">
                <h1 className="text-[#FFB400] font-bold">
                  My Metaworld Casino
                </h1>
                <p className="text-[#7B5F1B] font-semibold"> Coming Soon...</p>
              </div>
            </div>
            <div className="w-full float-right">
              <img
                src={LogoImage}
                loading="lazy"
                alt="logo"
                className="float-right w-[48px] md:w-[54px] lg:w-[60px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabletLobyPage;
