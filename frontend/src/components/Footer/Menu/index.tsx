import React, { useState } from "react";
import { Link } from "react-router-dom";
import Statistics from "../../Modal/StatisticsModal";
import FavouiteModal from "../../Modal/FavouriteModal";
import classNames from "classnames";

const FooterMenu: React.FC = () => {
  const [isStatisticsModalOpen, setIsStatisticsModalOpen] =
    useState<boolean>(false);
  const [isFavouriteModalOpen, setIsFavouriteModalOpen] =
    useState<boolean>(false);

  const handleCloseStatisticsModal = () => {
    setIsStatisticsModalOpen(false);
  };
  const handleCloseFavouriteModal = () => {
    setIsFavouriteModalOpen(false);
  };

  const handleFavouriteModal = () => {
    setIsFavouriteModalOpen((prev: boolean) => {
      if (prev) return false;
      else {
        if (isStatisticsModalOpen) handleCloseStatisticsModal();
        return true;
      }
    });
  };
  const handleStatisticsModal = () => {
    setIsStatisticsModalOpen((prev: boolean) => {
      if (prev) return false;
      else {
        if (isFavouriteModalOpen) handleCloseFavouriteModal();
        return true;
      }
    });
  };
  return (
    <div className="flex gap-4 justify-center overflow-hidden">
      <button>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="hover:text-[black] text-[#7E7243] group transition-colors duration-300"
          width="45"
          height="45"
          viewBox="0 0 42 42"
        >
          <g
            id="Ellipse_518"
            data-name="Ellipse 518"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <circle
              cx="21"
              cy="21"
              r="19.5"
              stroke="#958963"
              strokeWidth={1}
              className="group-hover:fill-[#7E7243]/100 fill-[#7E7243]/0 transition-all duration-300"
            />
          </g>
          <g
            id="Group_16178"
            data-name="Group 16178"
            transform="translate(13 13.5)"
          >
            <path
              id="Path_6622"
              data-name="Path 6622"
              d="M16.116,4.943h-2.7l.609-.609a.634.634,0,1,0-.9-.9L11.436,5.129a.657.657,0,0,0-.135.2.6.6,0,0,0,0,.482.657.657,0,0,0,.135.2L13.129,7.71a.633.633,0,0,0,.9,0,.638.638,0,0,0,0-.9L13.416,6.2h2.7a2.755,2.755,0,0,1,2.75,2.75v3.385a2.755,2.755,0,0,1-2.75,2.75h-.846a.635.635,0,1,0,0,1.269h.846a4.023,4.023,0,0,0,4.019-4.019V8.954a4.023,4.023,0,0,0-4.019-4.019Z"
              transform="translate(-3.634 -3.252)"
              fill="currentColor"
            />
            <path
              id="Path_6623"
              data-name="Path 6623"
              d="M15.9,12.519a.635.635,0,1,0,0-1.269h0a.635.635,0,1,0,0,1.269Z"
              transform="translate(-4.253 -4.483)"
              fill="currentColor"
            />
            <path
              id="Path_6624"
              data-name="Path 6624"
              d="M11.9,11.25h0a.635.635,0,1,0,.635.635A.639.639,0,0,0,11.9,11.25Z"
              transform="translate(-3.637 -4.483)"
              fill="currentColor"
            />
            <path
              id="Path_6625"
              data-name="Path 6625"
              d="M7.9,11.25h0a.635.635,0,1,0,.635.635A.639.639,0,0,0,7.9,11.25Z"
              transform="translate(-3.022 -4.483)"
              fill="currentColor"
            />
            <path
              id="Path_6626"
              data-name="Path 6626"
              d="M11.084,15.793a.657.657,0,0,0-.135-.2L9.256,13.9a.634.634,0,0,0-.9.9l.609.609h-2.7a2.755,2.755,0,0,1-2.75-2.75V9.269a2.755,2.755,0,0,1,2.75-2.75h.846a.635.635,0,1,0,0-1.269H6.269A4.023,4.023,0,0,0,2.25,9.269v3.385a4.023,4.023,0,0,0,4.019,4.019h2.7l-.609.609a.638.638,0,0,0,0,.9.633.633,0,0,0,.9,0l1.692-1.692a.657.657,0,0,0,.135-.2.6.6,0,0,0,0-.482Z"
              transform="translate(-2.25 -3.56)"
              fill="currentColor"
            />
          </g>
        </svg>
      </button>
      <button onClick={handleStatisticsModal}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={classNames(
            "hover:text-[black] text-[#7E7243] group transition-colors duration-300",
            isStatisticsModalOpen && "text-[black]"
          )}
          width="45"
          height="45"
          viewBox="0 0 42 42"
        >
          <g
            id="Ellipse_518"
            data-name="Ellipse 518"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          >
            <circle
              cx="21"
              cy="21"
              r="19.5"
              className={classNames("group-hover:fill-[#7E7243]/100 fill-[#7E7243]/0 transition-all duration-300",
                isStatisticsModalOpen && "fill-[#7E7243]/100"
              )}
            />
          </g>
          <path
            id="audio-skimming"
            d="M11.463,3V18.867h2.116V3Zm8.463,5.289V18.867h2.116V8.289ZM3,10.4v8.462H5.116V10.4Zm12.694,2v6.46h2.116v-6.46ZM7.231,14.636v4.231H9.347V14.636Z"
            transform="translate(7.48 9.066)"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </button>
      <button onClick={handleFavouriteModal}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={classNames(
            "hover:text-[black] text-[#7E7243] group transition-colors duration-300",
            isFavouriteModalOpen && "text-[black]"
          )}
          width="45"
          height="45"
          viewBox="0 0 42 42"
        >
          <g
            id="Ellipse_518"
            data-name="Ellipse 518"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          >
            <circle
              cx="21"
              cy="21"
              r="19.5"
              className={classNames(
                "group-hover:fill-[#7E7243]/100 fill-[#7E7243]/0 transition-all duration-300",
                isFavouriteModalOpen && "fill-[#7E7243]/100"
              )}
            />
          </g>
          <path
            id="Rate-Full"
            d="M9.089.772l2.036,4.294,4.169.442A1.067,1.067,0,0,1,15.859,7.4l-3.324,2.733,1.028,4.595a1.067,1.067,0,0,1-1.595,1.145L8.125,13.536,4.277,15.874a1.068,1.068,0,0,1-1.6-1.145l1.033-4.594L.391,7.4A1.067,1.067,0,0,1,.957,5.512L5.125,5.07,7.16.772a1.068,1.068,0,0,1,1.929,0Z"
            transform="translate(12.373 12.403)"
            fill="currentColor"
          />
        </svg>
      </button>
      <Link to="/loby">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="hover:text-[#E9C84D] text-[#7E7243] group transition-colors duration-300"
          // width="124"
          height="45"
          viewBox="0 0 124 42"
        >
          <g
            id="Rectangle_5603"
            data-name="Rectangle 5603"
            className=" group-hover:stroke-[#EAC94D] transition-colors duration-300"
            fill="none"
            stroke="#958963"
            strokeWidth="1"
          >
            <rect width="123" height="40" rx="20" stroke="none" />
            <rect
              x="0.5"
              y="0.5"
              width="122"
              height="39"
              rx="19.5"
              fill="none"
            />
          </g>
          <g id="Layer_1-2" transform="translate(42 6.206)">
            <g id="Group_591" data-name="Group 591" transform="translate(0 0)">
              <g id="Group_589" data-name="Group 589" fill="currentColor">
                <path
                  id="Path_2343"
                  data-name="Path 2343"
                  d="M6,9.235H11.3v6.447c0,3.252-1.93,5.111-5.652,5.111S0,18.935,0,15.683V5.111C0,1.859,1.93,0,5.652,0S11.3,1.859,11.3,5.111V7.086H7.72V4.908a1.747,1.747,0,0,0-1.964-2,1.747,1.747,0,0,0-1.964,2V15.885A1.727,1.727,0,0,0,5.755,17.86,1.727,1.727,0,0,0,7.72,15.885V12.139H6v-2.9Z"
                  transform="translate(0 0)"
                />
                <path
                  id="Path_2344"
                  data-name="Path 2344"
                  d="M106.5,5.111C106.5,1.859,108.533,0,112.255,0s5.755,1.859,5.755,5.111V15.682c0,3.252-2.033,5.111-5.755,5.111s-5.755-1.859-5.755-5.111Zm3.791,10.774a1.965,1.965,0,1,0,3.929,0V4.908a1.965,1.965,0,1,0-3.929,0Z"
                  transform="translate(-94.266 0)"
                />
                <path
                  id="Path_2345"
                  data-name="Path 2345"
                  d="M226.1,12.982v2.7c0,3.252-1.93,5.111-5.652,5.111s-5.652-1.859-5.652-5.111V5.111C214.8,1.859,216.73,0,220.452,0S226.1,1.859,226.1,5.111V7.086H222.52V4.908a1.965,1.965,0,1,0-3.929,0V15.885a1.964,1.964,0,1,0,3.929,0v-2.9H226.1Z"
                  transform="translate(-190.124 0)"
                />
              </g>
            </g>
          </g>
          <text
            id="LOBY"
            transform="translate(43 35)"
            fill="currentColor"
            fontSize="8"
            fontFamily="Montserrat-Regular, Montserrat"
            letterSpacing="0.45em"
          >
            <tspan x="0" y="0">
              LOBY
            </tspan>
          </text>
        </svg>
      </Link>
      <button>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="hover:text-[#EAC94D] text-[#7E7243] transition-colors duration-300"
          // width="126"
          height="45"
          viewBox="0 0 124 42"
        >
          <text
            id="TABLE"
            transform="translate(62 25.001)"
            fill="currentColor"
            fontSize="13"
            fontFamily="Montserrat-Medium, Montserrat"
            fontWeight="500"
          >
            <tspan x="0" y="0">
              TABLE
            </tspan>
          </text>
          <g
            id="Rectangle_5603"
            data-name="Rectangle 5603"
            transform="translate(0 0.001)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <rect width="123" height="40" rx="20" stroke="none" />
            <rect
              x="0.5"
              y="0.5"
              width="122"
              height="39"
              rx="19.5"
              fill="none"
            />
          </g>
          <path
            id="Subtraction_74"
            data-name="Subtraction 74"
            d="M1879-10585a19.871,19.871,0,0,1-14.143-5.858A19.871,19.871,0,0,1,1859-10605a19.881,19.881,0,0,1,5.858-14.144A19.871,19.871,0,0,1,1879-10625h30v40h-30Zm5.45-18.114h0a13.1,13.1,0,0,0-.946,4.127.842.842,0,0,0,.387.683,1.375,1.375,0,0,0,.768.229c.261,0,.421-.069.491-.211.3-.53,1.114-2.273,2.416-5.181a22.764,22.764,0,0,0,5.178-1.048,3.252,3.252,0,0,0,.771-.544c.232-.22.349-.39.349-.507s-.094-.176-.28-.176c-.634-.069-2.306-.128-4.968-.174a23.269,23.269,0,0,0,1.12-2.765,1.251,1.251,0,0,0-.491-.981,4.211,4.211,0,0,0-1.155-.771,1.669,1.669,0,0,0-.618-.172.332.332,0,0,0-.222.067,13.694,13.694,0,0,0-.667,1.539c-.363.909-.752,1.929-1.189,3.117a38.4,38.4,0,0,0-5.354.418c-.163.024-.245.178-.245.456a2.476,2.476,0,0,0,.491,1.331,1.393,1.393,0,0,0,1.155.733c.595,0,1.607-.059,3.009-.174Z"
            transform="translate(-1858 10625.001)"
            fill="currentColor"
          />
        </svg>
      </button>
      <Statistics
        isShowModal={isStatisticsModalOpen}
        handleClose={handleCloseStatisticsModal}
      />
      <FavouiteModal
        isShowModal={isFavouriteModalOpen}
        handleClose={handleCloseFavouriteModal}
      />
    </div>
  );
};

export default FooterMenu;
