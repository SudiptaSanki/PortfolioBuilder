import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. The inline limit is raised above
// the largest photo so every Pexels photograph (6 JPEGs, ~572 kB) and the
// rembg brass microscope cutout (119 kB WebP) is embedded as a data URI inside
// the single JS bundle — the CodeSandbox Define API stores text files only.
// Fonts are already inlined in src/assets/fonts.css (zero runtime CDN calls).
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4 * 1024 * 1024,
  },
})
