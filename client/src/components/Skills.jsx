/**
 * Skills.jsx
 * Scroll-triggered glassmorphism skill cards organized into 7 distinct groups:
 * Languages, Frontend, Backend, Databases, Testing, DevOps & Cloud, Tools.
 */
import React from "react";
import { motion } from "framer-motion";
import {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub,
    FaBootstrap, FaFire, FaTerminal, FaShieldAlt,
} from "react-icons/fa";
import {
    SiJavascript, SiTypescript, SiTailwindcss, SiRedux, SiExpress,
    SiMongodb, SiMongoose, SiPostman, SiVercel, SiVite,
    SiJsonwebtokens, SiNextdotjs, SiJest,
    SiGithubactions, SiCloudinary, SiRender,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbCloudUpload, TbDatabase, TbTestPipe } from "react-icons/tb";

/* ── Categorized skills matching exact requirements ── */
const SKILL_CATEGORIES = [
    {
        title: "Languages",
        emoji: "💻",
        skills: [
            { name: "JavaScript (ES6+)", icon: <SiJavascript />, color: "#f7df1e" },
            { name: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
            { name: "HTML5", icon: <FaHtml5 />, color: "#e34f26" },
            { name: "CSS3", icon: <FaCss3Alt />, color: "#1572b6" },
        ],
    },
    {
        title: "Frontend",
        emoji: "🎨",
        skills: [
            { name: "React.js", icon: <FaReact />, color: "#61dafb" },
            { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
            { name: "Redux Toolkit", icon: <SiRedux />, color: "#764abc" },
            { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8" },
            { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952b3" },
            { name: "Vite", icon: <SiVite />, color: "#646cff" },
            { name: "PWA / Service Workers", icon: <TbCloudUpload />, color: "#10b981" },
        ],
    },
    {
        title: "Backend",
        emoji: "⚙️",
        skills: [
            { name: "Node.js", icon: <FaNodeJs />, color: "#68a063" },
            { name: "Express.js", icon: <SiExpress />, color: "#ffffff" },
            { name: "REST APIs", icon: <SiJsonwebtokens />, color: "#f59e0b" },
            { name: "JWT Authentication", icon: <SiJsonwebtokens />, color: "#e879f9" },
            { name: "Role-Based Access Control", icon: <FaShieldAlt />, color: "#3b82f6" },
        ],
    },
    {
        title: "Databases",
        emoji: "🗄️",
        skills: [
            { name: "MongoDB", icon: <SiMongodb />, color: "#4db33d" },
            { name: "Mongoose", icon: <SiMongoose />, color: "#880000" },
            { name: "MongoDB Atlas", icon: <SiMongodb />, color: "#00ed64" },
            { name: "IndexedDB", icon: <TbDatabase />, color: "#a855f7" },
        ],
    },
    {
        title: "Testing",
        emoji: "🧪",
        skills: [
            { name: "Jest", icon: <SiJest />, color: "#c21325" },
            { name: "Supertest", icon: <TbTestPipe />, color: "#ec4899" },
            { name: "Playwright (E2E)", icon: <TbTestPipe />, color: "#2ead33" },
        ],
    },
    {
        title: "DevOps & Cloud",
        emoji: "☁️",
        skills: [
            { name: "GitHub Actions (CI/CD)", icon: <SiGithubactions />, color: "#2088ff" },
            { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },
            { name: "Render", icon: <SiRender />, color: "#ffffff" },
            { name: "Cloudinary", icon: <SiCloudinary />, color: "#3448c5" },
            { name: "Firebase", icon: <FaFire />, color: "#ffca28" },
        ],
    },
    {
        title: "Tools",
        emoji: "🛠️",
        skills: [
            { name: "Git", icon: <FaGitAlt />, color: "#f05032" },
            { name: "GitHub", icon: <FaGithub />, color: "#ffffff" },
            { name: "Postman", icon: <SiPostman />, color: "#ef5b25" },
            { name: "VS Code", icon: <VscVscode />, color: "#007acc" },
        ],
    },
];

/* ── Framer Motion variants ── */
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const skillItemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
};

const Skills = () => {
    return (
        <section className="section-container">
            {/* ── Section Header ── */}
            <div className="text-center mb-16">
                <span className="section-tag">Technical Proficiency</span>
                <h2 className="section-title">Tech Stack & Skills</h2>
                <div className="section-divider" />
                <p className="section-subtitle mt-4">
                    Languages, frameworks, testing suites, and tools I build production systems with.
                </p>
            </div>

            {/* ── Skill Category Grid ── */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {SKILL_CATEGORIES.map((category) => (
                    <motion.div
                        key={category.title}
                        variants={cardVariants}
                        className="glass-card p-6 flex flex-col hover:border-white/20 transition-all duration-300"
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
                            className="flex flex-wrap gap-2.5"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.05 }}
                        >
                            {category.skills.map((skill) => (
                                <motion.li
                                    key={skill.name}
                                    variants={skillItemVariants}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06] transition-all duration-200 cursor-default group"
                                >
                                    {/* Icon */}
                                    <span
                                        className="text-base transition-transform duration-200 group-hover:scale-110"
                                        style={{ color: skill.color }}
                                    >
                                        {skill.icon}
                                    </span>
                                    <span className="text-white/80 text-xs font-medium group-hover:text-white transition-colors">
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
