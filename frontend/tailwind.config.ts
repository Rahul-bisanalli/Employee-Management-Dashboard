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
        canvas: "#f6f8f7",
        ink: "#17201c",
        muted: "#66736e",
        line: "#dce4e0",
        brand: {
          DEFAULT: "#1f8a64",
          dark: "#14694b",
          soft: "#eaf4ef",
        },
        cyan: "#1e9bb8",
        coral: "#d85c4a",
      },
      boxShadow: {
        panel: "0 18px 50px rgba(23, 32, 28, 0.1)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
