/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: '#E71506',
        'primary-dark': '#B81313',
        accent: '#E8B948',
        'accent-light': '#EAE31B',
        surface: '#221E1A',
        'surface-light': '#3B3934',
        background: '#0B0B02',
        'text-muted': '#B5AF9D',
        'border-color': '#9C834D',
      },
    },
  },
  plugins: [],
}
