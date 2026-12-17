import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ReactComponent as ModalCloseIcon } from "../../../../../assets/img/modal-close.svg";
import { ReactComponent as MainMenuIcon } from "../../../../../assets/img/settings.svg";
import { ReactComponent as LobyMenuIcon } from "../../../../../assets/img/loby-menu.svg";
import { ReactComponent as ChatMenuIcon } from "../../../../../assets/img/chat-menu.svg";
import { ReactComponent as StatisticsMenuIcon } from "../../../../../assets/img/statistics-menu.svg";
import { ReactComponent as HomeMenuIcon } from "../../../../../assets/img/home-menu.svg";
import { ReactComponent as FavouriteMenuIcon } from "../../../../../assets/img/favourite-menu.svg";
import { ReactComponent as HistoryMenuIcon } from "../../../../../assets/img/history-menu.svg";
import { ReactComponent as SupportMenuIcon } from "../../../../../assets/img/support-menu.svg";
import { ReactComponent as SettingsMenuIcon } from "../../../../../assets/img/settings-menu.svg";
import { ReactComponent as HowToPlayMenuIcon } from "../../../../../assets/img/how-to-play-menu.svg";
import { ReactComponent as PayoutMenuIcon } from "../../../../../assets/img/payout-menu.svg";
import { ReactComponent as CircleMinus } from "../../../../../assets/img/circle-minus.svg";
import { ReactComponent as CirclePlus } from "../../../../../assets/img/circle-plus.svg";
import ReactSlider from "react-slider";
import InitialWindowSizeContext from "../../../../../context/InitialWindowSizeContext";
interface IMenuModalProps {
  isShowModal: boolean;
  handleClose: () => void;
  handleStatisticsModal: () => void;
  handleFavouriteModal: () => void;
  handleChatModal: () => void;
}

const MenuModal: React.FC<IMenuModalProps> = ({
  isShowModal,
  handleClose,
  handleStatisticsModal,
  handleFavouriteModal,
  handleChatModal,
}) => {
  const initialSizeContext = useContext(InitialWindowSizeContext);
  const navigate = useNavigate();
  const [selectedVolume, setSelectedVolume] = useState<number>(0);
  const handleValueChange = (value: number) => {
    setSelectedVolume((prev: number) => {
      if (prev + value < 0 || prev + value > 100) return prev;
      else return prev + value;
    });
  };
  const handleNavigateLoby = () => {
    navigate("/loby");
  };
  return (
    <div
      style={{maxHeight: `${initialSizeContext.initialSize.height}px`}}
      className={`absolute right-0 bottom-0 z-50 w-full overflow-y-auto settings-container duration-300 transition-opacity ${
        isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
      }`}
    >
      <div className="bg-gradient-to-b from-[#997928] to-[#7F631B] flex justify-between px-4 py-1 relative ">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <MainMenuIcon className="w-5" />
          <h1 className="text-black text-md font-bold">Menu</h1>
          <h1 className="absolute right-0 text-black text-md font-bold">
            Menu
          </h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <div className="bg-gradient-to-b from-[#000000]/95 to-[#141414]/95">
        <div className="grid grid-cols-2 w-full max-w-[800px] gap-2 p-4">
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div
              className="flex flex-col items-center justify-center h-[50px]"
              onClick={handleNavigateLoby}
            >
              <LobyMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">LOBY</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div
              className="flex flex-col items-center justify-center h-[50px]"
              onClick={handleChatModal}
            >
              <ChatMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">CHAT</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div
              className="flex flex-col items-center justify-center h-[50px]"
              onClick={handleStatisticsModal}
            >
              <StatisticsMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">STATISTICS</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div
              className="flex flex-col items-center justify-center h-[50px]"
              onClick={handleFavouriteModal}
            >
              <FavouriteMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">FAVOURITE</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <HistoryMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">HISTORY</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <SupportMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">SUPPORT</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <PayoutMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">PAYOUTS/LIMITS</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <HowToPlayMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">HOW TO PLAY</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <SettingsMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">SETTINGS</p>
            </div>
          </div>
          <div className="bg-gradient-to-b from-[#2F2F2F] to-[#282828] rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center justify-center h-[50px]">
              <HomeMenuIcon className="h-[18px]" />
              <p className="text-[9px] text-[#787878] pt-1">HOME</p>
            </div>
          </div>
        </div>
        <div className="bg-[#100F0A]/50 px-4 py-2 flex justify-center w-full">
          <div className="flex gap-4 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6"
              viewBox="0 0 19.262 18.337"
            >
              <g
                id="Group_17461"
                data-name="Group 17461"
                transform="translate(-1.138)"
              >
                <path
                  id="Sound"
                  d="M1.548,10.086V8.252c0-1.519.94-2.751,2.1-2.751H3.83A4.554,4.554,0,0,0,5.776,5.06L9.692.663A1.838,1.838,0,0,1,11.059,0h0a1.57,1.57,0,0,1,1.323,1.733V16.6a1.57,1.57,0,0,1-1.323,1.733h0a1.838,1.838,0,0,1-1.367-.663l-3.916-4.4a4.554,4.554,0,0,0-1.947-.441H3.648C2.488,12.836,1.548,11.6,1.548,10.086Z"
                  transform="translate(-0.41)"
                  fill="#bcbcbc"
                />
                <path
                  id="Signal"
                  d="M1.625,3.662a7.553,7.553,0,0,1,9.458,0,1,1,0,0,0,1.25-1.56A9.553,9.553,0,0,0,.375,2.1a1,1,0,0,0,1.25,1.56ZM10.1,6.5a1,1,0,0,0-.155-1.4,5.673,5.673,0,0,0-7.176,0,1,1,0,0,0,1.25,1.558,3.721,3.721,0,0,1,4.676,0A1,1,0,0,0,10.1,6.5ZM6.353,8.47A1.493,1.493,0,1,0,7.847,9.963,1.493,1.493,0,0,0,6.353,8.47Z"
                  transform="translate(20.4 2.815) rotate(90)"
                  fill="#bcbcbc"
                />
              </g>
            </svg>
            <div className="w-full gap-2 flex items-center">
              <button
                onClick={() => handleValueChange(-1)}
                className="text-[#616161]"
              >
                <CircleMinus className="w-4 fill-current" />
              </button>
              <ReactSlider
                className="menu-modal-slider w-[160px] h-4 cursor-pointer rounded-full flex items-center"
                min={0}
                max={100}
                value={selectedVolume}
                onChange={(value) => setSelectedVolume(Number(value))}
                step={1}
                thumbActiveClassName="bg-[#AEAEAE] h-4"
                thumbClassName="w-4 h-4 bg-[#E0E0E0] rounded-md text-center text-[#0D0800]"
                trackClassName-0="track-0 !h-2"
                trackClassName-1="track-1 !h-2"
                withTracks={true}
              />
              <button
                onClick={() => handleValueChange(1)}
                className="ms-2 text-[#616161]"
              >
                <CirclePlus className="w-4 fill-current" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
