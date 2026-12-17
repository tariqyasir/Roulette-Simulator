import React, { useState, useEffect, useContext } from "react";
import TokenStatusContext from "../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../context/BalanceStatusContext";
import GameStatusContext from "../../../../../context/GameStatusContext";
import GlobalActiveItems from "../../../../../context/GlobalActiveItemsContext";
import socketEventsCode from "../../../../../assets/data/SocketEventCode";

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

interface IZeroAreaMaskProps {
  id: number;
  value: Array<number>;
}
const ZeroAreaMask: React.FC<IZeroAreaMaskProps> = ({ id, value }) => {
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
      <g transform="translate(100 125)">
        {[...selectedToken].reverse().map((tokenList: any) =>
          tokenList.map(
            (token: any, index: number) =>
              token.value.toString() === value.toString() &&
              token.type === "mainboard" && (
                <g key={index}>
                  <image
                    className="h-9 svg-shadow"
                    transform={`translate(-18 -18)`}
                    href={imageList[`image${token.amount * 4}`]}
                  />
                  <text
                    dominantBaseline="middle"
                    textAnchor="middle"
                    stroke={`${token.amount * 4 !== 1 ? "#ffffff" : "#107dd0"}`}
                    fontSize="10"
                    fontFamily="Montserrat"
                    fontWeight={400}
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
      </g>
      <g
        id="ZeroArea"
        transform="translate(67.5 42.067)"
        fill="#048b1a"
        opacity="0"
        onTouchStart={handleMouseEnterEvent}
        onTouchEnd={handleMouseLeaveEvent}
        onClick={handleTokenSelect}
      >
        <path
          d="M 27.64246368408203 163.4770355224609 C 27.61152648925781 163.4770355224609 27.58048439025879 163.4767608642578 27.54956817626953 163.4764251708984 L 27.54685974121094 163.4764099121094 L 27.54415130615234 163.4764099121094 L 27.32040023803711 163.4764099121094 C 27.19598388671875 163.4764099121094 27.07077598571777 163.4671630859375 26.94829559326172 163.4489288330078 L 26.93335914611816 163.4467163085938 L 26.9183177947998 163.4454040527344 C 23.83213043212891 163.175048828125 21.53060913085938 161.3007659912109 20.76175498962402 158.4317016601562 L 0.7115880846977234 83.58682250976562 C 0.4310880601406097 82.54122161865234 0.4310880601406097 81.43607330322266 0.711525559425354 80.39063262939453 L 20.76177597045898 5.545572757720947 C 21.52898406982422 2.682697534561157 23.82519149780273 0.8088851571083069 26.90412902832031 0.5331767797470093 L 26.92000389099121 0.5317601561546326 L 26.93573379516602 0.5293434858322144 C 27.06196212768555 0.5098851323127747 27.19137954711914 0.5000101327896118 27.32040023803711 0.5000101327896118 L 49.99990081787109 0.5000101327896118 L 49.99990081787109 163.4764099121094 L 27.74492073059082 163.4764099121094 L 27.74200439453125 163.4764099121094 L 27.73910903930664 163.4764404296875 C 27.70700454711914 163.4768218994141 27.67456817626953 163.4770355224609 27.64246368408203 163.4770355224609 Z"
          stroke="none"
        />
        <path
          d="M 27.64246368408203 162.9770355224609 C 27.67265129089355 162.9770355224609 27.70310974121094 162.9768218994141 27.73329734802246 162.9764709472656 L 27.74492073059082 162.9764099121094 L 49.49990081787109 162.9764099121094 L 49.49990081787109 1.000010132789612 L 27.32040023803711 1.000010132789612 C 27.21681785583496 1.000010132789612 27.1130256652832 1.007905960083008 27.01192092895508 1.023510098457336 L 26.94873428344727 1.031197667121887 C 25.61650466918945 1.150489330291748 24.39727592468262 1.605697631835938 23.42283821105957 2.347614288330078 C 22.35042190551758 3.164155960083008 21.61758804321289 4.283676624298096 21.2447338104248 5.674968242645264 L 1.194463014602661 80.52019500732422 C 0.9367547631263733 81.48086547851562 0.9367547631263733 82.49642944335938 1.194546461105347 83.45742797851562 L 21.24471282958984 158.3022613525391 C 21.61829566955566 159.6963500976562 22.35283851623535 160.8173370361328 23.42790031433105 161.6340942382812 C 24.4047966003418 162.3762359619141 25.62685966491699 162.8303375244141 26.96196365356445 162.9472961425781 L 27.02187919616699 162.9543914794922 C 27.12008857727051 162.968994140625 27.22052574157715 162.9764099121094 27.32040023803711 162.9764099121094 L 27.55496215820312 162.9764709472656 C 27.58408737182617 162.9767761230469 27.61333847045898 162.9770355224609 27.64246368408203 162.9770355224609 M 27.64246368408203 163.9770355224609 C 27.60973358154297 163.9770355224609 27.57687950134277 163.9767608642578 27.54415130615234 163.9764099121094 L 27.32040023803711 163.9764099121094 C 27.16890144348145 163.9764099121094 27.02015113830566 163.9651336669922 26.87469291687012 163.9434967041016 C 23.95419311523438 163.6876525878906 21.18921279907227 161.9584197998047 20.2787971496582 158.5611114501953 L 0.2286089062690735 83.71619415283203 C -0.07559942454099655 82.58219909667969 -0.07559942454099655 81.39509582519531 0.2286089062690735 80.26109313964844 L 20.2787971496582 5.416197776794434 C 21.18748474121094 2.025385141372681 23.94523429870605 0.2961351275444031 26.85954666137695 0.03517679870128632 C 27.00981712341309 0.01201013196259737 27.16365051269531 1.013183555187425e-05 27.32040023803711 1.013183555187425e-05 L 50.49990081787109 1.013183555187425e-05 L 50.49990081787109 163.9764099121094 L 27.74492073059082 163.9764099121094 C 27.71088027954102 163.976806640625 27.67650413513184 163.9770355224609 27.64246368408203 163.9770355224609 Z"
          stroke="none"
          fill="#cdb980"
        />
      </g>
    </>
  );
};

export default ZeroAreaMask;
