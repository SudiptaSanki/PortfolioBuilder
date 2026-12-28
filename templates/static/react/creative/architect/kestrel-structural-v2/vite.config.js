import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the built dist/ portable on CodeSandbox static hosting
// (https://{id}.csb.app/) and any sub-path. The inline limit is raised above the
// largest photograph so every Pexels JPEG (11 photos, ~1.82 MB) and the rembg
// steel truss cutout (118 kB WebP) is embedded as a data URI inside the JS bundle
// — the CodeSandbox Define API stores text files only. Fonts are already inlined
// in src/fonts.css (zero runtime Google Fonts / CDN calls).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4 * 1024 * 1024,
    chunkSizeWarningLimit: 4000
  }
});
