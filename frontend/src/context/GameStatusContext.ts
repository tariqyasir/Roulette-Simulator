import { createContext } from "react";

export type IGameStatusContext = {
  gameStatus: string;
  setGameStatus: (status: string) => void;
};

const GameStatusContext = createContext<IGameStatusContext>({
  gameStatus: "",
  setGameStatus: () => {},
});

export default GameStatusContext;
