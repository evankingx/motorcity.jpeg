import React from 'react';
import { motion } from 'framer-motion';
import { styles } from "../styles.js";
import SectionWrapper from "./hoc/SectionWrapper.jsx";
import { textVariant, fadeIn } from "../utils/motion.js";

const Location = () => {
  const colors = ['#00E0FF'];

  return (
    <>
      {/* Heading */}
      <motion.div variants={textVariant()} className="text-center">
        <p className={styles.sectionSubText}>Find Us</p>
        <h2 className={styles.sectionHeadText}>
          {"Our Location".split('').map((char, index) => (
            <span
              key={`location-${index}`}
              style={{ color: colors[index % colors.length] }}
            >
              {char}
            </span>
          ))}
        </h2>
      </motion.div>

      {/* Map + Contact Details */}
      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-12 flex flex-col md:flex-row justify-center items-start gap-10 max-w-7xl mx-auto px-4"
      >
        {/* Map */}
        <div className="flex-1 w-full h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg border-2 border-cyan-400">
          <iframe
            title="Motor City Scrapyard Location"
            src="https://www.google.com/maps/embed?pb=!4v1760903868174!6m8!1m7!1sHkEewQHLXvqvZdX8TbVaMQ!2m2!1d-26.16303317389383!2d27.85057684199881!3f176.7010153090983!4f-22.09867373005831!5f0.7820865974627469"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Info */}
        <div className="flex-1 text-white space-y-6">
          <h3 className="text-2xl font-bold">Contact Details</h3>
          <p className="text-gray-300"><span className="font-semibold text-cyan-400">Address:</span> 123 Motor City Road, Johannesburg, South Africa</p>
          <p className="text-gray-300"><span className="font-semibold text-cyan-400">Phone:</span> +27 11 123 4567</p>
          <p className="text-gray-300"><span className="font-semibold text-cyan-400">Email:</span> info@motorcityscrapyard.co.za</p>

          <h3 className="text-2xl font-bold mt-6">Operating Hours</h3>
          <ul className="text-gray-300 space-y-1">
            <li>Monday - Friday: 08:00 AM - 05:00 PM</li>
            <li>Saturday: 08:00 AM - 02:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Location, "location");
