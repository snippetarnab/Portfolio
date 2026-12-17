import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "44rem" },
      keyframes: {
        wave: {
          "0%,100%": { transform: "rotate(0)" },
          "25%": { transform: "rotate(18deg)" },
          "50%": { transform: "rotate(-8deg)" },
          "75%": { transform: "rotate(14deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
