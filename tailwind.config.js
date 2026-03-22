/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class", "[data-theme='dark']"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#007BFF",
          midnight: "#0A1A2F",
          gold: "#FFD700",
          paper: "#FFFFFF"
        }
      },
      boxShadow: {
        soft: "0 10px 30px -14px rgba(10, 26, 47, 0.25)",
        card: "0 8px 24px -14px rgba(10, 26, 47, 0.2)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};
