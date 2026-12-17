import { createContext } from "react";

export type IFavouriteBetContext = {
  favouriteBetData: { lastBet: any[]; favouriteBet: any[] };
  setFavouriteBetData: (betData: any) => void;
};

const FavouriteBetContext = createContext<IFavouriteBetContext>({
  favouriteBetData: {
    lastBet: [],
    favouriteBet: [],
  },
  setFavouriteBetData: () => {},
});

export default FavouriteBetContext;
