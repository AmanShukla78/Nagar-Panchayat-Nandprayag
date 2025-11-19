import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from '../../assets/logo.jpeg';
import { TiThMenu } from "react-icons/ti";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogoClick = () =>{
    navigate('/');
  }
  const Navlink = [
    { to: "/", label: "HOME" },
    { to: "/event", label: "EVENTS"},
    { to: "/about", label: "ABOUT" },
    { to: "/contact", label: "CONTACT" },
    // { to: "/userboard", label : "CITIZEN PROFILE"},
    { to: "/signin", label: "SIGNIN" },
    { to: "/signup", label: "SIGNUP"}
  ];


  return (
    <div className="fixed top-0 left-0 w-full relative bg-[rgba(255,255,255,0.2)] text-xl flex:md justify-evenly items-center px-4 rounded-full py-4 font-bold  tracking-wide ">
         <img
              src={logo}
              alt="Logo"
              onClick={handleLogoClick}
              className="md:hidden
                w-72 h-24 pe-2 object-contain 
                transition-transform duration-300 ease-in-out 
                hover:scale-110 cursor-pointer
              "
            />
      <ul className="hidden md:flex justify-evenly items-center gap-4 ">
        {Navlink.map((link, index) => (
          <li key={index}>
            <NavLink to={link.to}
             className={({isActive})=>(isActive ?"text-green-500" : "text-gray-600")}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
      <div className=" absolute right-0 top-[25px] pe-4 md:hidden ">
        <TiThMenu
          className="text-6xl md:text-2xl cursor-pointer text-black text-gray-500"
          onClick={() => setOpen(!open)}
        />
      </div>
      {open && (
        <div className="absolute top-[100px] left-[0px] h-screen bg-[rgba(255,255,255,0.8)] w-full flex md:hidden justify-center py-6 z-50 ">
        <ul className="  flex-col text-xl items-center gap-3 mt-2 rounded-xl">
          {Navlink.map((link, index) => (
            <li key={index} onClick={()=>(setOpen(false))}>
              <NavLink to={link.to}
              className={({isActive})=>(isActive ? "text-green-500" : "text-gray-500")}
              >{link.label}</NavLink>
            </li>
          ))}
        </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
