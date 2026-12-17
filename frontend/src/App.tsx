import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import useWebSocket from "react-use-websocket";

import AdminDashboard from "./layouts/admin";
import GamePage from "./layouts/game";
import LobyPage from "./layouts/loby";
import LoginPage from "./layouts/login";

import socketEventsCode from "./assets/data/SocketEventCode";
import TokenStatusContext from "./context/TokenStatusContext";
import InitialWindowSizeContext from "./context/InitialWindowSizeContext";
import BalanceStatusContext from "./context/BalanceStatusContext";
import AuthContext from "./context/AuthContext";
import GameStatusContext from "./context/GameStatusContext";
import GameHistoryContext from "./context/HistoryContext";
import GlobalActiveItems from "./context/GlobalActiveItemsContext";
import GlobalSettingContext from "./context/SettingContext";
import FavouriteBetContext from "./context/FavouriteBetContext";
import HomePage from "./layouts/home";
import AuthMiddleware from "./layouts/auth";
import WinNumberStatusContext from "./context/WinNumberStatusContext";

const App: React.FC = () => {
  const [tokenStatus, setTokenStatus] = useState({
    selectedToken: [],
    currentToken: 1,
  });
  const [balanceStatus, setBalanceStatus] = useState({
    totalBalance: 5000,
    betBalance: 0,
  });
  const [gameHistory, setGameHistory] = useState<Array<any>>([]);

  const [userId, setUserId] = useState("");
  const [gameStatus, setGameStatus] = useState(
    socketEventsCode.SOCKET_PLACE_YOUR_BETS
  );
  const [winNumberStatus, setWinNumberStatus] = useState({
    rouletteGame: null,
    bonusGame1: null,
  });
  const [globalActiveItems, setGlobalActiveItems] = useState<Array<number>>([]);
  const [initialSize, setInitialSize] = useState({
    width: 0,
    height: 0,
  });
  const [globalSetting, setGlobalSetting] = useState({
    videoStream: true,
    videoQuality: "Auto",
    videoSound: 50,
    gameEffect: 50,
    allSound: 50,
  });
  const [favouriteBetData, setFavouriteBetData] = useState({
    lastBet: [],
    favouriteBet: [],
  });

  const socketURI = process.env.REACT_APP_WS_URL || "ws://localhost:8080";
  const { lastMessage, sendMessage } = useWebSocket(socketURI);

  useEffect(() => {
    const appHeight = () => {
      const doc = document.documentElement;
      const height = document.documentElement.clientHeight;

      doc.style.setProperty("--app-height", `${height}px`);
    };
    window.addEventListener("resize", appHeight);
    appHeight();

    return () => {
      window.removeEventListener("resize", appHeight);
    };
  }, []);

  useEffect(() => {
    if (lastMessage?.data) {
      const socketResponseData = JSON.parse(lastMessage?.data);
      if (socketResponseData.history) {
        setGameHistory(socketResponseData.history);
      }
      if (
        socketResponseData.event === socketEventsCode.SOCKET_FAVOURITE_UPDATED
      ) {
        setFavouriteBetData((prev) => {
          return { ...prev, favouriteBet: socketResponseData.favouriteData };
        });
      }
    }
  }, [lastMessage]);

  useEffect(() => {
    if (userId !== "") {
      sendMessage(
        JSON.stringify({
          status_code: "14",
          user_id: userId,
        })
      );
    }
  }, [userId]);

  return (
    <AuthContext.Provider value={{ userId, setUserId }}>
      <InitialWindowSizeContext.Provider
        value={{ initialSize, setInitialSize }}
      >
        <GlobalSettingContext.Provider
          value={{ globalSetting, setGlobalSetting }}
        >
          <GameStatusContext.Provider value={{ gameStatus, setGameStatus }}>
            <GameHistoryContext.Provider
              value={{ gameHistory, setGameHistory }}
            >
              <TokenStatusContext.Provider
                value={{ tokenStatus, setTokenStatus }}
              >
                <GlobalActiveItems.Provider
                  value={{ globalActiveItems, setGlobalActiveItems }}
                >
                  <BalanceStatusContext.Provider
                    value={{ balanceStatus, setBalanceStatus }}
                  >
                    <WinNumberStatusContext.Provider
                      value={{ winNumberStatus, setWinNumberStatus }}
                    >
                      <FavouriteBetContext.Provider
                        value={{ favouriteBetData, setFavouriteBetData }}
                      >
                        <Routes>
                          <Route
                            path="/admin"
                            element={
                              <AuthMiddleware>
                                <AdminDashboard />
                              </AuthMiddleware>
                            }
                          />
                          <Route
                            path="/"
                            element={
                              <AuthMiddleware>
                                <HomePage />
                              </AuthMiddleware>
                            }
                          />
                          <Route path="/login" element={<LoginPage />} />
                          <Route
                            path="/loby"
                            element={
                              <AuthMiddleware>
                                <LobyPage />
                              </AuthMiddleware>
                            }
                          />
                          <Route
                            path="/game"
                            element={
                              <AuthMiddleware>
                                <GamePage
                                  lastMessage={lastMessage}
                                  sendMessage={sendMessage}
                                />
                              </AuthMiddleware>
                            }
                          />
                        </Routes>
                      </FavouriteBetContext.Provider>
                    </WinNumberStatusContext.Provider>
                  </BalanceStatusContext.Provider>
                </GlobalActiveItems.Provider>
              </TokenStatusContext.Provider>
            </GameHistoryContext.Provider>
          </GameStatusContext.Provider>
        </GlobalSettingContext.Provider>
      </InitialWindowSizeContext.Provider>
    </AuthContext.Provider>
  );
};

export default App;
