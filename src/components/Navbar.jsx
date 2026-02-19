import React, { useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { garage, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);

  const text = "NEW AND USED AUTOMOTIVE SPARES";
  const colors = ["#00E0FF"];

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-50 
      bg-black/80 backdrop-blur-md border-b border-cyan-400/20 
      shadow-[0_4px_20px_rgba(0,224,255,0.15)]`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* LOGO + TITLE */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img
            src={garage}
            alt="garage"
            className="w-12 h-12 object-contain drop-shadow-[0_0_12px_#00E0FF55]"
          />
          <div className="flex flex-col leading-tight">
            <p className="text-white text-[20px] font-extrabold uppercase tracking-wider">
              Motor City Scrap Yard
            </p>
            <p className="text-[13px] font-semibold tracking-[3px]">
              {text.split("").map((char, index) => (
                <span key={index} style={{ color: colors[index % colors.length] }}>
                  {char}
                </span>
              ))}
            </p>
          </div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`relative text-[16px] uppercase tracking-wide font-medium cursor-pointer transition-all duration-300
                ${active === link.title ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`} className="pb-1">
                {link.title}
              </a>
              {/* Animated underline */}
              <span
                className={`absolute left-0 bottom-0 w-full h-[2px] bg-cyan-400 transition-transform duration-300 origin-left 
                  ${active === link.title ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              ></span>
            </li>
          ))}
        </ul>

        {/* MOBILE MENU ICON */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer invert brightness-200 hover:drop-shadow-[0_0_6px_#00E0FF] transition-all duration-200"
            onClick={() => setToggle(!toggle)}
          />

          {/* MOBILE DROPDOWN */}
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-gradient-to-b from-black to-neutral-900 absolute top-20 right-0 mx-4 my-2 min-w-[160px] z-10 rounded-2xl border border-cyan-400/20 shadow-lg`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4 w-full">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`w-full text-[16px] uppercase font-medium tracking-wide cursor-pointer transition-all duration-200 
                    ${
                      active === link.title
                        ? "text-cyan-400"
                        : "text-white hover:text-cyan-400"
                    }`}
                  onClick={() => {
                    setToggle(false);
                    setActive(link.title);
                  }}
                >
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cyan Accent Line Under Navbar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-cyan-300 to-cyan-400 opacity-70"></div>
    </nav>
  );
};

export default Navbar;
