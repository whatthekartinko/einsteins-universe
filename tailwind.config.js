/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        space: {
          950: '#030614',
          900: '#060B22',
          850: '#0A1230',
          800: '#101A44',
          700: '#1A2A5E',
          600: '#274086',
        },
        electric: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
        nebula: {
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
      },
      keyframes: {
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '1' },
        },
        'drift': {
          '0%': { transform: 'translateY(0) translateX(0)' },
          '100%': { transform: 'translateY(-1200px) translateX(60px)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 24s linear infinite',
        'float-y': 'float-y 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        drift: 'drift linear infinite',
      },
    },
  },
  plugins: [],
};
