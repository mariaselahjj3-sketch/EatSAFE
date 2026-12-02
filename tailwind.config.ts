import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        haunted:   '#0d0117',
        pumpkin:   '#ff7518',
        ghost:     '#e8e8f0',
        fairy:     '#c084fc',
        pixie:     '#4ade80',
        'safe-green':  '#22c55e',
        'warn-amber':  '#f59e0b',
        'danger-red':  '#ef4444',
      },
      fontFamily: {
        spooky: ['"Creepster"', 'cursive'],
        body:   ['"Nunito"', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%':      { transform: 'translateY(-8px) rotate(2deg)' },
        },
        glow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px #c084fc)' },
          '50%':      { filter: 'drop-shadow(0 0 18px #c084fc)' },
        },
        'evil-glow': {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px #4ade80)' },
          '50%':      { filter: 'drop-shadow(0 0 20px #4ade80)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.2' },
        },
        'bat-fly': {
          '0%':   { transform: 'translateX(-10px) translateY(0px) scaleX(1)' },
          '25%':  { transform: 'translateX(5px) translateY(-8px) scaleX(1)' },
          '50%':  { transform: 'translateX(10px) translateY(0px) scaleX(-1)' },
          '75%':  { transform: 'translateX(5px) translateY(8px) scaleX(-1)' },
          '100%': { transform: 'translateX(-10px) translateY(0px) scaleX(1)' },
        },
        'score-fill': {
          '0%':   { 'stroke-dashoffset': '440' },
          '100%': { 'stroke-dashoffset': 'var(--dash-offset)' },
        },
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)',   opacity: '0.8' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        float:       'float 3s ease-in-out infinite',
        bob:         'bob 2.5s ease-in-out infinite',
        glow:        'glow 2s ease-in-out infinite',
        'evil-glow': 'evil-glow 1.8s ease-in-out infinite',
        twinkle:     'twinkle 2s ease-in-out infinite',
        'bat-fly':   'bat-fly 4s ease-in-out infinite',
        'score-fill':'score-fill 1.5s ease-out forwards',
        'fade-in-up':'fade-in-up 0.5s ease-out forwards',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
