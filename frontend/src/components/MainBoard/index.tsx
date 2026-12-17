import React, { useState } from "react";

import ChatBoard from "./ChatBoard";
import GameBoard from "./GameBoard";
import RaceTrackBoard from "./RaceTrackBoard";

const MainBoard: React.FC<any> = ({ lastMessage, sendMessage }) => {
  return (
    <>

      <div className="absolute bottom-[100px] w-full h-fit">
        <div className="grid grid-cols-14 gap-4">
          <ChatBoard />
          <GameBoard lastMessage={lastMessage} sendMessage={sendMessage} />
          <RaceTrackBoard />
        </div>
      </div>
    </>
  );
};

export default MainBoard;
