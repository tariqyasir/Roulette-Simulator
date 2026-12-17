import React, { useContext, useEffect, useState } from "react";
import ReactSlider from "react-slider";

import { ReactComponent as ModalCloseIcon } from "../../../assets/img/modal-close.svg";
import { ReactComponent as StatisticsIcon } from "../../../assets/img/statistics.svg";
import { ReactComponent as CircleMinus } from "../../../assets/img/circle-minus.svg";
import { ReactComponent as CirclePlus } from "../../../assets/img/circle-plus.svg";

import Advanced from "./Advanced/index";
import HotCold from "./HotCold/index";
import LastHistory from "./LastHistory";
import RaceTrackTopSelect from "../../MainBoard/RaceTrackBoard/TopSelect";
import GameHistoryContext from "../../../context/HistoryContext";
import { HorizontalRecentHistory } from "../../Game/GameHistory";

interface IStatisticsModalProps {
  isShowModal: boolean;
  handleClose: () => void;
}

const Statistics: React.FC<IStatisticsModalProps> = ({
  isShowModal,
  handleClose,
}) => {
  const gameHistoryContext = useContext(GameHistoryContext);

  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [selectedRange, setSelectedRange] = useState<number>(500);
  const [selectedHistory, setSelectedHistory] = useState<Array<any>>([]);

  const tabNames = ["HOT/COLD", "ADVANCED", "LAST 500"];

  const handleRangeChange = (event: any) => {
    setSelectedRange(Number(event.target.value));
  };

  const handleRangeValueChange = (value: number) => {
    setSelectedRange((prev: number) => {
      if (
        prev + value < 50 ||
        prev + value >
          (gameHistoryContext?.gameHistory.length > 500
            ? 500
            : gameHistoryContext.gameHistory.length)
      )
        return prev;
      else return prev + value;
    });
  };

  useEffect(() => {
    setSelectedHistory(gameHistoryContext.gameHistory.slice(0, selectedRange));
  }, [selectedRange, gameHistoryContext.gameHistory]);

  const tabContent = [
    <HotCold selectedHistory={selectedHistory} />,
    <Advanced selectedHistory={selectedHistory} />,
    <LastHistory selectedHistory={selectedHistory} />,
  ];
  return (
    <div
      className={`absolute right-[15px] bottom-[90px] z-50 w-[500px] overflow-hidden last-history-container transform transition-opacity duration-500 ${
        isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
      }`}
    >
      <div className="bg-gradient-to-b from-[#997928] to-[#7F631B] flex justify-between px-4 py-1 relative rounded-t-md">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <StatisticsIcon className="w-5" />
          <h1 className="text-black text-md font-bold">Statistics</h1>
          <h1 className="absolute right-0 text-black text-md font-bold">
          Statistics
          </h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <div className="bg-gradient-to-b from-[#1A1300]/95 to-[#352404]/95 backdrop-blur-sm h-full px-2 pb-2">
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
        <div className="flex justify-center py-8 px-4">
            <HorizontalRecentHistory count={12} />
        </div>
        <div className="w-full h-[370px] text-xl text-white">
          {selectedHistory.length > 0 && tabContent[selectedTab]}
        </div>
        <div className="px-8 pb-1 bg-[#100F0A]/40 rounded-full mt-2">
          <h1 className="ps-8 text-xs text-[#e0ad5a]">
            Last {selectedHistory.length} Rounds
          </h1>
          <div className="w-full gap-2 flex items-center">
            <button
              onClick={() => handleRangeValueChange(-1)}
              className="text-[#5a4617] hover:text-[#DDAE51]"
            >
              <CircleMinus className="w-6 fill-current" />
            </button>
            <ReactSlider
              className="horizontal-slider w-[350px] h-4 cursor-pointer rounded-full flex items-center "
              min={50}
              max={
                gameHistoryContext?.gameHistory.length > 500
                  ? 500
                  : gameHistoryContext.gameHistory.length
              }
              value={selectedRange}
              onChange={(value) => setSelectedRange(Number(value))}
              step={1}
              thumbActiveClassName="bg-[#DDAE51] h-5"
              thumbClassName="w-8 h-5 pt-[2px] bg-[#DDAE51] rounded-md text-center text-xs font-extrabold text-[#0D0800]"
              trackClassName-0="track-0"
              trackClassName-1="track-1"
              renderThumb={(props, state) => (
                <div {...props}>{state.valueNow}</div>
              )}
            />
            <button
              onClick={() => handleRangeValueChange(1)}
              className="ms-2 text-[#5a4617] hover:text-[#DDAE51]"
            >
              <CirclePlus className="w-6 fill-current" />
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#997928]/70 flex justify-between px-4 py-1 relative text-xl rounded-b-md"></div>
      <div
        className="ml-[75px] border border-x-transparent border-b-transparent border-t-[#997928]/70 border-r-[10px] border-l-[10px] border-b-none border-t-[10px] w-fit h-auto"
        content=""
      ></div>
    </div>
  );
};

export default Statistics;
