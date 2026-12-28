import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Kurokawa Noodle House · 麺処 黒川 (Svelte 5 + Vite 5)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// assetsInlineLimit is raised so every imported asset — 60 WebP frames, 9 dish/craft
// photos, 6 self-hosted WOFF2 faces — is inlined as a data URI. Zero binary files in
// dist/ means the text-only CodeSandbox Define API can host the whole site.
// The frame manifest (src/data/frames.js) is loaded by a dynamic import inside
// HeroStage so the ~3.4 MB frames chunk stays off the initial parse path.
export default defineConfig({
  base: './',
  plugins: [svelte()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 64 * 1024 * 1024,
    chunkSizeWarningLimit: 6000,
  },
});
