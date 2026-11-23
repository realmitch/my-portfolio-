/** @type {import('tailwindcss').Config} */

import tailwindScrollbar from 'tailwind-scrollbar'

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,js}"
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Outfit', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [tailwindScrollbar],
}

