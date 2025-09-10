import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const HoverCards = () => {
  const themes = [
    {
      title: "A BOX OF CALM",
      bg: assets.soothing,
    },
    {
      title: "PAGES OF PEACE",
      bg: assets.write,
    },
    {
      title: "LET YOUR HEART SPEAK",
      bg: assets.talk,
    },
    
  ];

  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative h-screen flex flex-col items-center justify-center text-white">
      {themes.map((theme, i) => (
        <div
          key={i}
          className="relative w-full flex justify-center items-center py-12 cursor-pointer"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          {/* Background image */}
          <div
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              hovered === i ? "opacity-100 brightness-100" : "opacity-0 brightness-50"
            }`}
            style={{
              backgroundImage: `url(${theme.bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>

          {/* Text on top */}
          <h1
            className={`relative text-6xl font-bold transition-colors duration-500 ${
              hovered === i ? "text-white" : "text-gray-600"
            }`}
          >
            {theme.title}
          </h1>
        </div>
      ))}
    </div>
  );
};

export default HoverCards;
