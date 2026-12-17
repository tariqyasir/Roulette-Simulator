import React, { useContext } from "react";
import BalanceStatusContext from "../../../context/BalanceStatusContext";
export const PortraitBalance: React.FC = () => {
  const balanceContext = useContext(BalanceStatusContext);
  return (
    <div className="w-full absolute bottom-0 bg-black h-5 flex justify-between gap-2 px-4 z-0">
      <div className="absolute right-0 bottom-0 h-[60px] w-screen bg-gradient-to-t from-[#000000] to-[#524500]/10 z-0"></div>
      <div className="flex items-center gap-6 relative z-0">
        <div className="flex justify-center">
          <h1 className="text-white text-[10px] whitespace-nowrap">BALANCE</h1>
          <div style={{ fontFamily: "Oswald"}} className="absolute top-[-20px] text-md font-extrabold text-[#EABB25] w-[80px] text-center whitespace-nowrap">
            {`${balanceContext.balanceStatus.totalBalance.toFixed(2)} chips`}
          </div>
        </div>
        <div className="flex justify-center">
          <h1 className="text-white text-[10px] whitespace-nowrap">TOTAL BET</h1>
          <div style={{ fontFamily: "Oswald"}} className="absolute top-[-20px] text-md font-extrabold text-[#EABB25] whitespace-nowrap">
            {`${balanceContext.balanceStatus.betBalance.toFixed(2)} chips`}
          </div>
        </div>
      </div>
      <div className="flex gap-2 items-center z-0">
        <div className="text-[9px] text-[#FFB400] whitespace-nowrap">Roulette Simulator</div>
        <div className="text-[9px] text-[#9A8546] whitespace-nowrap">0.25-10,000 chips</div>
      </div>
    </div>
  );
};
