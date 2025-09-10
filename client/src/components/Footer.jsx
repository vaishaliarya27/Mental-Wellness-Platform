import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="bg-amber-50 px-6 md:px-20 mx-auto flex flex-col md:flex-row items-center justify-between gap-6 py-6 mt- rounded-t-2xl shadow-md"
    >
      <img width={160} src={assets.nirva} alt="Nirva Logo" />

      <div className="flex-1 text-center md:text-left">
        <p className="border-l md:border-l pl-0 md:pl-6 text-sm text-gray-700">
          All rights reserved. Copyright @ Nirva
        </p>
        <p className="mt-2 italic text-gray-600 text-sm">
          “In stillness, the soul finds its strength.”
        </p>
      </div>

      <div className="flex gap-3">
        <motion.img
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 200 }}
          width={32}
          src={assets.facebook_icon}
          alt="Facebook"
        />
        <motion.img
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 200 }}
          width={32}
          src={assets.twitter_icon}
          alt="Twitter"
        />
        <motion.img
          whileHover={{ scale: 1.2 }}
          transition={{ type: "spring", stiffness: 200 }}
          width={32}
          src={assets.instagram_icon}
          alt="Instagram"
        />
      </div>
    </motion.div>
  );
};

export default Footer;
