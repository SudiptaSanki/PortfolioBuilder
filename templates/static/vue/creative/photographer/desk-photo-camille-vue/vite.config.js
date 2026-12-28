import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Camille Beauregard — Photographer's Light-Table Desk (Vue 3.5 + Vite 5.4 + Three.js r170)
// base './' keeps dist/ portable on CodeSandbox static hosting (https://{id}.csb.app/).
// assetsInlineLimit is raised so the 9 WebP photographs (8 slides + 1 contact print) are
// inlined as data URIs and the self-hosted WOFF2 faces are already data URIs in fonts.css.
// Zero binary files in dist/ means the text-only CodeSandbox Define API hosts all of it.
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
