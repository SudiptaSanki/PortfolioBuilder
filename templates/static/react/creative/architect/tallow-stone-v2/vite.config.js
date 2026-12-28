import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. assetsInlineLimit: 0 keeps Vite from
// emitting standalone binaries — none are imported as files anyway: fonts are
// WOFF2 data URIs in src/fonts.css, the hero cut-out is a WebP data URI in
// src/data/cutout.js and every photograph is a remote Pexels &fm=jpg URL, which
// is what lets the text-only CodeSandbox Define API host the whole site.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200
  }
});
