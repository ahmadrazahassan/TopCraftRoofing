import type { Config } from "tailwindcss";

/**
 * Minimal Tailwind v4 config. The source of truth for the design tokens lives
 * in `app/globals.css` via the `@theme` block; this file exists for tooling
 * compatibility and to mirror the token names for editor autocomplete.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--bg-cream)",
        card: "var(--bg-card)",
        dark: "var(--dark)",
        yellow: "var(--yellow)",
        "yellow-hover": "var(--yellow-hover)",
        body: "var(--text-body)",
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["Inter Tight", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
