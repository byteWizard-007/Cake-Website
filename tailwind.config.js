/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FCE7F3', // pastel pink
          DEFAULT: '#F472B6',
          dark: '#DB2777',
        },
        secondary: {
          light: '#FFFBEB', // cream
          DEFAULT: '#FDE68A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
