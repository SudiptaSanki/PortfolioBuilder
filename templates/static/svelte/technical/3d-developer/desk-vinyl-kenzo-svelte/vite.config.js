import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Kenzo Sato — Vinyl Producer's Console Desk (Svelte 5 + Vite 5.4 + Three.js r170)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// Every asset (fonts as data URIs in fonts.css; all 3D surfaces are procedural Canvas 2D)
// is inlined, so dist/ is text-only and the CodeSandbox Define API can host it whole.
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 16 * 1024 * 1024,
    chunkSizeWarningLimit: 6000,
  },
});
