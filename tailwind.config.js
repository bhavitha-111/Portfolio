/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        indigo: {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
        },
        purple: {
          500: '#A855F7',
          600: '#9333EA',
          700: '#7C3AED',
        },
        sky: {
          400: '#38BDF8',
        },
        lavender: '#F5F3FF',
        dark: '#1E1B4B',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #38BDF8 100%)',
        'soft-gradient': 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 50%, #E0F2FE 100%)',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        'brand': '0 10px 40px rgba(79, 70, 229, 0.3)',
        'brand-lg': '0 20px 60px rgba(79, 70, 229, 0.4)',
        'card': '0 4px 20px rgba(79, 70, 229, 0.07)',
        'card-hover': '0 20px 50px rgba(79, 70, 229, 0.18)',
      },
    },
  },
  plugins: [],
}
