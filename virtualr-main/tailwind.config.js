/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", "sans-serif"], // Set Open Sans as the default sans-serif font
        radley: ["Radley", "serif"],
        kantumruy: ["Kantumruy Pro", "sans-serif"],
      },
      fontWeight: {
        300: "300",
        400: "400",
        500: "500",
        600: "600",
        700: "700",
        800: "800",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light"], // or any other themes you want to use
  },
};
