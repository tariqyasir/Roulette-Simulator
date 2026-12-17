import React, { useContext, useEffect, useState } from "react";

import Favourite from "./Favourite";
import Special from "./Special";
import StraightUp from "./StraightUp";

import { ReactComponent as ModalCloseIcon } from "../../../assets/img/modal-close.svg";
import { ReactComponent as FavouriteIcon } from "../../../assets/img/favourite.svg";

import GameHistoryContext from "../../../context/HistoryContext";

interface IFavouriteModalProps {
  isShowModal: boolean;
  handleClose: () => void;
}

const FavouiteModal: React.FC<IFavouriteModalProps> = ({
  isShowModal,
  handleClose,
}) => {
  const tabNames = ["FAVOURITE", "SPECIAL", "STRAIGHT"];

  const [selectedTab, setSelectedTab] = useState<number>(0);

  const tabContent = [<Favourite />, <Special />, <StraightUp />];
  return (
    <div
    className={`absolute right-[20px] bottom-[90px] z-50 w-[500px] last-history-container transform transition-opacity duration-500 ${
      isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
    }`}
    >
      <div className="bg-gradient-to-b from-[#997928] to-[#7F631B] flex justify-between px-4 py-1 relative rounded-t-md text-md">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <FavouriteIcon className="w-4" />
          <h1 className="text-black text-md font-bold">Favourite Bets</h1>
          <h1 className="absolute right-0 text-black text-md font-bold">
            Favourite Bets
          </h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <div className="bg-gradient-to-b from-[#1A1300]/95 to-[#352404]/95 backdrop-blur-sm	h-full ">
        <div className="flex justify-center gap-4 pt-6">
          {tabNames.map((name, index) => (
            <button
              key={index}
              className={` rounded-md py-2 text-[#32230A] text-sm w-[120px] font-bold ${
                selectedTab === index
                  ? "bg-gradient-to-b from-[#CA9E49] to-[#8D7039] text-[#32230A] border-[#5E4C29] border"
                  : "bg-transparent  text-[#C79D48] border-[#9e7b36] border-2 "
              }`}
              onClick={() => setSelectedTab(index)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="w-full h-[480px] ">{tabContent[selectedTab]}</div>
      </div>
      <div className="bg-[#997928]/70 flex justify-between px-4 py-1 relative text-xl rounded-b-md"></div>
      <div
        className="ml-[140px] border border-x-transparent border-b-transparent border-t-[#997928]/70 border-r-[10px] border-l-[10px] border-b-none border-t-[10px] w-fit h-auto"
        content=""
      ></div>
    </div>
  );
};

export default FavouiteModal;
