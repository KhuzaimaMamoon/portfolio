/** @type {import('tailwindcss').Config} */
export default {
    // Tell Tailwind to scan all JSX/JS files inside src/
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            // Custom font – Space Grotesk loaded via Google Fonts in index.html
            fontFamily: {
                sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
            },
            // Project color palette (dark futuristic)
            colors: {
                primary: "#000000",
                secondary: "#0a0a0a",
                panel: "#111111",
                accent: "#ffffff",
                muted: "#a0a0a0",
                border: "rgba(255,255,255,0.08)",
            },
            // Custom keyframe animations
            keyframes: {
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                glowPulse: {
                    "0%, 100%": { boxShadow: "0 0 5px rgba(255,255,255,0.1)" },
                    "50%": { boxShadow: "0 0 20px rgba(255,255,255,0.3)" },
                },
            },
            animation: {
                fadeInUp: "fadeInUp 0.6s ease forwards",
                glowPulse: "glowPulse 3s ease-in-out infinite",
            },
        },
    },
    plugins: [],
};
