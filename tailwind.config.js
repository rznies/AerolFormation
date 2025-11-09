/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#1388e7",
        "background-light": "#f6f7f8",
        "background-dark": "#101a22",
      },
    },
  },
  plugins: [],
}
