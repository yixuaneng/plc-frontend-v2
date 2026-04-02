/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        secondary: "#2563EB",
        lightBlue: "#EFF6FF",
        graySoft: "#F3F4F6",
      },
    },
  },
  plugins: [],
};