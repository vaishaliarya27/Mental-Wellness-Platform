import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { assets } from "../assets/assets";
import Navbar from "../components/Navbar";
import AboutUs from "../components/AboutUs";
import Mission from "../components/Mission";
import SuccessStories from "../components/SuccessStories";
import Footer from "../components/Footer";

const Welcome = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const foregroundX = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const foregroundScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <div>
      <div className="z-50">
        <Navbar />
      </div>
      <div
        ref={ref}
        className="w-full h-screen overflow-hidden relative flex items-center justify-center"
      >
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            y: backgroundY,
            backgroundImage: `url(${assets.sky})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <motion.div
          className="absolute inset-0 z-20"
          style={{
            x: foregroundX,
            scale: foregroundScale,
            backgroundImage: `url(${assets.birds})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        <motion.h1
          className="text-yellow-100 text-7xl md:text-9xl font-bold relative z-10 -mt-20"
          style={{ x: textX, scale: textScale }}
        >
          NIRVA
        </motion.h1>
      </div>

      <section id="about-section">
        <AboutUs />
      </section>
 <section id="our-mission">
      <Mission />
      </section>

      <section id="success-stories">
      <SuccessStories />
      </section>
      <Footer/>
    </div>
  );
};

export default Welcome;
