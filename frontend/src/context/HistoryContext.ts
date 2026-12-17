import { createContext } from "react";

export type IGameHistoryContext = {
  gameHistory: Array<any>;
  setGameHistory: (history: Array<any>) => void;
};

const GameHistoryContext = createContext<IGameHistoryContext>({
  gameHistory: [],
  setGameHistory: () => {},
});

export default GameHistoryContext;
