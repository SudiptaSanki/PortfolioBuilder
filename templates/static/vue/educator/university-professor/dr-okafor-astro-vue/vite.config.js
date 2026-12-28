import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and under any sub-path. assetsInlineLimit is raised
// so the rembg meteorite cut-out is embedded as a data URI inside the single JS
// bundle — the CodeSandbox Define API stores text files only.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 1024 * 1024,
  },
})
