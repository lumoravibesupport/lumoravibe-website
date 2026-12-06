/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F5',
        sand: '#F3ECE4',
        'sand-deep': '#EAE0D5',
        navy: '#1A2A3A',
        slate: '#4A5568',
        bronze: '#B87333',
        copper: '#9A5B2A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'bronze-glow': '0 0 28px -4px rgba(184, 115, 51, 0.28)',
        'editorial': '0 20px 50px -15px rgba(26, 42, 58, 0.08)',
        'glass': '0 8px 32px rgba(26, 42, 58, 0.06)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-delayed': 'floatSlow 11s ease-in-out 2s infinite reverse',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(14px, -18px, 0) scale(1.04)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
   plugins: [],
}
