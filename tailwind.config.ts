import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        "near-black": "#0A0A0A",
        cream: "#EFEEE9",
        white: "#FFFFFF",
        "soft-gray": "#A3A3A3",
        "border-gray": "rgba(255,255,255,0.15)",
        "border-dark": "rgba(0,0,0,0.12)",
      },
      fontFamily: {
        sans: [
          '"Helvetica Neue"',
          '"Helvetica Neue ME"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-mobile": "clamp(3rem, 14vw, 6rem)",
        "display-tablet": "clamp(5rem, 10vw, 9rem)",
        "display-desktop": "clamp(7rem, 11vw, 12rem)",
      },
      letterSpacing: {
        tightest2: "-0.06em",
        tightest3: "-0.04em",
      },
      transitionDuration: {
        250: "250ms",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
