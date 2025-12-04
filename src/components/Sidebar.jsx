import React from "react";
import mask from "../assets/img/mask.png";
const Sidebar = () => {
  return (
    <div className="bg-[#FFF5EE] w-[220px] min-h-auto">
      <div className="bg-[#B2D8D8] w-[52px] h-[52px] ml-20">
        <div className="flex items-center justify-center p-3 mt-60">
          <img src={mask} alt="" className="text-center" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
