/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
        },
        brand: {
          400: '#a78bfa',
          500: '#8b5cf6',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139, 92, 246, 0.3), 0 8px 30px rgba(139, 92, 246, 0.25)',
      },
    },
  },
  plugins: [],
}

