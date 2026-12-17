import React, { useState, useContext, useEffect } from "react";
import clsx from "classnames";

import { ReactComponent as PortraitStatistics } from "../../../assets/img/portrait-statistics.svg";
import { ReactComponent as PortraitFavourite } from "../../../assets/img/portrait-favourite.svg";
import { ReactComponent as PortraitRaceTrackSwitch } from "../../../assets/img/racetrack-switch.svg";
import { ReactComponent as PortraitAutoPlay } from "../../../assets/img/auto-play.svg";
import { ReactComponent as PortraitMenuIcon } from "../../../assets/img/menu-icon.svg";
import { ReactComponent as GameUndo } from "../../../assets/img/undo.svg";
import { ReactComponent as GameDouble } from "../../../assets/img/double.svg";
import { LandscapeCoinSelect, PortraitCoinSelect } from "./CoinsSelect";

import TokenStatusContext from "../../../context/TokenStatusContext";
import GameStatusContext from "../../../context/GameStatusContext";
import BalanceStatusContext from "../../../context/BalanceStatusContext";
import socketEventsCode from "../../../assets/data/SocketEventCode";

import PortraitStatisticsMoal from "../../../layouts/game/PortraitGame/Modal/StatisticsModal";
import PortraitFavouiteModal from "../../../layouts/game/PortraitGame/Modal/FavouriteModal";
import PortraitMenuModal from "../../../layouts/game/PortraitGame/Modal/MenuModal";
import PortraitChatModal from "../../../layouts/game/PortraitGame/Modal/ChatModal";

import LandscapeStatistics from "../../../layouts/game/LandscapeGame/Modal/StatisticsModal";
import LandscapeFavouiteModal from "../../../layouts/game/LandscapeGame/Modal/FavouriteModal";
import LandscapeMenuModal from "../../../layouts/game/LandscapeGame/Modal/MenuModal";

const initialModalStatus = {
  favouriteModal: false,
  statisticsModal: false,
  menuModal: false,
  chatModal: false,
};

