/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      /* COLORS */
      colors: {
        darkbg: '#010103',       // Dark background
        orangeMain: '#cd4a17',   // Primary orange
      },

      /* BACKGROUND GRADIENTS */
      backgroundImage: {
        'gradient-orange-dark':
          'linear-gradient(135deg, #010103 0%, #cd4a17 100%)',
        'gradient-dark-orange':
          'linear-gradient(135deg, #cd4a17 0%, #010103 100%)',
      },

      /* FONTS */
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
      },

      /* 🔥 ANIMATIONS */
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },

      animation: {
        fadeUp: 'fadeUp 0.9s ease-out forwards',
        zoomIn: 'zoomIn 0.6s ease-out forwards',
        float: 'float 2s ease-in-out infinite', // Added float animation
      },
    },
  },
  plugins: [],
};
