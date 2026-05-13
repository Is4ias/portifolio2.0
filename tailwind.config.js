import tailwindScrollbar from "tailwind-scrollbar";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
      colors: {
        primary: '#C50337', 
        dark: "#02060E", 
        wine: "#3A0215", 
        accent: "#FF4D6D",
        light: "#E5E5E5",
      }
    },
  },
  plugins: [tailwindScrollbar],
};
