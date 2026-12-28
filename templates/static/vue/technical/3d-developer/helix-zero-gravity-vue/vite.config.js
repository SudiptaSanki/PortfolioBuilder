import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. assetsInlineLimit is raised so the
// self-hosted WOFF2 faces are embedded as data URIs in the single CSS bundle.
// There are no bitmap assets: every plate is drawn procedurally on Canvas 2D
// at runtime, and the Three.js stage is code-only.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4 * 1024 * 1024,
    chunkSizeWarningLimit: 1800,
  },
})
