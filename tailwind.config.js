/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream:   { DEFAULT: "#FAF8F4", dark: "#F0ECE4" },
        forest:  { DEFAULT: "#1C2B22", mid: "#3D6B4F", light: "#E8F0EB" },
        sand:    { DEFAULT: "#8B6A3E", light: "#D4C9B5" },
        muted:   { DEFAULT: "#5A6B60", light: "#A8C4B0" },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans:  ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(2.4rem, 5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
    },
  },
  plugins: [],
};
