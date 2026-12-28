/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // `hoverOnlyWhenSupported` wraps every Tailwind `hover:` utility in
  // `@media (hover: hover)` so touch devices never latch a hover state after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: '#070912',
        surface: '#0E1220',
        'surface-2': '#151B2E',
        chalk: '#F2F4F8',
        muted: '#98A2B8',
        tangerine: '#FF6A3D',
        cobalt: '#5B7BFF'
      },
      fontFamily: {
        sans: ['Geist', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
};
