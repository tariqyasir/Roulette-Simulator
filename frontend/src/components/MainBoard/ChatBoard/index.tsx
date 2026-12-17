import React from "react";
import LogoImage from "../../../assets/img/RouletteRoyale_logo.png"
const ChatBoard: React.FC = () => {
  return (
    <>
      <div className="col-span-4 relative">
        <div className="absolute w-[80%] left-1/2 bottom-0 -translate-x-1/2  z-30 ">
          <img className="w-full h-auto" src={LogoImage} alt="logo" />
        </div>
      </div>
    </>
  );
};

export default ChatBoard;
