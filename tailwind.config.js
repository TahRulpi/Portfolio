/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#fbe9f5",
        secondary: "#7b5a8e",
        tertiary: "#f3e6ff",
        "black-100": "#f7e4f3",
        "black-200": "#efdcf7",
        "white-100": "#4a2a5e",
        // "white" is remapped to plum ink for the light pink/lavender theme; use "snow" for true white
        white: "#3d1f4f",
        snow: "#ffffff",
        neon: {
          pink: "#ec4fb0",
          violet: "#a36bf2",
          cyan: "#c0569f",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 30px 80px -20px rgba(160, 80, 150, 0.35)",
        glow: "0 0 40px -6px rgba(236, 79, 176, 0.45)",
        "glow-violet": "0 0 40px -6px rgba(163, 107, 242, 0.45)",
      },
      screens: {
        xs: "450px",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) infinite",
      },
    },
  },
  plugins: [],
};
