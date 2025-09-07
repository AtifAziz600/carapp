/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#101828",
        secondary: "#0F172B",
        button : {
          100: "#8b0000",
          200: "#ff0000",
        },
        text: {
          100: "#101828",
          200: "#C70000",
          300: "#7F7F7F",
          400: "#F5F5F5",
          500: "#FFFFFF",
        }
      }
    },
  },
  plugins: [],
}