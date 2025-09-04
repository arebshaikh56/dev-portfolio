/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // 👈 Add this line
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // 👈 add components too
  ],
  theme: {
    extend: {},
  },
  plugins: [require("tailwind-scrollbar")],
};
