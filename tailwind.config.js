/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter var', 'sans-serif'],
      },
      colors: {
        'saddle-brown': '#8B4513', 
        'sienna': '#A0522D',      
      },
    },
  },
  plugins: [],
};
