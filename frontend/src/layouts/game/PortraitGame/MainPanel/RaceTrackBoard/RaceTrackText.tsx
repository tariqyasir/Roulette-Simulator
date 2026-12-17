import React, { useContext } from 'react'
import clsx from 'classnames';
import GameStatusContext from '../../../../../context/GameStatusContext';
import WinNumberStatusContext from '../../../../../context/WinNumberStatusContext';
import socketEventsCode from '../../../../../assets/data/SocketEventCode';

const RaceTrackText: React.FC = () => {
  const textTransform = [
    { "number": 1, "transform": "translate(170.848 307.613)" },
    { "number": 9, "transform": "translate(169.848 447.457)" },
    { "number": 16, "transform": "translate(170.848 240.924)" },
    { "number": 33, "transform": "translate(169.848 273.449)" },
    { "number": 20, "transform": "translate(171.848 343.416)" },
    { "number": 14, "transform": "translate(171.407 378.398)" },
    { "number": 31, "transform": "translate(170.848 413.838)" },
    { "number": 22, "transform": "translate(170.848 483.346)" },
    { "number": 18, "transform": "translate(170.848 518.785)" },
    { "number": 29, "transform": "translate(170.848 553.311)" },
    { "number": 28, "transform": "translate(170.848 623.275)" },
    { "number": 12, "transform": "translate(170.348 658.217)" },
    { "number": 11, "transform": "translate(-6.219 238.381)" },
    { "number": 36, "transform": "translate(-6.219 273.449)" },
    { "number": 13, "transform": "translate(-7.219 308.889)" },
    { "number": 27, "transform": "translate(-6.219 343.414)" },
    { "number": 6, "transform": "translate(-7.219 378.77)" },
    { "number": 34, "transform": "translate(-6.219 413.381)" },
    { "number": 17, "transform": "translate(-7.219 448.82)" },
    { "number": 25, "transform": "translate(-6.219 483.346)" },
    { "number": 2, "transform": "translate(-7.219 518.701)" },
    { "number": 21, "transform": "translate(-6.719 553.268)" },
    { "number": 4, "transform": "translate(-7.219 588.666)" },
    { "number": 19, "transform": "translate(-6.219 623.732)" },
    { "number": 15, "transform": "translate(-7.219 658.717)" },
    { "number": 24, "transform": "translate(162.46 202.41)" },
    { "number": 5, "transform": "translate(137.583 172.795)" },
    { "number": 10, "transform": "translate(98.422 155.543)" },
    { "number": 23, "transform": "translate(54.011 156.877)" },
    { "number": 8, "transform": "translate(22.221 177.543)" },
    { "number": 30, "transform": "translate(0.781 206.084)" },
    { "number": 35, "transform": "translate(162.407 697.826)" },
    { "number": 3, "transform": "translate(127.409 730.127)" },
    { "number": 26, "transform": "translate(77.872 739.627)" },
    { "number": 32, "transform": "translate(3.781 695.719)" },
    { "number": 0, "transform": "translate(29.81 727.291)" },
    { "number": 7, "transform": "translate(169.848 587.387)" }
  ]
  const gameStatusContext = useContext(GameStatusContext);
  const winNumberStatus = useContext(WinNumberStatusContext);
  return (
    <g>
      <g id="Text" transform="translate(45.364 -114.711)">
        <text id="_1-2" data-name="1" transform="translate(170.848 307.613)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">1</tspan></text>
        <text id="_9-2" data-name="9" transform="translate(169.848 447.457)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">9</tspan></text>
        <text id="_16-2" data-name="16" transform="translate(170.848 240.924)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">16</tspan></text>
        <text id="_33-2" data-name="33" transform="translate(169.848 273.449)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">33</tspan></text>
        <text id="_20-2" data-name="20" transform="translate(171.848 343.416)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">20</tspan></text>
        <text id="_14-2" data-name="14" transform="translate(171.407 378.398)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">14</tspan></text>
        <text id="_31-2" data-name="31" transform="translate(170.848 413.838)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">31</tspan></text>
        <text id="_22-2" data-name="22" transform="translate(170.848 483.346)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">22</tspan></text>
        <text id="_18-2" data-name="18" transform="translate(170.848 518.785)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">18</tspan></text>
        <text id="_29-2" data-name="29" transform="translate(170.848 553.311)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">29</tspan></text>
        <text id="_28-2" data-name="28" transform="translate(170.848 623.275)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">28</tspan></text>
        <text id="_12-2" data-name="12" transform="translate(170.348 658.217)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">12</tspan></text>
        <text id="_11-2" data-name="11" transform="translate(-6.219 238.381)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">11</tspan></text>
        <text id="_36-2" data-name="36" transform="translate(-6.219 273.449)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">36</tspan></text>
        <text id="_13-2" data-name="13" transform="translate(-7.219 308.889)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">13</tspan></text>
        <text id="_27-2" data-name="27" transform="translate(-6.219 343.414)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">27</tspan></text>
        <text id="_6-2" data-name="6" transform="translate(-7.219 378.77)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">6</tspan></text>
        <text id="_34-2" data-name="34" transform="translate(-6.219 413.381)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">34</tspan></text>
        <text id="_17-2" data-name="17" transform="translate(-7.219 448.82)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">17</tspan></text>
        <text id="_25-2" data-name="25" transform="translate(-6.219 483.346)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">25</tspan></text>
        <text id="_2-2" data-name="2" transform="translate(-7.219 518.701)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">2</tspan></text>
        <text id="_21-2" data-name="21" transform="translate(-6.719 553.268)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">21</tspan></text>
        <text id="_4-2" data-name="4" transform="translate(-7.219 588.666)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">4</tspan></text>
        <text id="_19-2" data-name="19" transform="translate(-6.219 623.732)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">19</tspan></text>
        <text id="_15-2" data-name="15" transform="translate(-7.219 658.717)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">15</tspan></text>
        <text id="_24-2" data-name="24" transform="translate(162.46 202.41)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">24</tspan></text>
        <text id="_5-2" data-name="5" transform="translate(137.583 172.795)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">5</tspan></text>
        <text id="_10-2" data-name="10" transform="translate(98.422 155.543)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">10</tspan></text>
        <text id="_23-2" data-name="23" transform="translate(54.011 156.877)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">23</tspan></text>
        <text id="_8-2" data-name="8" transform="translate(22.221 177.543)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">8</tspan></text>
        <text id="_30-2" data-name="30" transform="translate(0.781 206.084)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">30</tspan></text>
        <text id="_35-2" data-name="35" transform="translate(162.407 697.826)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">35</tspan></text>
        <text id="_3-2" data-name="3" transform="translate(127.409 730.127)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">3</tspan></text>
        <text id="_26-2" data-name="26" transform="translate(77.872 739.627)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">26</tspan></text>
        <text id="_32-2" data-name="32" transform="translate(3.781 695.719)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-9.703" y="0">32</tspan></text>
        <text id="_0-2" data-name="0" transform="translate(29.81 727.291)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">0</tspan></text>
        <text id="_7-2" data-name="7" transform="translate(169.848 587.387)" fill="#fff" fontSize="18" fontFamily="SegoeUI, Segoe UI"><tspan x="-4.852" y="0">7</tspan></text>
        {
          textTransform.map((transformData: any) => (
              <g
                key={transformData.winNumber}
                transform={transformData.transform}
                className={clsx(
                  "transition-opacity duration-300",
                  gameStatusContext.gameStatus ===
                    socketEventsCode.SOCKET_GAME_WINNUMBER_RECEIVED &&
                    winNumberStatus.winNumberStatus.rouletteGame === transformData.number
                    ? "opacity-100"
                    : "opacity-0"
                )}
              >
                <g id="collect-svgrepo-com" transform="translate(-50 -100.601)">
                  <path
                    id="Path_34202"
                    data-name="Path 34202"
                    d="M531.157,493.538v1.344a1.887,1.887,0,0,1-.7,1.426q-8.072,6.993-16.145,13.984a2.4,2.4,0,0,1-1.63.6v-1.344a2.4,2.4,0,0,0,1.63-.6q8.071-6.993,16.145-13.984A1.887,1.887,0,0,0,531.157,493.538Z"
                    transform="translate(-463.926 -400.929)"
                    fill="#f7d987"
                  />
                  <path
                    id="Path_34203"
                    data-name="Path 34203"
                    d="M30.239,494.711v-1.344a2.046,2.046,0,0,0,.731,1.536q7.974,6.915,15.955,13.823a2.8,2.8,0,0,0,1.837.652v1.344a2.8,2.8,0,0,1-1.837-.653q-7.977-6.912-15.955-13.823A2.045,2.045,0,0,1,30.239,494.711Z"
                    transform="translate(-0.003 -400.765)"
                    fill="#f7d987"
                  />
                  <path
                    id="Path_34204"
                    data-name="Path 34204"
                    d="M48.687,76.6a2.639,2.639,0,0,1,1.726.618q8.06,6.979,16.119,13.96a1.811,1.811,0,0,1,0,2.856q-8.071,6.993-16.144,13.984a2.4,2.4,0,0,1-1.63.6,2.8,2.8,0,0,1-1.837-.652q-7.977-6.912-15.955-13.823a1.947,1.947,0,0,1-.457-2.505,2.7,2.7,0,0,1,.555-.647Q39.02,84.1,46.971,77.214A2.624,2.624,0,0,1,48.687,76.6Z"
                    transform="translate(0 0)"
                    fill="#f5f18a"
                  />
                  <path
                    id="Path_34205"
                    data-name="Path 34205"
                    d="M582.777,407.333c-1.179-.146-2.357-.294-3.537-.436v-.645c1.18.142,2.358.29,3.537.436l1.125.139v.645Z"
                    transform="translate(-527.925 -316.994)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34206"
                    data-name="Path 34206"
                    d="M518.955,307.266v.645l-1.125-.139c-1.179-.146-2.357-.294-3.537-.436a.6.6,0,0,1-.494-.321c-.395-.7-.8-1.392-1.2-2.088l-.9-1.566v-.645l.9,1.566c.4.7.8,1.39,1.2,2.088a.6.6,0,0,0,.494.321c1.18.141,2.358.29,3.537.436l1.125.139"
                    transform="translate(-462.978 -217.433)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34207"
                    data-name="Path 34207"
                    d="M322.884,399.788c0-.214,0-.431,0-.645.39-.052.755-.1,1.12-.147q1.784-.228,3.568-.455a.592.592,0,0,0,.482-.313l0-.007v.645l0,.007a.592.592,0,0,1-.482.313q-1.785.226-3.568.455C323.639,399.687,323.274,399.736,322.884,399.788Z"
                    transform="translate(-281.412 -309.271)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34208"
                    data-name="Path 34208"
                    d="M457.739,302.719v.645c-.036.061-.065.107-.091.154q-1,1.759-1.989,3.52a.687.687,0,0,1-.075.109V306.5a.692.692,0,0,0,.075-.109q.988-1.762,1.989-3.52c.027-.047.055-.093.091-.154"
                    transform="translate(-409.017 -217.436)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34209"
                    data-name="Path 34209"
                    d="M327.975,401.241v.645a.543.543,0,0,1-.124.109v-.645a.55.55,0,0,0,.124-.109m-.124.109V402a.585.585,0,0,1-.112.055v-.645a.586.586,0,0,0,.112-.055m-.113.055v.645a.764.764,0,0,1-.16.039v-.645a.764.764,0,0,0,.16-.039m-.161.039v.645h-.01q-1.785.226-3.568.455c-.365.047-.73.1-1.12.148v-.645c.39-.052.755-.1,1.12-.147q1.784-.228,3.568-.455h.01"
                    transform="translate(-281.408 -312.176)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34210"
                    data-name="Path 34210"
                    d="M608.235,425.141V424.5a.526.526,0,0,1,.222-.416q1.609-1.354,3.209-2.719c.042-.036.1-.061.118-.13v.645c-.017.068-.076.094-.118.13q-1.6,1.361-3.209,2.719A.525.525,0,0,0,608.235,425.141Z"
                    transform="translate(-555.807 -331.399)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34211"
                    data-name="Path 34211"
                    d="M699.919,421.23v.645a.136.136,0,0,1-.029.057v-.645a.139.139,0,0,0,.029-.057"
                    transform="translate(-643.943 -331.397)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34212"
                    data-name="Path 34212"
                    d="M611.756,422.714v.645a.686.686,0,0,1-.089.073q-1.6,1.361-3.209,2.719a.849.849,0,0,0-.1.1V425.6a.844.844,0,0,1,.1-.1q1.609-1.354,3.209-2.719a.692.692,0,0,0,.089-.073m-3.4,2.89v.645a.472.472,0,0,0-.12.286v-.645a.472.472,0,0,1,.12-.286m-.12.286v.645c0,.01,0,.02,0,.031v-.645c0-.01,0-.02,0-.031"
                    transform="translate(-555.808 -332.824)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34213"
                    data-name="Path 34213"
                    d="M326.474,425.494v.645a.511.511,0,0,0-.216-.4q-1.623-1.353-3.235-2.717l-.141-.121v-.645l.141.121q1.616,1.359,3.235,2.717A.511.511,0,0,1,326.474,425.494Z"
                    transform="translate(-281.41 -332.38)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34214"
                    data-name="Path 34214"
                    d="M326.474,425.494v.645a.511.511,0,0,0-.216-.4q-1.623-1.353-3.235-2.717l-.141-.121v-.645l.141.121q1.616,1.359,3.235,2.717a.511.511,0,0,1,.216.4"
                    transform="translate(-281.41 -332.38)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34215"
                    data-name="Path 34215"
                    d="M634.606,420.324v-.645a.222.222,0,0,1,.1-.176q1.858-1.572,3.711-3.148a1.251,1.251,0,0,0,.292-.324v.645a1.249,1.249,0,0,1-.292.324q-1.856,1.573-3.711,3.148A.222.222,0,0,0,634.606,420.324Z"
                    transform="translate(-581.165 -326.398)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34216"
                    data-name="Path 34216"
                    d="M739.062,416.028v.645a.853.853,0,0,1-.093.132v-.645a.867.867,0,0,0,.093-.132"
                    transform="translate(-681.521 -326.395)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34217"
                    data-name="Path 34217"
                    d="M638.612,419.465v.645a1.706,1.706,0,0,1-.2.192q-1.856,1.573-3.711,3.148a.419.419,0,0,0-.047.046v-.645a.426.426,0,0,1,.047-.046q1.859-1.572,3.711-3.148a1.7,1.7,0,0,0,.2-.192m-3.957,3.386v.645a.192.192,0,0,0-.049.117v-.645a.193.193,0,0,1,.049-.117m-.049.117v.645s0,.009,0,.013v-.645s0-.009,0-.013"
                    transform="translate(-581.164 -329.7)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34218"
                    data-name="Path 34218"
                    d="M286.734,421.182v.645c0-.068-.044-.108-.1-.153l-3.693-3.1a1.473,1.473,0,0,1-.336-.346v-.645a1.474,1.474,0,0,0,.336.346l3.693,3.1C286.69,421.074,286.734,421.114,286.734,421.182Z"
                    transform="translate(-242.68 -327.89)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34219"
                    data-name="Path 34219"
                    d="M286.734,421.182v.645c0-.068-.044-.108-.1-.153l-3.693-3.1a1.473,1.473,0,0,1-.336-.346v-.645a1.474,1.474,0,0,0,.336.346l3.693,3.1c.054.045.1.085.1.153"
                    transform="translate(-242.68 -327.89)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34220"
                    data-name="Path 34220"
                    d="M404.642,565.017v.645l-1.823-.824c-.771-.349-1.544-.692-2.309-1.048a.8.8,0,0,0-.34-.082.835.835,0,0,0-.355.087c-1.315.61-2.635,1.212-3.953,1.817l-.181.08v-.645l.181-.081c1.318-.6,2.638-1.207,3.953-1.817a.835.835,0,0,1,.355-.086.8.8,0,0,1,.34.082c.765.356,1.538.7,2.308,1.047l1.824.825Z"
                    transform="translate(-351.414 -467.784)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34221"
                    data-name="Path 34221"
                    d="M510.317,565.016v.645l-1.823-.824c-.771-.349-1.544-.692-2.309-1.048a.8.8,0,0,0-.34-.082.7.7,0,0,0-.095.006v-.645a.727.727,0,0,1,.095-.006.8.8,0,0,1,.34.082c.765.356,1.538.7,2.308,1.047l1.824.825m-4.567-1.947v.645a.844.844,0,0,0-.175.045v-.645a.854.854,0,0,1,.175-.045"
                    transform="translate(-457.088 -467.784)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34222"
                    data-name="Path 34222"
                    d="M399.9,564.4v.645c-.028.01-.056.022-.085.035-1.315.61-2.635,1.212-3.953,1.817l-.181.08v-.645l.181-.081c1.318-.6,2.638-1.207,3.953-1.817q.042-.019.085-.036"
                    transform="translate(-351.415 -469.066)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34223"
                    data-name="Path 34223"
                    d="M330.136,302.719l.9,1.566c.4.7.8,1.39,1.2,2.088a.6.6,0,0,0,.494.321c1.18.141,2.358.29,3.537.436l1.125.139c-.017.068-.076.094-.118.13q-1.6,1.361-3.209,2.719a.514.514,0,0,0-.208.545c.266,1.283.519,2.568.778,3.852a.237.237,0,0,1,.008.154l-1.823-.825c-.771-.348-1.543-.692-2.309-1.047a.8.8,0,0,0-.34-.081.836.836,0,0,0-.355.086c-1.315.61-2.635,1.212-3.953,1.817l-.181.08c.154-.8.306-1.58.457-2.362.108-.557.214-1.114.327-1.671a.5.5,0,0,0-.2-.52q-1.623-1.353-3.235-2.717l-.141-.121c.39-.052.755-.1,1.12-.147l3.568-.455a.592.592,0,0,0,.482-.313q.989-1.762,1.989-3.52C330.071,302.826,330.1,302.78,330.136,302.719Z"
                    transform="translate(-281.414 -217.436)"
                    fill="#f5f18a"
                  />
                  <path
                    id="Path_34224"
                    data-name="Path 34224"
                    d="M299.739,272.028a.6.6,0,0,1,.489.32v.208a1.242,1.242,0,0,1-.292.324q-1.856,1.573-3.711,3.148a.215.215,0,0,0-.091.233q.425,2.079.843,4.159c.027.132.055.263.081.4a.4.4,0,0,1-.187.462.514.514,0,0,1-.274.08.711.711,0,0,1-.293-.071l-1.959-.888c-.922-.417-1.845-.833-2.765-1.254a.315.315,0,0,0-.133-.033.349.349,0,0,0-.147.038q-2.345,1.082-4.695,2.159a.728.728,0,0,1-.3.075.5.5,0,0,1-.277-.082.4.4,0,0,1-.184-.463c.037-.155.059-.313.089-.469q.4-2.06.808-4.12c.018-.09-.032-.136-.1-.189l-3.693-3.1a1.475,1.475,0,0,1-.336-.346v-.208a.616.616,0,0,1,.548-.339c1.53-.19,3.058-.391,4.586-.587.226-.029.452-.065.68-.086.1-.009.129-.069.164-.13l1.83-3.239c.171-.3.345-.6.512-.906a.5.5,0,0,1,.472-.292.513.513,0,0,1,.473.292q1.181,2.061,2.362,4.121a.265.265,0,0,0,.227.143q1.743.211,3.486.427C298.548,271.884,299.143,271.959,299.739,272.028Zm-1.193.858c.042-.036.1-.061.118-.13l-1.125-.139c-1.179-.146-2.357-.294-3.537-.436a.6.6,0,0,1-.494-.321c-.395-.7-.8-1.392-1.2-2.088l-.9-1.566c-.036.061-.065.107-.091.154q-1,1.759-1.989,3.52a.592.592,0,0,1-.482.313l-3.568.455c-.365.047-.73.1-1.12.148l.141.121q1.616,1.359,3.235,2.717a.5.5,0,0,1,.2.52c-.113.557-.219,1.114-.327,1.671q-.229,1.18-.457,2.361l.181-.08c1.318-.6,2.638-1.207,3.953-1.817a.834.834,0,0,1,.355-.087.8.8,0,0,1,.34.081c.765.356,1.538.7,2.308,1.047l1.824.825a.241.241,0,0,0-.008-.154c-.258-1.284-.511-2.569-.777-3.852a.514.514,0,0,1,.208-.545q1.609-1.355,3.209-2.719"
                    transform="translate(-242.687 -182.923)"
                    fill="#f5d752"
                  />
                  <path
                    id="Path_34225"
                    data-name="Path 34225"
                    d="M377.507,588.612v.645a.381.381,0,0,1-.2.343.513.513,0,0,1-.274.08.713.713,0,0,1-.293-.071l-1.959-.889c-.922-.417-1.845-.833-2.765-1.253a.316.316,0,0,0-.133-.033.348.348,0,0,0-.147.038q-2.345,1.082-4.695,2.159a.728.728,0,0,1-.3.075.505.505,0,0,1-.277-.082.387.387,0,0,1-.2-.34v-.645a.387.387,0,0,0,.2.34.505.505,0,0,0,.277.082.728.728,0,0,0,.3-.075q2.347-1.08,4.695-2.159a.346.346,0,0,1,.147-.038.316.316,0,0,1,.133.032c.92.421,1.843.836,2.765,1.254l1.959.888a.713.713,0,0,0,.293.071.514.514,0,0,0,.274-.079A.382.382,0,0,0,377.507,588.612Z"
                    transform="translate(-323.122 -490.6)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34226"
                    data-name="Path 34226"
                    d="M657,634.257v.645c0,.01,0,.019,0,.028v-.645c0-.009,0-.019,0-.028m0,.028v.645a.364.364,0,0,1-.086.22v-.645a.362.362,0,0,0,.086-.22"
                    transform="translate(-602.613 -536.245)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34227"
                    data-name="Path 34227"
                    d="M654.287,640.716v.645a.455.455,0,0,1-.1.09v-.645a.449.449,0,0,0,.1-.09"
                    transform="translate(-599.99 -542.456)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34228"
                    data-name="Path 34228"
                    d="M395.008,588.949v.645L395,589.6a.572.572,0,0,1-.1.049V589a.555.555,0,0,0,.108-.054M394.9,589v.645a.51.51,0,0,1-.105.026v-.645A.5.5,0,0,0,394.9,589m-.105.026v.645a.477.477,0,0,1-.07,0,.713.713,0,0,1-.293-.071l-1.959-.888c-.922-.417-1.845-.833-2.765-1.254a.318.318,0,0,0-.133-.032l-.036,0v-.645l.036,0a.315.315,0,0,1,.133.033c.92.421,1.843.836,2.765,1.253l1.959.888a.712.712,0,0,0,.293.071.534.534,0,0,0,.07,0m-5.256-2.238v.645a.342.342,0,0,0-.071.018v-.645a.335.335,0,0,1,.071-.019m-.071.018v.645l-.04.017q-2.345,1.082-4.695,2.159c-.025.011-.049.022-.074.031v-.645c.025-.009.049-.019.074-.031q2.347-1.08,4.695-2.159l.04-.017"
                    transform="translate(-340.816 -490.6)"
                    fill="#f5bc4e"
                  />
                  <path
                    id="Path_34229"
                    data-name="Path 34229"
                    d="M366.966,635.352V636a.729.729,0,0,1-.153.039v-.645a.729.729,0,0,0,.153-.039m-.153.039v.645a.563.563,0,0,1-.077.005.5.5,0,0,1-.277-.082.387.387,0,0,1-.2-.34v-.645a.387.387,0,0,0,.2.34.5.5,0,0,0,.277.082.563.563,0,0,0,.077-.005"
                    transform="translate(-323.121 -536.935)"
                    fill="#f5bc4e"
                  />
                </g>
              </g>
            )
          )
        }
      </g>
      <g id="CenterText" transform="translate(-55.136 -83.293)">
        <text id="ZERO-2" data-name="ZERO" transform="translate(156.011 609.242)" fill="#e6d183" fontSize="22" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.05em"><tspan x="0" y="0">ZERO</tspan></text>
        <text id="VOISINS-2" data-name="VOISINS" transform="translate(139.409 488.813)" fill="#e6d183" fontSize="22" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.05em"><tspan x="0" y="0">VOISINS</tspan></text>
        <text id="TIER-2" data-name="TIER" transform="translate(159.35 221)" fill="#e6d183" fontSize="22" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.05em"><tspan x="0" y="0">TIER</tspan></text>
        <text id="ORPH-2" data-name="ORPH" transform="translate(149.372 362.637)" fill="#e6d183" fontSize="22" fontFamily="SegoeUI, Segoe UI" letterSpacing="-0.05em"><tspan x="0" y="0">ORPH</tspan></text>
      </g>
    </g>
  )
}

export default RaceTrackText