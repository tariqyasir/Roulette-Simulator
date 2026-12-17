import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import clsx from "classnames";

import LobyButton from "./LobyButton";


import PortraitStatisticsMoal from "../../../../layouts/game/PortraitGame/Modal/StatisticsModal";
import PortraitFavouiteModal from "../../../../layouts/game/PortraitGame/Modal/FavouriteModal";
import PortraitMenuModal from "../../../../layouts/game/PortraitGame/Modal/MenuModal";

import { ReactComponent as PlaceBetIcon } from "../../../../assets/img/loby-goc-logo.svg";
import { ReactComponent as ScrollLobyIcon } from "../../../../assets/img/scroll-loby.svg";
import { ReactComponent as ClassicLobyIcon } from "../../../../assets/img/classic-loby.svg";
import { ReactComponent as HomeLobyIcon } from "../../../../assets/img/home-loby.svg";
import { ReactComponent as MenuLobyIcon } from "../../../../assets/img/menu-loby.svg";

const PortraitLobyHeader: React.FC<any> = ({viewMode, setViewMode}) => {
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [isStatisticsModalOpen, setIsStatisticsModalOpen] =
  useState<boolean>(false);
  const [isFavouriteOpen, setIsFavouriteOpen] = useState<boolean>(false);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState<boolean>(false);

  const handleCloseStatisticsModal = () => {
    setIsStatisticsModalOpen(false);
  };
  const handleOpenStatisticsModal = () => {
    setIsStatisticsModalOpen(true);
    setIsMenuModalOpen(false);
    setIsFavouriteOpen(false);
  };
  const hanldeCloseFavouriteModal = () => {
    setIsFavouriteOpen(false);
  };
  const handleOpenFavouriteModal = () => {
    setIsFavouriteOpen(true);
    setIsMenuModalOpen(false);
    setIsStatisticsModalOpen(false);
  };
  const handleCloseMenuModal = () => {
    setIsMenuModalOpen(false);
  };

  const handleFocusInput = () => {
    if (searchInputRef.current) searchInputRef.current.style.width = "144px";
  };

  const handleLostFocusInput = () => {
    if (searchInputRef.current && searchKeyword === "")
      searchInputRef.current.style.width = "50px";
  };

  const handleKeywordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(event.target.value);
  };

  const handleMenuOpen = () => {
    setIsMenuModalOpen(prev => !prev);
  }

  return (
    <div className="p-4 flex justify-between gap-4 z-30">
      <PlaceBetIcon className="w-16 " />
      <div className="bg-black rounded-md w-full max-w-[300px] p-1">
        <div className="flex justify-between items-center">
          <div className="text-sm text-[#A0A0A0]">LOBY</div>
          <div className="w-44 border-b border-[#A0A0A0] flex gap-2 justify-end py-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4"
              viewBox="0 0 7.113 7.142"
            >
              <path
                id="Path_34176"
                data-name="Path 34176"
                d="M19.273,18.215l-1.1-1.107a3.105,3.105,0,0,0,.476-1.641A3.135,3.135,0,1,0,15.51,18.6a3.1,3.1,0,0,0,1.607-.458l1.11,1.113a.738.738,0,0,0,1.045-1.042ZM13.85,15.467a1.659,1.659,0,1,1,1.66,1.66A1.661,1.661,0,0,1,13.85,15.467Z"
                transform="translate(-12.375 -12.332)"
                fill="#4e4e4e"
              />
            </svg>
            <input
              className="bg-transparent text-sm text-white focus:outline-none transition-all duration-300 w-[50px]"
              value={searchKeyword}
              onChange={handleKeywordChange}
              onBlur={handleLostFocusInput}
              onFocus={handleFocusInput}
              ref={searchInputRef}
              placeholder="Search"
            />
          </div>
        </div>
        <div className={clsx("flex w-full gap-1 pt-1")}>
          <LobyButton
            icon={<ScrollLobyIcon />}
            title="SCROLL"
            isActive={viewMode === "scroll"}
            onClick={() => setViewMode("scroll")}
          />
          <LobyButton
            icon={<ClassicLobyIcon />}
            title="CLASSIC"
            isActive={viewMode === "classic"}
            onClick={() => setViewMode("classic")}
          />
          <LobyButton
            icon={<HomeLobyIcon />}
            isActive={false}
            title="HOME"
            onClick={() => navigate('')}
          />
          <LobyButton
            icon={<MenuLobyIcon />}
            isActive={isMenuModalOpen}
            title="MENU"
            onClick={handleMenuOpen}
          />
        </div>
        <PortraitStatisticsMoal
          isShowModal={isStatisticsModalOpen}
          handleClose={handleCloseStatisticsModal}
        />
        <PortraitFavouiteModal
          isShowModal={isFavouriteOpen}
          handleClose={hanldeCloseFavouriteModal}
        />
        {/* <PortraitMenuModal
          isShowModal={isMenuModalOpen}
          handleClose={handleCloseMenuModal}
          handleStatisticsModal={handleOpenStatisticsModal}
          handleFavouriteModal={handleOpenFavouriteModal}
          handleChatModal={handleOpen}
        /> */}
      </div>
    </div>
  );
};

export default PortraitLobyHeader;
