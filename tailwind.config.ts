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
        white: "#FFFFFF",
        royal: {
          DEFAULT: "#15273B",
          light: "#233C59",
          dark: "#0E1B2A",
        },
        blue: {
          DEFAULT: "#15273B",
          light: "#233C59",
          dark: "#0E1B2A",
          navy: "#0E1B2A",
        },
        gold: {
          DEFAULT: "#B88B3B",
          light: "#D2AF6C",
          dark: "#8F6A27",
          metallic: "#C9A45C",
        },
        charcoal: {
          DEFAULT: "#0E1B2A",
          light: "#334155",
        },
        cream: {
          DEFAULT: "#FAF8F5",
          dark: "#F1ECE3",
        },
        eucalyptus: {
          DEFAULT: "#3D5245",
          dark: "#29392F",
          light: "#577060",
        },
        olive: {
          DEFAULT: "#4E6151",
          light: "#697D6C",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      opacity: {
        "8": "0.08",
        "12": "0.12",
        "18": "0.18",
        "92": "0.92",
        "94": "0.94",
        "96": "0.96",
      },
      boxShadow: {
        luxury: "0 2px 20px rgba(14,27,42,0.05)",
        "luxury-lg": "0 12px 40px rgba(14,27,42,0.10)",
        gold: "0 4px 20px rgba(184,139,59,0.25)",
        blue: "0 4px 20px rgba(14,27,42,0.20)",
      },
    },
  },
  plugins: [],
};

export default config;
