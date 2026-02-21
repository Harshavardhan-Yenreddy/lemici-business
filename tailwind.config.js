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
          purple: '#6B21D6',
          'purple-light': '#8B47E8',
          'purple-dark': '#4A0E9E',
          teal: '#00C9C8',
          'teal-light': '#4DD9D8',
          cyan: '#06B6D4',
          dark: '#0A0A1A',
          'dark-mid': '#12122A',
          'dark-card': '#1A1A35',
          charcoal: '#111827',
        },
      },
      fontFamily: {
        display: ['"DM Sans"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0A0A1A 0%, #1A0D3A 40%, #0D1117 100%)',
        'cta-gradient': 'linear-gradient(120deg, #5B21B6 0%, #7C3AED 50%, #4C1D95 100%)',
        'teal-gradient': 'linear-gradient(90deg, #00C9C8, #06B6D4)',
        'card-hover': 'linear-gradient(135deg, rgba(107,33,214,0.08) 0%, rgba(6,182,212,0.04) 100%)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(107,33,214,0.12), 0 2px 8px rgba(0,0,0,0.08)',
        'btn-primary': '0 4px 14px rgba(107,33,214,0.35)',
        'btn-white': '0 4px 14px rgba(0,0,0,0.15)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
