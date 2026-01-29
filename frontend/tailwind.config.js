/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        'dm-serif': ['"DM Serif Display"', 'serif'],
        'open-sans': ['"Open Sans"', 'sans-serif'],
        'neuton': ['"Neuton"', 'serif'],
        'josefin': ['"Josefin Sans"', 'sans-serif'],
        'garamond': ['"EB Garamond"', 'serif']
      },
      colors: {
        red: '#C61D21',
        darkred: '#600E10',
        orange: '#DE7D0D'
      }
    }
  },
  plugins: []
}