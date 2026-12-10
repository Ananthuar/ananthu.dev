/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "var(--bg)",
        elevated: "var(--bg-elevated)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        dim: "var(--dim)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
      },
    },
  },
  plugins: [],
};
