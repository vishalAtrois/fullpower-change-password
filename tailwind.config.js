/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-montserrat)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        neonBlue: "#09ACE4",
        neonGreen: "#0EB700",
        neonYellow: "#EDD707",
        neonWhite: "#F7F7F7",
      },
    },
  },
  plugins: [],
};
