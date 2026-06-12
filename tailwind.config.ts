import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0D0014",
        surface: "#130020",
        "border-col": "#2A0045",
        "text-primary": "#F5F5F5",
        "text-muted": "#8B7FA0",
        accent: "#F5E642",
        "accent-dim": "rgba(245,230,66,0.15)",
        neon: "#39FF14",
        "neon-dim": "rgba(57,255,20,0.15)",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
