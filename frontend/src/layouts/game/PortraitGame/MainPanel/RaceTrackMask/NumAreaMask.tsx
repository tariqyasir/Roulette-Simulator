import React, { useContext, useEffect, useState } from "react";
import TokenStatusContext from "../../../../../context/TokenStatusContext";

import Coin025 from "./../../../../../assets/img/cointable/coin1.svg";
import Coin05 from "./../../../../../assets/img/cointable/coin2.svg";
import Coin1 from "./../../../../../assets/img/cointable/coin3.svg";
import Coin5 from "./../../../../../assets/img/cointable/coin4.svg";
import Coin25 from "./../../../../../assets/img/cointable/coin5.svg";
import Coin100 from "./../../../../../assets/img/cointable/coin6.svg";
import Coin500 from "./../../../../../assets/img/cointable/coin7.svg";

const imageList: any = {
  image1: Coin025,
  image2: Coin05,
  image4: Coin1,
  image20: Coin5,
  image100: Coin25,
  image400: Coin100,
  image2000: Coin500,
};

const NumAreaMask: React.FC<any> = ({
  mask,
  handleMouseEnterEvent,
  handleMouseLeaveEvent,
  handleTokenSelect,
}) => {
  const tokenContext = useContext(TokenStatusContext);
  const [selectedToken, setSelectedToken] = useState<Array<any>>([]);
  const [betAmount, setBetAmount] = useState<number>(0);

  useEffect(() => {
    let newBetAmount = 0;
    tokenContext.tokenStatus.selectedToken.forEach((tokenList: any) => {
      tokenList.forEach((token: any) => {
        if (
          token.value.toString() === [mask.num].toString() &&
          token.type === "racetrack"
        )
          newBetAmount += token.amount;
      });
    });
    setBetAmount(newBetAmount);
    const newSelectedToken: Array<any> = tokenContext.tokenStatus.selectedToken;
    setSelectedToken(newSelectedToken);
  }, [tokenContext.tokenStatus]);

  return (
    <g
      onTouchStart={() => handleMouseEnterEvent(mask.num)}
      onTouchEnd={handleMouseLeaveEvent}
      onClick={() => handleTokenSelect(mask.num)}
    >
      <g opacity="0">{mask.ui}</g>
      {[...selectedToken].map((tokenList: any) =>
        tokenList.map(
          (token: any, index: number) =>
            token.value.toString() === [mask.num].toString() &&
            token.type === "racetrack" && (
              <g
                id="Layer_1"
                data-name="Layer 1"
                transform="translate(40.678 135.832)"
              >
                <g key={index} transform={mask.transform}>
                  <image
                    className="h-8 svg-shadow"
                    transform="translate(-4 0)"
                    href={imageList[`image${token.amount * 4}`]}
                  />
                  <text
                    transform="translate(12 18)"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    fill={`${token.amount * 4 !== 1 ? "#ffffff" : "#107dd0"}`}
                    fontSize="13"
                    fontFamily="Montserrat"
                    fontWeight={800}
                    letterSpacing="-0.05em"
                  >
                    <tspan x="0" y="0">
                      {betAmount}
                    </tspan>
                  </text>
                </g>
              </g>
            )
        )
      )}
    </g>
  );
};

export default NumAreaMask;
