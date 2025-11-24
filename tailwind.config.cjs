/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src//*.{ts,tsx,js,jsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          900: "#0f0e3b",
          800: "#19175d",
          700: "#1b1a6a",
          500: "#3230c1"
        }
      }
    }
  },
  plugins: []
}