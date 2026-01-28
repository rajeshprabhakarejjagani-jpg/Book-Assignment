/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#DC2626',
        'primary-hover': '#B91C1C',
        'table-header': '#FDF2F2',
      }
    },
  },
  plugins: [],
}