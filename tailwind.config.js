/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          50: '#f8f7f3',   // Tono muy claro
          100: '#f0eeea',  // Muy claro
          200: '#e6e4de',  // Claro
          300: '#dcd9d1',  // Suave
          400: '#d2cfc5',  // Medio claro
          500: '#d8d4c2',  // Color Base Background
          600: '#c4c0ae',  // Oscuro
          700: '#aaa797',  // Más oscuro
          800: '#918d80',  // Muy oscuro
          900: '#797469',  // Tono más oscuro
        },
        primary: {
          50: '#f2f3ee',   // Tono muy claro
          100: '#e0e3d4',  // Muy claro
          200: '#c4c7af',  // Claro
          300: '#a8ac8b',  // Suave
          400: '#8d9166',  // Medio claro
          500: '#717642',  // Base medio
          600: '#565C44',  // Color Base Primario
          700: '#444934',  // Oscuro
          800: '#2e3222',  // Muy oscuro
          900: '#1b1f14',  // Tono más oscuro
        },
        accent: {
          50: '#f9eee8',   // Tono muy claro
          100: '#f1d6c9',  // Muy claro
          200: '#e3b295',  // Claro
          300: '#d58d61',  // Suave
          400: '#c76946',  // Medio claro
          500: '#b54d2f',  // Base medio
          600: '#a86A42',  // Color Base Accent
          700: '#844d2c',  // Oscuro
          800: '#62351f',  // Muy oscuro
          900: '#411f12',  // Tono más oscuro
        },
      },
      fontFamily: {
        script: ['Great Vibes', 'cursive'],
        serif: ['Cormorant Garamond', 'serif'],
        display: ['Playfair Display', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
  ],
}