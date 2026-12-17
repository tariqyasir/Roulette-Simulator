import React, { useState, useEffect, useContext } from "react";

import { useWindowSize } from "@uidotdev/usehooks";
import { isMobile } from "react-device-detect";

import TabletGame from "./TabletGame";
import PortraitGame from "./PortraitGame";
import LandscapeGame from "./LandscapeGame";
import GameStatusContext from "../../context/GameStatusContext";
import socketEventsCode from "../../assets/data/SocketEventCode";
import TokenStatusContext from "../../context/TokenStatusContext";
import AuthContext from "../../context/AuthContext";
import BalanceStatusContext from "../../context/BalanceStatusContext";
import WinNumberStatusContext from "../../context/WinNumberStatusContext";

const GamePage: React.FC<any> = ({ lastMessage, sendMessage }) => {
  const size = useWindowSize();
  const [deviceOrientation, setDeviceOrientation] = useState(false);

  const gameContext = useContext(GameStatusContext);
  const winNumberContext = useContext(WinNumberStatusContext);
  const statusContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const authContext = useContext(AuthContext);

  useEffect(() => {
    if (lastMessage !== null) {
      const responseData = JSON.parse(lastMessage.data);
      responseData.status && gameContext.setGameStatus(responseData.status);
      if (responseData.status === socketEventsCode.SOCKET_BET_CLOSED) {
        const bet_data = statusContext.tokenStatus.selectedToken;
        if (bet_data.length > 0) {
          sendMessage(
            JSON.stringify({
              status_code: "10",
              bet_data: bet_data,
              user_id: authContext.userId,
            })
          );
        }
      }
      if (
        responseData.status === socketEventsCode.SOCKET_GAME_WINNUMBER_RECEIVED
      ) {
        statusContext.setTokenStatus({ selectedToken: [], currentToken: 1 });
        winNumberContext.setWinNumberStatus((prev: any) => ({
          ...prev,
          rouletteGame: Number(responseData.winNumber),
        }));
        responseData?.result?.forEach((result: any) => {
          if (result.user === authContext.userId)
            balanceContext.setBalanceStatus((prev: any) => ({
              totalBalance: prev.totalBalance + result.result,
              betBalance: 0,
            }));
        });
        balanceContext.setBalanceStatus((prev: any) => ({
          totalBalance: prev.totalBalance,
          betBalance: 0,
        }));
      }
    }
  }, [lastMessage]);

  useEffect(() => {
    if (isMobile === true) {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      if (portrait === true) setDeviceOrientation(true);
      else setDeviceOrientation(false);
    }
  }, [size]);

  return (
    <>
      {isMobile ? (
        <>{deviceOrientation ? <PortraitGame /> : <LandscapeGame />}</>
      ) : (
        <TabletGame lastMessage={lastMessage} sendMessage={sendMessage} />
      )}
    </>
  );
};

export default GamePage;
