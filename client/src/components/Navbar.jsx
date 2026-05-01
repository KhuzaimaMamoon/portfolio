/**
 * Navbar.jsx
 * Fixed top navigation bar that:
 * - Becomes glassmorphic on scroll
 * - Highlights the active section using IntersectionObserver
 * - Shows a hamburger drawer on mobile
 */
import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

/* Navigation link data */
const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

const Navbar = () => {
    /* scrolled – whether user has scrolled more than 20px */
    const [scrolled, setScrolled] = useState(false);
    /* activeSection – id of the currently visible section */
    const [activeSection, setActiveSection] = useState("about");
    /* menuOpen – mobile drawer state */
    const [menuOpen, setMenuOpen] = useState(false);

    /* ── Scroll handler: toggle glassmorphism ── */
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* ── IntersectionObserver: track visible section ── */
    useEffect(() => {
        const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
        const observers = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActiveSection(id);
                },
                { threshold: 0.4 }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    /* ── Close drawer on ESC key ── */
    useEffect(() => {
        const handleKey = (e) => e.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    /* Smooth scroll helper */
    const handleNavClick = (href) => {
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            {/* ── Main Navbar ── */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? "bg-black/70 backdrop-blur-xl border-b border-white/[0.06] shadow-lg"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
                    {/* Logo */}
                    <a
                        href="#about"
                        onClick={() => handleNavClick("#about")}
                        className="text-white font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
                        aria-label="Khuzaima Mamoon – Home"
                    >
                        <span className="text-white">KM</span>
                        <span className="text-white/30 font-light ml-2 text-sm hidden sm:inline">
                            / Full Stack Dev
                        </span>
                    </a>

                    {/* Desktop Nav Links */}
                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map(({ label, href }) => {
                            const sectionId = href.replace("#", "");
                            const isActive = activeSection === sectionId;
                            return (
                                <li key={label}>
                                    <button
                                        onClick={() => handleNavClick(href)}
                                        className={`text-sm font-medium transition-all duration-300 relative pb-0.5 ${isActive ? "text-white" : "text-white/50 hover:text-white"
                                            }`}
                                    >
                                        {label}
                                        {/* Active underline indicator */}
                                        <span
                                            className={`absolute bottom-0 left-0 w-full h-px bg-white transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0"
                                                }`}
                                        />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop CTA */}
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavClick("#contact");
                        }}
                        className="hidden md:inline-flex btn-primary text-sm px-5 py-2"
                    >
                        Hire Me
                    </a>

                    {/* Mobile hamburger button */}
                    <button
                        className="md:hidden text-white/70 hover:text-white transition-colors p-2"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                    >
                        {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </nav>

            {/* ── Mobile Drawer Overlay ── */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* ── Mobile Drawer Panel ── */}
            <div
                className={`fixed top-0 right-0 h-full w-72 z-50 bg-[#0a0a0a] border-l border-white/[0.08] transform transition-transform duration-300 ease-in-out md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Drawer header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
                    <span className="text-white font-bold tracking-tight">KM</span>
                    <button
                        onClick={() => setMenuOpen(false)}
                        className="text-white/60 hover:text-white transition-colors"
                        aria-label="Close menu"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                {/* Drawer links */}
                <ul className="flex flex-col gap-1 p-6">
                    {NAV_LINKS.map(({ label, href }) => {
                        const sectionId = href.replace("#", "");
                        const isActive = activeSection === sectionId;
                        return (
                            <li key={label}>
                                <button
                                    onClick={() => handleNavClick(href)}
                                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                            ? "bg-white/10 text-white"
                                            : "text-white/50 hover:bg-white/5 hover:text-white"
                                        }`}
                                >
                                    {label}
                                </button>
                            </li>
                        );
                    })}
                    {/* Contact CTA in drawer */}
                    <li className="mt-4">
                        <a
                            href="#contact"
                            onClick={() => handleNavClick("#contact")}
                            className="btn-primary w-full justify-center text-sm"
                        >
                            Hire Me
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default Navbar;
