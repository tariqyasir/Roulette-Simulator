import React, { useContext, useEffect, useState } from "react";
import ReactSlider from "react-slider";

import { ReactComponent as ModalCloseIcon } from "../../../../../assets/img/modal-close.svg";
import { ReactComponent as StatisticsIcon } from "../../../../../assets/img/statistics.svg";
import { ReactComponent as CircleMinus } from "../../../../../assets/img/circle-minus.svg";
import { ReactComponent as CirclePlus } from "../../../../../assets/img/circle-plus.svg";

import Advanced from "./Advanced/index";
import HotCold from "./HotCold/index";
import LastHistory from "./LastHistory";
import { HorizontalRecentHistory } from "../../../../../components/Game/GameHistory";
import GameHistoryContext from "../../../../../context/HistoryContext";
import InitialWindowSizeContext from "../../../../../context/InitialWindowSizeContext";

interface IStatisticsModalProps {
  isShowModal: boolean;
  handleClose: () => void;
}

const Statistics: React.FC<IStatisticsModalProps> = ({
  isShowModal,
  handleClose,
}) => {
  const gameHistoryContext = useContext(GameHistoryContext);
  const initialSizeContext = useContext(InitialWindowSizeContext);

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
      style={{ maxHeight: `${initialSizeContext.initialSize.height}px` }}
      className={`absolute right-0 bottom-0 z-50 w-full overflow-y-auto settings-container duration-300 transition-opacity ${
        isShowModal ? " opacity-100" : "scale-y-0 opacity-0"
      }`}
    >
      <div className="bg-gradient-to-b from-[#997928] to-[#7F631B] flex justify-between px-4 py-1 relative ">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <StatisticsIcon className="w-5" />
          <h1 className="text-black text-sm font-bold">Statistics</h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <div className="bg-gradient-to-b from-[#0E0E0E] via-30% via-[#1D1D1D] to-[#464646] h-full">
        <div className="px-2 w-full">
          <div className="flex justify-center gap-4 pt-6">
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
          <div className="pt-6 w-full">
            <div className="flex w-full overflow-x-clip">
              <HorizontalRecentHistory count={12} />
            </div>
          </div>
          <div className="w-full h-[320px] text-xl text-white">
            {selectedHistory.length > 0 && tabContent[selectedTab]}
          </div>
        </div>
        <div className="px-2 py-2 bg-[#272727] mt-2 flex justify-end">
          <div className="w-full max-w-[350px]">
            <h1 className="ps-8 text-[10px] text-[#e0ad5a]">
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
                className="horizontal-slider w-full h-4 cursor-pointer rounded-full flex items-center"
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
                withTracks={true}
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
      </div>
    </div>
  );
};

export default Statistics;
