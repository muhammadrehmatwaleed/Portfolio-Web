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
        background: '#050706',
        surface: {
          DEFAULT: '#0B100D',
          light: '#121915',
          card: 'rgba(11, 16, 13, 0.85)',
        },
        neon: {
          green: '#00FF70',
          emerald: '#10B981',
          glow: '#00FF70',
          mint: '#34D399',
          dark: '#059669',
        },
        crimson: {
          DEFAULT: '#FF173D',
          soft: 'rgba(255, 23, 61, 0.16)',
        },
        text: {
          primary: '#F5F5F7',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Plus Jakarta Sans', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 230, 118, 0.25)',
        'neon-lg': '0 0 35px rgba(0, 230, 118, 0.45)',
        'neon-ring': '0 0 0 2px rgba(0, 230, 118, 0.5), 0 0 30px rgba(0, 230, 118, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.04)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
