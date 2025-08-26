/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-sunny': 'linear-gradient(135deg, #FFD89B 0%, #19547B 100%)',
        'gradient-cloudy': 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
        'gradient-rainy': 'linear-gradient(135deg, #636e72 0%, #2d3436 100%)',
        'gradient-night': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-default': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}