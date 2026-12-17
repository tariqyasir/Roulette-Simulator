import React from "react";
import { useNavigate } from "react-router-dom";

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

const ClassicLoby: React.FC = () => {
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
    <div className="grid grid-cols-2 h-full relative overflow-hidden ">
      <div className="w-full h-full">
        <div className="relative">
          <img
            src={LiveGameImage}
            alt="live_game"
            className="h-full p-2 rounded-md z-0"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="w-[660px] grid grid-cols-4 gap-2">
          {gameRooms.map((gameRoom) => (
            <GameRoom key={gameRoom.roomName} {...gameRoom} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassicLoby;
