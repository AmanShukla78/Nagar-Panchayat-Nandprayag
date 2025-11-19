import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpeg";
import { MdEmail } from "react-icons/md";
import { MdAddCall } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";

const Header = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <div className="hidden md:flex items-center justify-evenly bg-green-500 h-24 px-4 md:h-[80px] text-white text-md md:text-xl">
      <img
        src={logo}
        alt="Logo"
        onClick={handleLogoClick}
        className="
          md:w-60 md:h-60 w-24 h-24 pe-2 object-contain 
          transition-transform duration-300 ease-in-out 
          hover:scale-110 cursor-pointer
        "
      />
      <div className="flex justify-center items-center gap-2">
         <FaLocationDot className="text-2xl"/>
         <span className="text-md lg:text-xl">Chamoli District Uttrakhand - 246443</span>
      </div>
      <div className="flex justify-center items-center gap-2">
        <MdEmail className=" text-lg lg:text-2xl"/>
        <span className="text-md lg:text-xl pe-2">hemantk3335@gmail.com</span>
      </div>
      <div className="flex justify-center items-center gap-2">
         <MdAddCall className="text-xl lg:text-2xl"/>
         <span className="text-md lg:text-xl">+91 7706807554</span>
      </div>
      <div>
        <button className="flex justify-evenly items-center gap-4">
            <a
        href="https://www.linkedin.com/in/hemant-kumar-7054b4267/" 
        target="_blank"
      >  <FaLinkedin className="text-xl lg:text-3xl hover:scale-110 transition-all duration-200 cursor-pointer " />
      </a>
           <a
        href="https://github.com/vishwakrma-hemant?tab=repositories" 
        target="_blank"
      >
        <FaSquareGithub className="text-xl lg:text-3xl hover:scale-110 transition-all duration-200 cursor-pointer" />
      </a>
        </button>
      </div>
    </div>
  );
};

export default Header;
