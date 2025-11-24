/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#3230c1",
          600: "#1b1a6a",
          700: "#19175d",
        }
      }
    },
  },
  plugins: [],
};
