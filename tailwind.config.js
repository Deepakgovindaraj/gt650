/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        reRed: '#be0f0f',
        'gt-red': '#be0f0f',
        'gt-black': '#0a0a0a',
        'gt-chrome': '#c0c0c0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        bebas: ['Bebas Neue', 'Impact', 'sans-serif'],
      },
      boxShadow: {
        'gt-glow': '0 0 40px rgba(190, 15, 15, 0.25)',
      },
      backgroundImage: {
        'gt-gradient': 'linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 50%, #0a0a0a 100%)',
      },
    },
  },
  plugins: [],
}
