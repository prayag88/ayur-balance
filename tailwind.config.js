/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        ayur: {
          cream: '#F5F1E8',
          sage: '#8FAA85',
          earth: '#A08567',
          sand: '#D4C5B0',
          leaf: '#7A9B76',
        }
      }
    },
  },
  plugins: [],
}
