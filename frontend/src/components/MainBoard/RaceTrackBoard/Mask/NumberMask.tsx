import React, { ReactNode, useContext } from "react";
import TokenStatusContext from "../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../context/BalanceStatusContext";
interface INumbermaskProps {
  mouseEnter: (value: Array<number>) => void;
  mouseLeave: () => void;
  raceTrackCount: number;
}

const NumberMask: React.FC<INumbermaskProps> = ({
  mouseEnter,
  mouseLeave,
  raceTrackCount,
}) => {
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const numberUI: Array<ReactNode> = [
    <path
      id="_0-3"
      data-name="0"
      d="M274.573,7136.7l-3.042,5.535-5.645,6.787-2.094,1.678,18.2,20.855s3.118-2.833,3.309-2.833,7.518-7.183,7.518-7.183,6.728-9.393,6.768-9.782,2.8-5.227,2.8-5.227Z"
    />,
    <rect
      id="_1-3"
      data-name="1"
      width="24"
      height="24"
      transform="translate(-15 7069)"
    />,
    <rect
      id="_2-3"
      data-name="2"
      width="24"
      height="24"
      transform="translate(129 7157)"
    />,
    <path
      id="_3-3"
      data-name="3"
      d="M285.258,7080.666,265.1,7100.634l3.29,2.61,3.059,3.824,2.626,4.754,1.708,5.354,28.372-7.049-2.46-6.883-3.427-7.484-3.711-4.917-4.819-6.076Z"
    />,
    <rect
      id="_4-3"
      data-name="4"
      width="24"
      height="24"
      transform="translate(177 7157)"
    />,
    <path
      id="_5-3"
      data-name="5"
      d="M-95.578,7078.343l-3.85,3.152-4.373,3.9a35.517,35.517,0,0,0-5.642,6.179,86.707,86.707,0,0,0-5.494,9.21l27.277,10.23,3.618-5.3,6.513-6.164Z"
    />,
    <rect
      id="_6-3"
      data-name="6"
      width="24"
      height="24"
      transform="translate(33 7157)"
    />,
    <rect
      id="_7-3"
      data-name="7"
      width="24"
      height="24"
      transform="translate(177 7069)"
    />,
    <path
      id="_8-3"
      data-name="8"
      d="M-115.095,7102.059l-.775,2.525-1.121,6.978.155,8.476.96,6.307,27.452-1.453-.324-2.329.267-6.354,1.1-5.13Z"
      transform="translate(-5395.088 2410.767) rotate(-49)"
    />,
    <rect
      id="_9-3"
      data-name="9"
      width="24"
      height="24"
      transform="translate(81 7069)"
    />,
    <path
      id="_10-3"
      data-name="10"
      d="M-114.879,7100.854l-1.284,3.585-2.518,7.078-1.311,8.5v9.166l29.547-2.088-.307-4.368,1.2-6.539,1.665-4.676Z"
    />,
    <path
      id="_11-3"
      data-name="11"
      d="M.663-.492,23.4-.261c.552,0,.381.187.381.739l-.041,23.443c0,.552-.193.079-.745.079H1a1,1,0,0,1-1-1V1C0,.448.11-.492.663-.492Z"
      transform="translate(-63 7157)"
    />,
    <rect
      id="_12-3"
      data-name="12"
      width="24"
      height="25"
      transform="translate(225 7069)"
    />,
    <rect
      id="_13-3"
      data-name="13"
      width="24"
      height="24"
      transform="translate(-15 7157)"
    />,
    <rect
      id="_14-3"
      data-name="14"
      width="24"
      height="24"
      transform="translate(33 7069)"
    />,
    <path
      id="_15-3"
      data-name="15"
      d="M0,0,23.456-.272,24,0V24H0Z"
      transform="translate(225 7157)"
    />,
    <path
      id="_16-3"
      data-name="16"
      d="M0,0H24V24l-24.077.476Z"
      transform="translate(-63 7069)"
    />,
    <rect
      id="_17-3"
      data-name="17"
      width="24"
      height="24"
      transform="translate(81 7157)"
    />,
    <rect
      id="_18-3"
      data-name="18"
      width="24"
      height="24"
      transform="translate(129 7069)"
    />,
    <rect
      id="_19-3"
      data-name="19"
      width="24"
      height="24"
      transform="translate(201 7157)"
    />,
    <rect
      id="_20-3"
      data-name="20"
      width="24"
      height="24"
      transform="translate(9 7069)"
    />,
    <rect
      id="_21-3"
      data-name="21"
      width="24"
      height="24"
      transform="translate(153 7157)"
    />,
    <rect
      id="_22-3"
      data-name="22"
      width="24"
      height="24"
      transform="translate(105 7069)"
    />,
    <path
      id="_23-3"
      data-name="23"
      d="M-115.078,7100.5l-1.085,3.941-2.046,6.886-.708,8.691.524,9.247,28.86-2.623-.02-3.837.7-6.457,1.461-4.573Z"
      transform="matrix(0.899, -0.438, 0.438, 0.899, -3129.621, 697.154)"
    />,
    <path
      id="_24-3"
      data-name="24"
      d="M-63.28,7068.56l-10.591,1.079-4.436.951-6.127,1.995-6.368,3.062-4.829,2.547,18.251,21.162,4.848-3.034s6.694-2.462,6.841-2.494,2.41-.446,2.41-.446Z"
    />,
    <rect
      id="_25-3"
      data-name="25"
      width="24"
      height="24"
      transform="translate(105 7157)"
    />,
    <path
      id="_26-3"
      data-name="26"
      d="M275.918,7117.585c.423-.232,28.659-6.771,28.659-6.771l1.276,7.235.464,9.091-1.74,11.33-2.437,7.617-27.308-9.979,1.085-4.136.895-6.164-.547-6.934Z"
    />,
    <rect
      id="_27-3"
      data-name="27"
      width="24"
      height="24"
      transform="translate(9 7157)"
    />,
    <rect
      id="_28-3"
      data-name="28"
      width="24"
      height="24"
      transform="translate(201 7069)"
    />,
    <rect
      id="_29-3"
      data-name="29"
      width="24"
      height="24"
      transform="translate(153 7069)"
    />,
    <path
      id="_30-3"
      data-name="30"
      d="M-113.343,7102.331l-.707,4-.521,5.131.655,9.021a37.076,37.076,0,0,0,.811,5.445c.674,3,1.886,6.548,1.886,6.548l24.075-7.878-.439-2.469-.378-5.962.584-5.094Z"
      transform="translate(-6770.961 4754.377) rotate(-71)"
    />,
    <rect
      id="_31-3"
      data-name="31"
      width="24"
      height="24"
      transform="translate(57 7069)"
    />,
    <path
      id="_32-3"
      data-name="32"
      d="M263.468,7150.97l-7.069,3.7-7.039,1.925v24.576l6.882-.169,8.911-1.666,8.137-2.939,8.4-4.848Z"
    />,
    <rect
      id="_33-3"
      data-name="33"
      width="24"
      height="24"
      transform="translate(-39 7069)"
    />,
    <rect
      id="_34-3"
      data-name="34"
      width="24"
      height="24"
      transform="translate(57 7157)"
    />,
    <path
      id="_35-3"
      data-name="35"
      d="M249,7068.639h0l.313,24.779,5.626,1.313,5.136,2.157,5.226,3.9,19.91-19.968-7-4.427-.346-.212-9.2-4.271-6.885-1.869-8.349-1.1Z"
    />,
    <rect
      id="_36-3"
      data-name="36"
      width="24"
      height="24"
      transform="translate(-39 7157)"
    />,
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

  const handleTokenClick = (num: number) => {
    const selectedNumbers = getNumbers(num);
    const estimateAmount = selectedNumbers.length * tokenContext.tokenStatus.currentToken
    if (
      balanceContext.balanceStatus.totalBalance >=
      estimateAmount
    ) {
      const selectedTokenList: Array<any> = [];
      selectedNumbers.forEach((number) => {
        const newToken = {
          value: [number],
          amount: tokenContext.tokenStatus.currentToken,
          type: "mainboard",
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
          balanceContext.balanceStatus.totalBalance -
          estimateAmount,
        betBalance:
          balanceContext.balanceStatus.betBalance +
          estimateAmount,
      });
    }
  };

  return (
    <>
      {numberUI.map((element: ReactNode, index: number) => (
        <g
          key={index}
          fill=""
          opacity="0"
          onMouseEnter={() => mouseEnter(getNumbers(index))}
          onMouseLeave={mouseLeave}
          onClick={() => handleTokenClick(index)}
        >
          {element}
        </g>
      ))}
    </>
  );
};

export default NumberMask;
