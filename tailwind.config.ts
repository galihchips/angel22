import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        extend: {
            colors: {
                night: "#0f0c29",
                "night-2": "#16133a",
                pink: {
                    DEFAULT: "#D4537E",
                    dim: "rgba(212,83,126,0.15)",
                    border: "rgba(212,83,126,0.3)",
                    soft: "#FBEAF0",
                },
                cream: "#fdf8f5",
            },
            fontFamily: {
                sans: ["var(--font-montserrat)", "sans-serif"],
                serif: ["var(--font-montserrat)", "sans-serif"], // redirect serif ke montserrat juga
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(16px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulse: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.4" },
                },
                blink: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0" },
                },
            },
            animation: {
                fadeUp: "fadeUp 0.6s ease forwards",
                blink: "blink 1s step-end infinite",
            },
        },
    },
    plugins: [],
};

export default config;