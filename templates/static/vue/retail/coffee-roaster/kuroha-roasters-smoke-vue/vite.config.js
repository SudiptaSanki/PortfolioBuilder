import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Kuroha Roasters · 黒羽焙煎所 (Vue 3.5 + Vite 5.4 + Three.js)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// assetsInlineLimit is raised so every imported asset (11 WebP photos and the
// self-hosted WOFF2 faces: Newsreader, Hanken Grotesk, Shippori Mincho) is
// inlined as a data URI. Zero binary files in dist/ means the text-only CodeSandbox
// Define API can host the whole site.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 16 * 1024 * 1024,
    chunkSizeWarningLimit: 8000,
  },
})
