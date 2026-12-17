/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        fade: 'fadeOut .5s ease-in-out',
      },
      gridTemplateColumns: {
        // Simple 16 column grid
         '13': 'repeat(13, minmax(0, 1fr))',
         '14': 'repeat(14, minmax(0, 1fr))',
         '15': 'repeat(15, minmax(0, 1fr))',
         '16': 'repeat(16, minmax(0, 1fr))',
         '18': 'repeat(18, minmax(0, 1fr))',
      },
      zIndex: {
        'minus': '-1',
      },
      // that is actual animation
      keyframes: theme => ({
        fadeOut: {
          '0%': { color: theme('colors.transparent') },
          '100%': { color: theme('colors.white') },
        },
      }),
    },
  },
  plugins: [],
}

