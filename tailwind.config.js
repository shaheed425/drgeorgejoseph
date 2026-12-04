/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0C3542',
          teal: '#0E7E8A',
          blue: '#1E6B9E',
          orange: '#E59A38',
          bg: '#FFFFFF',
          soft: '#F5F9FA',
          text: '#132A35',
          muted: '#5F7480',
          'navy-dark': '#062028',
          'teal-light': '#E6F4F5',
          'teal-dark': '#0A5E68',
          'teal-bright': '#2DD4BF',
          'blue-light': '#EBF4FA',
          'orange-light': '#FDF5EB'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Manrope', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(16, 60, 105, 0.04)',
        'card': '0 4px 20px -2px rgba(16, 60, 105, 0.06), 0 2px 6px -1px rgba(16, 60, 105, 0.04)',
        'premium': '0 12px 36px -4px rgba(16, 60, 105, 0.08), 0 4px 12px -2px rgba(16, 60, 105, 0.03)',
        'glow': '0 0 25px rgba(22, 142, 153, 0.15)',
      }
    },
  },
  plugins: [],
}

