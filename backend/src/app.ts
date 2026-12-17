import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import http from "http";

import errorHandler from "./middleware/errorHandler";
import NotFound from "./middleware/NotFound";
import webSocket from "./websocket";

const app = express();
const httpServer = http.createServer(app);
webSocket(httpServer);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan("tiny"));

app.use(errorHandler);
app.use(NotFound);

export default httpServer;
