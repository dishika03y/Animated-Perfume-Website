import { MdLight } from "react-icons/md";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        light: {
          bg: "#FFF9F5",
          primary: "#E4B7A0",
          secondary: "#C89B7B",
          text: "#2E2E2E",
          hover: "#F2D5C4",
        },
        dark: {
          bg: "#141010",
          primary: "#D1A054",
          secondary: "#7E5A6F",
          text: "#F5EDE6",
          secondaryText: "gray-700",
          hover: "#E0C48F",
        },
      },

      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        varela: ["Varela Round", "sans-serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
          "2xl": "6rem",
        },
      },
    },
  },
  plugins: [],
};
