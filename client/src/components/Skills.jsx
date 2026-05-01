/**
 * Skills.jsx
 * Scroll-triggered glassmorphism skill cards, grouped by category,
 * with Framer Motion staggered entrance animations and react-icons.
 */
import React from "react";
import { motion } from "framer-motion";
import {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub,
    FaBootstrap, FaFire,
} from "react-icons/fa";
import {
    SiJavascript, SiTailwindcss, SiRedux, SiExpress,
    SiMongodb, SiMongoose, SiPostman, SiVercel, SiVite,
    SiJsonwebtokens,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiNpm } from "react-icons/di";

/* ── Skill categories with icons and colors ── */
const SKILL_CATEGORIES = [
    {
        title: "Frontend",
        emoji: "🎨",
        skills: [
            { name: "React.js", icon: <FaReact />, color: "#61dafb" },
            { name: "HTML5", icon: <FaHtml5 />, color: "#e34f26" },
            { name: "CSS3", icon: <FaCss3Alt />, color: "#1572b6" },
            { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
            { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8" },
            { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952b3" },
            { name: "Redux", icon: <SiRedux />, color: "#764abc" },
        ],
    },
    {
        title: "Backend",
        emoji: "⚙️",
        skills: [
            { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },
            { name: "Express.js", icon: <SiExpress />, color: "#ffffff" },
            { name: "REST APIs", icon: <SiJsonwebtokens />, color: "#f59e0b" },
            { name: "JWT Auth", icon: <SiJsonwebtokens />, color: "#e879f9" },
        ],
    },
    {
        title: "Database",
        emoji: "🗄️",
        skills: [
            { name: "MongoDB", icon: <SiMongodb />, color: "#4db33d" },
            { name: "Mongoose", icon: <SiMongoose />, color: "#880000" },
            { name: "Firebase", icon: <FaFire />, color: "#ffca28" },
        ],
    },
    {
        title: "Tools",
        emoji: "🛠️",
        skills: [
            { name: "Git", icon: <FaGitAlt />, color: "#f05032" },
            { name: "GitHub", icon: <FaGithub />, color: "#ffffff" },
            { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },
            { name: "Vite", icon: <SiVite />, color: "#646cff" },
            { name: "Postman", icon: <SiPostman />, color: "#ef5b25" },
            { name: "VS Code", icon: <VscVscode />, color: "#007acc" },
            { name: "npm", icon: <DiNpm />, color: "#cb3837" },
        ],
    },
];

/* ── Framer Motion variants ── */
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const skillItemVariants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

const Skills = () => {
    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">What I work with</span>
                <h2 className="section-title">Tech Stack & Skills</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    Technologies I use to build modern, scalable applications.
                </p>
            </div>

            {/* ── Skill Category Grid ── */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
            >
                {SKILL_CATEGORIES.map((category) => (
                    <motion.div
                        key={category.title}
                        variants={cardVariants}
                        className="glass-card p-6"
                    >
                        {/* Category header */}
                        <div className="flex items-center gap-3 mb-5">
                            <span className="text-xl">{category.emoji}</span>
                            <h3 className="text-white font-semibold text-lg tracking-tight">
                                {category.title}
                            </h3>
                        </div>

                        {/* Skill pills */}
                        <motion.ul
                            className="flex flex-wrap gap-3"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                        >
                            {category.skills.map((skill) => (
                                <motion.li
                                    key={skill.name}
                                    variants={skillItemVariants}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200 cursor-default group"
                                >
                                    {/* Coloured icon */}
                                    <span
                                        className="text-base transition-transform duration-200 group-hover:scale-110"
                                        style={{ color: skill.color }}
                                    >
                                        {skill.icon}
                                    </span>
                                    <span className="text-white/70 text-sm font-medium group-hover:text-white transition-colors">
                                        {skill.name}
                                    </span>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
