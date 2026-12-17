import React, { useEffect } from "react";
import { useIntitialVisualViewPort } from "../../../../../assets/utils/visualViewport";
import { ReactComponent as ModalCloseIcon } from "../../../../../assets/img/modal-close.svg";
import { ReactComponent as FavouriteIcon } from "../../../../../assets/img/favourite.svg";

interface IChatModalProps {
  isShowModal: boolean;
  handleClose: () => void;
}

const ChatModal: React.FC<IChatModalProps> = ({ isShowModal, handleClose }) => {
  const viewPort = useIntitialVisualViewPort();
  useEffect(() => {
    // alert(JSON.stringify(viewPort.visualViewport));
  }, [viewPort]);
  return (
    <div
      className={`absolute bottom-0 right-0 z-50 w-full settings-container duration-300 ${
        isShowModal ? "-translate-y-0 " : "translate-y-[600px]"
      }`}
    >
      <div className="bg-[#997928] flex justify-between px-4 py-1 relative rounded-t-md text-md">
        <div></div>
        <div className="flex gap-2 items-center relative">
          <FavouriteIcon className="w-4" />
          <h1 className="text-black text-md font-bold">FAVOURITE BETS</h1>
        </div>
        <button
          onClick={handleClose}
          className="h-full my-auto text-lg text-black/60 hover:text-black"
        >
          <ModalCloseIcon className="w-5 fill-current" />
        </button>
      </div>
      <input className="w-full" />
    </div>
  );
};

export default ChatModal;
