import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// PILAR · 3D Construction & Structural Engineering
// The 72 WebP time-lapse frames and the project photos are imported from
// src/assets and inlined as data URIs (assetsInlineLimit) so the dist/ output
// is text-only and deploys to the CodeSandbox Define API as a static sandbox.
// framesInline.js is loaded with a dynamic import() inside TimelapseScene, so
// the 72 frames stay in their own async chunk. Three.js gets its own vendor
// chunk so the main app bundle stays small and cacheable.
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
          if (id.includes('framesInline')) return 'frames';
          if (id.includes('node_modules/three')) return 'three';
          return undefined;
        }
      }
    }
  }
});
