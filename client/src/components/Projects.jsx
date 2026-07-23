/**
 * Projects.jsx
 * Showcases projects with RozVisit as the featured centerpiece production SaaS platform,
 * followed by CampusFlow, Talent IQ, MERN Estate, and Eventora.
 */
import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCheckCircle, FiShield, FiZap } from "react-icons/fi";

/* ── Featured RozVisit Project Data ── */
const ROZVISIT_PROJECT = {
    title: "RozVisit — Production Care Coordination Platform",
    subtitle: "Live SaaS · Solo Founder & Developer",
    live: "https://rozvisit.com",
    github: "https://github.com/KhuzaimaMamoon/rozvisit",
    description:
        "A production platform that lets overseas Pakistanis book verified caregivers for their aging parents back home — with photo proof, health checklists, and consent recorded in the parent's own words.",
    highlights: [
        "Offline-first PWA — caregivers capture visit proof without internet, using IndexedDB queuing and service workers; syncs automatically and reconciles idempotently on reconnect",
        "Three role-based portals (client, caregiver, admin) with JWT auth and role-scoped HttpOnly refresh cookies",
        "Three-gate caregiver verification workflow: identity, interview, references",
        "Weekly scheduling engine with plan-based allowance enforcement and automatic reminder/carry-forward logic",
        "83 Jest/Supertest tests + 65 Playwright E2E tests across desktop, tablet, and mobile — validated via GitHub Actions CI",
        "Deployed on Vercel + Render + MongoDB Atlas with a custom domain, SSL, and transactional email delivery",
    ],
    tech: [
        "React 18",
        "Vite",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Cloudinary",
        "Jest",
        "Supertest",
        "Playwright",
        "GitHub Actions",
        "Vercel",
        "Render",
        "PWA",
        "Service Workers",
        "IndexedDB",
    ],
};

/* ── Secondary GitHub Projects ── */
const SECONDARY_PROJECTS = [
    {
        id: 1,
        name: "CampusFlow",
        subtitle: "MERN University ERP & OBE Management System",
        description:
            "A comprehensive Outcome-Based Education (OBE) & University ERP system designed for academic workflow automation. Built as a Final Year Project with a team of 4.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS"],
        github: "https://github.com/KhuzaimaMamoon/CampusFlow",
        live: "#",
        badge: "Final Year Project · Team of 4",
        emoji: "🎓",
    },
    {
        id: 2,
        name: "Talent IQ",
        subtitle: "AI-Powered Talent Matching Platform",
        description:
            "An intelligent hiring platform connecting talent with opportunities. Features candidate & recruiter profiles, job posting & application system, AI-based talent matching, and a dashboard for managing applications.",
        tech: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS", "Axios"],
        github: "https://github.com/KhuzaimaMamoon/Talent-IQ-master",
        live: "#",
        emoji: "🚀",
    },
    {
        id: 3,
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
        id: 4,
        name: "Eventora",
        subtitle: "MERN Event Management System",
        description:
            "A full-stack event management platform built with the MERN stack. Users can create, view, update, and delete events with a clean responsive UI. Features REST APIs powered by Express & Node.js and MongoDB database integration.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Tailwind CSS"],
        github: "https://github.com/KhuzaimaMamoon/Eventora-MERN-main",
        live: "#",
        emoji: "🎉",
    },
];

/* ── Animation Variants ── */
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Projects = () => {
    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">What I've Built</span>
                <h2 className="section-title">Featured Projects</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    Production applications and full-stack software systems.
                </p>
            </div>

            {/* ── Centerpiece Featured Project Card: RozVisit ── */}
            <motion.div
                className="mb-14"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                <div className="glass-card p-8 md:p-10 border-2 border-white/20 hover:border-white/40 transition-all duration-300 relative overflow-hidden bg-gradient-to-b from-white/[0.04] to-black">
                    {/* Glowing background accent */}
                    <div
                        className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
                        style={{
                            background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
                        }}
                    />

                    {/* Top status bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider uppercase">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            <span>Featured Production SaaS</span>
                        </div>
                        <span className="text-white/40 text-xs font-medium tracking-wide">
                            {ROZVISIT_PROJECT.subtitle}
                        </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                        {ROZVISIT_PROJECT.title}
                    </h3>

                    <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-6 max-w-4xl">
                        {ROZVISIT_PROJECT.description}
                    </p>

                    {/* Key Highlights Bullet Points */}
                    <div className="mb-8 p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                        <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4 flex items-center gap-2">
                            <FiZap className="text-white/70" /> Key Engineering Highlights
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {ROZVISIT_PROJECT.highlights.map((highlight, index) => (
                                <li key={index} className="flex items-start gap-3 text-white/70 text-sm leading-relaxed">
                                    <FiCheckCircle className="text-white/90 mt-1 flex-shrink-0" size={16} />
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="mb-8">
                        <span className="text-xs font-semibold text-white/40 uppercase tracking-wider block mb-3">
                            Technologies & Infrastructure
                        </span>
                        <div className="flex flex-wrap gap-2">
                            {ROZVISIT_PROJECT.tech.map((t) => (
                                <span
                                    key={t}
                                    className="px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-white/80 text-xs font-medium hover:border-white/25 hover:text-white transition-colors"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-white/[0.08]">
                        <a
                            href={ROZVISIT_PROJECT.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm px-6 py-3 justify-center"
                            aria-label="RozVisit Live Website"
                        >
                            <FiExternalLink size={16} />
                            Visit Live Platform (rozvisit.com)
                        </a>
                        <a
                            href={ROZVISIT_PROJECT.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline text-sm px-6 py-3 justify-center"
                            aria-label="RozVisit GitHub Repository"
                        >
                            <FiGithub size={17} />
                            View Source Code on GitHub
                        </a>
                    </div>
                </div>
            </motion.div>

            {/* ── Secondary Projects Grid ── */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-white/60 uppercase tracking-wider mb-6">
                    Other Full Stack Applications
                </h3>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {SECONDARY_PROJECTS.map((project) => (
                    <motion.article
                        key={project.id}
                        variants={cardVariants}
                        className="glass-card p-6 flex flex-col group hover:border-white/30 transition-all duration-300"
                    >
                        {/* Header icon & badge */}
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-3xl">{project.emoji}</span>
                            {project.badge && (
                                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/70 border border-white/15">
                                    {project.badge}
                                </span>
                            )}
                        </div>

                        {/* Title & Subtitle */}
                        <h4 className="text-white font-bold text-xl mb-1 tracking-tight">
                            {project.name}
                        </h4>
                        <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-3">
                            {project.subtitle}
                        </p>

                        {/* Description */}
                        <p className="text-white/60 text-sm leading-relaxed mb-5 flex-1">
                            {project.description}
                        </p>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                            {project.tech.map((t) => (
                                <span key={t} className="badge">
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* GitHub button */}
                        <div className="mt-auto">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-white/70 hover:text-white hover:border-white/30 text-sm font-medium transition-all duration-200"
                                aria-label={`${project.name} GitHub repository`}
                            >
                                <FiGithub size={15} />
                                View on GitHub
                            </a>
                        </div>
                    </motion.article>
                ))}
            </motion.div>

            {/* ── GitHub Profile CTA ── */}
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
                    Explore All Repositories on GitHub
                </a>
            </motion.div>
        </section>
    );
};

export default Projects;
