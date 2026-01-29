/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ac-green': '#8DD6BD', // Nookish Green
        'ac-bg': '#F5F5DC', // Beige/Cream
        'ac-brown': '#795548', // Wood/Text
        'ac-leaf': '#6AAA64',
        'ac-blue': '#7EC0EE',
      },
      fontFamily: {
        'ac': ['"Varela Round"', 'sans-serif'],
      },
      backgroundImage: {
        'pattern': "url('https://www.transparenttextures.com/patterns/cubes.png')", // Subtle texture
      }
    },
  },
  plugins: [],
}