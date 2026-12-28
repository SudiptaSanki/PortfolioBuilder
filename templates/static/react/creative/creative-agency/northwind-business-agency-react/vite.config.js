import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Northwind Digital — B2B Product & Brand Studio · React 18 + Vite 5.4.
// `base: './'` keeps the static build portable (CodeSandbox csb.app, sub-folders, file://).
// `assetsInlineLimit` inlines every graded Pexels photograph and the rembg monolith
// cutout as data URIs so the dist/ folder is pure text for the CodeSandbox Define API.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 4000
  }
});
