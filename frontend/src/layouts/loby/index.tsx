import React, { useState, useEffect, useContext } from "react";
import { useWindowSize } from "@uidotdev/usehooks";
import { isMobile } from "react-device-detect";

import TabletLobyPage from "./TabletLoby";
import LandscapeLobyPage from "./LandscapeLoby";
import PortraitLobyPage from "./PortraitLoby";

import { useVisualViewport } from "../../assets/utils/visualViewport";
import InitialWindowSizeContext from "../../context/InitialWindowSizeContext";

const LobyPage: React.FC = () => {
  const size = useWindowSize();
  const [deviceOrientation, setDeviceOrientation] = useState(false);

  const viewPort = useVisualViewport();
  const initialSizeContext = useContext(InitialWindowSizeContext)

  useEffect(() => {
    if (isMobile === true) {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      if (portrait === true) setDeviceOrientation(true);
      else setDeviceOrientation(false);
    }
  }, [size]);

  useEffect(() => {
    initialSizeContext.setInitialSize(viewPort.visualViewport);
  }, [viewPort.visualViewport])

  return (
    <div className="loby-container w-full h-screen">
      {isMobile ? (
        deviceOrientation ? (
          <PortraitLobyPage />
        ) : (
          <LandscapeLobyPage />
        )
      ) : (
        <TabletLobyPage></TabletLobyPage>
      )}
    </div>
  );
};

export default LobyPage;
