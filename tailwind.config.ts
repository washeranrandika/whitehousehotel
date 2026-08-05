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
          DEFAULT: "#1E3A8A",
          light: "#2563EB",
          dark: "#0F2942",
        },
        blue: {
          DEFAULT: "#1E3A8A",
          light: "#2563EB",
          dark: "#0F2942",
          navy: "#0A192F",
        },
        gold: {
          DEFAULT: "#C8A96A",
          light: "#E2C889",
          dark: "#A8884A",
          metallic: "#D4AF37",
        },
        charcoal: {
          DEFAULT: "#0F2942", // Royal Navy Blue dark tone
          light: "#1E3A8A",
        },
        cream: {
          DEFAULT: "#F8FAFC", // Ice white with subtle blue warmth
          dark: "#F1F5F9",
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
        luxury: "0 4px 24px rgba(30,58,138,0.08)",
        "luxury-lg": "0 8px 48px rgba(30,58,138,0.14)",
        gold: "0 4px 20px rgba(200,169,106,0.3)",
        blue: "0 4px 20px rgba(30,58,138,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
