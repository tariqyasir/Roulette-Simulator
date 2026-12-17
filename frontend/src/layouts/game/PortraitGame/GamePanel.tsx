import React, { useContext } from "react";
import { HorizontalRecentHistory } from "../../../components/Game/GameHistory";
import { PortraitBalance } from "../../../components/Game/Balance";
import PortraitPanel from "./PortraitPanel";
import InitialWindowSizeContext from "../../../context/InitialWindowSizeContext";
const GamePanel:React.FC = () => {
  const initialSizeContext = useContext(InitialWindowSizeContext);
  return (
    <div className="w-full flex flex-col justify-between overflow-hidden z-[2] relative" style={{height: `${initialSizeContext.initialSize.height}px`}}>
      <HorizontalRecentHistory count={14} />
      <PortraitPanel />
      <PortraitBalance />
    </div>
  )
}

export default GamePanel