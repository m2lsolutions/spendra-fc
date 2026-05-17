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
          50:  '#edfaf5',
          100: '#d3f3e6',
          200: '#aae6d0',
          300: '#72d2b5',
          400: '#3cb896',
          500: '#1a9d7e',
          600: '#107f66',
          700: '#0e6554',
          800: '#0e5144',
          900: '#0d4338',
          950: '#052520',
        },
        surface: {
          50:  '#f8f9fc',
          100: '#f0f2f8',
          200: '#e2e6f0',
          700: '#1e2235',
          800: '#161929',
          900: '#0f1120',
          950: '#090b17',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(0,0,0,0.35)',
        glow: '0 0 24px 0 rgba(26,157,126,0.25)',
      },
    },
  },
  plugins: [],
}
