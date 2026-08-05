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
        gold: {
          DEFAULT: "#C8A96A",
          light: "#DFC088",
          dark: "#A8884A",
        },
        charcoal: {
          DEFAULT: "#2C2C2C",
          light: "#444444",
        },
        cream: {
          DEFAULT: "#FAF8F5",
          dark: "#F0EDE7",
        },
        stone: {
          custom: "#8C8070",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        luxury: "0 4px 24px rgba(0,0,0,0.08)",
        "luxury-lg": "0 8px 48px rgba(0,0,0,0.12)",
        gold: "0 4px 20px rgba(200,169,106,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
