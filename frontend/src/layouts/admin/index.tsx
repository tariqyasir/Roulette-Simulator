import React, { useState, useEffect } from "react";
import classNames from "classnames";
import useWebSocket from "react-use-websocket";
import { Link } from "react-router-dom";

import socketEventsCode from "../../assets/data/SocketEventCode";

const AdminDashboard: React.FC = () => {
  const [serverLive, setServerLive] = useState<number>(1);
  const socketURI = process.env.REACT_APP_WS_URL || "ws://localhost:8080";
  const { lastMessage, sendMessage } = useWebSocket(socketURI);

  useEffect(() => {
    if (lastMessage) {
      const responseData = JSON.parse(lastMessage.data);
      if (responseData.event === socketEventsCode.SOCKET_SERVER_DIED) {
        if (serverLive !== 0 && serverLive !== 2) setServerLive(0);
      } else if (
        responseData.event !== socketEventsCode.SOCKET_CONTROLLER &&
        responseData.event !== socketEventsCode.SOCKET_NEW_CHAT
      ) {
        if (serverLive !== 1 && serverLive !== 3) setServerLive(1);
      }
    }
  }, [lastMessage]);

  const changeServer = (value: number) => {
    if (value === 1) {
      setServerLive(2);
    } else setServerLive(3);
    sendMessage(
      JSON.stringify({
        status_code: "12",
        serverLive: value,
      })
    );
  };

  return (
    <div className="bg-gray-800 leading-normal tracking-normal mt-12">
      <header>
        <nav
          aria-label="menu nav"
          className="bg-gray-800 pt-2 md:pt-1 pb-1 px-1 mt-0 h-auto fixed w-full z-20 top-0"
        >
          <div className="flex flex-wrap items-center">
            <div className="flex flex-shrink md:w-1/3 justify-center md:justify-start text-white">
              <button aria-label="Home">
                <span className="text-xl pl-2">
                  <i className="em em-grinning"></i>
                </span>
              </button>
            </div>

            <div className="flex flex-1 md:w-1/3 justify-center md:justify-start text-white px-2">
              <span className="relative w-full">
                <input
                  aria-label="search"
                  type="search"
                  id="search"
                  placeholder="Search"
                  className="w-full bg-gray-900 text-white transition border border-transparent focus:outline-none focus:border-gray-400 rounded py-3 px-2 pl-10 appearance-none leading-normal"
                />
                <div className="absolute search-icon top-[1rem] left-[0.8rem]">
                  <svg
                    className="fill-current pointer-events-none text-white w-4 h-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z"></path>
                  </svg>
                </div>
              </span>
            </div>

            <div className="flex w-full pt-2 content-center justify-between md:w-1/3 md:justify-end">
              <ul className="list-reset flex justify-between flex-1 md:flex-none items-center">
                <li className="flex-1 md:flex-none md:mr-3">
                  <div className="relative inline-block">
                    <button className="drop-button text-white py-2 px-2">
                      {" "}
                      <span className="pr-2">
                        <i className="em em-robot_face"></i>
                      </span>{" "}
                      Hi, Admin{" "}
                      <svg
                        className="h-3 fill-current inline"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </button>
                    <div
                      id="myDropdown"
                      className="dropdownlist absolute bg-gray-800 text-white right-0 mt-3 p-3 overflow-auto z-30 invisible"
                    >
                      <input
                        type="text"
                        className="drop-search p-2 text-gray-600"
                        placeholder="Search.."
                        id="myInput"
                      />
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <div className="flex flex-col md:flex-row">
        <nav aria-label="alternative nav">
          <div className="bg-gray-800 shadow-xl h-20 fixed bottom-0 mt-12 md:relative md:h-screen z-10 w-full md:w-48 content-center">
            <div className="md:mt-12 md:w-48 md:fixed md:left-0 md:top-0 content-center md:content-start text-left justify-between">
              <ul className="list-reset flex flex-row md:flex-col pt-3 md:py-3 px-1 md:px-2 text-center md:text-left">
                <li className="mr-3 flex-1">
                  <button className="block py-1 md:py-3 pl-1 align-middle text-white no-underline hover:text-white border-b-2 border-gray-800 hover:border-pink-500">
                    <i className="fas fa-tasks pr-0 md:pr-3"></i>
                    <span className="pb-1 md:pb-0 text-xs md:text-base text-gray-400 md:text-gray-200 block md:inline-block">
                      Tasks
                    </span>
                  </button>
                </li>
                <li className="mr-3 flex-1">
                  <button className="block py-1 md:py-3 pl-1 align-middle text-white no-underline hover:text-white border-b-2 border-gray-800 hover:border-purple-500">
                    <i className="fa fa-envelope pr-0 md:pr-3"></i>
                    <span className="pb-1 md:pb-0 text-xs md:text-base text-gray-400 md:text-gray-200 block md:inline-block">
                      Messages
                    </span>
                  </button>
                </li>
                <li className="mr-3 flex-1">
                  <button className="block py-1 md:py-3 pl-1 align-middle text-white no-underline hover:text-white border-b-2 border-blue-600">
                    <i className="fas fa-chart-area pr-0 md:pr-3 text-blue-600"></i>
                    <span className="pb-1 md:pb-0 text-xs md:text-base text-white md:text-white block md:inline-block">
                      Analytics
                    </span>
                  </button>
                </li>
                <li className="mr-3 flex-1">
                  <button className="block py-1 md:py-3 pl-0 md:pl-1 align-middle text-white no-underline hover:text-white border-b-2 border-gray-800 hover:border-red-500">
                    <i className="fa fa-wallet pr-0 md:pr-3"></i>
                    <span className="pb-1 md:pb-0 text-xs md:text-base text-gray-400 md:text-gray-200 block md:inline-block">
                      Payments
                    </span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <div
          id="main"
          className="main-content flex-1 bg-gray-100 mt-12 md:mt-2 pb-24 md:pb-5"
        >
          <div className="bg-gray-800 pt-3">
            <div className="rounded-tl-3xl bg-gradient-to-r from-blue-900 to-gray-800 p-4 shadow text-2xl text-white flex justify-between">
              <h1 className="font-bold pl-2">Analytics</h1>
              <div className="flex gap-16">
                <div className="flex gap-4">
                  <button
                    className={classNames(
                      "w-4 h-4 rounded-full",
                      `${
                        serverLive === 1 || serverLive === 3
                          ? "bg-green-600"
                          : "bg-gray-600"
                      }  `
                    )}
                  ></button>
                  {serverLive === 0 && (
                    <button
                      onClick={() => changeServer(1)}
                      className="bg-green-600 px-2 py-1 rounded-md text-white"
                    >
                      Start
                    </button>
                  )}
                  {serverLive === 2 && (
                    <button className="bg-green-600 px-2 py-1 rounded-md text-white">
                      Starting...
                    </button>
                  )}
                  {serverLive === 1 && (
                    <button
                      onClick={() => changeServer(0)}
                      className="bg-green-600 px-2 py-1 rounded-md text-white"
                    >
                      Stop
                    </button>
                  )}
                  {serverLive === 3 && (
                    <button className="bg-green-600 px-2 py-1 rounded-md text-white">
                      Stopping...
                    </button>
                  )}
                </div>
                <Link
                  to={"/game"}
                  className="bg-orange-600 px-2 py-1 rounded-md text-white"
                >
                  Player Viewer
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap">
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-green-200 to-green-100 border-b-4 border-green-600 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-green-600">
                      <i className="fa fa-wallet fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      Total Revenue
                    </h2>
                    <p className="font-bold text-3xl">
                      $3249{" "}
                      <span className="text-green-500">
                        <i className="fas fa-caret-up"></i>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-pink-200 to-pink-100 border-b-4 border-pink-500 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-pink-600">
                      <i className="fas fa-users fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      Total Users
                    </h2>
                    <p className="font-bold text-3xl">
                      249{" "}
                      <span className="text-pink-500">
                        <i className="fas fa-exchange-alt"></i>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-yellow-200 to-yellow-100 border-b-4 border-yellow-600 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-yellow-600">
                      <i className="fas fa-user-plus fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      New Users
                    </h2>
                    <p className="font-bold text-3xl">
                      2{" "}
                      <span className="text-yellow-600">
                        <i className="fas fa-caret-up"></i>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-blue-200 to-blue-100 border-b-4 border-blue-500 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-blue-600">
                      <i className="fas fa-server fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      Server Uptime
                    </h2>
                    <p className="font-bold text-3xl">152 days</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-indigo-200 to-indigo-100 border-b-4 border-indigo-500 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-indigo-600">
                      <i className="fas fa-tasks fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      Total Game Tables
                    </h2>
                    <p className="font-bold text-3xl">7 Table</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 p-6">
              <div className="bg-gradient-to-b from-red-200 to-red-100 border-b-4 border-red-500 rounded-lg shadow-xl p-5">
                <div className="flex flex-row items-center">
                  <div className="flex-shrink pr-4">
                    <div className="rounded-full p-5 bg-red-600">
                      <i className="fas fa-inbox fa-2x fa-inverse"></i>
                    </div>
                  </div>
                  <div className="flex-1 text-right md:text-center">
                    <h2 className="font-bold uppercase text-gray-600">
                      Offline Users
                    </h2>
                    <p className="font-bold text-3xl">
                      3{" "}
                      <span className="text-red-500">
                        <i className="fas fa-caret-up"></i>
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
