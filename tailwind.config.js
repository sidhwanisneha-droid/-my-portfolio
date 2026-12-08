/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxe: {
          ivory: '#F3F6FB',
          'ivory-light': '#F8FAFD',
          'ivory-dark': '#E8EDF5',
          pink: '#DCE6FF',
          'pink-light': '#EEF3FF',
          'pink-dark': '#C5D5FF',
          mocha: '#4B6FE8',
          'mocha-light': '#7893F0',
          'mocha-dark': '#3559CF',
          lavender: '#DFE7F8',
          'lavender-light': '#F1F5FC',
          'lavender-dark': '#C7D5EF',
          cocoa: '#17233B',
          'cocoa-light': '#46536B',
          'cocoa-muted': '#748198',
          border: '#E2E8F1',
          'border-light': '#EDF1F7',
          white: '#FFFFFF',
        },
        brand: {
          50: '#F3F6FB',
          100: '#E8EDF5',
          200: '#DCE6FF',
          300: '#DFE7F8',
          400: '#7893F0',
          500: '#4B6FE8',
          600: '#3559CF',
          700: '#2D4DB7',
          800: '#233E92',
          900: '#17233B',
        }
      },
      fontFamily: {
        serif: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 12px -2px rgba(23, 35, 59, 0.06), 0 4px 6px -2px rgba(23, 35, 59, 0.04)',
        'soft-md': '0 6px 20px -3px rgba(23, 35, 59, 0.09), 0 2px 8px -2px rgba(23, 35, 59, 0.05)',
        'soft-lg': '0 12px 32px -4px rgba(23, 35, 59, 0.12), 0 4px 12px -2px rgba(23, 35, 59, 0.06)',
      }
    },
  },
  plugins: [],
}
