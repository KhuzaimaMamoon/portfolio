/**
 * About.jsx
 * Simple profile image section – no repeated bio text.
 * Just a circular photo with a glow ring, placed between Hero and Skills.
 */
import React from "react";
import { motion } from "framer-motion";
import { FiUser } from "react-icons/fi";

const About = () => {
    return (
        <div className="flex justify-center py-16">
            <motion.div
                className="relative w-52 h-52 md:w-64 md:h-64"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                {/* Outer glow ring */}
                <div className="absolute -inset-2 rounded-full bg-white/[0.03] border border-white/10 animate-glowPulse" />

                {/* Image container */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/15">
                    {/* Drop your photo at client/public/profile.jpg */}
                    <img
                        src="/profile.jpg"
                        alt="Khuzaima Mamoon"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                            e.currentTarget.nextElementSibling.style.display = "flex";
                        }}
                    />
                    {/* Fallback icon (shown when no photo exists yet) */}
                    <div
                        className="absolute inset-0 hidden items-center justify-center bg-white/[0.04] text-white/20"
                        aria-hidden="true"
                    >
                        <FiUser size={72} />
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
