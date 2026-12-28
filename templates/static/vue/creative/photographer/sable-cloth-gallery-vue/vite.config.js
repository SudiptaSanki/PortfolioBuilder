import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. The inline limit is raised above
// 1 MB so the rembg vintage-press cut-out (124 kB WebP) is embedded as a data
// URI inside the JS bundle, because the CodeSandbox Define API stores text
// files only. Fonts are already inlined in src/assets/fonts.css.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 1024 * 1024,
  },
})
