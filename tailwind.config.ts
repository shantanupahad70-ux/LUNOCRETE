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
        // Core brand palette derived from logo
        void: "#080808",        // Deep space background
        surface: {
          1: "#111111",
          2: "#1C1C1C",
          3: "#252525",
        },
        charcoal: {
          DEFAULT: "#3A3A3A",
          light: "#4A4A4A",
          dark: "#2E2E2E",
        },
        graphite: {
          DEFAULT: "#5A5A5A",
          light: "#6E6E6E",
        },
        concrete: {
          DEFAULT: "#7A7975",
          light: "#908F8B",
        },
        silver: {
          DEFAULT: "#AEADA8",
          light: "#C4C3BE",
          pale: "#D8D7D2",
        },
        lunar: {
          DEFAULT: "#C8C7C2",
          warm: "#D2CFC8",
          cool: "#B8B9BC",
        },
        offwhite: {
          DEFAULT: "#F0EFE9",
          warm: "#F5F4EE",
          pure: "#FAFAF8",
        },
        sand: "#C9C0B0",
        mineral: "#9E9A8E",
        // Accent — warm mineral only
        travertine: "#B8A898",
        limestone: "#A8A090",
      },
      fontFamily: {
        display: ["var(--font-barlow-condensed)", "sans-serif"],
        body: ["var(--font-barlow)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        "10xl": ["10rem", { lineHeight: "1" }],
        "9xl": ["8rem", { lineHeight: "1" }],
        "8xl": ["6rem", { lineHeight: "1" }],
        "display-xl": ["clamp(4rem, 10vw, 9rem)", { lineHeight: "0.95" }],
        "display-lg": ["clamp(3rem, 7vw, 7rem)", { lineHeight: "0.98" }],
        "display-md": ["clamp(2rem, 5vw, 5rem)", { lineHeight: "1.05" }],
        "display-sm": ["clamp(1.5rem, 3.5vw, 3.5rem)", { lineHeight: "1.1" }],
      },
      letterSpacing: {
        "widest-2": "0.25em",
        "widest-3": "0.35em",
        "widest-4": "0.5em",
      },
      spacing: {
        "section": "8rem",
        "section-sm": "5rem",
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
        "38": "9.5rem",
        "42": "10.5rem",
        "46": "11.5rem",
        "50": "12.5rem",
        "120": "30rem",
        "140": "35rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      backgroundImage: {
        "concrete-texture": "url('/textures/concrete-base.jpg')",
        "lunar-radial": "radial-gradient(ellipse at center, #2A2A2A 0%, #0A0A0A 70%)",
        "lunar-surface": "radial-gradient(ellipse at 30% 40%, #1E1E1E 0%, #080808 100%)",
      },
      animation: {
        "rotate-slow": "rotate 40s linear infinite",
        "pulse-slow": "pulse 6s ease-in-out infinite",
        "float": "float 8s ease-in-out infinite",
        "scan-line": "scanLine 3s ease-in-out infinite",
        "reveal-up": "revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 1s ease forwards",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        rotate: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        revealUp: {
          from: { transform: "translateY(30px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "expo-in": "cubic-bezier(0.7, 0, 0.84, 0)",
        "circ-out": "cubic-bezier(0, 0.55, 0.45, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1200": "1200ms",
        "1500": "1500ms",
        "2000": "2000ms",
      },
      aspectRatio: {
        "4/3": "4 / 3",
        "3/4": "3 / 4",
        "3/2": "3 / 2",
        "golden": "1.618 / 1",
      },
      zIndex: {
        "60": "60",
        "70": "70",
        "80": "80",
        "90": "90",
        "100": "100",
      },
      screens: {
        "xs": "480px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};

export default config;
