import React, { useContext, useEffect, useState } from "react";

import Favourite from "./Favourite";
import Special from "./Special";
import StraightUp from "./StraightUp";

import { ReactComponent as ModalCloseIcon } from "../../../../../assets/img/modal-close.svg";
import { ReactComponent as FavouriteIcon } from "../../../../../assets/img/favourite.svg";

import GameHistoryContext from "../../../../../context/HistoryContext";
import { HorizontalRecentHistory } from "../../../../../components/Game/GameHistory";
import InitialWindowSizeContext from "../../../../../context/InitialWindowSizeContext";

interface IFavouriteModalProps {
  isShowModal: boolean;
  handleClose: () => void;
}

const FavouiteModal: React.FC<IFavouriteModalProps> = ({
  isShowModal,
  handleClose,
}) => {
  const tabNames = ["FAVOURITE", "SPECIAL", "STRAIGHT"];
  const initialSizeContext = useContext(InitialWindowSizeContext);

  const [selectedTab, setSelectedTab] = useState<number>(0);

  const tabContent = [<Favourite />, <Special />, <StraightUp />];
  return (
    <div
    style={{maxHeight: `${initialSizeContext.initialSize.height}px`}}
      className={`absolute flex flex-col bottom-0 right-0 z-50 w-full overflow-y-auto  settings-container transition-opacity duration-300 ${
        isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
      }`}
    >
      <div className="bg-[#997928] flex justify-between px-4 py-1 relative text-md">
        <div className="flex gap-2 items-center relative pt-2">
          <FavouriteIcon className="w-4" />
          <h1 className="text-black text-md font-bold">FAVOURITE BETS</h1>
        </div>
        <div className="flex gap-2 items-center">
          <HorizontalRecentHistory count={12} />
          <button
            onClick={handleClose}
            className="h-full pt-2 my-auto text-lg text-black/60 hover:text-black"
          >
            <ModalCloseIcon className="w-5 fill-current" />
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-b from-[#000000] via-30% via-[#352300] to-[#805A02] h-full overflow-y-auto">
        <div className="flex px-2 w-full justify-between">
          <div className="flex flex-col gap-4 pt-6 px-2">
            {tabNames.map((name, index) => (
              <div
                key={index}
                className={`rounded-sm py-2 text-center text-[#32230A] w-[120px] font-bold text-[13px] transition-all duration-300 ${
                  selectedTab === index
                    ? "bg-[#DDAE51] text-[#32230A] border-[#DDAE51] border"
                    : "bg-transparent hover:bg-[#DDAE51]/50 text-[#C79D48] border-[#C79D48] border"
                }`}
                onClick={() => setSelectedTab(index)}
              >
                {name}
              </div>
            ))}
          </div>
          <div className="w-full h-[270px] ">{tabContent[selectedTab]}</div>
        </div>
      </div>
    </div>
  );
};

export default FavouiteModal;
