import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Token UI Design System Colors
        'token-primary': '#007fff',
        'token-primary-hover': '#006cd9',
        'token-brand-secondary': '#0cc5ff',
        'token-foreground': '#111d4a',
        'token-muted': '#99a1af',
        'token-card': '#f8f9fa',
        'token-input': '#f0f1f3',
        'token-accent': '#e7f1fc',
        'token-surface-blue': '#e7f1fc',
        // ChainSpirit Custom Colors
        'spirit-glow': '#7c3aed',
        'spirit-cyan': '#06b6d4',
        'spirit-amber': '#f59e0b',
        'spirit-emerald': '#10b981',
        'spirit-rose': '#f43f5e',
        'spirit-deep': '#0c1637',
        'spirit-dark-card': '#0f1a43',
        'spirit-dark-accent': '#004c99',
        // Risk Level Colors (from Security Materials)
        'risk-low': '#10b981',
        'risk-medium': '#f59e0b',
        'risk-high': '#ef4444',
        'risk-danger': '#dc2626',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'spirit-pulse': 'spirit-pulse 2s ease-in-out infinite',
        'spirit-float': 'spirit-float 3s ease-in-out infinite',
        'spirit-glow': 'spirit-glow 2s ease-in-out infinite',
        'spirit-rotate': 'spirit-rotate 20s linear infinite',
        'particle-drift': 'particle-drift 8s ease-in-out infinite',
        'evolve-flash': 'evolve-flash 1.5s ease-out',
        'ritual-shimmer': 'ritual-shimmer 3s ease-in-out infinite',
        'text-glow': 'text-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'spirit-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.1)', opacity: '1' },
        },
        'spirit-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'spirit-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(124, 58, 237, 0.6), 0 0 80px rgba(6, 182, 212, 0.3)' },
        },
        'spirit-rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'particle-drift': {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '0.5' },
          '100%': { transform: 'translate(var(--drift-x, 100px), var(--drift-y, -200px)) scale(0)', opacity: '0' },
        },
        'evolve-flash': {
          '0%': { transform: 'scale(0.5)', opacity: '0', filter: 'brightness(3)' },
          '50%': { transform: 'scale(1.5)', opacity: '1', filter: 'brightness(2)' },
          '100%': { transform: 'scale(1)', opacity: '1', filter: 'brightness(1)' },
        },
        'ritual-shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'text-glow': {
          '0%, 100%': { textShadow: '0 0 10px rgba(124, 58, 237, 0.5)' },
          '50%': { textShadow: '0 0 20px rgba(124, 58, 237, 0.8), 0 0 40px rgba(6, 182, 212, 0.4)' },
        },
      },
      backgroundImage: {
        'ritual-gradient': 'linear-gradient(135deg, #0c1637 0%, #1a0a3e 25%, #0c1637 50%, #0a2a4a 75%, #0c1637 100%)',
        'spirit-gradient': 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #10b981 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(15, 26, 67, 0.9) 0%, rgba(12, 22, 55, 0.95) 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
