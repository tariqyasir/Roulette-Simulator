import React from "react";
import RowHistory from "./RowHistory";
import ColumnHistory from "./ColumnHistory";
import RaceTrackHistory from "./RaceTrackHistory";
import OtherHistroy from "./OtherHistroy";
interface IAdvancedProps {
  selectedHistory: Array<any>;
}
const Advanced: React.FC<IAdvancedProps> = ({ selectedHistory }) => {

  return (
    <div className="grid grid-cols-2 gap-4 pt-8 font-bold px-4 py-2">
      <RowHistory selectedHistory={selectedHistory} />
      <ColumnHistory selectedHistory={selectedHistory} />
      <RaceTrackHistory selectedHistory={selectedHistory} />
      <OtherHistroy selectedHistory={selectedHistory} />
    </div>
  );
};

export default Advanced;
