/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jc-ivory': '#FAF9F6',
        'jc-rose': '#C9A0A0',
        'jc-charcoal': '#2C2A28',
      },
      fontFamily: {
        cursive: ['Tangerine', 'cursive'],
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}