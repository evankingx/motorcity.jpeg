import React from 'react'; 
import { motion } from 'framer-motion';
import { styles } from "../styles.js";
import { carbrands } from "../constants";
import { fadeIn, textVariant } from "../utils/motion.js";
import SectionWrapper from "./hoc/SectionWrapper.jsx";
import BallCanvas from './canvas/Ball.jsx';

const Tech = () => {
  return (
    <div className="mt-16 flex flex-row flex-wrap justify-center gap-12">
      {carbrands.map((brand) => (
        <div className="w-28 h-28" key={brand.name}>
          <BallCanvas icon={brand.icon} />
        </div>
      ))}
    </div>
  );
};

const About = () => {
  const heading = 'About Us';

  return (
    <>
      {/* Heading */}
      <motion.div variants={textVariant()} className="text-center">
        <p className={`${styles.sectionSubText} text-gray-400 uppercase tracking-wider`}>Who We Are</p>
        <h2 className={`${styles.sectionHeadText} text-white font-extrabold`}>
          {heading.split('').map((char, index) => (
            <span key={index} style={{ color: '#00E0FF' }}>
              {char}
            </span>
          ))}
        </h2>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-6 text-gray-300 text-[17px] max-w-4xl leading-[32px] text-center mx-auto"
      >
        Motor City Scrapyard is a **trusted provider of new and used car spares** for a wide variety of vehicles.  
        We are committed to delivering quality parts, expert guidance, and dependable service to ensure your vehicle stays in top condition.
        <br /><br />
        From engines and body panels to accessories, our experienced team is ready to assist you.  
        Reach out today to enquire about availability, pricing, or any questions you may have — we are here to help.
      </motion.p>

      {/* Tech / Brands Section */}
      <Tech />
    </>
  );
};

export default SectionWrapper(About, "about");
