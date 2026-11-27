/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#090B1A",
        plum: "#21112F",
        roseAccent: "#F36B91",
        lavender: "#B8A1FF",
        champagne: "#F5D6A0",
        cloud: "#F8F5FA",
        lilac: "#A9A1B8",
        ivory: "#FFF9F5",
        softRose: "#FCE4EC",
        lavenderMist: "#F0EBFF",
        deepPlumText: "#30213D",
        roseLight: "#D94F7C",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        quote: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
      },
      boxShadow: {
        aura: "0 0 60px rgba(243, 107, 145, 0.25), 0 0 110px rgba(184, 161, 255, 0.16)",
        glass: "0 12px 40px rgba(9, 11, 26, 0.45)",
      },
    },
  },
  plugins: [],
};
