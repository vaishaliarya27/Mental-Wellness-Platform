import React from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-scroll";

const Navbar = () => {
  const { openSignIn } = useClerk();
  return (
    <div>
      {/* Navbar */}
      <div className="fixed left-0 w-full bg-amber-100 h-20 flex items-center px-6 z-50 shadow-lg shadow-black">
        <img src={assets.nirva} alt="ALUNA Logo" className="h-35 w-35" />
        <div className="flex gap-6 ml-auto text-black">
          <Link to="about-section" smooth={true} duration={900}>
            <button className="cursor-pointer">About Us</button>
          </Link>
          <Link to="our-mission" smooth={true} duration={900}>
          <button className="cursor-pointer">Our Mission</button>
          </Link>
        <Link to='success-stories' smooth={true} duration={900}>
          <button className="cursor-pointer">Success Stories</button>
          </Link>
          <button onClick={(e) => openSignIn()} className="cursor-pointer">
            Login
          </button>
        </div>
      </div>
      <div className="pt-20"></div>
    </div>
  );
};

export default Navbar;
