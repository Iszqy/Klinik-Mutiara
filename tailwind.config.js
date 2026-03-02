/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#fdfbf7',
          100: '#faf7f2',
          200: '#f5f0e8',
          300: '#ede4d0',
        },
        teal: {
          50: '#e0f0ee',
          100: '#b3dbd7',
          400: '#4aada5',
          500: '#2a7a72',
          600: '#1f5c56',
          700: '#164340',
          800: '#0e2e2b',
          900: '#071817',
        },
        gold: {
          300: '#e8d5b0',
          400: '#d4b87a',
          500: '#c9a96e',
          600: '#b8925c',
        },
        deep: '#1a2332',
        slate: '#3a4a5c',
        muted: '#7a8a9a',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #e8f4f2 0%, #faf7f2 55%, #f5f0e8 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-in': 'slideIn 0.7s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
