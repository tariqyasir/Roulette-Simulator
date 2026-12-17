import React from "react";
import clsx from "classnames";

interface ILobyButton {
  icon: any;
  title: string;
  isActive: boolean;
  onClick: () => void;
}

const LobyButton: React.FC<ILobyButton> = ({
  icon,
  title,
  isActive,
  onClick,
}) => {
  return (
    <div
      className={clsx(
        "flex justify-center gap-1 items-center p-2",
        "transition-colors duration-300",
        "w-full text-[8px] rounded-sm",
        isActive ? "bg-[#333333] text-[#FFB400]" : "bg-[#181818] text-[#B5B5B5]"
      )}
      onClick={onClick}
    >
      {icon}
      <div>{title}</div>
    </div>
  );
};

export default LobyButton;
