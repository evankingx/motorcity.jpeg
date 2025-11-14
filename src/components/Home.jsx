import { motion } from "framer-motion";
import { styles } from "../styles";
import React from "react";

const Home = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center bg-gradient-to-b from-black via-neutral-900 to-black overflow-hidden">
      {/* Optional subtle background image */}
      <div className="absolute inset-0 bg-[url('./assets/garage.png')] bg-cover bg-center opacity-10"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className={`${styles.paddingX} relative z-10 flex flex-col items-center text-center max-w-3xl px-4`}
      >
        {/* Glowing Motor City */}
        <motion.h1
          animate={{ textShadow: [
            "0 0 10px #00E0FF, 0 0 20px #00E0FF, 0 0 30px #00E0FF",
            "0 0 4px #00E0FF, 0 0 8px #00E0FF, 0 0 12px #00E0FF",
          ] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-white-400 leading-tight"
        >
          Motor City{" "}
          <span className="text-white drop-shadow-[0_0_8px_#00E0FFaa]">Scrapyard</span>
        </motion.h1>

        <p className="mt-4 text-gray-300 text-base sm:text-lg md:text-xl max-w-[600px] leading-relaxed">
          YOUR TRUSTED SOURCE FOR <span className="text-cyan-400 font-semibold">NEW AND USED CAR SPARES</span>. 
          WE PROVIDE QUALITY PARTS, EXPERT ADVICE, AND FAST SERVICE TO KEEP YOUR VECHILES RUNNING SMOOTHLY.
        </p>

        {/* Enquiry CTA */}
        <div className="mt-8">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wide transition-all duration-300 shadow-[0_0_15px_#00E0FF66]"
          >
            Enquire Now
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 flex justify-center items-center z-20">
        <a href="#about">
          <div className="w-[30px] h-[60px] rounded-3xl border-2 border-cyan-400 flex justify-center items-start p-1">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-2 h-2 rounded-full bg-cyan-400 mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Home;
