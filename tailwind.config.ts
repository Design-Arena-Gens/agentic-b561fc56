import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FCFAF6",
        gold: "#C79A56",
        grape: "#4A3041",
        sage: "#6E7E5F",
        coral: "#E6B89C",
        gradientStart: "#FFFDF7",
        gradientEnd: "#FAF4E8"
      },
      fontFamily: {
        display: ["Marcellus", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        halo: "0 30px 60px rgba(199, 154, 86, 0.25)",
        card: "0 20px 50px rgba(74, 48, 65, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
