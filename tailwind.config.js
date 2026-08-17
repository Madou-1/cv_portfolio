/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0A0A0E',
          900: '#0F0F13',
          850: '#141419',
          800: '#1E1E26',
          700: '#2A2A35',
        },
        gold: {
          400: '#E5BC58',
          500: '#D4A843',
          600: '#B88E32',
        },
        cream: {
          50: '#FFFFFF',
          100: '#F5F3EE',
          200: '#EAE6DD',
          300: '#DCD6C8',
        },
        slateCustom: {
          400: '#94A3B8',
          500: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
