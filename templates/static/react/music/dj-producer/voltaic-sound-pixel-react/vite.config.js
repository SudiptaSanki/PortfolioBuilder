import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Voltaic Sound Lab — React 18 + Vite 5.4 + Three.js r170 + lucide-react.
// base './' keeps dist/ portable on the static csb.app Define API and in sub-folders.
// assetsInlineLimit is raised so every WebP stage/show photo and every self-hosted
// WOFF2 face is inlined as a data URI: zero binary files in dist/ means the
// text-only CodeSandbox Define API can host the entire site.
// Three.js is split into its own vendor chunk so the app bundle stays cacheable.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100 * 1024 * 1024,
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
