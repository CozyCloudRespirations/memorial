/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#fbf7f2',
        mist: '#f5eef7',
        lilac: '#ede4f3',
        lavender: '#d4c4e3',
        iris: '#b8a3d0',
        royal: '#8a6db0',
        aubergine: '#5a4068',
        gold: '#c9a961',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Monsieur La Doulaise"', '"Cormorant Garamond"', 'cursive'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
}
