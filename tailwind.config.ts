import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "var(--color-plum)", deep: "var(--color-plum-deep)" },
        gold: { DEFAULT: "var(--color-gold)", dark: "var(--color-gold-dark)" },
        mist: "var(--color-mist)",
        paper: "var(--color-paper)",
        ink: { DEFAULT: "var(--color-ink)", soft: "var(--color-ink-soft)" },
        line: "var(--color-line)",
      },
      fontFamily: { sans: ["var(--font-sans)"] },
      borderRadius: { sm: "var(--radius-sm)", md: "var(--radius-md)" },
    },
  },
  plugins: [],
};
export default config;
