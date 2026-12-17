import React from "react";
import { useNavigate } from "react-router-dom";
import { ReactComponent as PlayerMan } from "../../../../../assets/img/player-man.svg";

export interface IGameRoomProps {
  id: number;
  roomName: string;
  roomShortName: string;
  liveUser: number;
  betLimit: string;
  roomImage: string;
}

export const GameRoom: React.FC<IGameRoomProps> = ({
  id,
  roomName,
  liveUser,
  betLimit,
  roomImage,
}) => {
  const navigate = useNavigate();
  return (
    <div className="py-1" onClick={() => navigate("/game")}>
      <div className="w-full bg-gradient-to-b from-[#ffffff]/60 to-[#000000]/60 rounded-lg overflow-hidden h-fit relative">
        <div className="h-fit relative">
          <img
            src={roomImage}
            alt="roomImage"
            loading="lazy"
            className="w-full"
          />
        </div>
        <div className="flex justify-between items-center px-2 py-1 text-[#82671b] text-[8px]">
          <h2 className="text-[#F2F2F2] font-bold ">{roomName}</h2>
          <div className="flex gap-2">
            <p className="flex gap-1 text-[#6A6A6A]">
              <PlayerMan className="w-2" />
              {liveUser}
            </p>
            <p className="text-[#999999]">{betLimit}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
