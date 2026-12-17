import React, { useState, useEffect, useContext } from "react";
import TokenStatusContext from "../../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../../context/BalanceStatusContext";
import GameStatusContext from "../../../../../../context/GameStatusContext";
import GlobalActiveItems from "../../../../../../context/GlobalActiveItemsContext";
import socketEventsCode from "../../../../../../assets/data/SocketEventCode";

import Coin025 from "./../../../../../../assets/img/cointable/coin1.svg";
import Coin05 from "./../../../../../../assets/img/cointable/coin2.svg";
import Coin1 from "./../../../../../../assets/img/cointable/coin3.svg";
import Coin5 from "./../../../../../../assets/img/cointable/coin4.svg";
import Coin25 from "./../../../../../../assets/img/cointable/coin5.svg";
import Coin100 from "./../../../../../../assets/img/cointable/coin6.svg";
import Coin500 from "./../../../../../../assets/img/cointable/coin7.svg";

const imageList: any = {
  image1: Coin025,
  image2: Coin05,
  image4: Coin1,
  image20: Coin5,
  image100: Coin25,
  image400: Coin100,
  image2000: Coin500,
};

interface IOtherAreaMaksProps {
  key: number;
  id: number;
  value: Array<number>;
  svgInfo: {
    width: string;
    height: string;
    transform: string;
  };
}

const OtherAreaMask: React.FC<IOtherAreaMaksProps> = ({
  id,
  value,
  svgInfo,
}) => {
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const gameContext = useContext(GameStatusContext);
  const globalItemsContext = useContext(GlobalActiveItems);
  const [selectedToken, setSelectedToken] = useState<Array<any>>([]);
  const [betAmount, setBetAmount] = useState<number>(0);

  useEffect(() => {
    let newBetAmount = 0;
    tokenContext.tokenStatus.selectedToken.forEach((tokenList: any) => {
      tokenList.map((token: any) => {
        if (
          token.value.toString() === value.toString() &&
          token.type === "mainboard"
        )
          newBetAmount += token.amount;
      });
    });
    setBetAmount(newBetAmount);
    const newSelectedToken: Array<any> = tokenContext.tokenStatus.selectedToken;
    setSelectedToken(newSelectedToken);
  }, [tokenContext.tokenStatus]);

  const handleMouseEnterEvent = () => {
    (gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED) &&
      globalItemsContext.setGlobalActiveItems(value);
  };

  const handleMouseLeaveEvent = () => {
    globalItemsContext.setGlobalActiveItems([]);
  };

  const handleTokenSelect = () => {
    if (
      gameContext.gameStatus === socketEventsCode.SOCKET_PLACE_YOUR_BETS ||
      gameContext.gameStatus === socketEventsCode.SOCKET_GAME_FINISHED
    ) {
      if (
        Number(balanceContext.balanceStatus.totalBalance) >=
        Number(tokenContext.tokenStatus.currentToken)
      ) {
        const newSelectedToken: Array<any> =
          tokenContext.tokenStatus.selectedToken;
        newSelectedToken.push([
          {
            id: id,
            value: value,
            amount: tokenContext.tokenStatus.currentToken,
            type: "mainboard",
          },
        ]);
        tokenContext.setTokenStatus((prev: any) => ({
          ...prev,
          selectedToken: newSelectedToken,
        }));
        balanceContext.setBalanceStatus((prev: any) => ({
          ...prev,
          totalBalance:
            prev.totalBalance - Number(tokenContext.tokenStatus.currentToken),
          betBalance:
            prev.betBalance + Number(tokenContext.tokenStatus.currentToken),
        }));
      }
    }
  };
  return (
    <>
      {[...selectedToken].reverse().map((tokenList: any) =>
        tokenList.map(
          (token: any, index: number) =>
            token.value.toString() === value.toString() &&
            token.type === "mainboard" && (
              <g
                key={index}
                transform={svgInfo.transform}
                width={svgInfo.width}
                height={svgInfo.height}
              >
                <image
                  className="h-10 svg-shadow"
                  transform={`translate(${
                    Number(svgInfo.width) / 2 - betAmount.toString().length - 20 + betAmount.toString().length
                  } ${Number(svgInfo.height) / 2 - 14})`}
                  href={imageList[`image${token.amount * 4}`]}
                />
                <text
                  transform={`translate(${
                    Number(svgInfo.width) / 2
                  } ${Number(svgInfo.height) / 2 + 7})`}
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fill={`${token.amount * 4 !== 1 ? "#ffffff" : "#000000"}`}
                  fontSize="13"
                  fontFamily="Montserrat"
                  letterSpacing="-0.05em"
                >
                  <tspan x="0" y="0">
                    {betAmount}
                  </tspan>
                </text>
              </g>
            )
        )
      )}
      <rect
        onMouseEnter={handleMouseEnterEvent}
        onMouseLeave={handleMouseLeaveEvent}
        onClick={handleTokenSelect}
        width={svgInfo.width}
        height={svgInfo.height}
        rx="3"
        transform={svgInfo.transform}
        opacity="0"
      />
    </>
  );
};

export default OtherAreaMask;
