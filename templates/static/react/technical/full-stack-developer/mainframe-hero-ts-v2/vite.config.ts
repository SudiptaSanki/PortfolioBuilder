import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Mainframe® v2 — React 18.3 + TypeScript 5.6 + Vite 5.4 + Tailwind CSS 3.4 + lucide-react.
// `base: './'` keeps the static build portable (CodeSandbox csb.app, sub-folders).
// assetsInlineLimit sits above the largest bundled asset so the character cutout and
// the seven Pexels plates are embedded as data URIs inside the JS bundle — the
// CodeSandbox Define API stores text files only. Fonts live in src/fonts.css the same way.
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
