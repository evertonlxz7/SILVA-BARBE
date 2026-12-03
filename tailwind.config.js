export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#0c0a09',
          900: '#141110',
          800: '#1d1917',
          700: '#2a2422',
          600: '#3b3330',
        },
        gold: {
          300: '#e7c98b',
          400: '#d9b36a',
          500: '#c9a24d',
          600: '#a8843a',
        },
      },
    },
  },
  plugins: [],
};
