import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Oren Halvorsen · Kinetic Figure · React 18 + Vite 5.4 + Three.js r170.
// `base: './'` keeps the static build portable (CodeSandbox csb.app, sub-folders, file://).
// assetsInlineLimit is raised so the LeePerrySmith scan is inlined as a data URI and
// the static deploy stays text-only (the CodeSandbox Define API accepts text only).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          return undefined;
        }
      }
    }
  }
});
