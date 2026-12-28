import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Arjun Verma — Podcast Host & Documentary Producer · React 18 + Vite 5.4.
// `base: './'` keeps the build portable on CodeSandbox (csb.app) and sub-folders.
// Fonts live in src/styles/fonts.css as WOFF2 data URIs and the hero cutout in
// src/assets/cutout-data.js as a WebP data URI, so dist/ is pure text and can go
// straight through the CodeSandbox static Define API.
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
