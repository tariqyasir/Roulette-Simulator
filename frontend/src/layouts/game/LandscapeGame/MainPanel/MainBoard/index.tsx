import React, { useContext } from "react";
import { ColGroupCell, ColorCell, EvenOddCell, HighLowCell, NormalCell, RowGroupCell } from "./boardData";
import GlobalActiveItems from "../../../../../context/GlobalActiveItemsContext";

const LandscapeMainboard: React.FC = () => {
  const globalItemsContext = useContext(GlobalActiveItems);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full max-w-full" viewBox="0 0 733.383 273.571">
      <g id="MainBoard" transform="translate(-66.618 -27)">
        <g id="LeftBoard" transform="translate(66.617 337.909) rotate(-90)">
          {RowGroupCell.map((rowCell, index) => (
            <g key={`BoardRow${index+1}`} transform={rowCell.tokenButtons[0].svgInfo.transform} fill="#291e00" stroke="#766943" strokeWidth="1" opacity="0.8">
              <rect width={rowCell.tokenButtons[0].svgInfo.width} height={rowCell.tokenButtons[0].svgInfo.height} rx="3" stroke="none" />
              <rect x="0.5" y="0.5" width={Number(rowCell.tokenButtons[0].svgInfo.width)-1} height={Number(rowCell.tokenButtons[0].svgInfo.height)-1} rx="2.5" fill="none" />
            </g>
          ))}
        </g>
        <g id="BottomBoard" transform="translate(16628 378)">
          <g id="BoardHalf">
            {HighLowCell.map((cell, index) => (
              <g key={`BoardHalf${index}`} transform={cell.tokenButtons[0].svgInfo.transform} fill="#291e00" stroke="#c8b379" strokeWidth="1" opacity="0.77">
                <rect width={cell.tokenButtons[0].svgInfo.width} height={cell.tokenButtons[0].svgInfo.height} rx="3" stroke="none"/>
                <rect x="0.5" y="0.5" width={Number(cell.tokenButtons[0].svgInfo.width)-1} height={Number(cell.tokenButtons[0].svgInfo.height)-1} rx="2.5" fill="none"/>
              </g>
            ))}
          </g>
          <g id="BoardEvenOdd">
            {EvenOddCell.map((cell, index) => (
              <g key={`BoardEvenOdd${index}`} transform={cell.tokenButtons[0].svgInfo.transform} fill="#291e00" stroke="#c8b379" strokeWidth="1" opacity="0.77">
                <rect width={cell.tokenButtons[0].svgInfo.width} height={cell.tokenButtons[0].svgInfo.height} rx="3" stroke="none"/>
                <rect x="0.5" y="0.5" width={Number(cell.tokenButtons[0].svgInfo.width)-1} height={Number(cell.tokenButtons[0].svgInfo.height)-1} rx="2.5" fill="none"/>
              </g>
            ))}
          </g>
          <g id="BoardColor">
            {ColorCell.map((cell, index) => (
              <g key={`BoardRedBlack${index}`} transform={cell.tokenButtons[0].svgInfo.transform} fill="#291e00" stroke="#c8b379" strokeWidth="1" opacity="0.77">
                <rect width={cell.tokenButtons[0].svgInfo.width} height={cell.tokenButtons[0].svgInfo.height} rx="3" stroke="none"/>
                <rect x="0.5" y="0.5" width={Number(cell.tokenButtons[0].svgInfo.width)-1} height={Number(cell.tokenButtons[0].svgInfo.height)-1} rx="2.5" fill="none"/>
              </g>
            ))}
          </g>
          <g id="BoardColumn">
            {ColGroupCell.map((colCell, index) => (
              <g key={`BoardCol${index+1}`} transform={colCell.tokenButtons[0].svgInfo.transform} fill="#291e00" stroke="#c8b379" strokeWidth="1" opacity="0.77">
                <rect width={colCell.tokenButtons[0].svgInfo.width} height={colCell.tokenButtons[0].svgInfo.height} rx="3" stroke="none" />
                <rect x="0.5" y="0.5" width={Number(colCell.tokenButtons[0].svgInfo.width)-1} height={Number(colCell.tokenButtons[0].svgInfo.height)-1} rx="2.5" fill="none" />
              </g>
            ))}
          </g>
        </g>
        <g id="NumberBoard" transform="translate(130.355 43.067)">
          {NormalCell.map((cell) => (
            <g
              id={`Board${cell.value}`}
              key={`Board${cell.value}`}
              transform={cell.transform}
              className="transition-all duration-300"
              fill={`${
                globalItemsContext.globalActiveItems.indexOf(cell.value) !== -1 ? "#B18F12" : cell.color
              }`}
              stroke="#cdb980"
              strokeWidth="1"
              opacity="0.87"
            >
              <rect width={cell.width} height={cell.height} rx="3" stroke="none"/>
              <rect x="0.5" y="0.5" width={cell.width-1} height={cell.height-1} rx="2.5" fill="none"/>
            </g>
          ))}
          <g
            id="Zeroboard"
            transform="translate(-63.738)"
            fill={`${
              globalItemsContext.globalActiveItems.indexOf(0) !== -1 ? "#B18F12" : "#048b1a"
            }`} opacity="0.87"
          >
            <path d="M 27.64247703552246 163.4770355224609 L 27.6424560546875 163.4770355224609 C 26.07266426086426 163.4770660400391 24.61101913452148 163.0494232177734 23.41549682617188 162.2402954101562 C 22.11041450500488 161.3570098876953 21.19276809692383 160.0400085449219 20.76176834106445 158.4317016601562 L 0.7115808725357056 83.58682250976562 C 0.4310809075832367 82.54123687744141 0.4310809075832367 81.43607330322266 0.711518406867981 80.39063262939453 L 20.76178932189941 5.545571804046631 C 21.19270515441895 3.937509298324585 22.1106014251709 2.620571851730347 23.41620635986328 1.737196803092957 C 24.61212348937988 0.9280509352684021 26.07406044006348 0.5003634095191956 27.64397621154785 0.5003634095191956 C 27.76947593688965 0.5003634095191956 27.89676856994629 0.5032384395599365 28.02233123779297 0.5089051127433777 L 28.05062294006348 0.5101759433746338 L 28.07887268066406 0.5082384347915649 C 28.15908050537109 0.5027800798416138 28.24031066894531 0.5000092387199402 28.32031059265137 0.5000092387199402 L 55.46881103515625 0.5000092387199402 C 57.39899826049805 0.5000092387199402 58.96931076049805 2.069926023483276 58.96931076049805 3.999613523483276 L 58.96931076049805 159.976806640625 C 58.96931076049805 161.906494140625 57.39899826049805 163.4764099121094 55.46881103515625 163.4764099121094 L 28.32031059265137 163.4764099121094 C 28.24268531799316 163.4764099121094 28.16374778747559 163.4737854003906 28.08566474914551 163.4686126708984 L 28.0576229095459 163.4667663574219 L 28.02953910827637 163.4680786132812 C 27.9010181427002 163.4740142822266 27.77079010009766 163.4770355224609 27.64247703552246 163.4770355224609 Z" stroke="none"/>
            <path d="M 27.64247703552246 162.9770355224609 C 27.76312255859375 162.9770355224609 27.88556098937988 162.9741973876953 28.00643539428711 162.9685974121094 L 28.06258010864258 162.9660034179688 L 28.11868476867676 162.9697113037109 C 28.18581008911133 162.9741516113281 28.25364303588867 162.9764099121094 28.32031059265137 162.9764099121094 L 55.46881103515625 162.9764099121094 C 57.123291015625 162.9764099121094 58.46931076049805 161.6307830810547 58.46931076049805 159.976806640625 L 58.46931076049805 3.999613523483276 C 58.46931076049805 2.34563422203064 57.123291015625 1.000009298324585 55.46881103515625 1.000009298324585 L 28.32031059265137 1.000009298324585 C 28.25160217285156 1.000009298324585 28.18181037902832 1.002384305000305 28.11287307739258 1.007092595100403 L 28.05639266967773 1.010946750640869 L 27.99985122680664 1.008384227752686 C 27.88166427612305 1.003071784973145 27.76193428039551 1.00036346912384 27.64397621154785 1.00036346912384 C 25.15597724914551 1.00036346912384 22.1683521270752 2.228404998779297 21.24474716186523 5.674967765808105 L 1.194455862045288 80.52019500732422 C 0.9367475509643555 81.48086547851562 0.9367475509643555 82.49642944335938 1.194539189338684 83.45742797851562 L 21.24472618103027 158.3022766113281 C 22.16839408874512 161.7490997314453 25.15522766113281 162.9771118164062 27.64243507385254 162.9770355224609 L 27.64247703552246 162.9770355224609 M 27.64247703552246 163.9770355224609 C 24.45151901245117 163.9771270751953 21.26872634887695 162.2551574707031 20.27881050109863 158.5611114501953 L 0.2286017239093781 83.71619415283203 C -0.07560659945011139 82.58219909667969 -0.07560659945011139 81.39511108398438 0.2286017239093781 80.26109313964844 L 20.27881050109863 5.416196823120117 C 21.3101634979248 1.567551970481873 24.72369956970215 -0.140450045466423 28.04487228393555 0.009405090473592281 C 28.13595581054688 0.003196757053956389 28.2276439666748 9.256998964701779e-06 28.32031059265137 9.256998964701779e-06 L 55.46881103515625 9.256998964701779e-06 C 57.67831039428711 9.256998964701779e-06 59.46931076049805 1.791009306907654 59.46931076049805 3.999613523483276 L 59.46931076049805 159.976806640625 C 59.46931076049805 162.1854095458984 57.67831039428711 163.9764099121094 55.46881103515625 163.9764099121094 L 28.32031059265137 163.9764099121094 C 28.2303524017334 163.9764099121094 28.14114379882812 163.973388671875 28.05266380310059 163.967529296875 C 27.91583061218262 163.9738616943359 27.77945518493652 163.9770355224609 27.64247703552246 163.9770355224609 Z" stroke="none" fill="#cdb980"/>
          </g>
        </g>
        <g id="LeftText" transform="translate(66.617 337.909) rotate(-90)">
          <text id="_2to_1" data-name="2to  1" transform="translate(150.637 701.766) rotate(90)" fill="#958963" fontSize="16" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.07em"><tspan x="0" y="0">2</tspan><tspan y="0" xmlSpace="preserve" fontSize="9.333" baselineShift="5.33279994943018">to  </tspan><tspan y="0">1</tspan></text>
          <text id="_2to_1-2" data-name="2to  1" transform="translate(207.637 701.766) rotate(90)" fill="#958963" fontSize="16" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.07em"><tspan x="0" y="0">2</tspan><tspan y="0" xmlSpace="preserve" fontSize="9.333" baselineShift="5.33279994943018">to  </tspan><tspan y="0">1</tspan></text>
          <text id="_2to_1-3" data-name="2to  1" transform="translate(264.637 701.766) rotate(90)" fill="#958963" fontSize="16" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.07em"><tspan x="0" y="0">2</tspan><tspan y="0" xmlSpace="preserve" fontSize="9.333" baselineShift="5.33279994943018">to  </tspan><tspan y="0">1</tspan></text>
        </g>
        <g id="NumberText" transform="translate(80.617 54.886)">
          <g id="BlackText">
            <text id="_6" data-name="6" transform="translate(127.169 22.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">6</tspan></text>
            <text id="_15" data-name="15" transform="translate(284.194 24)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">15</tspan></text>
            <text id="_24" data-name="24" transform="translate(443.555 25.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">24</tspan></text>
            <text id="_33" data-name="33" transform="translate(601.548 25.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">33</tspan></text>
            <text id="_2" data-name="2" transform="translate(75.043 78.13)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">2</tspan></text>
            <text id="_8" data-name="8" transform="translate(179.972 79.553)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">8</tspan></text>
            <text id="_11" data-name="11" transform="translate(233.504 78.601)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">11</tspan></text>
            <text id="_17" data-name="17" transform="translate(339.577 78.604)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">17</tspan></text>
            <text id="_20" data-name="20" transform="translate(393.25 79.555)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">20</tspan></text>
            <text id="_26" data-name="26" transform="translate(498.651 79.555)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">26</tspan></text>
            <text id="_29" data-name="29" transform="translate(551.32 78.555)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">29</tspan></text>
            <text id="_35" data-name="35" transform="translate(656.826 80.029)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">35</tspan></text>
            <text id="_4" data-name="4" transform="translate(126.169 133.46)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">4</tspan></text>
            <text id="_10" data-name="10" transform="translate(230.995 134.112)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">10</tspan></text>
            <text id="_13" data-name="13" transform="translate(283.614 132.734)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">13</tspan></text>
            <text id="_22" data-name="22" transform="translate(443.596 133.063)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">22</tspan></text>
            <text id="_28" data-name="28" transform="translate(549.32 133.96)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">28</tspan></text>
            <text id="_31" data-name="31" transform="translate(600.78 133.96)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">31</tspan></text>
          </g>
          <g id="RedText">
            <text id="_3" data-name="3" transform="translate(74.677 22.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">3</tspan></text>
            <text id="_9" data-name="9" transform="translate(178.141 22.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">9</tspan></text>
            <text id="_12" data-name="12" transform="translate(231.771 24.95)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">12</tspan></text>
            <text id="_18" data-name="18" transform="translate(337.662 24.049)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">18</tspan></text>
            <text id="_21" data-name="21" transform="translate(390.912 23.95)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">21</tspan></text>
            <text id="_27" data-name="27" transform="translate(497.054 24.048)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">27</tspan></text>
            <text id="_30" data-name="30" transform="translate(549.445 24.099)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">30</tspan></text>
            <text id="_36" data-name="36" transform="translate(655.925 24)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">36</tspan></text>
            <text id="_5" data-name="5" transform="translate(129.32 78.13)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">5</tspan></text>
            <text id="_14" data-name="14" transform="translate(286.369 78.13)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">14</tspan></text>
            <text id="_23" data-name="23" transform="translate(445.47 79.555)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">23</tspan></text>
            <text id="_32" data-name="32" transform="translate(604.548 80.029)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">32</tspan></text>
            <text id="_1" data-name="1" transform="translate(75.962 133.96)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">1</tspan></text>
            <text id="_7" data-name="7" transform="translate(179.868 133.424)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-6.738" y="0">7</tspan></text>
            <text id="_16" data-name="16" transform="translate(338.07 132.734)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">16</tspan></text>
            <text id="_19" data-name="19" transform="translate(390.469 132.734)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">19</tspan></text>
            <text id="_25" data-name="25" transform="translate(496.971 134.063)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">25</tspan></text>
            <text id="_34" data-name="34" transform="translate(654.987 133.812)" fill="#fff" fontSize="25" fontFamily="SegoeUI, Segoe UI"><tspan x="-13.477" y="0">34</tspan></text>
          </g>
          <text id="ZeroText" transform="translate(11.5 81.609)" fill="#fff" fontSize="26" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">0</tspan></text>
        </g>
        <g id="BottomText" transform="translate(16628 378)">
          <g id="HalfText" transform="translate(-2.604)">
            <text id="SecondHalf" transform="translate(-15947.935 -91.245)" fill="#958963" fontSize="24" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">19-36</tspan></text>
            <text id="FirstHalf" transform="translate(-16463.736 -91.245)" fill="#958963" fontSize="24" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">1-18</tspan></text>
          </g>
          <g id="EvenOddText" transform="translate(6)">
            <text id="ODD" transform="translate(-16050.831 -92.245)" fill="#958963" fontSize="21" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">ODD</tspan></text>
            <text id="EVEN" transform="translate(-16369.85 -92.245)" fill="#958963" fontSize="21" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">EVEN</tspan></text>
          </g>
          <g id="ColumeText">
            <text id="Col3" transform="translate(-16005.859 -137.859)" fill="#958963" fontSize="24" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">3</tspan><tspan y="0" xmlSpace="preserve" fontSize="13.999" baselineShift="7.999199924145271">rd   </tspan><tspan y="0">12</tspan></text>
            <text id="Col2" transform="translate(-16216.799 -137.065)" fill="#958963" fontSize="24" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">2</tspan><tspan y="0" xmlSpace="preserve" fontSize="13.999" baselineShift="7.999199924145271">nd   </tspan><tspan y="0">12</tspan></text>
            <text id="Col1" transform="translate(-16417.516 -138.861)" fill="#958963" fontSize="24" fontFamily="SegoeUI, Segoe UI"><tspan x="0" y="0">1</tspan><tspan y="0" xmlSpace="preserve" fontSize="13.999" baselineShift="7.999199924145271">st   </tspan><tspan y="0">12</tspan></text>
          </g>
          <g id="ColorText">
            <g id="Red" transform="translate(-16275.682 -111.503)" fill="red" opacity="0.47">
              <path d="M38.072.121l38.134,12.4L38.072,25.156,0,12.747Z" stroke="none"/>
              <path d="M 38.07183837890625 1.175010800361633 L 3.203539848327637 12.73793697357178 L 38.07183837890625 24.10214614868164 L 72.99137115478516 12.53515529632568 L 38.07183837890625 1.175010800361633 M 38.07183837890625 0.1207772195339203 L 76.20536041259766 12.52575492858887 L 38.07183837890625 25.15637969970703 L -0.0004885710077360272 12.74681758880615 L 38.07183837890625 0.1207772195339203 Z" stroke="none" fill="#969b7f"/>
            </g>
            <g id="Black" transform="translate(-16166.692 -111.47)" fill="#222" opacity="0.63">
              <path d="M38.073.121l38.134,12.4L38.073,25.156,0,12.747Z" stroke="none"/>
              <path d="M 38.07294082641602 1.175010800361633 L 3.204761266708374 12.73793697357178 L 38.07294082641602 24.10214614868164 L 72.99259185791016 12.53515529632568 L 38.07294082641602 1.175010800361633 M 38.07294082641602 0.1207772195339203 L 76.20658111572266 12.52575492858887 L 38.07294082641602 25.15637969970703 L 0.0007328565116040409 12.74681758880615 L 38.07294082641602 0.1207772195339203 Z" stroke="none" fill="#969b7f"/>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

export default LandscapeMainboard;
