import { createContext } from "react";

export type IGlobalSettingContext = {
  globalSetting: {
    videoStream: boolean;
    videoQuality: string;
    videoSound: number;
    gameEffect: number;
    allSound: number;
  };
  setGlobalSetting: (newSetting: any) => void;
};

const GlobalSettingContext = createContext<IGlobalSettingContext>({
  globalSetting: {
    videoStream: true,
    videoQuality: "Auto",
    videoSound: 50,
    gameEffect: 50,
    allSound: 50,
  },
  setGlobalSetting: () => {},
});

export default GlobalSettingContext;
