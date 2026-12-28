import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Signal & Noise — Two-Mic Podcast · React 18 + Vite 5.4.
// `base: './'` keeps dist/ portable on CodeSandbox (csb.app) and in sub-folders.
// Fonts live in src/styles/fonts.css and both cutouts in src/assets/cutout-data.js as
// data URIs, so dist/ is pure text and goes straight through the static Define API.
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
