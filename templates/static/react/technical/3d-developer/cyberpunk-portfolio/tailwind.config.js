/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00F0FF',
        'primary-dark': '#008b94',
        'cyber-dark': '#020204',
        'cyber-gray': '#1e1e24',
        'fantasy-gold': '#D4A542',
        'fantasy-purple': '#6B3FA0',
        'fantasy-green': '#2D5A27',
        'fantasy-sky': '#1a1a3e',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        fantasy: ['Cinzel Decorative', 'serif'],
        'fantasy-body': ['Crimson Text', 'serif'],
        'fantasy-accent': ['MedievalSharp', 'cursive'],
      },
    },
  },
  plugins: [],
}
