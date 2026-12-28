import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Maru Press (Svelte 5 + Vite 5.4)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// assetsInlineLimit is raised so every imported asset (17 WebP photographs, 6 self-hosted
// WOFF2 faces) is inlined as a data URI. Zero binary files in dist/ means the text-only
// CodeSandbox Define API can host the whole site.
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 64 * 1024 * 1024,
    chunkSizeWarningLimit: 6000
  }
});
