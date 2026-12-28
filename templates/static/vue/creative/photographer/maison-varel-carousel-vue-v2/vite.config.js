import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. assetsInlineLimit is raised above
// the combined photo weight so the eight optimised WebP plates and the
// self-hosted WOFF2 faces are embedded as data URIs in the single JS / CSS
// bundle — the CodeSandbox Define API stores text files only.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 6 * 1024 * 1024,
    chunkSizeWarningLimit: 3000,
  },
})
