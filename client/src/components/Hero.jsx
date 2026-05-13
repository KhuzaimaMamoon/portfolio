/**
 * Hero.jsx
 * Full-viewport hero section with:
 * - tsparticles animated star/particle background
 * - Typewriter effect cycling through job titles
 * - Fade-in text and CTA buttons
 * - Social icon links (GitHub, LinkedIn, Email)
 */
import React, { useCallback } from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown, FiUser } from "react-icons/fi";

/* ── tsparticles configuration: floating white star field ── */
const PARTICLES_OPTIONS = {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    interactivity: {
        events: {
            onHover: { enable: true, mode: "repulse" },
            resize: true,
        },
        modes: {
            repulse: { distance: 80, duration: 0.4 },
        },
    },
    particles: {
        color: { value: "#ffffff" },
        links: {
            color: "#ffffff",
            distance: 120,
            enable: true,
            opacity: 0.05,
            width: 1,
        },
        move: {
            direction: "none",
            enable: true,
            outModes: { default: "bounce" },
            random: true,
            speed: 0.6,
            straight: false,
        },
        number: { density: { enable: true, area: 900 }, value: 80 },
        opacity: { value: { min: 0.05, max: 0.3 } },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 2.5 } },
    },
    detectRetina: true,
};

const Hero = () => {
    /* Initialize tsparticles with the slim bundle (lighter weight) */
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    /* Smooth scroll to #projects section */
    const scrollToProjects = () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    };

    /* Smooth scroll to #contact section */
    const scrollToContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* ── Particle Background ── */}
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={PARTICLES_OPTIONS}
                className="absolute inset-0 z-0"
            />

            {/* ── Radial glow in the centre ── */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)",
                }}
            />

            {/* ── Hero Content: two-column layout ── */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-20 lg:pb-0 flex flex-col-reverse lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
                {/* ── Left: Text content ── */}
                <div className="flex-1 text-center lg:text-left w-full">
                    {/* Greeting badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 text-white/50 text-sm mb-6 animate-fade-in-down"
                        style={{ animationDelay: "0s" }}
                    >
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Available for opportunities
                    </div>

                    {/* Main heading */}
                    <h1
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 animate-fade-in-up"
                        style={{ animationDelay: "0.15s", letterSpacing: "-0.03em" }}
                    >
                        Hi, I'm{" "}
                        <span className="animate-glow-pulse">Khuzaima Mamoon</span>
                    </h1>

                    {/* Typewriter subtitle */}
                    <div
                        className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white/70 mb-5 animate-fade-in-up h-10"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <Typewriter
                            options={{
                                strings: [
                                    "Full Stack Developer",
                                    "MERN Stack Specialist",
                                    "React & Node.js Engineer",
                                    "Problem Solver",
                                ],
                                autoStart: true,
                                loop: true,
                                delay: 70,
                                deleteSpeed: 40,
                            }}
                        />
                    </div>

                    {/* Bio */}
                    <p
                        className="text-white/50 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-7 leading-relaxed animate-fade-in-up"
                        style={{ animationDelay: "0.45s" }}
                    >
                        A passionate Full Stack Developer specializing in the MERN stack. I
                        build scalable, performant web apps with clean code and great user
                        experiences.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8 animate-fade-in-up"
                        style={{ animationDelay: "0.6s" }}
                    >
                        <button onClick={scrollToProjects} className="btn-primary w-full sm:w-auto justify-center">
                            View My Work
                        </button>
                        <a
                            href="/Khuzaima_Mamoon_CV.pdf"
                            download="Khuzaima_Mamoon_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline w-full sm:w-auto justify-center"
                        >
                            <FiDownload size={16} />
                            Download CV
                        </a>
                    </div>

                    {/* Social Icons */}
                    <div
                        className="flex items-center justify-center lg:justify-start gap-6 animate-fade-in-up"
                        style={{ animationDelay: "0.75s" }}
                    >
                        <a
                            href="https://github.com/KhuzaimaMamoon"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                        >
                            <FiGithub size={22} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/khuzaima-mamoon-759357277/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                        >
                            <FiLinkedin size={22} />
                        </a>
                        <a
                            href="mailto:khuzaimamamoon766@gmail.com"
                            aria-label="Email"
                            className="text-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                        >
                            <FiMail size={22} />
                        </a>
                    </div>
                </div>

                {/* ── Right: Square profile image with animations ── */}
                <motion.div
                    className="flex-shrink-0"
                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <motion.div
                        className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        whileHover={{ scale: 1.04, transition: { duration: 0.3 } }}
                    >
                        {/* Rotating glow border */}
                        <motion.div
                            className="absolute -inset-3 rounded-2xl border border-white/10"
                            style={{
                                background: "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.08), transparent, rgba(255,255,255,0.05), transparent)",
                            }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Static glow */}
                        <div className="absolute -inset-2 rounded-2xl bg-white/[0.03] border border-white/10" />

                        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/15">
                            <img
                                src="/profile.jpeg"
                                alt="Khuzaima Mamoon"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                    e.currentTarget.nextElementSibling.style.display = "flex";
                                }}
                            />
                            {/* Fallback icon */}
                            <div
                                className="absolute inset-0 hidden items-center justify-center bg-white/[0.04] text-white/20"
                                aria-hidden="true"
                            >
                                <FiUser size={80} />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* ── Scroll-down indicator ── */}
            <button
                onClick={scrollToProjects}
                aria-label="Scroll down"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/70 transition-colors animate-bounce"
            >
                <FiArrowDown size={22} />
            </button>
        </div>
    );
};

export default Hero;
