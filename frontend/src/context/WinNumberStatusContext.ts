import { createContext } from "react";

export type IWinNumberStatusContext = {
  winNumberStatus: { rouletteGame: number | null, bonusGame1: number | null};
  setWinNumberStatus: (balanceStatus: any) => void;
}

const WinNumberStatusContext = createContext<IWinNumberStatusContext>({
  winNumberStatus: { rouletteGame: null, bonusGame1: null},
  setWinNumberStatus: () => {},
});

export default WinNumberStatusContext;
