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
        bg: "#060A13",
        surface: "#0D1324",
        "border-col": "#1F2942",
        "text-primary": "#F8FAFC",
        "text-muted": "#94A3B8",
        accent: "#10B981",
        "accent-dim": "rgba(16, 185, 129, 0.15)",
        neon: "#00D2FF",
        "neon-dim": "rgba(0, 210, 255, 0.15)",
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
