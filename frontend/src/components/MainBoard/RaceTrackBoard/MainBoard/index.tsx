import React, { useContext } from "react";
import { RaceTrackCell } from "../../../../assets/data/CellData";
import clsx from "classnames";
import GameStatusContext from "../../../../context/GameStatusContext";
import socketEventsCode from "../../../../assets/data/SocketEventCode";
import classNames from "classnames";

interface IRaceTrackMainBoard {
  activeTokenNumbers: Array<number>;
}

const RaceTrackMainBoard: React.FC<IRaceTrackMainBoard> = ({
  activeTokenNumbers,
}) => {
  const gameStatusContext = useContext(GameStatusContext);
  const RedNumberUI: Array<{ num: number; ui: React.ReactNode }> = [
    {
      num: 16,
      ui: (
        <path
          id="_16"
          data-name="16"
          d="M0,0H24V24l-24.077.476Z"
          transform="translate(-63 7069)"
        />
      ),
    },
    {
      num: 1,
      ui: (
        <rect
          id="_1"
          data-name="1"
          width="24"
          height="24"
          transform="translate(-15 7069)"
        />
      ),
    },
    {
      num: 14,
      ui: (
        <rect
          id="_14"
          data-name="14"
          width="24"
          height="24"
          transform="translate(33 7069)"
        />
      ),
    },
    {
      num: 9,
      ui: (
        <rect
          id="_9"
          data-name="9"
          width="24"
          height="24"
          transform="translate(81 7069)"
        />
      ),
    },
    {
      num: 18,
      ui: (
        <rect
          id="_18"
          data-name="18"
          width="24"
          height="24"
          transform="translate(129 7069)"
        />
      ),
    },
    {
      num: 7,
      ui: (
        <rect
          id="_7"
          data-name="7"
          width="24"
          height="24"
          transform="translate(177 7069)"
        />
      ),
    },
    {
      num: 12,
      ui: (
        <rect
          id="_12"
          data-name="12"
          width="24"
          height="25"
          transform="translate(225 7069)"
        />
      ),
    },
    {
      num: 36,
      ui: (
        <rect
          id="_36"
          data-name="36"
          width="24"
          height="24"
          transform="translate(-39 7157)"
        />
      ),
    },
    {
      num: 27,
      ui: (
        <rect
          id="_27"
          data-name="27"
          width="24"
          height="24"
          transform="translate(9 7157)"
        />
      ),
    },
    {
      num: 34,
      ui: (
        <rect
          id="_34"
          data-name="34"
          width="24"
          height="24"
          transform="translate(57 7157)"
        />
      ),
    },
    {
      num: 25,
      ui: (
        <rect
          id="_25"
          data-name="25"
          width="24"
          height="24"
          transform="translate(105 7157)"
        />
      ),
    },
    {
      num: 21,
      ui: (
        <rect
          id="_21"
          data-name="21"
          width="24"
          height="24"
          transform="translate(153 7157)"
        />
      ),
    },
    {
      num: 19,
      ui: (
        <rect
          id="_19"
          data-name="19"
          width="24"
          height="24"
          transform="translate(201 7157)"
        />
      ),
    },
    {
      num: 32,
      ui: (
        <path
          id="_32"
          data-name="32"
          d="M263.468,7150.97l-7.069,3.7-7.039,1.925v24.576l6.882-.169,8.911-1.666,8.137-2.939,8.4-4.848Z"
        />
      ),
    },
    {
      num: 3,
      ui: (
        <path
          id="_3"
          data-name="3"
          d="M285.258,7080.666,265.1,7100.634l3.29,2.61,3.059,3.824,2.626,4.754,1.708,5.354,28.372-7.049-2.46-6.883-3.427-7.484-3.711-4.917-4.819-6.076Z"
        />
      ),
    },
    {
      num: 30,
      ui: (
        <path
          id="_30"
          data-name="30"
          d="M-113.343,7102.331l-.707,4-.521,5.131.655,9.021a37.076,37.076,0,0,0,.811,5.445c.674,3,1.886,6.548,1.886,6.548l24.075-7.878-.439-2.469-.378-5.962.584-5.094Z"
          transform="translate(-6770.961 4754.1) rotate(-71)"
        />
      ),
    },
    {
      num: 23,
      ui: (
        <path
          id="_23"
          data-name="23"
          d="M-115.078,7100.5l-1.085,3.941-2.046,6.886-.708,8.691.524,9.247,28.86-2.623-.02-3.837.7-6.457,1.461-4.573Z"
          transform="matrix(0.8988, -0.438, 0.4384, 0.89875, -3129.621, 697.154)"
        />
      ),
    },
    {
      num: 5,
      ui: (
        <path
          id="_5"
          data-name="5"
          d="M-95.578,7078.343l-3.85,3.152-4.373,3.9a35.517,35.517,0,0,0-5.642,6.179,86.707,86.707,0,0,0-5.494,9.21l27.277,10.23,3.618-5.3,6.513-6.164Z"
        />
      ),
    },
  ];

  const BlackNumberUI: Array<{ num: number; ui: React.ReactNode }> = [
    {
      num: 33,
      ui: (
        <rect
          id="_33"
          data-name="33"
          width="24"
          height="24"
          transform="translate(-39 7069)"
        />
      ),
    },
    {
      num: 20,
      ui: (
        <rect
          id="_20"
          data-name="20"
          width="24"
          height="24"
          transform="translate(9 7069)"
        />
      ),
    },
    {
      num: 31,
      ui: (
        <rect
          id="_31"
          data-name="31"
          width="24"
          height="24"
          transform="translate(57 7069)"
        />
      ),
    },
    {
      num: 22,
      ui: (
        <rect
          id="_22"
          data-name="22"
          width="24"
          height="24"
          transform="translate(105 7069)"
        />
      ),
    },
    {
      num: 29,
      ui: (
        <rect
          id="_29"
          data-name="29"
          width="24"
          height="24"
          transform="translate(153 7069)"
        />
      ),
    },
    {
      num: 28,
      ui: (
        <rect
          id="_28"
          data-name="28"
          width="24"
          height="24"
          transform="translate(201 7069)"
        />
      ),
    },
    {
      num: 11,
      ui: (
        <path
          id="_11"
          data-name="11"
          d="M.663-.492,23.4-.261c.552,0,.381.187.381.739l-.041,23.443c0,.552-.193.079-.745.079H1a1,1,0,0,1-1-1V1C0,.448.11-.492.663-.492Z"
          transform="translate(-63 7157)"
        />
      ),
    },
    {
      num: 13,
      ui: (
        <rect
          id="_13"
          data-name="13"
          width="24"
          height="24"
          transform="translate(-15 7157)"
        />
      ),
    },
    {
      num: 6,
      ui: (
        <rect
          id="_6"
          data-name="6"
          width="24"
          height="24"
          transform="translate(33 7157)"
        />
      ),
    },
    {
      num: 17,
      ui: (
        <rect
          id="_17"
          data-name="17"
          width="24"
          height="24"
          transform="translate(81 7157)"
        />
      ),
    },
    {
      num: 2,
      ui: (
        <rect
          id="_2"
          data-name="2"
          width="24"
          height="24"
          transform="translate(129 7157)"
        />
      ),
    },
    {
      num: 4,
      ui: (
        <rect
          id="_4"
          data-name="4"
          width="24"
          height="24"
          transform="translate(177 7157)"
        />
      ),
    },
    {
      num: 15,
      ui: (
        <path
          id="_15"
          data-name="15"
          d="M0,0,23.456-.272,24,0V24H0Z"
          transform="translate(225 7157)"
        />
      ),
    },
    {
      num: 35,
      ui: (
        <path
          id="_35"
          data-name="35"
          d="M249,7068.639h0l.313,24.779,5.626,1.313,5.136,2.157,5.226,3.9,19.91-19.968-7-4.427-.346-.212-9.2-4.271-6.885-1.869-8.349-1.1Z"
        />
      ),
    },
    {
      num: 26,
      ui: (
        <path
          id="_26"
          data-name="26"
          d="M275.918,7117.585c.423-.232,28.659-6.771,28.659-6.771l1.276,7.235.464,9.091-1.74,11.33-2.437,7.617-27.308-9.979,1.085-4.136.895-6.164-.547-6.934Z"
        />
      ),
    },
    {
      num: 8,
      ui: (
        <path
          id="_8"
          data-name="8"
          d="M-115.095,7102.059l-.775,2.525-1.121,6.978.155,8.476.96,6.307,27.452-1.453-.324-2.329.267-6.354,1.1-5.13Z"
          transform="translate(-5395.088 2410.767) rotate(-49)"
        />
      ),
    },
    {
      num: 10,
      ui: (
        <path
          id="_10"
          data-name="10"
          d="M-114.879,7100.854l-1.284,3.585-2.518,7.078-1.311,8.5v9.166l29.547-2.088-.307-4.368,1.2-6.539,1.665-4.676Z"
        />
      ),
    },
    {
      num: 24,
      ui: (
        <path
          id="_24"
          data-name="24"
          d="M-63.28,7068.56l-10.591,1.079-4.436.951-6.127,1.995-6.368,3.062-4.829,2.547,18.251,21.162,4.848-3.034s6.694-2.462,6.841-2.494,2.41-.446,2.41-.446Z"
        />
      ),
    },
  ];
  return (
    <g id="Main">
      <path
        className={clsx(
          "transition-all duration-300",
          gameStatusContext.gameStatus ===
            socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED
            ? activeTokenNumbers.indexOf(0) === -1 &&
              activeTokenNumbers.length > 0
              ? "opacity-50"
              : "opacity-90"
            : "opacity-50"
        )}
        id="_0"
        data-name="0"
        d="M274.573,7136.7l-3.042,5.535-5.645,6.787-2.094,1.678,18.2,20.855s3.118-2.833,3.309-2.833,7.518-7.183,7.518-7.183,6.728-9.393,6.768-9.782,2.8-5.227,2.8-5.227Z"
        transform="translate(1519.857 -6205.5)"
        fill={activeTokenNumbers.indexOf(0) !== -1 ? "#7C6820" : "#00b01c"}
      />
      <g id="Red" transform="translate(1519.857 -6205.5)">
        {RedNumberUI.map((element: any, index: number) => (
          <g
            key={index}
            className={clsx(
              "transition-all duration-300",
              gameStatusContext.gameStatus ===
                socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
                gameStatusContext.gameStatus ===
                  socketEventsCode.SOCKET_GAME_FINISHED
                ? activeTokenNumbers.indexOf(element.num) === -1 &&
                  activeTokenNumbers.length > 0
                  ? "opacity-50"
                  : "opacity-90"
                : "opacity-50"
            )}
            fill={
              activeTokenNumbers.indexOf(element.num) !== -1 ? "#7C6820" : "red"
            }
          >
            {element.ui}
          </g>
        ))}
      </g>
      <g id="Black" transform="translate(1519.857 -6205.5)">
        {BlackNumberUI.map((element: any, index: number) => (
          <g
            key={index}
            className={clsx(
              "transition-all duration-300",
              gameStatusContext.gameStatus ===
                socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
                gameStatusContext.gameStatus ===
                  socketEventsCode.SOCKET_GAME_FINISHED
                ? activeTokenNumbers.indexOf(element.num) === -1 &&
                  activeTokenNumbers.length > 0
                  ? "opacity-50"
                  : "opacity-90"
                : "opacity-50"
            )}
            fill={
              activeTokenNumbers.indexOf(element.num) !== -1
                ? "#7C6820"
                : "#272727"
            }
          >
            {element.ui}
          </g>
        ))}
      </g>
      <g
        className={clsx(
          "transition-all duration-300",
          gameStatusContext.gameStatus ===
            socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
            gameStatusContext.gameStatus ===
              socketEventsCode.SOCKET_GAME_FINISHED
            ? "opacity-85"
            : "opacity-60"
        )}
        transform="translate(1519.857 -6205.5)"
      >
        <g id="INNER" transform="translate(-1563.857 6279.5)">
          <path
            id="TIER-2"
            data-name="TIER"
            d="M1593.292,875.9l-92.04-.1s-26.653-5.513-26.633-29.959,26.633-30.656,26.633-30.656h47.685Z"
            className="transition-colors duration-500"
            opacity="0.5"
            fill={
              activeTokenNumbers.toString() ===
              RaceTrackCell[0].tokenButtons[0].value.toString()
                ? "#7C682080"
                : "#222"
            }
          />

          <path
            id="ORPHENLINS"
            d="M1550.565,814.872h116.972v61.015h-72.223Z"
            transform="translate(0 0.103)"
            opacity="0.5"
            className="transition-colors duration-500"
            fill={
              activeTokenNumbers.toString() ===
              RaceTrackCell[1].tokenButtons[0].value.toString()
                ? "#7C682080"
                : "#222"
            }
          />

          <path
            id="VOISINS-2"
            data-name="VOISINS"
            d="M1668.825,814.975h114.341s-22.867,5.144-22.706,31.141,22.706,29.873,22.706,29.873H1668.825Z"
            transform="translate(0)"
            opacity="0.5"
            className="transition-colors duration-500"
            fill={
              activeTokenNumbers.toString() ===
              RaceTrackCell[2].tokenButtons[0].value.toString()
                ? "#7C682080"
                : "#222"
            }
          />

          <rect
            id="ZERO-2"
            data-name="ZERO"
            width="79"
            height="63"
            rx="31.5"
            transform="translate(1761 814)"
            opacity="0.5"
            className="transition-colors duration-500"
            fill={
              activeTokenNumbers.toString() ===
              RaceTrackCell[3].tokenButtons[0].value.toString()
                ? "#7C682080"
                : "#222"
            }
          />
        </g>
      </g>
      <g id="Number" transform="translate(-1)">
        <text
          id="_16-2"
          data-name="16"
          transform="translate(1468.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            16
          </tspan>
        </text>
        <text
          id="_33-2"
          data-name="33"
          transform="translate(1492.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            33
          </tspan>
        </text>
        <text
          id="_1-2"
          data-name="1"
          transform="translate(1516.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            1
          </tspan>
        </text>
        <text
          id="_20-2"
          data-name="20"
          transform="translate(1540.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            20
          </tspan>
        </text>
        <text
          id="_14-2"
          data-name="14"
          transform="translate(1564.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            14
          </tspan>
        </text>
        <text
          id="_31-2"
          data-name="31"
          transform="translate(1588.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            31
          </tspan>
        </text>
        <text
          id="_9-2"
          data-name="9"
          transform="translate(1612.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            9
          </tspan>
        </text>
        <text
          id="_22-2"
          data-name="22"
          transform="translate(1636.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            22
          </tspan>
        </text>
        <text
          id="_18-2"
          data-name="18"
          transform="translate(1660.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            18
          </tspan>
        </text>
        <text
          id="_29-2"
          data-name="29"
          transform="translate(1684.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            29
          </tspan>
        </text>
        <text
          id="_7-2"
          data-name="7"
          transform="translate(1708.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            7
          </tspan>
        </text>
        <text
          id="_28-2"
          data-name="28"
          transform="translate(1732.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            28
          </tspan>
        </text>
        <text
          id="_12-2"
          data-name="12"
          transform="translate(1756.857 880.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            12
          </tspan>
        </text>
        <text
          id="_11-2"
          data-name="11"
          transform="translate(1468.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            11
          </tspan>
        </text>
        <text
          id="_36-2"
          data-name="36"
          transform="translate(1492.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            36
          </tspan>
        </text>
        <text
          id="_13-2"
          data-name="13"
          transform="translate(1516.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            13
          </tspan>
        </text>
        <text
          id="_27-2"
          data-name="27"
          transform="translate(1540.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            27
          </tspan>
        </text>
        <text
          id="_6-2"
          data-name="6"
          transform="translate(1564.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            6
          </tspan>
        </text>
        <text
          id="_34-2"
          data-name="34"
          transform="translate(1588.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            34
          </tspan>
        </text>
        <text
          id="_17-2"
          data-name="17"
          transform="translate(1612.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            17
          </tspan>
        </text>
        <text
          id="_25-2"
          data-name="25"
          transform="translate(1636.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            25
          </tspan>
        </text>
        <text
          id="_2-2"
          data-name="2"
          transform="translate(1660.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            2
          </tspan>
        </text>
        <text
          id="_21-2"
          data-name="21"
          transform="translate(1684.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            21
          </tspan>
        </text>
        <text
          id="_4-2"
          data-name="4"
          transform="translate(1708.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            4
          </tspan>
        </text>
        <text
          id="_19-2"
          data-name="19"
          transform="translate(1732.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            19
          </tspan>
        </text>
        <text
          id="_15-2"
          data-name="15"
          transform="translate(1756.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            15
          </tspan>
        </text>
        <text
          id="_24-2"
          data-name="24"
          transform="translate(1444.857 881.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            24
          </tspan>
        </text>
        <text
          id="_5-2"
          data-name="5"
          transform="translate(1423.857 895.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            5
          </tspan>
        </text>
        <text
          id="_10-2"
          data-name="10"
          transform="translate(1413.857 916.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            10
          </tspan>
        </text>
        <text
          id="_23-2"
          data-name="23"
          transform="translate(1415.857 938.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            23
          </tspan>
        </text>
        <text
          id="_8-2"
          data-name="8"
          transform="translate(1426.857 956.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            8
          </tspan>
        </text>
        <text
          id="_30-2"
          data-name="30"
          transform="translate(1445.857 967.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            30
          </tspan>
        </text>
        <text
          id="_35-2"
          data-name="35"
          transform="translate(1782.857 881.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            35
          </tspan>
        </text>
        <text
          id="_3-2"
          data-name="3"
          transform="translate(1804.857 900.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            3
          </tspan>
        </text>
        <text
          id="_26-2"
          data-name="26"
          transform="translate(1811.857 926.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            26
          </tspan>
        </text>
        <text
          id="_32-2"
          data-name="32"
          transform="translate(1781.857 965.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-6.469" y="0">
            32
          </tspan>
        </text>
        <text
          id="_0-2"
          data-name="0"
          transform="translate(1801.857 951.5)"
          fill="#fff"
          fontSize="12"
          fontFamily="Montserrat"
        >
          <tspan x="-3.234" y="0">
            0
          </tspan>
        </text>
      </g>
      <g id="Lines" transform="translate(-22.143 -22.5)">
        <g
          id="Group_15216"
          data-name="Group 15216"
          transform="translate(1421 885)"
        >
          <g
            id="Subtraction_69"
            data-name="Subtraction 69"
            transform="translate(-568 8757)"
            fill="none"
          >
            <path
              d="M939-8643H625a56.653,56.653,0,0,1-22.187-4.479,56.821,56.821,0,0,1-18.118-12.215,56.831,56.831,0,0,1-12.216-18.119A56.644,56.644,0,0,1,568-8700a56.643,56.643,0,0,1,4.479-22.187,56.8,56.8,0,0,1,12.216-18.118,56.812,56.812,0,0,1,18.118-12.216A56.632,56.632,0,0,1,625-8757H939a56.634,56.634,0,0,1,22.188,4.479,56.811,56.811,0,0,1,18.118,12.216,56.8,56.8,0,0,1,12.215,18.118A56.646,56.646,0,0,1,996-8700a56.647,56.647,0,0,1-4.479,22.188,56.827,56.827,0,0,1-12.215,18.119,56.817,56.817,0,0,1-18.118,12.215A56.656,56.656,0,0,1,939-8643Zm-309-88a31.034,31.034,0,0,0-31,31,31.035,31.035,0,0,0,31,31H934a31.036,31.036,0,0,0,31-31,31.035,31.035,0,0,0-31-31Z"
              stroke="none"
            />
            <path
              d="M 938.9989624023438 -8644.0009765625 C 946.5596923828125 -8644.0009765625 953.8937377929688 -8645.4814453125 960.7972412109375 -8648.400390625 C 967.4652099609375 -8651.220703125 973.4541625976562 -8655.2587890625 978.5975952148438 -8660.4013671875 C 983.7412719726562 -8665.546875 987.7791137695312 -8671.5361328125 990.598876953125 -8678.203125 C 993.5185546875 -8685.1064453125 994.9989624023438 -8692.4404296875 994.9989624023438 -8700.0009765625 C 994.9989624023438 -8707.560546875 993.5185546875 -8714.89453125 990.598876953125 -8721.7978515625 C 987.778564453125 -8728.466796875 983.7407836914062 -8734.4560546875 978.59765625 -8739.5986328125 C 973.4567260742188 -8744.740234375 967.4677734375 -8748.7783203125 960.797119140625 -8751.6005859375 C 953.89501953125 -8754.5205078125 946.5610961914062 -8756.0009765625 938.9989624023438 -8756.0009765625 L 625.0000610351562 -8756.0009765625 C 617.4385375976562 -8756.0009765625 610.1048583984375 -8754.5205078125 603.2028198242188 -8751.6005859375 C 596.5322265625 -8748.7783203125 590.5432739257812 -8744.740234375 585.4022216796875 -8739.5986328125 C 580.2588500976562 -8734.4560546875 576.2208862304688 -8728.466796875 573.4004516601562 -8721.7978515625 C 570.4805908203125 -8714.89453125 569.0000610351562 -8707.560546875 569.0000610351562 -8700.0009765625 C 569.0000610351562 -8692.4404296875 570.4805908203125 -8685.1064453125 573.4004516601562 -8678.203125 C 576.2205810546875 -8671.5361328125 580.258544921875 -8665.546875 585.4022216796875 -8660.4013671875 C 590.5460815429688 -8655.2587890625 596.5350341796875 -8651.220703125 603.2026977539062 -8648.400390625 C 610.106201171875 -8645.4814453125 617.43994140625 -8644.0009765625 625.0000610351562 -8644.0009765625 L 938.9989624023438 -8644.0009765625 M 629.9998779296875 -8732 L 933.9991455078125 -8732 C 951.6445922851562 -8732 966.0001220703125 -8717.6455078125 966.0001220703125 -8700.0009765625 C 966.0001220703125 -8682.35546875 951.6445922851562 -8668 933.9991455078125 -8668 L 629.9998779296875 -8668 C 612.3556518554688 -8668 598.0010986328125 -8682.35546875 598.0010986328125 -8700.0009765625 C 598.0010986328125 -8717.6455078125 612.3556518554688 -8732 629.9998779296875 -8732 M 938.9989624023438 -8643.0009765625 L 625.0000610351562 -8643.0009765625 C 617.3052368164062 -8643.0009765625 609.8405151367188 -8644.5078125 602.8131713867188 -8647.4794921875 C 596.0250854492188 -8650.3505859375 589.9293823242188 -8654.4609375 584.6951293945312 -8659.6943359375 C 579.4601440429688 -8664.9306640625 575.3502197265625 -8671.0263671875 572.4794311523438 -8677.8134765625 C 569.5071411132812 -8684.8408203125 568.0000610351562 -8692.3056640625 568.0000610351562 -8700.0009765625 C 568.0000610351562 -8707.6953125 569.5071411132812 -8715.16015625 572.4794311523438 -8722.1875 C 575.3504028320312 -8728.9755859375 579.4603271484375 -8735.0712890625 584.6951293945312 -8740.3056640625 C 589.9287719726562 -8745.5400390625 596.0245971679688 -8749.6494140625 602.8131713867188 -8752.521484375 C 609.83984375 -8755.494140625 617.3045654296875 -8757.0009765625 625.0000610351562 -8757.0009765625 L 938.9989624023438 -8757.0009765625 C 946.695068359375 -8757.0009765625 954.1600952148438 -8755.494140625 961.186767578125 -8752.521484375 C 967.9754028320312 -8749.6494140625 974.0712280273438 -8745.5400390625 979.3048095703125 -8740.3056640625 C 984.539306640625 -8735.0712890625 988.6490478515625 -8728.9755859375 991.5198974609375 -8722.1875 C 994.4920043945312 -8715.16015625 995.9989624023438 -8707.6953125 995.9989624023438 -8700.0009765625 C 995.9989624023438 -8692.3056640625 994.4920043945312 -8684.8408203125 991.5198974609375 -8677.8134765625 C 988.6494140625 -8671.0263671875 984.5396728515625 -8664.9306640625 979.3048095703125 -8659.6943359375 C 974.07080078125 -8654.4609375 967.9750366210938 -8650.3505859375 961.186767578125 -8647.4794921875 C 954.159423828125 -8644.5078125 946.6943359375 -8643.0009765625 938.9989624023438 -8643.0009765625 Z M 629.9998779296875 -8731 C 612.9071044921875 -8731 599.0010986328125 -8717.09375 599.0010986328125 -8700.0009765625 C 599.0010986328125 -8682.9072265625 612.9071044921875 -8669 629.9998779296875 -8669 L 933.9991455078125 -8669 C 951.0931396484375 -8669 965.0001220703125 -8682.9072265625 965.0001220703125 -8700.0009765625 C 965.0001220703125 -8717.09375 951.0931396484375 -8731 933.9991455078125 -8731 L 629.9998779296875 -8731 Z"
              stroke="none"
              fill="#958963"
            />
          </g>
        </g>
        <g id="Group_15217" data-name="Group 15217">
          <line
            id="Line_107"
            data-name="Line 107"
            y1="20"
            x2="20"
            transform="translate(1807.5 897.5)"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          />
          <line
            id="Line_108"
            data-name="Line 108"
            y1="7"
            x2="29"
            transform="translate(1817.5 927.5)"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          />
          <line
            id="Line_109"
            data-name="Line 109"
            x2="28"
            y2="10"
            transform="translate(1816.5 953.5)"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          />
          <path
            id="Path_3776"
            data-name="Path 3776"
            d="M0,0,18.643,21.461"
            transform="translate(1805.5 967.5)"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          />
        </g>
        <g
          id="Repeat_Grid_137"
          data-name="Repeat Grid 137"
          transform="translate(1478.5 884.999)"
          clipPath="url(#clipPath)"
        >
          <g transform="translate(-1789.5 -884.999)">
            <line
              id="Line_111"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1765.5 -884.999)">
            <line
              id="Line_111-2"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1741.5 -884.999)">
            <line
              id="Line_111-3"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1717.5 -884.999)">
            <line
              id="Line_111-4"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1693.5 -884.999)">
            <line
              id="Line_111-5"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1669.5 -884.999)">
            <line
              id="Line_111-6"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1645.5 -884.999)">
            <line
              id="Line_111-7"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1621.5 -884.999)">
            <line
              id="Line_111-8"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1597.5 -884.999)">
            <line
              id="Line_111-9"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1573.5 -884.999)">
            <line
              id="Line_111-10"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1549.5 -884.999)">
            <line
              id="Line_111-11"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1525.5 -884.999)">
            <line
              id="Line_111-12"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1501.5 -884.999)">
            <line
              id="Line_111-13"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1477.5 -884.999)">
            <line
              id="Line_111-14"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1789.5 -796.999)">
            <line
              id="Line_111-15"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1765.5 -796.999)">
            <line
              id="Line_111-16"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1741.5 -796.999)">
            <line
              id="Line_111-17"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1717.5 -796.999)">
            <line
              id="Line_111-18"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1693.5 -796.999)">
            <line
              id="Line_111-19"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1669.5 -796.999)">
            <line
              id="Line_111-20"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1645.5 -796.999)">
            <line
              id="Line_111-21"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1621.5 -796.999)">
            <line
              id="Line_111-22"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1597.5 -796.999)">
            <line
              id="Line_111-23"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1573.5 -796.999)">
            <line
              id="Line_111-24"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1549.5 -796.999)">
            <line
              id="Line_111-25"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1525.5 -796.999)">
            <line
              id="Line_111-26"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1501.5 -796.999)">
            <line
              id="Line_111-27"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(-1477.5 -796.999)">
            <line
              id="Line_111-28"
              data-name="Line 111"
              y2="26"
              transform="translate(1790 884.999)"
              fill="none"
              stroke="#958963"
              strokeWidth="1"
            />
          </g>
        </g>
        <line
          id="Line_112"
          data-name="Line 112"
          x2="18"
          y2="21"
          transform="translate(1446.5 895.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <path
          id="Path_3779"
          data-name="Path 3779"
          d="M-.379,1.481,27,12"
          transform="translate(1427.5 916.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <line
          id="Line_114"
          data-name="Line 114"
          y1="2"
          x2="30"
          transform="translate(1421.5 944.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <line
          id="Line_115"
          data-name="Line 115"
          y1="15"
          x2="25"
          transform="translate(1431.5 958.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <line
          id="Line_116"
          data-name="Line 116"
          y1="22"
          x2="17"
          transform="translate(1449.5 968.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <line
          id="Line_121"
          data-name="Line 121"
          x2="48"
          y2="64"
          transform="translate(1527.5 910.5)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <path
          id="Path_3813"
          data-name="Path 3813"
          d="M-.426-.052-.531,63.093"
          transform="translate(1647.5 910.313)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
        <path
          id="Path_3812"
          data-name="Path 3812"
          d="M225.694,7093.652a31.7,31.7,0,0,0-10.6,3.2,32.633,32.633,0,0,0-10.162,8.29,31.722,31.722,0,0,0-6.4,14.078,34.419,34.419,0,0,0,.238,12.855,32.282,32.282,0,0,0,3.215,8.362,29.979,29.979,0,0,0,10.559,11.281c3.279,2.037,8.364,4.446,12.968,4.935"
          transform="translate(1541.485 -6183.156)"
          fill="none"
          stroke="#958963"
          strokeWidth="1"
        />
      </g>
      <g id="_4_Labels" data-name="4 Labels">
        <text
          id="ZERO"
          transform="translate(1739.857 924.5)"
          className="transition-colors duration-500"
          fill={
            activeTokenNumbers.toString() ===
            RaceTrackCell[3].tokenButtons[0].value.toString()
              ? "white"
              : "#7E7243"
          }
          fontSize="12"
          fontWeight="800"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            ZERO
          </tspan>
        </text>
        <text
          id="VOISINS"
          transform="translate(1645.857 925.5)"
          className="transition-colors duration-500"
          fill={
            activeTokenNumbers.toString() ===
            RaceTrackCell[2].tokenButtons[0].value.toString()
              ? "white"
              : "#7E7243"
          }
          fontSize="12"
          fontWeight="800"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            VOISINS
          </tspan>
        </text>
        <text
          id="TIER"
          transform="translate(1462.857 925.5)"
          className="transition-colors duration-500"
          fill={
            activeTokenNumbers.toString() ===
            RaceTrackCell[0].tokenButtons[0].value.toString()
              ? "white"
              : "#7E7243"
          }
          fontSize="12"
          fontWeight="800"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            TIER
          </tspan>
        </text>
        <text
          id="ORPHELINS"
          transform="translate(1542.857 926.5)"
          className="transition-colors duration-500"
          fill={
            activeTokenNumbers.toString() ===
            RaceTrackCell[1].tokenButtons[0].value.toString()
              ? "white"
              : "#7E7243"
          }
          fontSize="12"
          fontWeight="800"
          fontFamily="Montserrat"
        >
          <tspan x="0" y="0">
            ORPHELINS
          </tspan>
        </text>
      </g>
    </g>
  );
};

export default RaceTrackMainBoard;
