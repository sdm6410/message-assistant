/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kakao-yellow': '#FEE500',
        'kakao-brown': '#3A1D1D',
        'kakao-bg': '#b2c7d9',
        'kakao-light': '#F2F2F2',
      }
    },
  },
  plugins: [],
}
