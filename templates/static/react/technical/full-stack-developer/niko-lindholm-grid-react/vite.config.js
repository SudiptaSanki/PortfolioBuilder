import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Niko Lindholm — Coordinate-Grid Kinetic Portfolio · React 18 + Vite 5.4.
// `base: './'` keeps the build portable on CodeSandbox (csb.app) and sub-folders.
// All fonts are WOFF2 data URIs inside src/fonts.css, so dist/ is pure text and
// can go straight through the CodeSandbox static Define API.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 3000
  }
});
