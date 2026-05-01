/**
 * Footer.jsx
 * Minimal dark footer with social links and copyright.
 */
import React from "react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const SOCIAL = [
    {
        label: "GitHub",
        href: "https://github.com/KhuzaimaMamoon",
        icon: <FiGithub size={17} />,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/khuzaima-mamoon-759357277/",
        icon: <FiLinkedin size={17} />,
    },
    {
        label: "Email",
        href: "mailto:khuzaimamamoon766@gmail.com",
        icon: <FiMail size={17} />,
    },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-white/[0.06] bg-[#050505]">
            <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Left: branding */}
                <div className="text-center sm:text-left">
                    <p className="text-white/70 text-sm font-medium">
                        Designed &amp; Built by{" "}
                        <span className="text-white font-semibold">Khuzaima Mamoon</span>
                    </p>
                    <p className="text-white/30 text-xs mt-1">
                        &copy; {year} Khuzaima Mamoon. All rights reserved.
                    </p>
                </div>

                {/* Right: social icons */}
                <div className="flex items-center gap-5">
                    {SOCIAL.map(({ label, href, icon }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith("mailto") ? "_self" : "_blank"}
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="text-white/30 hover:text-white transition-colors duration-200"
                        >
                            {icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
