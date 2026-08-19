/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: '#064e3b',
          emeraldLight: '#0f5132',
          emeraldHover: '#0b663e',
          teal: '#0d9488',
          tealLight: '#f0fdfa',
          tealBorder: '#ccfbf1',
          slateDark: '#1e293b',
          slateMuted: '#475569',
          slateBg: '#f8fafc',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(6, 78, 59, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'premium-hover': '0 20px 40px -15px rgba(6, 78, 59, 0.15), 0 1px 5px rgba(0, 0, 0, 0.03)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
