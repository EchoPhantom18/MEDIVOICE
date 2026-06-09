/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        clinical: {
          50: "#eef9ff",
          100: "#d8f0ff",
          500: "#2488d8",
          600: "#1c6fb7",
          700: "#15588f",
        },
        mint: {
          50: "#ebfbf6",
          100: "#d0f5e8",
          500: "#21a886",
          600: "#16866c",
          700: "#126b58",
        },
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
