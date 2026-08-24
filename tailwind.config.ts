import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design token system — "PCB schematic" dark palette.
        board: {
          DEFAULT: "#0A0E14", // substrate — page background
          surface: "#0F1621", // card / panel background
          raised: "#141D2B", // hovered / raised panel
          line: "#1E293B", // trace lines, dividers, hairlines
        },
        signal: {
          cyan: "#22D3EE", // primary accent — active trace / links
          purple: "#A78BFA", // secondary accent — VLSI / hardware sections
          amber: "#FBBF24", // sparing use — live/active indicators, warnings
        },
        ink: {
          DEFAULT: "#E2E8F0", // primary text
          muted: "#8B98AC", // secondary text
          faint: "#4B5768", // tertiary / disabled text
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(rgba(30,41,59,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,0.35) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-fine": "36px 36px",
      },
      keyframes: {
        "trace-pulse": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        "trace-flow": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
      },
      animation: {
        "trace-pulse": "trace-pulse 3s ease-in-out infinite",
        "trace-flow": "trace-flow 6s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
