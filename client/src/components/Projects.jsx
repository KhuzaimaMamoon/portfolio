/**
 * Projects.jsx
 * Showcases 5 real GitHub projects in glassmorphism cards with:
 * - Tech stack badge pills
 * - Live Demo & GitHub buttons
 * - Framer Motion slide-up scroll animation
 * - Hover: card lifts + white glow border
 */
import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

/* ── Real project data from KhuzaimaMamoon's GitHub ── */
const PROJECTS = [
    {
        id: 1,
        name: "Eventora",
        subtitle: "MERN Event Management System",
        description:
            "A full-stack event management platform built with the MERN stack. Users can create, view, update, and delete events with a clean responsive UI. Features REST APIs powered by Express & Node.js and a MongoDB database integration.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS"],
        github: "https://github.com/KhuzaimaMamoon/Eventora-MERN-main",
        live: "#",
        emoji: "🎉",
    },
    {
        id: 2,
        name: "MERN Estate",
        subtitle: "Real Estate Web Application",
        description:
            "A full-stack real estate marketplace where users can browse, search, and manage property listings. Includes JWT authentication, image uploads, search & filter by price/location, and like & comment features.",
        tech: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS"],
        github: "https://github.com/KhuzaimaMamoon/mern-estate-main",
        live: "#",
        emoji: "🏡",
    },
    {
        id: 3,
        name: "Talent IQ",
        subtitle: "AI-Powered Talent Matching Platform",
        description:
            "An intelligent hiring platform connecting talent with opportunities. Features candidate & recruiter profiles, job posting & application system, AI-based talent matching, and a dashboard for managing applications — built with Next.js and the MERN stack.",
        tech: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS", "Axios"],
        github: "https://github.com/KhuzaimaMamoon/Talent-IQ-master",
        live: "#",
        emoji: "🚀",
    },
    {
        id: 4,
        name: "Orderly Bite",
        subtitle: "Food Ordering Web Application",
        description:
            "A modern food ordering frontend built with React and Vite. Features a clean product browsing experience with React Router navigation, responsive layout, and a fast Vite-powered development workflow.",
        tech: ["React.js", "Vite", "React Router", "JavaScript", "CSS"],
        github: "https://github.com/KhuzaimaMamoon/Orderly_bite",
        live: "#",
        emoji: "🍔",
    },
    {
        id: 5,
        name: "Crypto Dashboard",
        subtitle: "Cryptocurrency Market Tracker",
        description:
            "A React-based dashboard for viewing live cryptocurrency data in a stylish and modern UI. Built with Vite for blazing-fast performance and React Router for seamless navigation across different coin views.",
        tech: ["React.js", "Vite", "React Router", "JavaScript", "CSS"],
        github: "https://github.com/KhuzaimaMamoon/Crypto_Dashboard",
        live: "#",
        emoji: "📊",
    },
];

/* ── Framer Motion variants ── */
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Projects = () => {
    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">What I've built</span>
                <h2 className="section-title">Featured Projects</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    A selection of real-world projects from my GitHub.
                </p>
            </div>

            {/* ── Projects Grid ── */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {PROJECTS.map((project) => (
                    <motion.article
                        key={project.id}
                        variants={cardVariants}
                        className="glass-card p-6 flex flex-col group"
                    >
                        {/* Project emoji icon */}
                        <div className="text-4xl mb-4">{project.emoji}</div>

                        {/* Title & subtitle */}
                        <h3 className="text-white font-bold text-xl mb-1 tracking-tight">
                            {project.name}
                        </h3>
                        <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-3">
                            {project.subtitle}
                        </p>

                        {/* Description */}
                        <p className="text-white/60 text-sm leading-relaxed mb-5 flex-1">
                            {project.description}
                        </p>

                        {/* Tech badge pills */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                            {project.tech.map((t) => (
                                <span key={t} className="badge">
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-3 mt-auto">
                            {/* GitHub button */}
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-white/60 hover:text-white hover:border-white/30 text-sm font-medium transition-all duration-200"
                                aria-label={`${project.name} GitHub repository`}
                            >
                                <FiGithub size={15} />
                                GitHub
                            </a>

                            {/* Live demo button – only shown when a real URL exists */}
                            {project.live !== "#" && (
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all duration-200"
                                    aria-label={`${project.name} live demo`}
                                >
                                    <FiExternalLink size={14} />
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </motion.div>

            {/* ── GitHub CTA ── */}
            <motion.div
                className="text-center mt-14"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <a
                    href="https://github.com/KhuzaimaMamoon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline inline-flex"
                >
                    <FiGithub size={17} />
                    View All Projects on GitHub
                </a>
            </motion.div>
        </section>
    );
};

export default Projects;
