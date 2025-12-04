import search from "../assets/img/Loupe.png";
import { BellRing } from "lucide-react";

const Navbar = () => {
  return (
    <div className="bg-[#FFF5EE] flex justify-between items-center">
      <div className="p-10">
        <div className="flex gap-5">
          <img src={search} alt="Search Icon" />
          <h1 className="border-b border-black w-40 pb-2">Enter staff name</h1>
        </div>
        <div>
          <p className="mt-5 text-[24px] font-medium">
            300002 - VANGUARD ASSURANCE LIMITED
          </p>
        </div>
      </div>
      {/*  */}
      <div>
        <div className="flex gap-2 items-center m-2">
          <BellRing />
          <h1>Sam Paapa Opoku</h1>
          <span className="bg-[#DD7014] text-white rounded-full p-2">SO</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
