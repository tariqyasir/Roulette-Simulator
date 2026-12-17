import React, { useState, useEffect, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import InitialWindowSizeContext from "../../context/InitialWindowSizeContext";
import clsx from "classnames";
import {
  useIntitialVisualViewPort,
  useVisualViewport,
} from "../../assets/utils/visualViewport";
import AuthContext from "../../context/AuthContext";

import GocLogo from "../../assets/img/Group 16387.png";
import { useWindowSize } from "@uidotdev/usehooks";
import { isMobile } from "react-device-detect";

// Demo login for play money; real accounts are future work.
const DEMO_PASSWORD = process.env.REACT_APP_DEMO_PASSWORD || "demo";

const LoginPage: React.FC = () => {
  const size = useWindowSize();
  const [deviceOrientation, setDeviceOrientation] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const visualViewport = useIntitialVisualViewPort();
  const viewPort = useVisualViewport();
  const initialSizeContext = useContext(InitialWindowSizeContext);
  const authContext = useContext(AuthContext);
  const [userId, setUserId] = useState<string>("");
  const [formEdited, setFormEdited] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [passwordShow, setPasswordShow] = useState<boolean>(false);
  const [redirectUrl, setRedirectUrl] = useState<string>("/");
  const [validateStatus, setValidateStauts] = useState({
    userId: "",
    password: "",
  });
  useEffect(() => {
    initialSizeContext.setInitialSize(viewPort.visualViewport);
  }, [viewPort.visualViewport, deviceOrientation]);
  useEffect(() => {
    if (isMobile === true) {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      if (portrait === true) setDeviceOrientation(true);
      else setDeviceOrientation(false);
    }
  }, [size]);
  useEffect(() => {
    if (formEdited) {
      validateForm();
    } else {
      setFormEdited(true);
    }
  }, [userId, password]);
  const validateForm = () => {
    const newValidateStatus = { userId: "", password: "" };
    if (formEdited) {
      if (userId !== "") newValidateStatus.userId = "Good.";
      else newValidateStatus.userId = "Required.";
      if (password !== "") newValidateStatus.password = "Good.";
      else newValidateStatus.password = "Required.";
    }
    if (
      newValidateStatus.userId === "Good." &&
      newValidateStatus.password === "Good."
    )
      setValidateStauts({ userId: "", password: "" });
    else setValidateStauts(newValidateStatus);
  };
  const handleSubmit = () => {
    if (userId !== "" && password === DEMO_PASSWORD) {
      authContext.setUserId(userId);
      navigate(redirectUrl, { replace: true });
    } else {
      if (userId !== "")
        setValidateStauts((prev: any) => ({
          userId: "Good.",
          password: "Password is invalid",
        }));
      else
        setValidateStauts((prev: any) => ({
          ...prev,
          password: "Password is invalid",
        }));
    }
  };
  useEffect(() => {
    const redirectURLQuery = searchParams.get("redirect");
    if (redirectURLQuery) setRedirectUrl(redirectURLQuery);
  }, []);
  const handleSignUp = () => {
    navigate("/login");
  };
  return (
    <div
      style={{
        height: `${initialSizeContext.initialSize.height}px`,
        maxHeight: `${initialSizeContext.initialSize.height}px`,
      }}
      className="signin-container w-screen overflow-y-auto overflow-x-hidden text-center"
    >
      <div className="flex justify-center items-center relative w-full h-fit min-h-full">
        <div className="bg-black rounded-2xl px-8 md:px-12 py-4">
          <div className="max-w-[312px]">
            <div className="flex justify-center">
              <img src={GocLogo} alt={"Roulette Simulator"} className="w-[100px]" />
            </div>
            <div className="flex flex-col gap-7">
              <h1 className="text-white text-3xl font-semibold">Sign in</h1>
              <p className="text-white text-sm">Pick a player name to join the table</p>
              <form className="flex flex-col gap-2 text-white">
                <div
                  className={clsx(
                    validateStatus.password && validateStatus.userId && "mb-2"
                  )}
                >
                  <div className="w-full relative">
                    <div className="absolute top-[2px] bottom-[2px] flex justify-center items-center px-1 rounded start-px z-10">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="svg-icon w-4 mx-2"
                        data-component-name="Icon-C"
                        data-name="Hero--HeroEnvelope"
                      >
                        <path
                          d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <input
                      className={clsx(
                        "w-full text-sm rounded-lg",
                        "appearance-none outline-0",
                        "transition-all duration-300",
                        "ease-in-out",
                        "bg-zinc-800 border-2  disabled:!border-zinc-500  focus:bg-transparent",
                        validateStatus.userId !== ""
                          ? validateStatus.userId !== "Good."
                            ? "border-red-500 ring-red-500/30"
                            : "border-green-500"
                          : "border-zinc-800 hover:border-blue-500 focus:border-zinc-800",
                        "pe-1.5 ps-9 py-2"
                      )}
                      placeholder="Email or username"
                      onChange={(e: any) => setUserId(e.target.value)}
                    />
                  </div>
                  {validateStatus && (
                    <p
                      className={clsx(
                        "mt-1 text-[8px] text-left",
                        validateStatus.userId !== "Good."
                          ? "text-red-500"
                          : "text-green-500"
                      )}
                    >
                      {validateStatus.userId}
                    </p>
                  )}
                </div>
                <div
                  className={clsx(
                    validateStatus.password && validateStatus.userId && "mb-2"
                  )}
                >
                  <div className="w-full relative">
                    <div className="absolute top-[2px] bottom-[2px] flex justify-center items-center px-1 rounded start-px z-10">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="svg-icon w-4 mx-2"
                        data-component-name="Icon-C"
                        data-name="Hero--HeroKey"
                      >
                        <path
                          d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <input
                      type={passwordShow ? "text" : "password"}
                      className={clsx(
                        "w-full  text-sm rounded-lg",
                        "appearance-none outline-0",
                        "transition-all duration-300",
                        "ease-in-out",
                        "bg-zinc-800 border-2  disabled:!border-zinc-500  focus:bg-transparent",
                        validateStatus.password !== ""
                          ? validateStatus.password !== "Good."
                            ? "border-red-500 ring-red-500/30"
                            : "border-green-500"
                          : "border-zinc-800 hover:border-blue-500 focus:border-zinc-800",
                        "pe-1.5 ps-9 py-2",
                        "pe-9 ps-9 py-2"
                      )}
                      placeholder="Password"
                      onChange={(e: any) => setPassword(e.target.value)}
                    />
                    <div className="absolute top-[2px] bottom-[2px] flex justify-center items-center px-1 rounded end-px">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="svg-icon mx-2 w-4 cursor-pointer"
                        onClick={() => {
                          setPasswordShow((prev) => !prev);
                        }}
                        data-component-name="Icon-C"
                        data-name="Hero--HeroEye"
                      >
                        {passwordShow ? (
                          <>
                            <path
                              d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </>
                        ) : (
                          <>
                            <path
                              d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                            <path
                              d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </>
                        )}
                      </svg>
                    </div>
                  </div>
                  {validateStatus && (
                    <p
                      className={clsx(
                        "mt-1 text-[8px] text-left",
                        validateStatus.password !== "Good."
                          ? "text-red-500"
                          : "text-green-500"
                      )}
                    >
                      {validateStatus.password}
                    </p>
                  )}
                </div>
                <div>
                  <button
                    data-component-name="Button"
                    type="button"
                    className={clsx(
                      "inline-flex items-center justify-center",
                      "bg-blue-500 hover:bg-blue-600 active:bg-blue-600",
                      "border-2 border-blue-500 hover:border-blue-600 active:border-blue-600",
                      "px-6 py-2 text-sm rounded-lg",
                      "transition-all duration-300 ease-in-out w-full font-semibold"
                    )}
                    onClick={handleSubmit}
                  >
                    Sign in
                  </button>
                </div>
              </form>
              <div className="text-zinc-500 text-[13px]">
                Demo login with any player name and the demo password. Play money
                only.
              </div>
              <div className="flex justify-center gap-2 text-zinc-500 items-center">
                <span className="text-[11px]">Don't have an account?</span>
                <span
                  className="text-white text-xs cursor-pointer"
                  onClick={handleSignUp}
                >
                  Sign up
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
