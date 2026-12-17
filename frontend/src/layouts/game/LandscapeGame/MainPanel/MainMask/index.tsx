import React from 'react'
import { ColGroupCell, ColorCell, EvenOddCell, HighLowCell, NormalCell, RowGroupCell, ZeroCell } from './maskData'
import NumAreaMask from './NumAreaMask'
import OtherAreaMask from './OtherAreaMask'
import ZeroAreaMask from './ZeroAreaMask'

const LandscapeMainMask: React.FC = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="absolute h-full max-w-full top-0 left-0 overflow-visible p-2" viewBox="0 0 733.383 273.571">
      <g id="MainMask" transform="translate(-67.5 -26)">
        <g id="LeftArea" transform="translate(67.5 336.909) rotate(-90)">
          {RowGroupCell.map((cell, index) => (
            <OtherAreaMask key={index} {...cell.tokenButtons[0]} />
          ))}
        </g>
        <g id="BottomArea" transform="translate(16628.883 377)">
          <g id="HalfArea">
            <g id="MaskHalf">
              {HighLowCell.map((cell, index) => <OtherAreaMask {...cell.tokenButtons[0]} key={index} />)}
            </g>
            <g id="MaskEvenOdd">
              {EvenOddCell.map((cell, index) => <OtherAreaMask {...cell.tokenButtons[0]} key={index} />)}
            </g>
            <g id="MaskColor">
              {ColorCell.map((cell, index) => <OtherAreaMask {...cell.tokenButtons[0]} key={index} />)}
            </g>
          </g>
          <g id="ColArea">
            {ColGroupCell.map((cell, index) => <OtherAreaMask {...cell.tokenButtons[0]} key={index} />)}
          </g>
        </g>
        <g id="NumArea">
          {NormalCell.map((cell: any, index: number) => (
            <g key={index} transform={`translate(${2 + Math.floor((cell.title-1)/3) * 53} ${2 + (-(cell.title % 3 - 3) % 3 ) * 56 })`}>
              {cell.tokenButtons.map((token:any) => (
                <NumAreaMask
                  key={token.id}
                  {...token}
                />
              ))}
            </g>
          ))}
          <ZeroAreaMask {...ZeroCell.tokenButtons[0]} />
        </g>
      </g>
    </svg>
  )
}

export default LandscapeMainMask