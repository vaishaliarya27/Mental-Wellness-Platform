import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const AboutUs = () => {
  return (
    <div
      className="w-full min-h-screen text-amber-950 flex flex-col items-center p-10 bg-cover bg-center"
      style={{
        backgroundImage: `url(${assets.sky2})`,
      }}
    >
      <motion.h2
        className="text-4xl py-4 h-16 flex justify-start"
        initial={{ x: "-100%", opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        ABOUT
      </motion.h2>

      <motion.h2
        className="text-7xl px-8 text-amber-100"
        initial={{ x: "100%", opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        NIRVA
      </motion.h2>

      <p className="font-playfair text-left py-4 text-1xl">
        At Nirva, we believe that healing begins in stillness — in the quiet
        moments where the mind finds room to breathe. Inspired by the Sanskrit
        word for calm and release, Nirva is more than a platform; it is a
        sanctuary for your thoughts, emotions, and growth.
      </p>

      <br />

      <p className="py-2 text-left  text-1xl">
        You are welcomed as you are — to slow down, to listen to your heart, and
        to rest your mind. Nirva walks with you at your pace, offering comfort
        instead of pressure, presence instead of noise.
      </p>

      <br />

      <p className="py-2 text-left  text-1xl">
        You are free to breathe. To explore the chambers of your mind without
        fear. To find solace in words, comfort in connection, and courage in the
        smallest steps forward. Nirva is not just a platform — it is a
        sanctuary. A place where daily whispers of motivation remind you of your
        worth. Where mindful quizzes invite you to know yourself more deeply.
        Where conversations bloom in safe spaces, held with kindness, empathy,
        and understanding.
      </p>

      <br />

      <p className="py-2 text-left text-1xl">
        Like the soft glow of the moon guiding the night, Nirva exists to remind
        you that even in your heaviest moments, peace is possible, and you are
        never alone on your journey.
      </p>
    </div>
  );
};

export default AboutUs;
