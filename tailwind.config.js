/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0f3d2e",
          dark: "#092a20",
          light: "#1b5b45",
          soft: "#e7efe9",
        },
        secondary: { DEFAULT: "#a9782a", dark: "#86601f", light: "#c49a4c" },
        gold: {
          DEFAULT: "#c49a4c",
          dark: "#a9782a",
          light: "#e6cf9a",
          pale: "#f4ead3",
        },
        ivory: "#faf7f1",
        cream: "#f3ede1",
        ink: "#1c2420",
        luxury: {
          DEFAULT: "#10231c",
          dark: "#0a1a14",
          light: "#1b3a2f",
          accent: "#faf7f1",
          gold: "#c49a4c",
        },
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
      container: {
        center: true,
        padding: { DEFAULT: "1.25rem", sm: "2rem", lg: "3rem", xl: "4rem" },
        screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1240px" },
      },
      boxShadow: {
        elegant: "0 18px 45px -22px rgba(15,61,46,0.28)",
        "elegant-lg": "0 32px 70px -28px rgba(15,61,46,0.38)",
        card: "0 10px 35px -18px rgba(28,36,32,0.25)",
      },
      letterSpacing: { widest2: "0.32em" },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1.12)" },
        },
      },
      animation: { kenburns: "kenburns 9s ease-out forwards" },
    },
  },
  plugins: [],
};
