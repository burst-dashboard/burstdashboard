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
        bg: {
          DEFAULT: "#0a0a0a",
          card: "#141414",
          hover: "#1c1c1c",
          input: "#1a1a1a",
        },
        border: {
          DEFAULT: "#262626",
          strong: "#404040",
        },
        text: {
          DEFAULT: "#ededed",
          muted: "#9ca3af",
          dim: "#6b7280",
        },
        brand: {
          DEFAULT: "#3b82f6",
          hover: "#2563eb",
        },
        accent: {
          green: "#22c55e",
          red: "#ef4444",
          amber: "#f59e0b",
          orange: "#f97316",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
