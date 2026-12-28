import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. The inline limit is raised so the
// self-hosted WOFF2 faces, the outlined portrait cutout and the six graded
// film stills are embedded as data URIs in the bundle: the CodeSandbox Define
// API stores text files only. Total binary payload stays well under 1 MB.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 3 * 1024 * 1024,
  },
})
