import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base keeps dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. fonts.css is bundled as one CSS
// file (cssCodeSplit: false) with every WOFF2 face inlined as a data URI;
// there are no bitmap assets, so the text-only Define API hosts the whole build.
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
