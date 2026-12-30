/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          void: '#05060f',
          deep: '#080a1a',
          panel: '#0d1026',
        },
        xp: {
          DEFAULT: '#ffcf5c',
          glow: '#ffd97a',
          deep: '#c9962b',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px var(--glow-color, rgba(160,120,255,0.55))',
      },
      keyframes: {
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-beacon': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.12)', opacity: '1' },
        },
        drift: {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(-2000px)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 60s linear infinite',
        'pulse-beacon': 'pulse-beacon 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
