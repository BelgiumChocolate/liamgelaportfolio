/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['index.html'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding:'16px',
    },
    extend: {
      colors: {
        primary: '#155e75',
        dprimary:'#0f766e',
        secondary: '#64748b',
        dsecondary:'#1c1917',
        dark: '#27272a',
      },
      screens: {
        '2xl': '1320px',
      },
    },
  },
  plugins: [],
}