export const PortraitMenu: React.FC<any> = ({
  isMainBoard,
  setIsMainBoard,
  isBoardReduced,
  setIsBoardReduced,
}) => {
  const gameContext = useContext(GameStatusContext);
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const [opendModalStatus, setOpendModalStatus] = useState(initialModalStatus);

  const [isBonusGame, setIsBonusGame] = useState<boolean>(false);
  useEffect(() => {
    if (gameContext.gameStatus.indexOf("BONUSGAME") >= 0) setIsBonusGame(true);
    else setIsBonusGame(false);
  }, [gameContext.gameStatus]);

  useEffect(() => {
    var menuElement = document.getElementById("portraitmenu");
    if (menuElement) {
      if (isBonusGame) {
        menuElement.style.transitionDuration = "500ms";
        menuElement.style.transform = `translate(calc(calc(100% - 20px))`;
        dragMenuElement(menuElement);
      } else {
        menuElement.style.transitionDuration = "500ms";
        menuElement.style.transform = `translate(0)`;
        closeDragMenuElement(menuElement);
      }
    }
  }, [isBonusGame]);

  const dragMenuElement = (element: HTMLElement | null) => {
    let startX: number;
    const dragStart = (e: any) => {
      startX = e.targetTouches[0].clientX;
    };
    const dragBoard = (e: any) => {
      console.log("daragboard");
      console.log(isBonusGame);
      if (isBonusGame) {
        const currentX: number = e.targetTouches[0].clientX;
        var menuElement = document.getElementById("portraitmenu");
        const boardWidth = menuElement?.offsetWidth || 0;
        if (currentX < startX && startX - currentX + 20 < boardWidth) {
          if (menuElement) {
            menuElement.style.transitionDuration = "50ms";
            menuElement.style.transform = `translate(calc(calc(100% - ${
              20 + startX - currentX
            }px)))`;
          }
        }
      }
    };
    const dragEnd = () => {
      var menuElement = document.getElementById("portraitmenu");
      if (menuElement) {
        if (isBonusGame) {
          menuElement.style.transitionDuration = "500ms";
          menuElement.style.transform = `translate(calc(calc(100% - 20px))`;
        } else {
          menuElement.style.transitionDuration = "500ms";
          menuElement.style.transform = `translate(0)`;
        }
      }
    };
    if (element && isBonusGame) {
      element.ontouchstart = dragStart;
      element.ontouchmove = dragBoard;
      element.ontouchend = dragEnd;
    } else {
      var menuElement = document.getElementById("portraitmenu");
      if (menuElement) {
        if (isBonusGame) {
          menuElement.style.transitionDuration = "500ms";
          menuElement.style.transform = `translate(calc(calc(100% - 20px))`;
        } else {
          menuElement.style.transitionDuration = "500ms";
          menuElement.style.transform = `translate(0)`;
        }
      }
    }
  };

  const closeDragMenuElement = (element: HTMLElement | null) => {
    if (element && !isBonusGame) {
      element.ontouchstart = null;
      element.ontouchmove = null;
      element.ontouchend = null;
    } 
  }

  const handleUndo = () => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    )
      if (tokenContext.tokenStatus.selectedToken.length > 0) {
        const selectedToken = tokenContext.tokenStatus.selectedToken;
        const lastSelectedToken = selectedToken.pop();
        tokenContext.setTokenStatus({
          ...tokenContext.tokenStatus,
          selectedToken: selectedToken,
        });

        balanceContext.setBalanceStatus((prev: any) => {
          let amount = 0;
          lastSelectedToken.map((token: any) => {
            amount += token.amount;
          });
          return {
            totalBalance: prev.totalBalance + amount,
            betBalance: prev.betBalance - amount,
          };
        });
      }
  };

  const handleCloseStatisticsModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, statisticsModal: false }));
  };
  const handleOpenStatisticsModal = () => {
    setOpendModalStatus({ ...initialModalStatus, statisticsModal: true });
  };
  const hanldeCloseFavouriteModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, favouriteModal: false }));
  };
  const handleOpenFavouriteModal = () => {
    setOpendModalStatus({ ...initialModalStatus, favouriteModal: true });
  };
  const handleCloseMenuModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, menuModal: false }));
  };
  const handleOpenMenuModal = () => {
    setOpendModalStatus({ ...initialModalStatus, menuModal: true });
  };
  const handleOpenChatModal = () => {
    setOpendModalStatus({ ...initialModalStatus, chatModal: true });
  };
  const handleCloseChatModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, chatModal: false }));
  };

  const handleDouble = () => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    )
      if (
        balanceContext.balanceStatus.totalBalance >
        balanceContext.balanceStatus.betBalance
      ) {
        let newTokenList: any[] = [];
        tokenContext.tokenStatus.selectedToken.forEach((tokenList: any) => {
          tokenList.forEach((token: any) => {
            newTokenList.push(token);
          });
        });
        const newSelectedToken: Array<any> =
          tokenContext.tokenStatus.selectedToken;
        newSelectedToken.push(newTokenList);
        tokenContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));

        balanceContext.setBalanceStatus((prev: any) => ({
          ...prev,
          totalBalance: prev.totalBalance - prev.betBalance,
          betBalance: prev.betBalance + prev.betBalance,
        }));
      }
  };
  return (
    <>
      <div
        id="portraitmenu"
        className={clsx(
          "flex flex-col justify-end items-end z-10 transition-transform",
          isBonusGame ? "translate-x-[calc(100%-20px)]" : "translate-x-0"
        )}
      >
        <div
          className={clsx(
            "transition-all duration-300 w-fit bg-black/70 border border-[#E6D183]/20 rounded-l-[40px] flex flex-col justify-between py-4 ps-3 pe-2",
            gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED ||
              gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS
              ? "h-full"
              : "h-[340px]"
          )}
        >
          <div className="flex flex-col gap-2 items-center">
            <div
              className={clsx(
                "w-12 h-12",
                "flex justify-center items-center rounded-full border",
                opendModalStatus.statisticsModal
                  ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                  : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
              )}
              onClick={handleOpenStatisticsModal}
            >
              <PortraitStatistics className="w-[60%]" />
            </div>
            <div
              className={clsx(
                "w-12 h-12",
                "flex justify-center items-center rounded-full border",
                opendModalStatus.favouriteModal
                  ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                  : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
              )}
              onClick={handleOpenFavouriteModal}
            >
              <PortraitFavourite className="w-[60%]" />
            </div>
            {(gameContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED ||
              gameContext.gameStatus ===
                socketEventsCode.SOCKET_PLACE_YOUR_BETS) && (
              <div
                className="w-12 h-12 flex justify-center items-center bg-black/20 border border-[#AD9D61] rounded-full"
                onClick={() => setIsBoardReduced((prev: boolean) => !prev)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[60%]"
                  viewBox="0 0 25.795 25.795"
                >
                  <path
                    className="transition-all duration-300 path-animation"
                    d={
                      isBoardReduced
                        ? "M27.3,3.153v7.83a.653.653,0,1,1-1.305,0V4.728l-7.5,7.5a.652.652,0,1,1-.923-.923l7.5-7.5H18.813a.653.653,0,1,1,0-1.305h7.83a.652.652,0,0,1,.653.653ZM11.635,26.643a.652.652,0,0,0-.653-.653H4.728l7.5-7.5a.652.652,0,1,0-.923-.923l-7.5,7.5V18.813a.653.653,0,0,0-1.305,0v7.83a.652.652,0,0,0,.653.653h7.83a.652.652,0,0,0,.653-.653Z"
                        : "M18.683,10.19l7.5-7.5a.652.652,0,1,1,.923.923l-7.5,7.5h6.255a.653.653,0,0,1,0,1.305H18.03a.652.652,0,0,1-.653-.653V3.935a.653.653,0,1,1,1.305,0ZM3.152,27.3a.65.65,0,0,0,.461-.191l7.5-7.5v6.255a.653.653,0,0,0,1.305,0V18.03a.652.652,0,0,0-.653-.653H3.935a.653.653,0,1,0,0,1.305H10.19l-7.5,7.5A.653.653,0,0,0,3.152,27.3Z"
                    }
                    transform="translate(-2 -2)"
                    fill="#c1b16e"
                    stroke="#c2b16f"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            )}
          </div>
          {(gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED ||
            gameContext.gameStatus ===
              socketEventsCode.SOCKET_PLACE_YOUR_BETS) && (
            <div className="flex flex-col gap-2">
              <div className="flex flex-col items-center">
                <p className="text-[8px] text-[#C2B384]">UNDO</p>
                <div
                  className="w-12 h-12 flex justify-center items-center bg-[#AD9D61] border border-[#958963] rounded-full"
                  onClick={handleUndo}
                >
                  {<GameUndo className="w-[60%]" />}
                </div>
              </div>
              <PortraitCoinSelect />
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 flex justify-center items-center bg-[#AD9D61] border border-[#958963] rounded-full"
                  onClick={handleDouble}
                >
                  {<GameDouble className="w-[60%]" />}
                </div>
                <p className="text-[8px] text-[#C2B384]">DOUBLE</p>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-2 items-center">
            <div
              className={clsx(
                "w-12 h-12",
                "flex justify-center items-center rounded-full border",
                isMainBoard
                  ? "bg-black/20 border-[#AD9D61] text-[#e6d183]"
                  : "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
              )}
              onClick={() => setIsMainBoard((prev: boolean) => !prev)}
            >
              <PortraitRaceTrackSwitch className="w-[60%]" />
            </div>
            <div className="w-12 h-12 flex justify-center items-center bg-black/20 border border-[#AD9D61] rounded-full">
              <PortraitAutoPlay className="w-[60%]" />
            </div>
            <div
              className={clsx(
                "w-12 h-12",
                "flex justify-center items-center rounded-full border",
                opendModalStatus.menuModal
                  ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                  : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
              )}
              onClick={handleOpenMenuModal}
            >
              <PortraitMenuIcon className="w-[60%]" />
            </div>
          </div>
        </div>
        {isBonusGame && (
          <div className="absolute w-full h-full bg-transparent"></div>
        )}
      </div>

      <PortraitStatisticsMoal
        isShowModal={opendModalStatus.statisticsModal}
        handleClose={handleCloseStatisticsModal}
      />
      <PortraitFavouiteModal
        isShowModal={opendModalStatus.favouriteModal}
        handleClose={hanldeCloseFavouriteModal}
      />
      <PortraitMenuModal
        isShowModal={opendModalStatus.menuModal}
        handleClose={handleCloseMenuModal}
        handleStatisticsModal={handleOpenStatisticsModal}
        handleFavouriteModal={handleOpenFavouriteModal}
        handleChatModal={handleOpenChatModal}
      />
      {/* <PortraitChatModal
    isShowModal={opendModalStatus.chatModal}
    handleClose={handleCloseChatModal}
  /> */}
    </>
  );
};

export const LandscapeMenu: React.FC<any> = ({
  isMainBoard,
  setIsMainBoard,
}) => {
  const gameContext = useContext(GameStatusContext);
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const [opendModalStatus, setOpendModalStatus] = useState(initialModalStatus);
  const handleUndo = () => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    )
      if (tokenContext.tokenStatus.selectedToken.length > 0) {
        const selectedToken = tokenContext.tokenStatus.selectedToken;
        const lastSelectedToken = selectedToken.pop();
        tokenContext.setTokenStatus({
          ...tokenContext.tokenStatus,
          selectedToken: selectedToken,
        });

        balanceContext.setBalanceStatus((prev: any) => {
          let amount = 0;
          lastSelectedToken.map((token: any) => {
            amount += token.amount;
          });
          return {
            totalBalance: prev.totalBalance + amount,
            betBalance: prev.betBalance - amount,
          };
        });
      }
  };

  const handleCloseStatisticsModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, statisticsModal: false }));
  };
  const handleOpenStatisticsModal = () => {
    setOpendModalStatus({ ...initialModalStatus, statisticsModal: true });
  };
  const hanldeCloseFavouriteModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, favouriteModal: false }));
  };
  const handleOpenFavouriteModal = () => {
    setOpendModalStatus({ ...initialModalStatus, favouriteModal: true });
  };
  const handleCloseMenuModal = () => {
    setOpendModalStatus((prev) => ({ ...prev, menuModal: false }));
  };
  const handleOpenMenuModal = () => {
    setOpendModalStatus({ ...initialModalStatus, menuModal: true });
  };
  const handleDouble = () => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    )
      if (
        balanceContext.balanceStatus.totalBalance >
        balanceContext.balanceStatus.betBalance
      ) {
        let newTokenList: any[] = [];
        tokenContext.tokenStatus.selectedToken.forEach((tokenList: any) => {
          tokenList.forEach((token: any) => {
            newTokenList.push(token);
          });
        });
        const newSelectedToken: Array<any> =
          tokenContext.tokenStatus.selectedToken;
        newSelectedToken.push(newTokenList);
        tokenContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));

        balanceContext.setBalanceStatus((prev: any) => ({
          ...prev,
          totalBalance: prev.totalBalance - prev.betBalance,
          betBalance: prev.betBalance + prev.betBalance,
        }));
      }
  };
  return (
    <div className="flex justify-center w-full px-2 height-[66px] z-0">
      <div
        className={clsx(
          "flex w-fit bg-black/70 border border-[#E6D183]/20 px-2 gap-4 rounded-t-[28px] transition-all duration-300"
        )}
      >
        <div className="h-full flex items-end">
          <div className="grid grid-cols-2 bg-black relative w-[180px] md:w-[210px] rounded-t-md">
            <div className="flex justify-center pt-1">
              <div
                style={{ fontFamily: "Helvetica" }}
                className="absolute top-[-24px] text-lg text-[#EABB25] whitespace-nowrap"
              >
                {balanceContext.balanceStatus.totalBalance.toFixed(2)} chips
              </div>
              <p className="text-[9px] text-[#C7BEA3]">BALANCE</p>
            </div>
            <div className="flex justify-center pt-1">
              <div
                style={{ fontFamily: "Helvetica" }}
                className="absolute top-[-24px] text-lg text-[#EABB25] whitespace-nowrap"
              >
                {balanceContext.balanceStatus.betBalance.toFixed(2)} chips
              </div>
              <p className="text-[9px] text-[#C7BEA3]">TOTAL BET</p>
            </div>
          </div>
        </div>
        <div className={clsx("flex gap-3 items-center h-14")}>
          <div className="w-10 h-10 md:w-12 md:h-12 flex justify-center items-center bg-black/20 border border-[#AD9D61] rounded-full">
            <PortraitAutoPlay className="w-[60%]" />
          </div>
          {(gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED ||
            gameContext.gameStatus ===
              socketEventsCode.SOCKET_PLACE_YOUR_BETS) && (
            <div className="h-full flex gap-2 w-fit items-end">
              <div className="flex flex-col items-center">
                <div
                  onClick={handleDouble}
                  className="w-10 h-10 md:w-12 md:h-12 flex justify-center items-center bg-[#AD9D61] border border-[#958963] rounded-full"
                >
                  <GameDouble className="w-[40%]" />
                </div>
                <p className="text-[8px] text-[#C2B384] font-bold">DOUBLE</p>
              </div>
              <LandscapeCoinSelect />
              <div className="flex flex-col items-center">
                <div
                  onClick={handleUndo}
                  className="w-10 h-10 md:w-12 md:h-12 flex justify-center items-center bg-[#AD9D61] border border-[#958963] rounded-full"
                >
                  <GameUndo className="w-[40%]" />
                </div>
                <p className="text-[8px] text-[#C2B384] font-bold">UNDO</p>
              </div>
            </div>
          )}
          <div
            className={clsx(
              "w-10 h-10 md:w-12 md:h-12",
              " transition-all duration-300",
              "flex justify-center items-center rounded-full border",
              isMainBoard
                ? "bg-black/20 border-[#AD9D61] text-[#e6d183]"
                : "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
            )}
            onClick={() => setIsMainBoard((prev: boolean) => !prev)}
          >
            <PortraitRaceTrackSwitch className="w-[60%]" />
          </div>
          <div
            className={clsx(
              "w-10 h-10 md:w-12 md:h-12",
              "flex justify-center items-center rounded-full border",
              opendModalStatus.statisticsModal
                ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
            )}
            onClick={handleOpenStatisticsModal}
          >
            <PortraitStatistics className="w-[60%]" />
          </div>
          <div
            className={clsx(
              "w-10 h-10 md:w-12 md:h-12",
              "flex justify-center items-center rounded-full border",
              opendModalStatus.favouriteModal
                ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
            )}
            onClick={handleOpenFavouriteModal}
          >
            <PortraitFavourite className="w-[60%]" />
          </div>
          <div
            className={clsx(
              "w-10 h-10 md:w-12 md:h-12",
              "flex justify-center items-center rounded-full border",
              opendModalStatus.menuModal
                ? "bg-[#BBA668] border-[#BBA668] text-[#2D2400]"
                : "bg-black/20 border-[#AD9D61] text-[#e6d183]"
            )}
            onClick={handleOpenMenuModal}
          >
            <PortraitMenuIcon className="w-[60%]" />
          </div>
          <LandscapeStatistics
            isShowModal={opendModalStatus.statisticsModal}
            handleClose={handleCloseStatisticsModal}
          />
          <LandscapeFavouiteModal
            isShowModal={opendModalStatus.favouriteModal}
            handleClose={hanldeCloseFavouriteModal}
          />
          <LandscapeMenuModal
            isShowModal={opendModalStatus.menuModal}
            handleClose={handleCloseMenuModal}
            handleStatisticsModal={handleOpenStatisticsModal}
            handleFavouriteModal={handleOpenFavouriteModal}
          />
        </div>
      </div>
    </div>
  );
};
