import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#324650",
          deep: "#2c3f49",
          mid: "#4a636f",
          icon: "#538eab",
          accent: "#3290bf",
          accentl: "#8fc3dd",
          bg: "#f5f6f6",
          section: "#edeeef",
          card: "#e7eaeb",
          stripe: "#f0f2f3",
          line: "#c9d0d3",
          ink: "#1e2021",
          muted: "#777e81",
        },
      },
      fontFamily: {
        deva: ["var(--font-deva)", "Nirmala UI", "Mangal", "var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
