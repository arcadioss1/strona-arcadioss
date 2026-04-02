/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navbarBg: "##000f5b", // <- teraz możesz używać 'bg-navbarBg'
      },
    },
  },
  plugins: [],
};
