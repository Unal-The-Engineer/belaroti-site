/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef1f8',
          100: '#d5dcee',
          200: '#aab8dd',
          300: '#7f93cb',
          400: '#546fb9',
          500: '#3a55a0',
          600: '#2d4385',
          700: '#22326a',
          800: '#1b2b5e',
          900: '#111b3e',
        },
        gold: {
          300: '#e8cc7a',
          400: '#d9b84e',
          500: '#c9a84c',
          600: '#a8872e',
          700: '#856918',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
