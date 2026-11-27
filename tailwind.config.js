/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        void:   '#05050A',
        cyan:   { jjk: '#38BDF8' },
        violet: { jjk: '#A855F7' },
      },
      keyframes: {
        'ring-cw':  { to: { transform: 'rotate(360deg)'  } },
        'ring-ccw': { to: { transform: 'rotate(-360deg)' } },
        'cursed-pulse': {
          '0%,100%': { boxShadow: '0 0 18px rgba(168,85,247,0.55), 0 0 40px rgba(56,189,248,0.2)' },
          '50%':     { boxShadow: '0 0 38px rgba(168,85,247,0.9), 0 0 80px rgba(56,189,248,0.45)' },
        },
        'particle': {
          '0%'  : { opacity: '0.1', transform: 'scale(1)'   },
          '50%' : { opacity: '0.9', transform: 'scale(1.5)' },
          '100%': { opacity: '0.1', transform: 'scale(1)'   },
        },
      },
      animation: {
        'ring-cw':  'ring-cw  10s linear infinite',
        'ring-ccw': 'ring-ccw 7s  linear infinite',
        'cursed':   'cursed-pulse 2.5s ease-in-out infinite',
        'particle': 'particle var(--dur, 4s) ease-in-out infinite var(--delay, 0s)',
      },
    },
  },
  plugins: [],
}
