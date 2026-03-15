/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orange: {
          primary: '#F97316',
          light: '#FB923C',
          dark: '#EA580C',
        },
        dark: {
          900: '#0D0D0D',
          800: '#161616',
          700: '#1E1E1E',
          600: '#2A2A2A',
          500: '#3A3A3A',
        }
      },
      fontFamily: {
        display: ['Bebas Neue', 'cursive'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
