import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Noël & Pine — Tactile Winter Toymaker, Snowglobe & Holiday Gifting Atelier
// Fonts (Switzer, Fraunces, Commit Mono) and the rembg cutout (wooden pull-along
// train) are imported from src/assets and inlined as data URIs (assetsInlineLimit)
// so the dist/ output is text-only and deploys to the CodeSandbox Define API as a
// static sandbox. Gift-card photography is loaded from verified Pexels URLs.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 6000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          return undefined;
        }
      }
    }
  }
});
