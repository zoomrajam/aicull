/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a'
        },
        gray: {
          850: '#1f2937',
          950: '#030712'
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'aurora': 'aurora 60s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        aurora: {
          '0%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '25%': { transform: 'translate(40px, -60px) rotate(30deg)' },
          '50%': { transform: 'translate(80px, 20px) rotate(60deg)' },
          '75%': { transform: 'translate(-20px, 80px) rotate(-30deg)' },
          '100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
        },
      },
      backgroundImage: {
        'dot-pattern-light': "radial-gradient(circle, theme('colors.gray.200') 1px, transparent 1px)",
        'dot-pattern-dark': "radial-gradient(circle, theme('colors.gray.800') 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
