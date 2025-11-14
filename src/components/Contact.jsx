import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "./hoc";
import { slideIn } from "../utils/motion";

const colors = ['#ffd500'];

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");
    const [popupType, setPopupType] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .send(
                'service_bv0bdpp',
                'template_se7tct9',
                {
                    from_name: form.name,
                    to_name: "Profit Planet",
                    from_email: form.email,
                    to_email: "admin@profitplanet.co.za",
                    message: form.message,
                },
                'rxh2_1dg-H5eVBASV'
            )
            .then(
                () => {
                    setLoading(false);
                    setPopupMessage("Thank you. I will get back to you as soon as possible.");
                    setPopupType("success");
                    setShowPopup(true);
                    setForm({ name: "", email: "", message: "" });
                },
                (error) => {
                    setLoading(false);
                    setPopupMessage("Ahh, something went wrong. Please try again.");
                    setPopupType("error");
                    setShowPopup(true);
                    console.error(error);
                }
            );
    };

    const closePopup = () => setShowPopup(false);

    return (
        <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
            <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="flex-[0.75] bg-black-100 p-8 rounded-2xl">
                <p className={styles.sectionSubText}>ALLOW US TO CONTACT YOU</p>
                <h3 className={styles.sectionHeadText}>
                    {"Contact".split('').map((char, index) => (
                        <span key={`contact-${index}`} style={{ color: colors[index % colors.length] }}>{char}</span>
                    ))}
                </h3>
                <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col gap-8">
                    <label className="flex flex-col">
                        <span className="text-['#ffd500'] font-medium mb-4">Your Name</span>
                        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Please Enter Your Name" className="bg-black py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium" />
                    </label>
                    <label className="flex flex-col">
                        <span className="text-white font-medium mb-4">Your Whatsapp Number</span>
                        <input type="number" name="email" value={form.email} onChange={handleChange} placeholder="Please Enter Your Whatsapp Number" className="bg-black py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium" />
                    </label>
                    <label className="flex flex-col">
                        <span className="text-white font-medium mb-4">Package</span>
                        <textarea rows={7} name="message" value={form.message} onChange={handleChange} placeholder="Which Package Are You Interested In?" className="bg-black py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium" />
                    </label>
                    <button type="submit" className="bg-black py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary">
                        {loading ? "Sending..." : "Send"}
                    </button>
                </form>
                <div className="flex flex-col gap-4 mt-6">
                    <a href="https://chat.whatsapp.com/EbfKOAjP4Jd5jUJTxfkJ7x" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-green-600 transition-colors w-full">
                        <FaWhatsapp /> Join Our WhatsApp Group
                    </a>
                    <a href="https://www.instagram.com/profitplanet.sa?igsh=OXlidXRmcHpxZTNm&utm_source=qr" target="_blank" rel="noopener noreferrer" className="bg-pink-500 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-pink-600 transition-colors w-full">
                        <FaInstagram /> Follow Us On Instagram
                    </a>
                    <a href="https://www.tiktok.com/@profitplanet_sa?_t=ZM-8uuDiKjGHqB&_r=1" target="_blank" rel="noopener noreferrer" className="bg-black text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors w-full">
                        <FaTiktok /> Follow Us On TikTok
                    </a>
                </div>
            </motion.div>
            <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]">
                <EarthCanvas />
            </motion.div>
            {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className={`bg-black p-6 rounded-lg text-center ${popupType === "error" ? "text-red-500" : "text-green-500"}`}>
                        <p className="text-lg">{popupMessage}</p>
                        <button className="mt-4 px-6 py-2 bg-tertiary text-white rounded-lg" onClick={closePopup}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
