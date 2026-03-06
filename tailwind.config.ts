import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{vue,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg:     '#050505',
        'bg-2': '#0b0b12',
        'bg-3': '#0f0f1a',
        purple: { DEFAULT: '#8b5cf6', light: '#a78bfa', dim: 'rgba(139,92,246,0.18)' },
        teal:   { DEFAULT: '#2dd4bf', light: '#5eead4', dim: 'rgba(45,212,191,0.15)' },
        amber:  { DEFAULT: '#f59e0b' },
        pink:   { DEFAULT: '#ec4899' },
      },
      animation: {
        'grad-shift': 'grad-shift 7s ease infinite',
        'float':      'float 7s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite alternate',
        'ring-spin':  'ring-spin 28s linear infinite',
        'ring-rev':   'ring-spin 18s linear infinite reverse',
        'tag-in':     'tag-in 0.5s ease both',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config
