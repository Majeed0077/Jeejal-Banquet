/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7F2",
        maroon: "#6B1D2A",
        gold: "#D6B36A",
        ink: "#1F1F1F",
        green: "#2E7D32"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(31, 31, 31, 0.08)",
        card: "0 8px 18px rgba(31, 31, 31, 0.12)",
      },
      borderRadius: {
        xl: "16px",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "ajrak": "url('/patterns/ajrak.svg')",
      }
    },
  },
  plugins: [],
};
