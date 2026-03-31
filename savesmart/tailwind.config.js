/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#06b6d4",
        secondary: "#a855f7",
        darkbg: "#0f172a",
        card: "#111827",
      },
      boxShadow: {
        neon: "0 0 20px rgba(168,85,247,0.6)",
      },
    },
  },
  plugins: [],
};