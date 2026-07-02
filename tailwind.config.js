/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EEF5FF',
          100: '#D9E8FF',
          200: '#B3D1FF',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
      },
      boxShadow: {
        soft: '0 4px 24px 0 rgba(37, 99, 235, 0.10)',
      },
    },
  },
  plugins: [],
}
