/**
 * Experience.jsx
 * Vertical animated timeline with scroll-triggered entrance.
 * Each entry shows role, company, duration, and bullet points.
 */
import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

/* ── Experience data ── */
const EXPERIENCE = [
    {
        id: 1,
        role: "Full Stack Developer",
        type: "Freelance",
        company: "Self-Employed · Islamabad",
        duration: "Jan 2023 – Present",
        points: [
            "Built and deployed production MERN applications end-to-end, including RozVisit.",
            "Architected scalable RESTful APIs with Express.js/Node.js and managed MongoDB Atlas databases.",
            "Implemented offline-first architectures with PWA service workers and automated test suites.",
        ],
    },
    {
        id: 2,
        role: "Frontend Developer",
        type: "Remote Internship",
        company: "Unicress",
        duration: "Jul 2025 – Sep 2025",
        points: [
            "Built responsive UIs with React.js, Tailwind CSS, and Bootstrap.",
            "Integrated REST APIs and Firebase services in an agile team workflow.",
            "Collaborated on feature development, UI optimization, and cross-browser testing.",
        ],
    },
];

/* ── Animation variants ── */
const entryVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Experience = () => {
    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">My Journey</span>
                <h2 className="section-title">Experience</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    Where I've worked and what I've contributed.
                </p>
            </div>

            {/* ── Timeline ── */}
            <div className="relative max-w-3xl mx-auto">
                {/* Vertical line */}
                <motion.div
                    className="absolute left-5 top-0 bottom-0 w-px bg-white/10"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{ originY: 0 }}
                />

                {/* Timeline entries */}
                <div className="flex flex-col gap-10 pl-14 relative">
                    {EXPERIENCE.map((entry, index) => (
                        <motion.div
                            key={entry.id}
                            variants={entryVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ delay: index * 0.2 }}
                            className="relative"
                        >
                            {/* Timeline dot */}
                            <div className="absolute -left-[3.25rem] top-1 flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-black">
                                <div className="timeline-dot" style={{ width: 10, height: 10 }} />
                            </div>

                            {/* Card */}
                            <div className="glass-card p-6 hover:border-white/20 transition-all">
                                {/* Role & type badge */}
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                                    <div className="flex items-center gap-2">
                                        <FiBriefcase className="text-white/40 flex-shrink-0" size={15} />
                                        <h3 className="text-white font-bold text-lg tracking-tight">
                                            {entry.role}
                                        </h3>
                                    </div>
                                    <span className="section-tag text-xs px-3 py-0.5">{entry.type}</span>
                                </div>

                                {/* Company & duration */}
                                <p className="text-white/50 text-sm mb-1">{entry.company}</p>
                                <p className="text-white/30 text-xs font-medium uppercase tracking-wider mb-4">
                                    {entry.duration}
                                </p>

                                {/* Bullet points */}
                                <ul className="flex flex-col gap-2">
                                    {entry.points.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3 text-white/60 text-sm leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
