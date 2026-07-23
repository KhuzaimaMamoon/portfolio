/**
 * About.jsx
 * Bio section highlighting Quaid-e-Azam University, RozVisit SaaS,
 * internship experience, and engineering philosophy.
 */
import React from "react";
import { motion } from "framer-motion";
import { FiCode, FiCpu, FiAward } from "react-icons/fi";

const About = () => {
    return (
        <section id="about-me" className="section-container pt-8 pb-16">
            <div className="text-center mb-12">
                <span className="section-tag">Who I Am</span>
                <h2 className="section-title">About Me</h2>
                <div className="section-divider" />
            </div>

            <motion.div
                className="max-w-4xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {/* Background glow accent */}
                <div
                    className="absolute -right-20 -top-20 w-64 h-64 rounded-full pointer-events-none"
                    style={{
                        background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)",
                    }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Bio Paragraphs */}
                    <div className="lg:col-span-12 flex flex-col gap-5 text-white/80 text-base md:text-lg leading-relaxed">
                        <p>
                            I'm a final-year BS Information Technology student at <span className="text-white font-semibold">Quaid-e-Azam University</span> and a full stack developer focused on the MERN stack.
                        </p>
                        <p>
                            Most recently I designed, built, and shipped <a href="https://rozvisit.com" target="_blank" rel="noopener noreferrer" className="text-white font-semibold underline underline-offset-4 decoration-white/30 hover:decoration-white transition-all">RozVisit</a> — a live SaaS platform solving a real problem: helping people working abroad stay genuinely connected to their parents' care in Pakistan. I handled everything solo — architecture, backend, frontend, testing, deployment, and production operations.
                        </p>
                        <p>
                            I also completed a Frontend Developer internship at <span className="text-white font-semibold">Unicress</span>, and built several other full-stack applications including a university ERP system built with a 4-person team.
                        </p>
                        <p className="text-white/90 font-medium italic border-l-2 border-white/20 pl-4 py-1 mt-1">
                            "I care about writing code that's tested, documented, and honest — software people can actually rely on."
                        </p>
                    </div>
                </div>

                {/* Key Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/[0.08]">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                        <FiCpu className="text-white/60 text-xl flex-shrink-0" />
                        <div>
                            <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Degree</p>
                            <p className="text-sm text-white font-medium">BS IT (Final Year)</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                        <FiAward className="text-white/60 text-xl flex-shrink-0" />
                        <div>
                            <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Featured Work</p>
                            <p className="text-sm text-white font-medium">RozVisit Live SaaS</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                        <FiCode className="text-white/60 text-xl flex-shrink-0" />
                        <div>
                            <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Primary Stack</p>
                            <p className="text-sm text-white font-medium">MERN + React 18</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
