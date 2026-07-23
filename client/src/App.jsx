/**
 * App.jsx – Root application component.
 * Renders the full single-page portfolio layout:
 * Navbar → Hero → Skills → Projects → Experience → Contact → Footer.
 */
import React from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
    return (
        <div className="bg-black text-white min-h-screen">
            {/* Toast notification container (contact form feedback) */}
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: "#111111",
                        color: "#ffffff",
                        border: "1px solid rgba(255,255,255,0.1)",
                        fontFamily: "'Space Grotesk', sans-serif",
                    },
                    success: {
                        iconTheme: { primary: "#fff", secondary: "#000" },
                    },
                    error: {
                        iconTheme: { primary: "#ff4444", secondary: "#000" },
                    },
                }}
            />

            {/* Fixed navigation bar */}
            <Navbar />

            {/* Main sections */}
            <main>
                {/* ── Hero & Bio ── */}
                <section id="about">
                    <Hero />
                    <About />
                </section>

                {/* ── Skills ── */}
                <section id="skills">
                    <Skills />
                </section>

                {/* ── Projects ── */}
                <section id="projects">
                    <Projects />
                </section>

                {/* ── Experience ── */}
                <section id="experience">
                    <Experience />
                </section>

                {/* ── Contact ── */}
                <section id="contact">
                    <Contact />
                </section>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default App;
