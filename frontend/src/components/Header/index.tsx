import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { Link } from "react-router-dom";
import Chat from "./Chat";
import SignIn from "../Modal/SingIn";
import Settings from "../Modal/Settings";
import BetLimitModal from "../Modal/BetLimitModal";
import TimeCounter from "./Counter";
import socketEventsCode from "../../assets/data/SocketEventCode";
import SoundModal from "../Modal/SoundModal";

const Header: React.FC<any> = ({ lastMessage, sendMessage }) => {
  const authContext = useContext(AuthContext);
  const [isBetLimitModalOpen, setIsbetLimitModalOpen] =
    useState<boolean>(false);
  const [isBetLimitModalPined, setIsBetLimitModalPined] =
    useState<boolean>(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] =
    useState<boolean>(false);
  const [isSoundModalOpen, setIsSoundModalOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  useEffect(() => {
    if (authContext.userId === "") setIsSignInModalOpen(true);
  }, [authContext.userId]);

  useEffect(() => {
    if (document.fullscreenElement === null) setIsFullscreen(false);
    else setIsFullscreen(true);
  }, [document.fullscreenElement]);

  useEffect(() => {
    if (isFullscreen === true) {
      if (document.fullscreenElement === null) {
        document.body.requestFullscreen();
      }
    } else {
      if (document.fullscreenElement !== null) {
        document.exitFullscreen();
      }
    }
  }, [isFullscreen]);

  const handleSignInClose = () => {
    setIsSignInModalOpen(false);
  };
  const handleSignInOpen = () => {
    if (authContext.userId.length === 0) setIsSignInModalOpen(true);
  };
  const handleSettingsClose = () => {
    setIsSettingsModalOpen(false);
  };
  const handleFullScreen = () => {
    setIsFullscreen((prev) => !prev);
  };
  const handleSettingsModal = () => {
    setIsSettingsModalOpen((prev: boolean) => {
      if (prev) return false;
      else {
        if (isSoundModalOpen) setIsSoundModalOpen(false);
        return true;
      }
    });
  };
  const handleSoundModal = () => {
    setIsSoundModalOpen((prev: boolean) => {
      if (prev) return false;
      else {
        if (isSettingsModalOpen) setIsSettingsModalOpen(false);
        return true;
      }
    });
  };

  return (
    <>
      <div>
        <div className="flex gap-4 justify-between w-full py-4 px-12 items-center relative">
          <div
            className="flex gap-8 font-bold items-end z-20"
            onMouseEnter={() => setIsbetLimitModalOpen(true)}
            onMouseLeave={() => setIsbetLimitModalOpen(false)}
          >
            <h2 className="text-xl text-[#FFB400]">Roulette Simulator</h2>
            <p className="text-sm hidden min-[600px]:block text-[#FFDB68] ">
              0.25-1,000,000 chips
            </p>
            <button
              onClick={() => setIsBetLimitModalPined((prev) => !prev)}
              className="text-[#FFDB68] hover:text-white duration-300"
            >
              {isBetLimitModalPined ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 7.185 6.944"
                  className="h-4"
                  fill="currentColor"
                >
                  <path
                    id="Path_7175"
                    data-name="Path 7175"
                    d="M9.676,4.821l-.528-.511L7.555,2.772l-.528-.511a.29.29,0,0,0-.4,0,.267.267,0,0,0,0,.384l.33.319L5.659,4.22a2.185,2.185,0,0,0-1.682.6l-.266.257a.267.267,0,0,0,0,.384l1.128,1.09L2.654,8.663a.267.267,0,0,0,0,.384.287.287,0,0,0,.4,0L5.236,6.936l1.128,1.09a.287.287,0,0,0,.4,0l.266-.257a2.018,2.018,0,0,0,.622-1.626l1.3-1.256.33.319a.287.287,0,0,0,.4,0A.267.267,0,0,0,9.676,4.821Z"
                    transform="translate(-2.572 -2.183)"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4"
                  fill="currentColor"
                  viewBox="0 0 384 512"
                >
                  <path d="M32 32C32 14.3 46.3 0 64 0H320c17.7 0 32 14.3 32 32s-14.3 32-32 32H290.5l11.4 148.2c36.7 19.9 65.7 53.2 79.5 94.7l1 3c3.3 9.8 1.6 20.5-4.4 28.8s-15.7 13.3-26 13.3H32c-10.3 0-19.9-4.9-26-13.3s-7.7-19.1-4.4-28.8l1-3c13.8-41.5 42.8-74.8 79.5-94.7L93.5 64H64C46.3 64 32 49.7 32 32zM160 384h64v96c0 17.7-14.3 32-32 32s-32-14.3-32-32V384z" />
                </svg>
              )}
            </button>
          </div>
          <div className="flex gap-2 h-fit items-center">
            <Link
              to="/admin"
              className="px-6 flex items-center h-[40px] rounded-full bg-[#000000A0] hover:bg-[#B18F12] hover:text-black hover:border-white text-[#FFD162] text-sm my-auto border-[#FFD962] border transition-colors duration-300 font-bold"
            >
              MORE GAMES
            </Link>
            <button onClick={handleSoundModal}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className={`group text-[#E7C167] hover:text-[black] ${
                  isSoundModalOpen ? "text-black" : ""
                } transition-colors duration-300`}
              >
                <g
                  id="Group_16186"
                  data-name="Group 16186"
                  transform="translate(-1406 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1406 26)"
                    fill="transparent"
                    strokeWidth="1"
                  >
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className={`fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12] ${
                        isSoundModalOpen ? "fill-[#B18F12]" : ""
                      } transition-colors duration-300`}
                    />
                  </g>
                  <g
                    id="Group_15221"
                    data-name="Group 15221"
                    transform="translate(1417.5 40)"
                    fill="currentColor"
                  >
                    <path
                      id="Sound"
                      d="M1.548,7.749V6.34A1.915,1.915,0,0,1,3.161,4.227H3.3a3.5,3.5,0,0,0,1.5-.339L7.805.509A1.412,1.412,0,0,1,8.855,0h0A1.206,1.206,0,0,1,9.872,1.331V12.757a1.206,1.206,0,0,1-1.016,1.331h0a1.412,1.412,0,0,1-1.05-.509L4.8,10.2a3.5,3.5,0,0,0-1.5-.339h-.14A1.915,1.915,0,0,1,1.548,7.749Z"
                      transform="translate(-0.41)"
                    />
                    <path
                      id="Signal"
                      d="M1.248,2.814a5.8,5.8,0,0,1,7.267,0,.768.768,0,0,0,.96-1.2,7.34,7.34,0,0,0-9.187,0,.768.768,0,0,0,.96,1.2ZM7.757,4.991a.767.767,0,0,0-.119-1.078,4.359,4.359,0,0,0-5.513,0,.767.767,0,0,0,.96,1.2,2.859,2.859,0,0,1,3.593,0,.767.767,0,0,0,1.08-.119ZM4.881,6.508A1.147,1.147,0,1,0,6.029,7.655,1.147,1.147,0,0,0,4.881,6.508Z"
                      transform="translate(15.937 2.163) rotate(90)"
                    />
                  </g>
                </g>
              </svg>
            </button>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#E7C167] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16185"
                  data-name="Group 16185"
                  transform="translate(-1460 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1460 26)"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <g
                    id="Video-Camera-1"
                    transform="translate(1471.5 39.5)"
                    fill="currentColor"
                  >
                    <path
                      id="Path_897"
                      data-name="Path 897"
                      d="M18.433,7.32a.842.842,0,0,0-.866.043L15.09,9.02A2.527,2.527,0,0,0,12.674,7.2h-.708L10.738,4.735a.844.844,0,0,0-.756-.468H4.156a.844.844,0,1,0,0,1.688h5.3l.621,1.25H4.532A2.535,2.535,0,0,0,2,9.737v5.051a2.534,2.534,0,0,0,2.532,2.531h8.143A2.527,2.527,0,0,0,15.091,15.5l2.475,1.656a.844.844,0,0,0,1.313-.7V8.065A.843.843,0,0,0,18.433,7.32Z"
                      transform="translate(-2 -4.267)"
                    />
                    <path
                      id="Path_898"
                      data-name="Path 898"
                      d="M8.511,12.571a.844.844,0,1,0,0-1.688H5.844a.844.844,0,1,0,0,1.688Z"
                      transform="translate(-2.468 -5.299)"
                    />
                  </g>
                </g>
              </svg>
            </button>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#E7C167] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16184"
                  data-name="Group 16184"
                  transform="translate(-1514 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1514 26)"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <g id="i" transform="translate(1524.5 36.5)">
                    <g
                      id="Group_15580"
                      data-name="Group 15580"
                      transform="translate(2.25 3.25)"
                      fill="currentColor"
                    >
                      <path
                        id="Path_5598"
                        data-name="Path 5598"
                        d="M6.589,11.655h5.868a2.2,2.2,0,0,0,2.2-2.2v-4a2.2,2.2,0,0,0-2.2-2.2H4.451a2.2,2.2,0,0,0-2.2,2.2v8.005a.608.608,0,0,0,.328.536.646.646,0,0,0,.272.064.591.591,0,0,0,.36-.12l2.778-2.081A1,1,0,0,1,6.589,11.655Z"
                        transform="translate(-2.25 -3.25)"
                      />
                      <path
                        id="Path_5599"
                        data-name="Path 5599"
                        d="M16.71,7.28v2.978a3.41,3.41,0,0,1-3.4,3.4H7.5L6.52,14.4a2.2,2.2,0,0,0,1.985,1.265h5.868a1,1,0,0,1,.6.2l2.778,2.081a.591.591,0,0,0,.36.12.608.608,0,0,0,.6-.6V9.457a2.187,2.187,0,0,0-2-2.177Z"
                        transform="translate(-3.102 -4.054)"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </button>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#E7C167] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16179"
                  data-name="Group 16179"
                  transform="translate(-1611 -25)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1611 25)"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <g id="n" transform="translate(1621.5 35.02)">
                    <g
                      id="Group_15659"
                      data-name="Group 15659"
                      transform="translate(2 1.98)"
                      fill="currentColor"
                    >
                      <path
                        id="Path_5840"
                        data-name="Path 5840"
                        d="M10.8,1.98A8.856,8.856,0,0,0,4.639,4.5V3.739a.88.88,0,1,0-1.759,0V7.258a.882.882,0,0,0,.88.88H6.4a.88.88,0,0,0,0-1.759H5.308a7.034,7.034,0,1,1-1.548,4.4.88.88,0,0,0-1.759,0,8.8,8.8,0,1,0,8.8-8.8Z"
                        transform="translate(-2 -1.98)"
                      />
                      <path
                        id="Path_5841"
                        data-name="Path 5841"
                        d="M11.88,6.98a.882.882,0,0,0-.88.88v3.519a.875.875,0,0,0,.4.73l2.639,1.759a.894.894,0,0,0,.484.15A.884.884,0,0,0,15,12.4l-2.243-1.5V7.86a.882.882,0,0,0-.88-.88Z"
                        transform="translate(-3.083 -2.581)"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </button>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#E7C167] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16182"
                  data-name="Group 16182"
                  transform="translate(-1622 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1622 26)"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <path
                    id="Subtraction_70"
                    data-name="Subtraction 70"
                    d="M1868-9367a9.012,9.012,0,0,1-9-9,9.011,9.011,0,0,1,9-9,9.01,9.01,0,0,1,9,9A9.011,9.011,0,0,1,1868-9367Zm.094-6.1a1.045,1.045,0,0,0-1.079,1.1,1.065,1.065,0,0,0,1.079,1.121,1.076,1.076,0,0,0,1.076-1.121A1.055,1.055,0,0,0,1868.1-9373.1Zm-.141-5.937c.752,0,1.149.34,1.149.982a2.031,2.031,0,0,1-.767,1.46,2.968,2.968,0,0,0-1.039,2.292h1.623a2.475,2.475,0,0,1,1-1.807,3,3,0,0,0,1.176-2.3c0-1.509-1.1-2.409-2.942-2.409a2.883,2.883,0,0,0-3.107,3.081l1.665.014C1866.75-9378.594,1867.169-9379.037,1867.954-9379.037Z"
                    transform="translate(-225.5 9422.5)"
                    fill="currentColor"
                  />
                </g>
              </svg>
            </button>
            <button onClick={handleSettingsModal}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className={`group text-[#E7C167] hover:text-[black] ${
                  isSettingsModalOpen ? "text-black" : ""
                } transition-colors duration-300`}
              >
                <g
                  id="Group_16180"
                  data-name="Group 16180"
                  transform="translate(-1676 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1676 26)"
                    strokeWidth="1"
                    fill="transparent"
                    stroke="currentColor"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className={`fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12] ${
                        isSettingsModalOpen ? "fill-[#B18F12]" : ""
                      } transition-colors duration-300`}
                    />
                  </g>
                  <g
                    id="Group_16144"
                    data-name="Group 16144"
                    transform="translate(1842.5 -9277.5)"
                    fill="currentColor"
                  >
                    <g
                      id="_015-internet"
                      data-name="015-internet"
                      transform="translate(-155.468 9314.311)"
                    >
                      <path
                        id="Path_1083"
                        data-name="Path 1083"
                        d="M18.947,8l-.756-.188A1.762,1.762,0,0,1,17.026,5l.4-.668a.568.568,0,0,0-.085-.694L15.737,2.035a.568.568,0,0,0-.694-.085l-.668.4a1.762,1.762,0,0,1-2.812-1.165L11.375.431A.568.568,0,0,0,10.824,0H8.554A.568.568,0,0,0,8,.431l-.188.756A1.762,1.762,0,0,1,5,2.352l-.668-.4a.568.568,0,0,0-.694.085L2.035,3.641a.568.568,0,0,0-.085.694l.4.668A1.762,1.762,0,0,1,1.187,7.814L.431,8A.568.568,0,0,0,0,8.554v2.271a.568.568,0,0,0,.431.551l.756.188a1.762,1.762,0,0,1,1.165,2.812l-.4.668a.568.568,0,0,0,.085.694l1.606,1.606a.568.568,0,0,0,.694.085l.668-.4a1.762,1.762,0,0,1,2.812,1.165L8,18.947a.568.568,0,0,0,.551.431h2.271a.568.568,0,0,0,.551-.431l.188-.756a1.762,1.762,0,0,1,2.812-1.165l.668.4a.568.568,0,0,0,.694-.085l1.606-1.606a.568.568,0,0,0,.085-.694l-.4-.668a1.762,1.762,0,0,1,1.165-2.812l.756-.188a.568.568,0,0,0,.431-.551V8.554A.568.568,0,0,0,18.947,8ZM9.677,14.8A5.109,5.109,0,1,1,14.81,9.689,5.129,5.129,0,0,1,9.677,14.8Z"
                        transform="translate(0 0)"
                      />
                    </g>
                    <circle
                      id="Ellipse_497"
                      data-name="Ellipse 497"
                      cx="3.25"
                      cy="3.25"
                      r="3.25"
                      transform="translate(-149.029 9320.75)"
                    />
                  </g>
                </g>
              </svg>
            </button>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#ffd962] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16181"
                  data-name="Group 16181"
                  transform="translate(-1730 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1730 26)"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <g id="k" transform="translate(1739.906 33.776)">
                    <path
                      id="Path_6917"
                      data-name="Path 6917"
                      d="M19.035,14.355,13.253,4.894a2.845,2.845,0,0,0-4.858,0L2.612,14.355a2.846,2.846,0,0,0,2.429,4.33H16.6a2.846,2.846,0,0,0,2.429-4.33ZM10.164,9.224a.66.66,0,0,1,1.32,0v3.52a.66.66,0,0,1-1.32,0Zm.678,6.821a.665.665,0,0,1-.66-.66.657.657,0,0,1,.651-.66h.009a.66.66,0,0,1,0,1.32Z"
                      transform="translate(0.5 0.5)"
                      fill="currentColor"
                    />
                  </g>
                </g>
              </svg>
            </button>
            <button onClick={handleFullScreen}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 42 42"
                className="group text-[#ffd962] hover:text-[black] transition-colors duration-300"
              >
                <g
                  id="Group_16179"
                  data-name="Group 16179"
                  transform="translate(-1784 -26)"
                >
                  <g
                    id="Ellipse_259"
                    data-name="Ellipse 259"
                    transform="translate(1784 26)"
                    stroke="currentColor"
                    fill="transparent"
                    strokeWidth="1"
                  >
                    {/* <circle cx="21" cy="21" r="21" stroke="none" /> */}
                    <circle
                      cx="21"
                      cy="21"
                      r="19.5"
                      className="fill-[#000000A0] group-hover:fill-[#B18F12] stroke-[#E7C167] group-hover:stroke-[#B18F12]  transition-colors duration-300"
                    />
                  </g>
                  <path
                    id="full-screen"
                    d="M5,3A2.015,2.015,0,0,0,3,5V9H5V5H9V3ZM15,3V5h4V9h2V5a2.015,2.015,0,0,0-2-2ZM3,15v4a2.015,2.015,0,0,0,2,2H9V19H5V15Zm16,0v4H15v2h4a2.015,2.015,0,0,0,2-2V15Z"
                    transform="translate(1792.75 34.807)"
                    fill="currentColor"
                  />
                </g>
              </svg>
            </button>
            {/* <button
              type="button"
              className="px-6 flex items-center h-[40px] rounded-full bg-[#000000A0] hover:bg-[#B18F12] hover:border-white hover:text-white text-[#FFD962] border-[#FFD962] border transition-colors duration-300"
              onClick={handleSignInOpen}
            >
              {authContext.userId === "" ? "Login" : authContext.userId}
            </button> */}
          </div>
          <BetLimitModal
            isShowModal={isBetLimitModalOpen}
            setIsShowModal={setIsbetLimitModalOpen}
            isModalPined={isBetLimitModalPined}
          />
          {isSignInModalOpen && <SignIn handleClose={handleSignInClose} />}
          <Settings
            isShowModal={isSettingsModalOpen}
            handleClose={handleSettingsClose}
          />
          <SoundModal
            isShowModal={isSoundModalOpen}
            handleSettingsModal={handleSettingsModal}
          />
        </div>
      </div>
      <div className="flex justify-between">
        <Chat lastMessage={lastMessage} sendMessage={sendMessage} />
        <TimeCounter lastMessage={lastMessage} />
      </div>
    </>
  );
};

export default Header;
