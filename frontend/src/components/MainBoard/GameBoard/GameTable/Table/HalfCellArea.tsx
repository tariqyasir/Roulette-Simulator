import React, { useContext } from "react";
import clsx from "classnames";

import socketEventsCode from "../../../../../assets/data/SocketEventCode";
import GameStatusContext from "../../../../../context/GameStatusContext";
const HalfCellArea: React.FC = () => {
  const gameStatusContext = useContext(GameStatusContext);
  return (
    <g
      className={clsx(
        "transition-all duration-300",
        gameStatusContext.gameStatus ===
          socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
          gameStatusContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
          ? "opacity-100"
          : "opacity-60"
      )}
    >
      <g>
        <g
          id="Com1half"
          transform="translate(569.374 945)"
          fill="#222"
          stroke="#969b7f"
          strokeWidth="1"
          opacity="0.66"
        >
          <rect width="120" height="42" rx="3" stroke="none" />
          <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
        </g>
        <text
          id="_1-18"
          data-name="1-18"
          transform="translate(618 974)"
          fill="#958963"
          fontSize="20"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            1-18
          </tspan>
        </text>

        <g
          id="Com2half"
          transform="translate(1189.374 945)"
          fill="#222"
          stroke="#969b7f"
          strokeWidth="1"
          opacity="0.66"
        >
          <rect width="120" height="42" rx="3" stroke="none" />
          <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
        </g>
        <text
          id="_19-36"
          data-name="19-36"
          transform="translate(1224 974)"
          fill="#958963"
          fontSize="20"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            19-36
          </tspan>
        </text>
      </g>

      <g>
        <g
          id="ComEVEN"
          transform="translate(693.374 945)"
          fill="#222"
          stroke="#969b7f"
          strokeWidth="1"
          opacity="0.66"
        >
          <rect width="120" height="42" rx="3" stroke="none" />
          <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
        </g>
        <text
          id="EVEN"
          transform="translate(722 974)"
          fill="#958963"
          fontSize="20"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            EVEN
          </tspan>
        </text>

        <g
          id="ComODD"
          transform="translate(1065.374 945)"
          fill="#222"
          stroke="#969b7f"
          strokeWidth="1"
          opacity="0.66"
        >
          <rect width="120" height="42" rx="3" stroke="none" />
          <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
        </g>
        <text
          id="ODD"
          transform="translate(1102 974)"
          fill="#958963"
          fontSize="20"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            ODD
          </tspan>
        </text>
      </g>
      <g id="geolocation"></g>
      <g
        id="ComRed"
        transform="translate(817.374 945)"
        fill="#222"
        stroke="#969b7f"
        strokeWidth="1"
        opacity="0.66"
      >
        <rect width="120" height="42" rx="3" stroke="none" />
        <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
      </g>
      <g
        id="Union_7"
        data-name="Union 7"
        transform="translate(-1148.5 8834.5)"
        fill="red"
        opacity="0.44"
      >
        <path
          d="M 2026 -7856.5185546875 L 1989.87939453125 -7866.50244140625 L 2026 -7876.58056640625 L 2062.130859375 -7866.50244140625 L 2026 -7856.5185546875 Z"
          stroke="none"
        />
        <path
          d="M 2026 -7857.03759765625 L 2060.26171875 -7866.50439453125 L 2026 -7876.0615234375 L 1991.747924804688 -7866.50439453125 L 2026 -7857.03759765625 M 2026 -7856 L 1988.0107421875 -7866.5 L 2026 -7877.099609375 L 2064 -7866.5 L 2026 -7856 Z"
          stroke="none"
          fill="#969b7f"
        />
      </g>

      <g
        id="ComBlack"
        transform="translate(941.374 945)"
        fill="#222"
        stroke="#969b7f"
        strokeWidth="1"
        opacity="0.66"
      >
        <rect width="120" height="42" rx="3" stroke="none" />
        <rect x="0.5" y="0.5" width="119" height="41" rx="2.5" fill="none" />
      </g>
      <g
        id="Union_8"
        data-name="Union 8"
        transform="translate(-1024.5 8834.5)"
        fill="none"
        opacity="0.44"
      >
        <path d="M2064-7866.5l-38,10.5-38.172-10.5L2026-7877Z" stroke="none" />
        <path
          d="M 2025.999389648438 -7875.962890625 L 1991.59814453125 -7866.5 L 2025.999389648438 -7857.037109375 L 2060.245361328125 -7866.5 L 2025.999389648438 -7875.962890625 M 2026 -7877 L 2064 -7866.5 L 2026 -7856 L 1987.82763671875 -7866.5 L 2026 -7877 Z"
          stroke="none"
          fill="#969b7f"
        />
      </g>
    </g>
  );
};

export default HalfCellArea;
