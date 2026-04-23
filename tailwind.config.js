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
          50:  '#e6f4fa',
          100: '#b3ddf2',
          200: '#80c6ea',
          300: '#4daee2',
          400: '#2697da',
          500: '#1a7fb8',
          600: '#1a6a9a',  // azul primário modernizado de #20668b
          700: '#14527a',
          800: '#0e3b59',
          900: '#082438',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316', // laranja CTA
          600: '#ea6c10',
        },
        sky: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(8,36,56,0.92) 0%, rgba(26,106,154,0.75) 100%)',
        'section-gradient': 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-8px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
