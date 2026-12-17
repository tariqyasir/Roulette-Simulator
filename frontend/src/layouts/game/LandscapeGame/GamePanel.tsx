import React from "react";
import { VerticalRecentHistory } from "../../../components/Game/GameHistory";
import LandscapePanel from "./LandscapePanel";

const GamePanel: React.FC = () => {
  return (
    <div className="relative w-screen h-full flex justify-between overflow-hidden z-10">
      <div className="w-8 h-full">
        <VerticalRecentHistory count={12} />
      </div>
      <LandscapePanel />
    </div>
  );
};

export default GamePanel;
