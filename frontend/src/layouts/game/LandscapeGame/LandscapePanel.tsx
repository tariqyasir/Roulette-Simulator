import React from "react";
import { LandscapeMenu } from "../../../components/Game/GameMenu";
import LandscapeMainPanel from "./MainPanel";

import PlayHottiesLogo from "../../../assets/img/logo-1.png";

const LandscapePanel: React.FC = () => {
  const [isMainBoard, setIsMainBoard] = React.useState(true);
  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="flex items-center ps-4 gap-2 relative">
        <div className="absolute w-[250px] h-[50px] top-[50%] left-5 transform -translate-x-1/2 -translate-y-1/2 bg-[#000000]/80 rounded-full blur-md z-[-1]"></div>
        <h1 className="text-xs text-[#FFB400]">Play hotties</h1>
        <p className="text-[9px] text-[#E4D8B4]">0.25-10,000 chips</p>
      </div>
      <div className="h-full rotate-parent flex justify-center">
        <LandscapeMainPanel isMainBoard={isMainBoard} />
      </div>
      <LandscapeMenu
        isMainBoard={isMainBoard}
        setIsMainBoard={setIsMainBoard}
      />
    </div>
  );
};

export default LandscapePanel;
