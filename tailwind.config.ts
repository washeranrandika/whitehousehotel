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
          DEFAULT: "#0056B3",
          light: "#0066D6",
          dark: "#003875",
        },
        blue: {
          DEFAULT: "#0056B3",
          light: "#0066D6",
          dark: "#003875",
          navy: "#0A1F38",
        },
        gold: {
          DEFAULT: "#E5A800",
          light: "#FFD034",
          dark: "#C88900",
          metallic: "#F5B800",
        },
        charcoal: {
          DEFAULT: "#0A1F38",
          light: "#0056B3",
        },
        cream: {
          DEFAULT: "#F8FAFC",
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
        luxury: "0 4px 24px rgba(0,86,179,0.08)",
        "luxury-lg": "0 8px 48px rgba(0,86,179,0.14)",
        gold: "0 4px 20px rgba(229,168,0,0.35)",
        blue: "0 4px 20px rgba(0,86,179,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
