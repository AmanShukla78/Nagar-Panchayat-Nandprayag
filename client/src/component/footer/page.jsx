import React from "react";
import { MdEmail, MdAddCall } from "react-icons/md";
import { FaLocationDot, FaLinkedin, FaSquareGithub } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const links = [
    {to : '/about', label : "About"},
    {to : '/event', label : "Event"},
    {to : '/contact', label : "Contact Us"},
  ]
  return (
    <footer>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-black text-center pe-12 tracking-wide max-w-5xl">
            OUR OFFICE
          </h1>
          <div className="flex justify-center items-center">
            <div className="flex flex-col justify-evenly items-start gap-6 text-gray-800 px-12 mt-4 ">
              <div className="flex items-center gap-2">
                <FaLocationDot className="text-xl" />
                <span>Chamoli District Uttrakhand - 246443</span>
              </div>
              <div className="flex items-center gap-2">
                <MdEmail className="text-xl" />
                <span>hemantk3335@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MdAddCall className="text-xl" />
                <span>+91 7706807554</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/hemant-kumar-7054b4267/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin className="text-2xl hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://github.com/vishwakrma-hemant?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaSquareGithub className="text-2xl hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-black tracking-wide max-w-5xl">QUICK LINKS</h1>
          <div className="flex flex-col gap-4 text-[17px] tracking-wide pt-4 ">
           {links.map((link,index)=>(
            <li key={index} className="list-none ">
              <NavLink to={link.to} className='text-gray-700 transition-all duration-500 hover:text-green-500 hover:text-xl'>{link.label}</NavLink>
            </li>
           ))}
          </div>
        </div>
        <div className="flex justify-center items-center flex-col">
          <h1 className="text-xl md:text-2xl font-bold text-black tracking-wide max-w-5xl">FIND US</h1>
            <div className="rounded-lg overflow-hidden shadow-md max-w-sm pt-4">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6023.900735734734!2d80.94895211152688!3d26.851425079787646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1762769783079!5m2!1sen!2sin"
                width="100%"
                height="200"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
        </div>
      </div>
      <div className="flex justify-between items-center px-8 py-2 bg-black text-white">
        <div className="text-center text-sm ">
          © {new Date().getFullYear()} Hemant Vishwakarma — All rights reserved.
        </div>
        <div className="flex flex-cols items-center text-white">
          <p>Directed & Developed by</p>
          <span className="ps-1">I.T.</span>
          <p>
            I.T.
            <span className="text-red-600 font-bold tracking-wide">
              ACADEMICS
            </span>
          </p>
          <span>(P) LTD.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
