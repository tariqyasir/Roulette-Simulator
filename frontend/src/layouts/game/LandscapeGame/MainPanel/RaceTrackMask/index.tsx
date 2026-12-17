import React, { useContext } from "react";
import TokenStatusContext from "../../../../../context/TokenStatusContext";
import BalanceStatusContext from "../../../../../context/BalanceStatusContext";
import GameStatusContext from "../../../../../context/GameStatusContext";
import socketEventsCode from "../../../../../assets/data/SocketEventCode";
import NumAreaMask from "./NumAreaMask";
import { RaceTrackCell } from "../../../../../assets/data/CellData";

interface ILandscapeRaceTrackMaskProps {
  raceTrackCount: number;
  setRaceTrackActiveItems: (value: any) => void;
}

const LandscapeRaceTrackMask: React.FC<ILandscapeRaceTrackMaskProps> = ({
  raceTrackCount,
  setRaceTrackActiveItems,
}) => {
  const tokenContext = useContext(TokenStatusContext);
  const balanceContext = useContext(BalanceStatusContext);
  const gameContext = useContext(GameStatusContext);
  const maskUI = [
    {
      num: 0,
      transform: "translate(-16110.684 11553.182)",
      ui: (
        <path
          id="_0"
          data-name="0"
          d="M17.756-1.7l-5.58,12.467L4.807,20.925,0,25.757l28.955,42.8s6.065-6.392,6.344-6.392,12.029-13.11,12.029-13.11S58.077,31.414,58.137,30.7s4.322-10.152,4.322-10.152Z"
          transform="translate(-16125.465 11537.509)"
          fill="#fff"
          opacity="0.72"
        />
      ),
    },
    {
      num: 16,
      transform: "translate(-16592.684 11414.182)",
      ui: (
        <g
          id="_16"
          data-name="16"
          transform="translate(-16599.537 11400.892)"
          fill="#fff"
        >
          <path
            d="M-5.111,3.865,14.006.377,34.188,0l.31,53.291v1.654s-11.337.439-19.966,1.3A51.991,51.991,0,0,0,.855,59.227Z"
            stroke="none"
          />
          <path
            d="M 33.19340515136719 1.018760681152344 L 14.10556888580322 1.375507354736328 L -4.017494201660156 4.682048797607422 L 1.712423324584961 57.84575271606445 C 3.732017517089844 57.15895462036133 8.131992340087891 55.8816032409668 14.43171882629395 55.25146102905273 C 21.53814888000488 54.54062652587891 30.56980514526367 54.11286544799805 33.49708938598633 53.98557662963867 L 33.49708938598633 53.29325866699219 L 33.19340515136719 1.018760681152344 M 34.1875 3.814697265625e-06 L 34.49708938598633 53.2908935546875 L 34.49708938598633 54.94458389282227 C 34.49708938598633 54.94458389282227 23.15980911254883 55.3834114074707 14.53124904632568 56.24649047851562 C 5.902688980102539 57.10958099365234 0.85546875 59.22668075561523 0.85546875 59.22668075561523 L -5.111331939697266 3.8651123046875 L 14.00585842132568 0.3771934509277344 L 34.1875 3.814697265625e-06 Z"
            stroke="none"
            fill="#958963"
          />
        </g>
      ),
    },
    {
      num: 1,
      transform: "translate(-16521.684 11414.182)",
      ui: (
        <g
          id="_1"
          data-name="1"
          transform="translate(-16530.039 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 14,
      transform: "translate(-16453.684 11414.182)",
      ui: (
        <g
          id="_14"
          data-name="14"
          transform="translate(-16460.074 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 9,
      transform: "translate(-16385.684 11414.182)",
      ui: (
        <g
          id="_9"
          data-name="9"
          transform="translate(-16390.109 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 18,
      transform: "translate(-16315.684 11414.182)",
      ui: (
        <g
          id="_18"
          data-name="18"
          transform="translate(-16320.145 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 7,
      transform: "translate(-16245.684 11414.182)",
      ui: (
        <g
          id="_7"
          data-name="7"
          transform="translate(-16250.178 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 12,
      transform: "translate(-16175.684 11414.182)",
      ui: (
        <g
          id="_12"
          data-name="12"
          transform="translate(-16180.213 11401.276)"
          fill="#fff"
        >
          <path
            d="M0,0S12.1.12,19.614.736A145.716,145.716,0,0,1,34.649,2.887s1.147,41.042.638,55.7c-.356.644-5.354-1.147-5.354-1.147l-4.964-1.1-7.656-.729L0,54.872Z"
            stroke="none"
          />
          <path
            d="M 0.9999961853027344 1.013069152832031 L 0.9999961853027344 53.91323089599609 L 17.40867805480957 54.61057281494141 L 25.12632751464844 55.34576416015625 L 30.21198654174805 56.47694396972656 L 30.27101707458496 56.49809646606445 C 31.38037109375 56.89564514160156 33.25014114379883 57.48830795288086 34.31544494628906 57.67104721069336 C 34.71229553222656 43.71299743652344 33.82408142089844 9.396434783935547 33.67156219482422 3.714649200439453 C 31.56719970703125 3.313442230224609 25.5185432434082 2.222930908203125 19.53238677978516 1.732685089111328 C 13.39205169677734 1.229816436767578 4.06077766418457 1.057704925537109 0.9999961853027344 1.013069152832031 M -3.814697265625e-06 -3.814697265625e-06 C -3.814697265625e-06 -3.814697265625e-06 12.09530830383301 0.1202659606933594 19.6140079498291 0.7360267639160156 C 27.1327075958252 1.351776123046875 34.64941787719727 2.886714935302734 34.64941787719727 2.886714935302734 C 34.64941787719727 2.886714935302734 35.79687881469727 43.92871475219727 35.287109375 58.5869140625 C 34.9308967590332 59.23118591308594 29.93359756469727 57.439453125 29.93359756469727 57.439453125 L 24.96974754333496 56.33537292480469 L 17.31384658813477 55.60606384277344 L -3.814697265625e-06 54.8717155456543 L -3.814697265625e-06 -3.814697265625e-06 Z"
            stroke="none"
            fill="#958963"
          />
        </g>
      ),
    },
    {
      num: 36,
      transform: "translate(-16557.684 11591.182)",
      ui: (
        <g
          id="_36"
          data-name="36"
          transform="translate(-16565.023 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 27,
      transform: "translate(-16489.684 11591.182)",
      ui: (
        <g
          id="_27"
          data-name="27"
          transform="translate(-16495.057 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 34,
      transform: "translate(-16421.684 11591.182)",
      ui: (
        <g
          id="_34"
          data-name="34"
          transform="translate(-16425.092 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 25,
      transform: "translate(-16351.684 11591.182)",
      ui: (
        <g
          id="_25"
          data-name="25"
          transform="translate(-16355.127 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 21,
      transform: "translate(-16281.684 11591.182)",
      ui: (
        <g
          id="_21"
          data-name="21"
          transform="translate(-16285.162 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 19,
      transform: "translate(-16211.684 11591.182)",
      ui: (
        <g
          id="_19"
          data-name="19"
          transform="translate(-16215.197 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 32,
      transform: "translate(-16143.684 11580.182)",
      ui: (
        <path
          id="_32"
          data-name="32"
          d="M19.809-1.391,10,5.7,0,10.355v55.2l9.475-2.379,12.4-4.782L35.246,51.5a40.159,40.159,0,0,0,6.217-3.981,95.038,95.038,0,0,0,7.158-6.344Z"
          transform="translate(-16145.393 11564.697)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 3,
      transform: "translate(-16110.684 11458.182)",
      ui: (
        <path
          id="_3"
          data-name="3"
          d="M31.582-3.331-.592,36.783,3.7,41.539l5.053,7.267,4.275,8.651L15.842,65.7,63.458,51.274,60.59,41.539,54.457,26.784,47.67,15.825,39.02,5.063Z"
          transform="translate(-16122.766 11436.417)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 30,
      transform: "translate(-16625.684 11585.182)",
      ui: (
        <path
          id="_30"
          data-name="30"
          d="M10.147-.135-1.177-3.381-3.15,2.584-4.8,11.034S-6.041,20.162-5.945,20.3c-.091-.132-1.483,10.533-.623,14.941a91.186,91.186,0,0,1,1,12.051l53.6-16.964.125-3.415,1.1-7.862,2.11-6.7Z"
          transform="translate(-16643.457 11610.144) rotate(-71)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 23,
      transform: "translate(-16674.684 11530.182)",
      ui: (
        <path
          id="_23"
          data-name="23"
          d="M12.471-2.859,9,6.748,5.864,16.268l-.728,4.469L4,33.541,4.55,48.3l53.742-5.245.721-10.345,1.96-9.868,1.892-6.461Z"
          transform="matrix(0.899, -0.438, 0.438, 0.899, -16702.814, 11533.395)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 5,
      transform: "translate(-16658.684 11448.182)",
      ui: (
        <path
          id="_5"
          data-name="5"
          d="M34.828,7.836,33.4,8.118l-7.989,7.22A52.585,52.585,0,0,0,13.729,29.282C8.953,37.766,1.564,50.2,1.564,50.2l49.594,23L57.52,62.442l8.744-9.931Z"
          transform="translate(-16684.717 11419.089)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 33,
      transform: "translate(-16556.684 11414.182)",
      ui: (
        <g
          id="_33"
          data-name="33"
          transform="translate(-16565.023 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 20,
      transform: "translate(-16486.684 11414.182)",
      ui: (
        <g
          id="_20"
          data-name="20"
          transform="translate(-16495.057 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 31,
      transform: "translate(-16418.684 11414.182)",
      ui: (
        <g
          id="_31"
          data-name="31"
          transform="translate(-16425.092 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 22,
      transform: "translate(-16350.684 11414.182)",
      ui: (
        <g
          id="_22"
          data-name="22"
          transform="translate(-16355.127 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 29,
      transform: "translate(-16280.684 11414.182)",
      ui: (
        <g
          id="_29"
          data-name="29"
          transform="translate(-16285.162 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 28,
      transform: "translate(-16210.684 11414.182)",
      ui: (
        <g
          id="_28"
          data-name="28"
          transform="translate(-16215.195 11400.769)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="55.648" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="54.648" fill="none" />
        </g>
      ),
    },
    {
      num: 11,
      transform: "translate(-16592.684 11591.182)",
      ui: (
        <g
          id="_11"
          data-name="11"
          transform="translate(-16600.006 11575.284)"
          fill="#fff"
        >
          <path
            d="M1.191-.518S7.938,1.51,12.342,2.318a57.549,57.549,0,0,0,6.441.917H33.525c.805,0,1.146-.206,1.146,1.057l-.059,53.58c0,1.262-.281.18-1.086.18,0,0-11.968.571-19.888,0A62.6,62.6,0,0,1,1.191,56.106c-.805,0-1.508.484-1.508-.778L0,5.485C0,4.223.386-.518,1.191-.518Z"
            stroke="none"
          />
          <path
            d="M 1.588203430175781 0.6424179077148438 C 1.486923217773438 0.9842643737792969 1.349235534667969 1.592952728271484 1.216907501220703 2.642803192138672 C 1.076019287109375 3.760635375976562 0.9999961853027344 4.941474914550781 0.9999961853027344 5.485015869140625 L 0.9999771118164062 5.491363525390625 L 0.6847953796386719 55.14243316650391 C 0.8359336853027344 55.12286376953125 1.007259368896484 55.1058349609375 1.19140625 55.1058349609375 L 1.339946746826172 55.10601425170898 L 1.4815673828125 55.14885330200195 C 1.526008605957031 55.16230392456055 6.014097213745117 56.49962615966797 13.70865821838379 57.05469512939453 C 16.02082824707031 57.22148513793945 18.91584777832031 57.30605316162109 22.31329727172852 57.30605316162109 C 28.11233711242676 57.30605316162109 33.42436599731445 57.0557746887207 33.47734832763672 57.05324554443359 L 33.52502822875977 57.05210494995117 C 33.55451202392578 57.05210494995117 33.58359909057617 57.05278778076172 33.61227035522461 57.05410003662109 L 33.67057800292969 4.292034149169922 C 33.67057800292969 4.271697998046875 33.67047119140625 4.252265930175781 33.6702766418457 4.233684539794922 C 33.62421417236328 4.234718322753906 33.57583999633789 4.235385894775391 33.52502822875977 4.235385894775391 L 18.73021697998047 4.233985900878906 C 18.6443977355957 4.229434967041016 16.57752799987793 4.113185882568359 12.16114807128906 3.302036285400391 C 8.529006958007812 2.634918212890625 3.426294326782227 1.180221557617188 1.588203430175781 0.6424179077148438 M 1.19140625 -0.5177040100097656 C 1.19140625 -0.5177040100097656 7.93798828125 1.509635925292969 12.341796875 2.318485260009766 C 16.74559783935547 3.127323150634766 18.78317642211914 3.235385894775391 18.78317642211914 3.235385894775391 L 33.52502822875977 3.235385894775391 C 34.33003616333008 3.235382080078125 34.67057800292969 3.029773712158203 34.67057800292969 4.292034149169922 L 34.61136627197266 57.8724250793457 C 34.61136627197266 59.13468551635742 34.33003616333008 58.05210494995117 33.52502822875977 58.05210494995117 C 33.52502822875977 58.05210494995117 21.5575065612793 58.62348556518555 13.6367073059082 58.05210494995117 C 5.715898513793945 57.480712890625 1.19140625 56.1058349609375 1.19140625 56.1058349609375 C 0.386383056640625 56.1058349609375 -0.3164024353027344 56.58988571166992 -0.3164024353027344 55.32763290405273 L -3.814697265625e-06 5.485015869140625 C -3.814697265625e-06 4.222755432128906 0.3863868713378906 -0.5177040100097656 1.19140625 -0.5177040100097656 Z"
            stroke="none"
            fill="#958963"
          />
        </g>
      ),
    },
    {
      num: 13,
      transform: "translate(-16522.684 11591.182)",
      ui: (
        <g
          id="_13"
          data-name="13"
          transform="translate(-16530.041 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 6,
      transform: "translate(-16456.684 11591.182)",
      ui: (
        <g
          id="_6"
          data-name="6"
          transform="translate(-16460.074 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 17,
      transform: "translate(-16386.684 11591.182)",
      ui: (
        <g
          id="_17"
          data-name="17"
          transform="translate(-16390.109 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 2,
      transform: "translate(-16316.684 11591.182)",
      ui: (
        <g
          id="_2"
          data-name="2"
          transform="translate(-16320.145 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 4,
      transform: "translate(-16246.684 11591.182)",
      ui: (
        <g
          id="_4"
          data-name="4"
          transform="translate(-16250.18 11578.484)"
          fill="#fff"
          stroke="#958963"
          strokeWidth="1"
        >
          <rect width="34.983" height="54.853" stroke="none" />
          <rect x="0.5" y="0.5" width="33.983" height="53.853" fill="none" />
        </g>
      ),
    },
    {
      num: 15,
      transform: "translate(-16178.684 11590.182)",
      ui: (
        <g
          id="_15"
          data-name="15"
          transform="translate(-16180.213 11575.459)"
          fill="#fff"
        >
          <path
            d="M0,3.025s13.4.168,21.992-.588S34.717-.737,34.717-.737l.266,3.762v52.3l-2.49.194s4.359-1.144-5.154.824S0,57.878,0,57.878Z"
            stroke="none"
          />
          <path
            d="M 33.82268905639648 0.7970848083496094 C 31.91523551940918 1.602916717529297 28.04443740844727 2.908344268798828 22.07981491088867 3.433036804199219 C 16.06652641296387 3.962024688720703 7.71673583984375 4.041004180908203 3.274726867675781 4.041004180908203 C 2.342281341552734 4.041004180908203 1.564491271972656 4.037528991699219 0.9999961853027344 4.033817291259766 L 0.9999961853027344 56.89578247070312 C 1.749568939208984 56.90690231323242 2.894073486328125 56.91912460327148 4.302806854248047 56.91912460327148 C 10.02941513061523 56.91912460327148 20.61061477661133 56.71764373779297 27.13535690307617 55.36825561523438 C 32.81732559204102 54.19316482543945 33.23729705810547 54.19316482543945 33.43911743164062 54.19316482543945 C 33.64921951293945 54.19316482543945 33.83155059814453 54.24598693847656 33.98263549804688 54.33321380615234 L 33.98263549804688 3.060352325439453 L 33.82268905639648 0.7970848083496094 M 34.716796875 -0.7365760803222656 L 34.98263549804688 3.025096893310547 L 34.98263549804688 55.32954406738281 L 32.49214553833008 55.52367401123047 C 32.49214553833008 55.52367401123047 36.85154342651367 54.3800048828125 27.33788681030273 56.3475341796875 C 17.82422637939453 58.31506729125977 3.814697265625e-06 57.87770462036133 -3.814697265625e-06 57.87770462036133 L -3.814697265625e-06 3.025096893310547 C 0 3.025100708007812 13.3950309753418 3.193168640136719 21.99218559265137 2.436885833740234 C 30.58934593200684 1.680614471435547 34.716796875 -0.7365760803222656 34.716796875 -0.7365760803222656 Z"
            stroke="none"
            fill="#958963"
          />
        </g>
      ),
    },
    {
      num: 35,
      transform: "translate(-16139.684 11423.182)",
      ui: (
        <path
          id="_35"
          data-name="35"
          d="M0,.1V55.7L8.121,59.29l7.129,4.451,6.791,5.341L53.613,29.552,43.545,20.728l-3.529-3.333-11.3-6.6L27.6,10.14l-10.166-4.1L6.408,1.479Z"
          transform="translate(-16145.393 11403.951)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 26,
      transform: "translate(-16097.684 11506.182)",
      ui: (
        <path
          id="_26"
          data-name="26"
          d="M1.029,12.381c.617-.426,47.492-13.928,47.492-13.928l2.535,13.928,1.057,18.533s-.291,6.437-1.057,12.369-2.008,11.358-2.008,11.358L44.83,67.914l-44.9-21.9,1.1-6.674L2.089,27.465,1.029,14.548Z"
          transform="translate(-16107.576 11489.886)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 8,
      transform: "translate(-16654.684 11561.182)",
      ui: (
        <path
          id="_8"
          data-name="8"
          d="M8.217-5.665,5.593,5.063,2.907,15.744l-.769,13.85.274,10.838,54.333-5.7.059-6.912,1.347-9.566,2.357-7.492-.455-.119Z"
          transform="translate(-16678.836 11585.508) rotate(-49)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 10,
      transform: "translate(-16674.684 11487.182)",
      ui: (
        <path
          id="_10"
          data-name="10"
          d="M6.859-1.86l-3.717,8.2L-.914,20.781l-2.32,14.663-.309,18.292,54.67-5.287v-8.04l2.2-12.133,2.979-7.5Z"
          transform="translate(-16689.566 11471.563)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
    },
    {
      num: 24,
      transform: "translate(-16628.684 11422.182)",
      ui: (
        <path
          id="_24"
          data-name="24"
          d="M41.555,5.411,35.568,6.823,29.342,8.7l-9.955,4.669-8.764,4.349L-2.869,26.755,27.982,72.322l7.186-5.129s8.274-4.663,8.488-4.737,4.555-1.835,4.555-1.835S46.388,46.634,45,32.836,41.555,5.411,41.555,5.411Z"
          transform="translate(-16646.652 11399.347)"
          fill="#fff"
          stroke="#707070"
          strokeWidth="1"
        />
      ),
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
      className="absolute h-full max-w-full top-0 right-0"
      viewBox="0 0 646.245 233"
    >
      <g id="Mak" transform="translate(16701.207 -11400.769)">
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
          id="TIER"
          d="M-16583.543,11578.2s-49.836-4.461-54.68-57.738,50.219-63.6,56.211-63.856,51.238,0,51.238,0l69.846,121.595Z"
          fill="#fff"
          opacity={0}
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[0].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[0].tokenButtons[0].value)
          }
        />
        <path
          id="ORPH"
          d="M-16530.041,11456.417l69.49,121.918h105.152l.383-121.978Z"
          fill="#fff"
          opacity={0}
          onTouchStart={() =>
            handlePathEnter(RaceTrackCell[1].tokenButtons[0].value)
          }
          onTouchEnd={handlePathLeave}
          onClick={() =>
            handlePathSelect(RaceTrackCell[1].tokenButtons[0].value)
          }
        />
        <path
          id="VOISINS"
          d="M-16355.016,11456.357l-.03,121.776,154.608.151s-46.6-9.69-46.036-62.056,46.036-59.872,46.036-59.872Z"
          fill="#fff"
          opacity={0}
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
          d="M-16200.437,11578.285s-46.793-12.042-46.462-61.419,46.462-60.479,46.462-60.479h37.711s50.537,2.153,57.165,55.011-50.371,66.832-54.514,66.887S-16200.437,11578.285-16200.437,11578.285Z"
          fill="#fff"
          opacity={0}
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

export default LandscapeRaceTrackMask;
