/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#ff5e14',
          'orange-hover': '#e04e0b',
          'orange-light': '#fff3ed',
          dark: '#1a1a1a',
          'dark-soft': '#242424',
          gray: '#555555',
          'light-gray': '#f4f8fd',
          'border-gray': '#eaeaea',
        }
      },
      fontFamily: {
        heading: ['Barlow', 'sans-serif'],
        sans: ['Open Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
