export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        mint: "#64B9A4",
        lavender: "#B5A3E6",
        cream: "#F7F9F6",
        teal: "#334C4B",
        peach: "#F5C8B8",
        deep: "#253F3D",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
      borderRadius: { card: "20px" },
      boxShadow: { soft: "0 10px 30px rgba(51,76,75,.08)" },
    },
  },
  plugins: [],
};
