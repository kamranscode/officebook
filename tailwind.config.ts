import { type Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1240px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        paper: "#F6F4EF",
        surface: "#FFFFFF",
        ink: "#141413",
        muted: "#57534E",
        hairline: "#E4E0D8",
        forest: "#1B4332",
        "forest-hover": "#143326",
        clay: "#9A3412",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    logs: false,
    themes: [
      {
        deskflow: {
          primary: "#1B4332",
          "primary-content": "#F6F4EF",
          secondary: "#141413",
          "secondary-content": "#F6F4EF",
          accent: "#9A3412",
          "accent-content": "#FFFFFF",
          neutral: "#141413",
          "neutral-content": "#F6F4EF",
          "base-100": "#FFFFFF",
          "base-200": "#F6F4EF",
          "base-300": "#E4E0D8",
          "base-content": "#141413",
        },
      },
    ],
  },
} satisfies Config;
