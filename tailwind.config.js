/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      keyframes: { eq: { to: { transform: 'scaleY(.35)' } } },
      animation: { eq: 'eq .7s ease-in-out infinite alternate' },
    },
  },
  plugins: [],
}
