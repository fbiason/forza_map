/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'geo-dark': '#0f172a',
        'geo-accent': '#3b82f6',
        'geo-success': '#10b981',
        'geo-warning': '#f59e0b',
        'geo-danger': '#ef4444', 
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
