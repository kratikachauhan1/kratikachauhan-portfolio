/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090d16',
          card: '#111827',
          cardHover: '#1f293d',
          border: '#1f2937',
          text: '#f3f4f6',
          muted: '#9ca3af',
        },
        accent: {
          primary: '#eab308', // Yellow 500
          primaryHover: '#ca8a04', // Yellow 600
          gold: '#fbbf24', // Amber 400
          amber: '#f59e0b', // Amber 500
          yellow: '#facc15', // Yellow 400
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
