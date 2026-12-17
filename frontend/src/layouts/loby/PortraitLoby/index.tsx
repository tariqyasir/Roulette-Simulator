import React, { useContext, useEffect, useState } from "react";

import PortraitLobyHeader from "./Header";
import GameReturnPanel from "./GameReturn";
import ScrollLoby from "./MainLoby/ScrollLoby";
import ClassicLoby from "./MainLoby/ClassicLoby";
import InitialWindowSizeContext from "../../../context/InitialWindowSizeContext";

const PortraitLobyPage: React.FC = () => {
  const initialSizeContext = useContext(InitialWindowSizeContext)
  const [viewMode, setViewMode] = useState("scroll");
  return (
    <div className="flex flex-col justify-between relative" style={{ height: `${initialSizeContext.initialSize.height}px`}}>
      <PortraitLobyHeader viewMode={viewMode} setViewMode={setViewMode} />
      {viewMode === "scroll" ? <ScrollLoby /> : <ClassicLoby />}
    </div>
  );
};

export default PortraitLobyPage;
