import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Taro Vektor — CRT phosphor portfolio · React 18 + Vite 5.4 + Three.js r170.
// `base: './'` keeps the static build portable (CodeSandbox csb.app, sub-folders, file://).
// Three.js is split into its own vendor chunk so the app bundle stays small and cacheable.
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
          return undefined;
        }
      }
    }
  }
});
