/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2328",
        muted: "#626970",
        rule: "#dcdfe2",
        accent: "#1d4468",
        clay: "#dc8a66",
      },
    },
  },
  plugins: [],
};
