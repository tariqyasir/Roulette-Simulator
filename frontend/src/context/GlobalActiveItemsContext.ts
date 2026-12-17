import { createContext } from "react";

export type IGlobalActiveItems = {
  globalActiveItems: Array<any>;
  setGlobalActiveItems: (activeItems: Array<any>) => void;
};

const GlobalActiveItems = createContext<IGlobalActiveItems>({
  globalActiveItems: [],
  setGlobalActiveItems: () => {},
});

export default GlobalActiveItems;
