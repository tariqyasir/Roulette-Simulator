import React, { useContext, useEffect, useState } from "react";

import Favourite from "./Favourite";
import Special from "./Special";
import StraightUp from "./StraightUp";

import { ReactComponent as ModalCloseIcon } from "../../../../../assets/img/modal-close.svg";
import { ReactComponent as FavouriteIcon } from "../../../../../assets/img/favourite.svg";

import GameHistoryContext from "../../../../../context/HistoryContext";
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
      style={{ maxHeight: `${initialSizeContext.initialSize.height}px` }}
      className={`absolute bottom-0 right-0 z-50 w-full  overflow-y-auto  settings-container duration-300 transition-opacity ${
        isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
      }`}
    >
      <div className="bg-gradient-to-b from-[#997928] to-[#7F631B] flex justify-between px-4 py-1 relative text-md">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <FavouriteIcon className="w-4" />
          <h1 className="text-black text-sm font-bold">Favourite Bets</h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <div className="bg-gradient-to-b from-[#000000] to-[#323232]">
        <div className="flex justify-center gap-4 pt-6 px-2">
          {tabNames.map((name, index) => (
            <div
              key={index}
              className={`rounded py-2 text-center text-[#32230A] w-[120px] font-bold text-[12px] transition-all duration-300 ${
                selectedTab === index
                  ? "bg-gradient-to-b from-[#CA9E49] to-[#8D7039] text-[#32230A] border-[#5E4C29] border"
                  : "bg-transparent text-[#b48e40] border-[#9e7b36] border"
              }`}
              onClick={() => setSelectedTab(index)}
            >
              {name}
            </div>
          ))}
        </div>
        <div className="w-full h-[380px] ">{tabContent[selectedTab]}</div>
      </div>
    </div>
  );
};

export default FavouiteModal;
