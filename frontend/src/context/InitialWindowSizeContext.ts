import { createContext } from "react";

export type IInitialWindowSizeContext = {
  initialSize: { width: number, height: number};
  setInitialSize: (balanceStatus: any) => void;
}

const InitialWindowSizeContext = createContext<IInitialWindowSizeContext>({
  initialSize: { width: 0, height: 0},
  setInitialSize: () => {},
});

export default InitialWindowSizeContext;
