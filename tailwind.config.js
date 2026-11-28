/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        kali: {
          blue: '#00e5ff',
          deep: '#030712',
          card: '#0b0f19',
          border: '#1e293b',
          glow: '#00f0ff',
          neon: '#0ea5e9',
          terminal: '#10b981',
          crimson: '#ef4444',
          gold: '#f59e0b',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'kali-sweep': 'kaliSweep 3s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'grid-scroll': 'gridScroll 25s linear infinite',
        'glitch': 'glitch 0.4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(0, 229, 255, 0.4))' },
          '50%': { opacity: '0.9', filter: 'drop-shadow(0 0 35px rgba(0, 229, 255, 0.85))' },
        },
        kaliSweep: {
          '0%': { transform: 'translateX(-120%) rotate(25deg)' },
          '50%, 100%': { transform: 'translateX(220%) rotate(25deg)' },
        },
        gridScroll: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
    },
  },
  plugins: [],
};
