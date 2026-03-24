import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d9edff",
          200: "#bce0ff",
          300: "#8eccff",
          400: "#59afff",
          500: "#338dff",
          600: "#1a6df5",
          700: "#1457e1",
          800: "#1746b6",
          900: "#193d8f",
          950: "#142757",
        },
        accent: {
          50: "#effef7",
          100: "#dafeef",
          200: "#b7fbde",
          300: "#7ef6c3",
          400: "#3ee8a1",
          500: "#15d082",
          600: "#0aab69",
          700: "#0c8756",
          800: "#0f6a46",
          900: "#0f573b",
          950: "#02311f",
        },
        navy: {
          50: "#f0f4fd",
          100: "#e4ebfa",
          200: "#cedaf6",
          300: "#b1c1ef",
          400: "#92a1e6",
          500: "#7a84db",
          600: "#6564cc",
          700: "#5653b3",
          800: "#474691",
          900: "#3d3f74",
          950: "#1a1b38",
        },
        warm: {
          50: "#fdf8ef",
          100: "#faecd9",
          200: "#f4d6b2",
          300: "#edba81",
          400: "#e4954e",
          500: "#de7a2d",
          600: "#cf6222",
          700: "#ac4b1e",
          800: "#893c20",
          900: "#6f331d",
          950: "#3c180d",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-pattern": "linear-gradient(135deg, #142757 0%, #1a6df5 50%, #0aab69 100%)",
        "cta-gradient": "linear-gradient(135deg, #1746b6 0%, #142757 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
