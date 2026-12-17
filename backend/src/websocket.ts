import http from "http";
import socketEventsCode from "./config/websocket";
import {
  checkGameStarted,
  checkGameStatusUpdated,
  createNewGame,
  gameStatusUpdate,
  getCurrentStatus,
} from "./controller/Game.controller";
import { fetchBetHistory, addBetData } from "./controller/BetData.controller";
import {
  updateFavouriteData,
  getFavouriteData,
} from "./controller/FavouriteData.controller";
import { Server } from "ws";

const webSocket = (httpServer: http.Server) => {
  const wss = new Server({
    server: httpServer,
  });
  const broadcastMessage = (ws: any, message: string) => {
    wss.clients.forEach((client) => {
      if (client !== ws) client.send(message);
    });
  };
  const broadcastAllMessage = (ws: any, message: string) => {
    wss.clients.forEach((client) => {
      client.send(message);
    });
  };
  const responseMessage = (ws: any, message: string) => {
    ws.send(message);
  };

  wss.on("connection", async (ws: any) => {
    console.log("new client connected");

    const currentStatus = await getCurrentStatus();
    const response = JSON.stringify({
      status: currentStatus,
    });
    ws.send(response);
    const betHistory = await fetchBetHistory();
    ws.send(JSON.stringify({ history: betHistory }));

    ws.on("message", async (data: any) => {
      console.log("data------>");
      console.log(JSON.parse(data));
      const statusCode = parseInt(JSON.parse(data).status_code);
      const seqStaus = parseInt(JSON.parse(data).seq_status);
      console.log("statusCode-------->");
      switch (statusCode) {
        case 1:
          if (seqStaus && seqStaus < 7) {
            const isGameStarted = await checkGameStarted();
            if (!isGameStarted) {
              createNewGame().then(() => {
                const response = JSON.stringify({
                  status: socketEventsCode.SOCKET_PLACE_YOUR_BETS,
                });
                broadcastMessage(ws, response);
              });
            }
          }
          break;
        case 2:
          if (seqStaus && seqStaus < 7) {
            const speed = JSON.parse(data).speed;
            console.log("speed", speed);
            if (speed === "000") {
              console.log(JSON.parse(data));
              const response = JSON.stringify({
                event: socketEventsCode.SOCKET_BALL_STARTED,
              });
              broadcastMessage(ws, response);
            } else {
              const response = JSON.stringify({
                status: socketEventsCode.SOCKET_PLACE_YOUR_BETS,
              });
              broadcastMessage(ws, response);
            }
          }
          break;
        case 3:
          if (seqStaus && seqStaus < 7) {
            const isGameStatusUpdated_3 = await checkGameStatusUpdated(
              socketEventsCode.SOCKET_BET_CLOSING
            );
            const isGameStatusUpdated3 = await checkGameStatusUpdated(
              socketEventsCode.SOCKET_BET_CLOSED
            );
            if (!isGameStatusUpdated_3 && !isGameStatusUpdated3) {
              gameStatusUpdate(socketEventsCode.SOCKET_BET_CLOSING).then(() => {
                const response = JSON.stringify({
                  status: socketEventsCode.SOCKET_BET_CLOSING,
                });
                broadcastMessage(ws, response);
              });
            } else if (!isGameStatusUpdated3) {
              gameStatusUpdate(socketEventsCode.SOCKET_BET_CLOSED).then(() => {
                const response = JSON.stringify({
                  status: socketEventsCode.SOCKET_BET_CLOSED,
                });
                broadcastMessage(ws, response);
              });
            }
          }
          break;
        case 4:
          if (seqStaus && seqStaus < 7) {
            const isGameStatusUpdated4 = await checkGameStatusUpdated(
              socketEventsCode.SOCKET_BONUS_ROUND
            );
            if (!isGameStatusUpdated4) {
              gameStatusUpdate(socketEventsCode.SOCKET_BONUS_ROUND).then(
                (luckyNumber) => {
                  const response = JSON.stringify({
                    status: socketEventsCode.SOCKET_BONUS_ROUND,
                    luckyNumber: luckyNumber,
                  });
                  broadcastMessage(ws, response);
                }
              );
            }
          }
          break;
        case 5:
          if (seqStaus && seqStaus < 7) {
            const winNumber = JSON.parse(data).win_number;
            gameStatusUpdate(
              socketEventsCode.SOCKET_GAME_FINISHED,
              winNumber
            ).then(async (result) => {
              const response = JSON.stringify({
                status: socketEventsCode.SOCKET_GAME_WINNUMBER_RECEIVED,
                winNumber: winNumber,
                result: result,
              });
              broadcastMessage(ws, response);
              const response1 = JSON.stringify({
                status: socketEventsCode.SOCKET_GAME_FINISHED,
                winNumber: winNumber,
                result: result,
              });
              setTimeout(() => {
                broadcastMessage(ws, response1);
              }, 3000)
              fetchBetHistory().then((result: any) => {
                const history = JSON.stringify({ history: result });
                broadcastMessage(ws, history);
              });
              console.log("create new game");
              await createNewGame();
            });
          }
          break;
        case 6:
          if (seqStaus && seqStaus < 7) {
            const socketResponse = JSON.stringify({
              event: socketEventsCode.SOCKET_SERVER_DIED,
            });
            broadcastMessage(ws, socketResponse);
          }
          break;
        case 10:
          const { bet_data: betData, user_id: betUserId } = JSON.parse(data);
          await addBetData(betData, betUserId);
          break;
        case 11:
          const { user_id, message } = JSON.parse(data);
          const response = JSON.stringify({
            event: socketEventsCode.SOCKET_NEW_CHAT,
            userId: user_id,
            message: message,
          });
          broadcastAllMessage(ws, response);
          break;
        case 12:
          const { serverLive } = JSON.parse(data);
          const controllerResponse = JSON.stringify({
            event: socketEventsCode.SOCKET_CONTROLLER,
            server_live: serverLive,
          });
          broadcastAllMessage(ws, controllerResponse);
          break;
        case 13:
          const { favourite_data: favouriteData, user_id: favouriteOwnerId } =
            JSON.parse(data);
          await updateFavouriteData(favouriteData, favouriteOwnerId);
          const favouriteResponse = JSON.stringify({
            event: socketEventsCode.SOCKET_FAVOURITE_UPDATED,
            favouriteData: favouriteData,
          });
          responseMessage(ws, favouriteResponse);
          break;
        case 14:
          const { user_id: favouriteRequestOwerId } = JSON.parse(data);
          const favouriteRequestData = await getFavouriteData(
            favouriteRequestOwerId
          );
          const favouriteResponseData = JSON.stringify({
            event: socketEventsCode.SOCKET_FAVOURITE_UPDATED,
            favouriteData: favouriteRequestData,
          });
          responseMessage(ws, favouriteResponseData);
          break;
        default:
          break;
      }
      console.log("seqStatus-------->");
      switch (seqStaus) {
        case 7:
          const initialBonusGameResponse = JSON.stringify({
            status: socketEventsCode.SOCKET_BONUSGAME_INITIAL,
          });
          broadcastMessage(ws, initialBonusGameResponse);
          break;
        case 8:
          const appearBonusGameResponse = JSON.stringify({
            status: socketEventsCode.SOCKET_BONUSGAME_APPEAR,
          });
          broadcastMessage(ws, appearBonusGameResponse);
          break;
        case 9:
          const betBonusGameResponse = JSON.stringify({
            status: socketEventsCode.SOCKET_BONUSGAME_BET,
          });
          broadcastMessage(ws, betBonusGameResponse);
          break;
        case 10:
          const winBonusGameResponse = JSON.stringify({
            status: socketEventsCode.SOCKET_BONUSGAME_WIN,
          });
          broadcastMessage(ws, winBonusGameResponse);
          break;
        default:
          break;
      }
      console.log(`Client has sent us: ${statusCode}`);
    });

    ws.on("close", () => {
      console.log("the client has disconnected");
    });

    ws.onerror = function () {
      console.log("Some Error occurred");
    };
  });
};

export default webSocket;
