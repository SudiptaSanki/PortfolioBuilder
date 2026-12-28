import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Leo Vance — Comic & Risograph Artist's Studio Desk (Vue 3.5 + Vite 5.4 + Three.js r170)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// Every surface is procedural Canvas 2D (no photos); the self-hosted WOFF2 faces are inlined
// as data URIs in fonts.css, so dist/ is text-only and the CodeSandbox Define API hosts all of it.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 16 * 1024 * 1024,
    chunkSizeWarningLimit: 8000,
  },
});
