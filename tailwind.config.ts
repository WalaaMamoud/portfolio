import type { Config } from 'tailwindcss';

/**
 * The design tokens below mirror the CSS custom properties in app/globals.css,
 * so Tailwind utilities and the hand-written component styles share one palette.
 * Preflight is off on purpose: this layout is hand-built and relies on the
 * browser's default heading metrics in a few places.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        burgundy: '#2A0A11',
        burgundyDeep: '#1D060C',
        ivory: '#F6EFE4',
        accent: '#8C2A3E',
        accentSoft: 'rgba(140,42,62,0.10)',
      },
      fontFamily: {
        serif: ['var(--serif)'],
        sans: ['var(--sans)'],
        mono: ['var(--mono)'],
      },
      transitionTimingFunction: {
        ease: 'cubic-bezier(.22,.61,.36,1)',
      },
    },
  },
  plugins: [],
};

export default config;
