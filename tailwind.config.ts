import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "bg-0": "#0b0a08",
        gold: "#d4a017",
        "gold-light": "#e8c25f",
        "gold-deep": "#a67c12",
        rust: "#8a3418",
        cream: "#f2e8d5",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        script: ["var(--font-script)"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.12), rgba(11,10,8,0) 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
