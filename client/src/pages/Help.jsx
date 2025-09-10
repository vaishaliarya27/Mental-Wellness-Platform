import React from "react";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import ClickCards from "../components/ClickCards";
import Footer from "../components/Footer";

const Help = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${assets.bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <div>
        <Navbar />
      </div>
      <div className="text-center">
        <motion.h1
          className="text-4xl font-bold py-3 text-teal-800 bg-clip-text "
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Your Space for Comfort and Support
        </motion.h1>

        <motion.p
          className="mt-1 text-1xl text-amber-400text-4xl font-extrabold py-3 bg-gradient-to-r text-stone-700 bg-clip-text "
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          Discover soothing tools, safe conversations, and guided care designed
          to help you feel lighter every day.
        </motion.p>
      </div>
      <div>
        <motion.div
          className="max-w-3xl mx-auto mt-3 p-6 rounded-xl shadow-lg bg-white/80 backdrop-blur-lg"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.p
            className="text-center text-base leading-relaxed text-amber-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            We’re here to walk beside you on your journey toward peace,
            strength, and healing. Life can feel heavy sometimes, and it’s okay
            to reach out for support. This space is created with care to help
            you breathe a little easier, share without judgment, and find
            comfort in small, meaningful ways. Through our <b>Soothing Box</b>,
            you can keep your favorite playlists, affirmations, and calming
            resources all in one place for moments when you need to feel
            grounded. If you’re looking for someone to listen, our
            <b> Talk to Someone</b> feature connects you to safe conversations
            where you can feel heard and understood. You can also 
            <b>Journal your thoughts</b> privately, letting your feelings flow
            freely and reflect on your growth over time. To bring lightness to
            your days, our <b>Explore Your Hobbies</b> section encourages you to
            discover activities that spark joy and creativity. And if you ever
            feel the need for professional guidance, you can always
            <b> Connect with a Therapist</b> who is ready to support you with
            care. No matter what you choose, remember—you are never alone here.
            This space is built for you, with you, so that every step feels a
            little lighter and a little brighter.
          </motion.p>
        </motion.div>
      </div>
      <div>
        <ClickCards />
      </div>
      <div className="text-center text-4xl mt-10 mb-10 font-italic text-cyan-900">
        <h1>Begin again, with courage in your heart.</h1>
      </div>
      <div>
        <Footer/>
      </div>
    </div>
  );
};

export default Help;
