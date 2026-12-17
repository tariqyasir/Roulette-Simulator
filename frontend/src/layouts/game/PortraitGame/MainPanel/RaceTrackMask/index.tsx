import React, { useContext } from "react";
import TokenStatusContext from "../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../context/BalanceStatusContext";
import GameStatusContext from "../../../../../context/GameStatusContext";
import socketEventsCode from "../../../../../assets/data/SocketEventCode";

import { RaceTrackCell } from "../../../../../assets/data/CellData";
import NumAreaMask from "./NumAreaMask";

interface IPortraitRaceTrackMaskProps {
  raceTrackCount: number;
  setRaceTrackActiveItems: (value: any) => void;
}

const PortraitRaceTrackMask: React.FC<IPortraitRaceTrackMaskProps> = ({
  raceTrackCount,
  setRaceTrackActiveItems,
}) => {
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const gameContext = useContext(GameStatusContext);

  const maskUI = [
    {
      num: 0,
      ui: (
        <path
          id="_0"
          data-name="0"
          d="M17.756-1.7l-5.58,12.467L4.807,20.925,0,25.757l28.955,42.8s6.065-6.392,6.344-6.392,12.029-13.11,12.029-13.11S58.077,31.414,58.137,30.7s4.322-10.152,4.322-10.152Z"
          transform="translate(61.491 689.719) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-25.362 566.995)",
    },
    {
      num: 16,
      ui: (
        <path
          id="_16"
          data-name="16"
          d="M-5.111,3.865,14.006.377,34.188,0l.31,53.291v1.654s-11.337.439-19.966,1.3A51.991,51.991,0,0,0,.855,59.227Z"
          transform="translate(198.108 215.646) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 77.995)",
    },
    {
      num: 12,
      ui: (
        <path
          id="_12"
          data-name="12"
          d="M0,0S13.829.12,22.426.736,34.387,2.463,34.387,2.463s9.446,42.03.775,55.748c-.407.644-2.276-.389-2.276-.389L28.55,56.335,19.8,55.606,0,54.872Z"
          transform="translate(197.724 634.971) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 498.995)",
    },
    {
      num: 32,
      ui: (
        <path
          id="_32"
          data-name="32"
          d="M19.809-1.391,10,5.7,0,10.355v55.2l9.475-2.379,12.4-4.782L35.246,51.5a40.159,40.159,0,0,0,6.217-3.981,95.038,95.038,0,0,0,7.158-6.344Z"
          transform="translate(34.302 669.791) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-51.362 536.652)",
    },
    {
      num: 3,
      ui: (
        <path
          id="_3"
          data-name="3"
          d="M31.582-3.331-.592,36.783,3.7,41.539l5.053,7.267,4.275,8.651L15.842,65.7l48.17-11.5L60.59,41.539,54.457,26.784,47.67,15.825,39.02,5.063Z"
          transform="translate(162.583 692.418) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(73.278 569.995)",
    },
    {
      num: 30,
      ui: (
        <path
          id="_30"
          data-name="30"
          d="M10.147-.135-1.177-3.381-3.15,2.584-4.8,11.034S-6.041,20.162-5.945,20.3c-.091-.132-1.483,10.533-.623,14.941a91.186,91.186,0,0,1,1,12.051l53.6-16.964.125-3.415,1.1-7.862,2.11-6.7Z"
          transform="translate(-11.143 171.727) rotate(19)"
          fill="#fff"
        />
      ),
      transform: "translate(-54.362 44.995)",
    },
    {
      num: 23,
      ui: (
        <path
          id="_23"
          data-name="23"
          d="M12.516-2.859,9.022,7.571,5.874,17.907l-.732,4.852L4,36.66,4.553,52.68l54.294-9.348-.3-7.992L60.5,24.389l3.078-7.574Z"
          transform="matrix(0.438, 0.899, -0.899, 0.438, 65.605, 112.369)"
          fill="#fff"
        />
      ),
      transform: "translate(0.998 -1.005)",
    },
    {
      num: 5,
      ui: (
        <path
          id="_5"
          data-name="5"
          d="M34.828,7.836,33.4,8.118l-7.989,7.22A52.585,52.585,0,0,0,13.729,29.282C8.953,37.766,1.564,50.2,1.564,50.2l49.594,23L57.52,62.442l8.744-9.931Z"
          transform="translate(179.911 130.467) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(80.998 13.666)",
    },
    {
      num: 11,
      ui: (
        <path
          id="_11"
          data-name="11"
          d="M1.191-.518S7.938,1.51,12.342,2.318a57.549,57.549,0,0,0,6.441.917H33.525c.805,0,1.146-.206,1.146,1.057l-.059,53.58c0,1.262-.281.18-1.086.18,0,0-11.968.571-19.888,0A62.6,62.6,0,0,1,1.191,56.106c-.805,0-1.508.484-1.508-.778L0,5.485C0,4.223.386-.518,1.191-.518Z"
          transform="translate(23.715 215.178) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 78.995)",
    },
    {
      num: 15,
      ui: (
        <path
          id="_15"
          data-name="15"
          d="M0,3.025s13.4.168,21.992-.588S34.717-.737,34.717-.737l.266,3.762v52.3l-2.49.194s4.359-1.144-5.154.824S0,57.878,0,57.878Z"
          transform="translate(23.541 634.971) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 498.995)",
    },
    {
      num: 35,
      ui: (
        <path
          id="_35"
          data-name="35"
          d="M0,.1V55.7L8.121,59.29l7.129,4.451,6.791,5.341L53.613,29.552,43.545,20.728l-3.529-3.333-11.3-6.6L27.6,10.14l-10.166-4.1L6.408,1.479Z"
          transform="translate(195.049 669.791) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(106.638 538.995)",
    },
    {
      num: 26,
      ui: (
        <path
          id="_26"
          data-name="26"
          d="M1.029,12.381c.617-.426,47.492-13.928,47.492-13.928l2.535,13.928,1.057,18.533s-.291,6.437-1.057,12.369-2.008,11.358-2.008,11.358L44.83,67.914l-44.9-21.9,1.1-6.674L2.089,27.465,1.029,14.548Z"
          transform="translate(109.114 707.607) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(22.638 580.995)",
    },
    {
      num: 8,
      ui: (
        <path
          id="_8"
          data-name="8"
          d="M8.217-5.665,5.593,5.063,2.907,15.744l-.769,13.85.274,10.838,54.333-5.7.059-6.912,1.347-9.566,2.357-7.492-.455-.119Z"
          transform="translate(13.492 136.348) rotate(41)"
          fill="#fff"
        />
      ),
      transform: "translate(-32.362 16.995)",
    },
    {
      num: 10,
      ui: (
        <path
          id="_10"
          data-name="10"
          d="M6.859-1.86l-3.717,8.2L-.914,20.781l-2.32,14.663-.309,18.292,54.67-5.287v-8.04l2.2-12.133,2.979-7.5Z"
          transform="translate(127.438 125.617) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(42.998 -3.005)",
    },
    {
      num: 24,
      ui: (
        <path
          id="_24"
          data-name="24"
          d="M41.555,5.411,35.568,6.823,29.342,8.7l-9.955,4.669-8.764,4.349L-2.869,26.755,27.982,72.322l7.186-5.129s8.274-4.663,8.488-4.737,4.555-1.835,4.555-1.835S46.388,46.634,45,32.836,41.555,5.411,41.555,5.411Z"
          transform="translate(199.654 168.531) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(105.998 41.995)",
    },
    {
      num: 1,
      ui: (
        <rect
          id="_1"
          data-name="1"
          width="34.983"
          height="55.648"
          transform="translate(198.231 285.145) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 148.995)",
    },
    {
      num: 14,
      ui: (
        <rect
          id="_14"
          data-name="14"
          width="34.983"
          height="55.648"
          transform="translate(198.231 355.109) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 218.995)",
    },
    {
      num: 9,
      ui: (
        <rect
          id="_9"
          data-name="9"
          width="34.983"
          height="55.648"
          transform="translate(198.231 425.074) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 288.995)",
    },
    {
      num: 18,
      ui: (
        <rect
          id="_18"
          data-name="18"
          width="34.983"
          height="55.648"
          transform="translate(198.231 495.039) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 358.995)",
    },
    {
      num: 7,
      ui: (
        <rect
          id="_7"
          data-name="7"
          width="34.983"
          height="55.648"
          transform="translate(198.231 565.006) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 429.995)",
    },
    {
      num: 36,
      ui: (
        <rect
          id="_36"
          data-name="36"
          width="34.983"
          height="54.853"
          transform="translate(20.516 250.16) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 113.995)",
    },
    {
      num: 27,
      ui: (
        <rect
          id="_27"
          data-name="27"
          width="34.983"
          height="54.853"
          transform="translate(20.516 320.127) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 183.995)",
    },
    {
      num: 34,
      ui: (
        <rect
          id="_34"
          data-name="34"
          width="34.983"
          height="54.853"
          transform="translate(20.516 390.092) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 253.995)",
    },
    {
      num: 25,
      ui: (
        <rect
          id="_25"
          data-name="25"
          width="34.983"
          height="54.853"
          transform="translate(20.516 460.057) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 323.995)",
    },
    {
      num: 21,
      ui: (
        <rect
          id="_21"
          data-name="21"
          width="34.983"
          height="54.853"
          transform="translate(20.516 530.021) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 393.995)",
    },
    {
      num: 19,
      ui: (
        <rect
          id="_19"
          data-name="19"
          width="34.983"
          height="54.853"
          transform="translate(20.516 599.986) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 463.995)",
    },
    {
      num: 33,
      ui: (
        <rect
          id="_33"
          data-name="33"
          width="34.983"
          height="55.648"
          transform="translate(198.231 250.16) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 113.995)",
    },
    {
      num: 20,
      ui: (
        <rect
          id="_20"
          data-name="20"
          width="34.983"
          height="55.648"
          transform="translate(198.231 320.127) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 183.995)",
    },
    {
      num: 31,
      ui: (
        <rect
          id="_31"
          data-name="31"
          width="34.983"
          height="55.648"
          transform="translate(198.231 390.092) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 253.995)",
    },
    {
      num: 22,
      ui: (
        <rect
          id="_22"
          data-name="22"
          width="34.983"
          height="55.648"
          transform="translate(198.231 460.057) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 323.995)",
    },
    {
      num: 29,
      ui: (
        <rect
          id="_29"
          data-name="29"
          width="34.983"
          height="55.648"
          transform="translate(198.231 530.021) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 393.995)",
    },
    {
      num: 28,
      ui: (
        <rect
          id="_28"
          data-name="28"
          width="34.983"
          height="55.648"
          transform="translate(198.231 599.988) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(115.638 463.995)",
    },
    {
      num: 13,
      ui: (
        <rect
          id="_13"
          data-name="13"
          width="34.983"
          height="54.853"
          transform="translate(20.516 285.143) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 148.995)",
    },
    {
      num: 6,
      ui: (
        <rect
          id="_6"
          data-name="6"
          width="34.983"
          height="54.853"
          transform="translate(20.516 355.109) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 218.995)",
    },
    {
      num: 17,
      ui: (
        <rect
          id="_17"
          data-name="17"
          width="34.983"
          height="54.853"
          transform="translate(20.516 425.074) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 288.995)",
    },
    {
      num: 2,
      ui: (
        <rect
          id="_2"
          data-name="2"
          width="34.983"
          height="54.853"
          transform="translate(20.516 495.039) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 358.995)",
    },
    {
      num: 4,
      ui: (
        <rect
          id="_4"
          data-name="4"
          width="34.983"
          height="54.853"
          transform="translate(20.516 565.004) rotate(90)"
          fill="#fff"
        />
      ),
      transform: "translate(-61.362 428.995)",
    },
  ];
  const numberList = [
    0, 26, 3, 35, 12, 28, 7, 29, 18, 22, 9, 31, 14, 20, 1, 33, 16, 24, 5, 10,
    23, 8, 30, 11, 36, 13, 27, 6, 34, 17, 25, 2, 21, 4, 19, 15, 32,
  ];
  const getNumbers = (num: number) => {
    const indexNumber = numberList.indexOf(num);
    const selectedNumberList = [];
    for (
      let i = indexNumber - raceTrackCount;
      i <= indexNumber + raceTrackCount;
      i++
    ) {
      selectedNumberList.push(numberList[(i + 37) % 37]);
    }
    return selectedNumberList;
  };
  const handlePathEnter = (value: Array<number>) => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      setRaceTrackActiveItems(value);
    }
  };
  const handlePathLeave = () => {
    setRaceTrackActiveItems([]);
  };
  const handlePathSelect = (valueList: Array<number>) => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      const estimateAmount =
        valueList.length * tokenContext.tokenStatus.currentToken;

      if (Number(balanceContext.balanceStatus.totalBalance) >= estimateAmount) {
        const newSelectedToken: Array<any> =
          tokenContext.tokenStatus.selectedToken;
        const selectedToken: Array<any> = [];
        valueList.forEach((value) => {
          selectedToken.push({
            value: [value],
            amount: tokenContext.tokenStatus.currentToken,
            type: "racetrack",
          });
        });
        newSelectedToken.push(selectedToken);
        tokenContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));
        balanceContext.setBalanceStatus({
          totalBalance:
            balanceContext.balanceStatus.totalBalance - estimateAmount,
          betBalance: balanceContext.balanceStatus.betBalance + estimateAmount,
        });
      }
    }
  };
  const handleMouseEnterEvent = (tokenNumber: number) => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      setRaceTrackActiveItems(getNumbers(tokenNumber));
    }
  };
  const handleMouseLeaveEvent = () => {
    setRaceTrackActiveItems([]);
  };
  const handleTokenSelect = (tokenNumber: number) => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      const selectedNumbers = getNumbers(tokenNumber);
      const estimateAmount =
        selectedNumbers.length * tokenContext.tokenStatus.currentToken;
      if (balanceContext.balanceStatus.totalBalance >= estimateAmount) {
        const selectedTokenList: Array<any> = [];
        selectedNumbers.forEach((number) => {
          const newToken = {
            value: [number],
            amount: tokenContext.tokenStatus.currentToken,
            type: "racetrack",
          };
          selectedTokenList.push(newToken);
        });
        const newSelectedToken: Array<any> =
          tokenContext.tokenStatus.selectedToken;

        newSelectedToken.push(selectedTokenList);
        tokenContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));
        balanceContext.setBalanceStatus({
          totalBalance:
            balanceContext.balanceStatus.totalBalance - estimateAmount,
          betBalance: balanceContext.balanceStatus.betBalance + estimateAmount,
        });
      }
    }
  };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="absolute top-[50%] right-0 transform -translate-y-1/2 w-full max-h-full"
      viewBox="0 0 250 645.01"
    >
      <g id="MaskBoard" transform="translate(44.769 -114.711)">
        {maskUI.map(
          (
            mask: { num: number; ui: React.ReactNode; transform: string },
            index: number
          ) => (
            <NumAreaMask
              key={index}
              mask={mask}
              handleMouseEnterEvent={handleMouseEnterEvent}
              handleMouseLeaveEvent={handleMouseLeaveEvent}
              handleTokenSelect={handleTokenSelect}
            />
          )
        )}
        <path
          id="ORPH"
          d="M451.925-478.9V-374.7H572.759v-173.86Z"
          transform="translate(-430.5 834.211)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
          opacity="0"
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[1].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[1].tokenButtons[0].value)
          }
        />
        <path
          id="TIER"
          d="M452.295-480.748V-602.69s.185-31.225,28.268-45.266,44.712-7.76,44.712-7.76,24.388,4.25,37.506,25.5,10.347,32.148,10.347,32.148v48.223Z"
          transform="translate(-430.5 834.211)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
          opacity="0"
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[0].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[0].tokenButtons[0].value)
          }
        />
        <path
          id="VOISINS"
          d="M21.425,460.809v149.1s5.2-20.65,23.834-31.409S75.93,567.97,75.93,567.97a66.705,66.705,0,0,1,38.615,7.76c19.585,10.716,27.714,34.181,27.714,34.181v-149.1Z"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
          opacity="0"
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[2].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[2].tokenButtons[0].value)
          }
        />
        <path
          id="ZERO"
          d="M21.425,616.008v36.213s2.4,24.758,15.335,36.4,22.91,19.215,42.31,20.139,34-8.314,41.571-14.781,18.291-19.769,20.878-37.507,0-38.43,0-38.43-1.293-17.552-12.564-28.268-22.726-16.444-37.322-19.954-37.507,6.1-37.507,6.1-16.074,7.575-21.248,15.52S21.425,616.008,21.425,616.008Z"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
          opacity="0"
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[3].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[3].tokenButtons[0].value)
          }
        />
      </g>
    </svg>
  );
};

export default PortraitRaceTrackMask;
