import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic tokens backed by CSS variables (RGB triplets for opacity support)
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          alt: 'rgb(var(--color-surface-alt) / <alpha-value>)',
          hover: 'rgb(var(--color-surface-hover) / <alpha-value>)',
          inset: 'rgb(var(--color-surface-inset) / <alpha-value>)',
        },
        edge: {
          DEFAULT: 'rgb(var(--color-edge) / <alpha-value>)',
          subtle: 'rgb(var(--color-edge-subtle) / <alpha-value>)',
          strong: 'rgb(var(--color-edge-strong) / <alpha-value>)',
        },
        txt: {
          DEFAULT: 'rgb(var(--color-txt) / <alpha-value>)',
          secondary: 'rgb(var(--color-txt-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-txt-muted) / <alpha-value>)',
          faint: 'rgb(var(--color-txt-faint) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          hover: 'rgb(var(--color-accent-hover) / <alpha-value>)',
          on: 'rgb(var(--color-accent-on) / <alpha-value>)',
          muted: 'rgb(var(--color-accent-muted) / <alpha-value>)',
        },
        ok: {
          DEFAULT: 'rgb(var(--color-ok) / <alpha-value>)',
          bg: 'rgb(var(--color-ok-bg) / <alpha-value>)',
          edge: 'rgb(var(--color-ok-edge) / <alpha-value>)',
        },
        err: {
          DEFAULT: 'rgb(var(--color-err) / <alpha-value>)',
          bg: 'rgb(var(--color-err-bg) / <alpha-value>)',
          edge: 'rgb(var(--color-err-edge) / <alpha-value>)',
        },
        warn: {
          DEFAULT: 'rgb(var(--color-warn) / <alpha-value>)',
          bg: 'rgb(var(--color-warn-bg) / <alpha-value>)',
          edge: 'rgb(var(--color-warn-edge) / <alpha-value>)',
        },
        info: {
          DEFAULT: 'rgb(var(--color-info) / <alpha-value>)',
          bg: 'rgb(var(--color-info-bg) / <alpha-value>)',
          edge: 'rgb(var(--color-info-edge) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        body: ['Bricolage Grotesque', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-in': 'slideIn 0.4s ease-out forwards',
        'bar-fill': 'barFill 1s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        barFill: {
          '0%': { width: '0%' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
