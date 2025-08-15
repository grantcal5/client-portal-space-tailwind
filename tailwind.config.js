
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2563eb"
        }
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px"
      }
    },
  },
  plugins: [],
};
