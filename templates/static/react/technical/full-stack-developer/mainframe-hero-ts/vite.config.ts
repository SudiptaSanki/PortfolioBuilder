import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Mainframe® hero — React 18 + TypeScript + Vite 5.4 + Tailwind CSS 3.4.
// `base: './'` keeps the static build portable (CodeSandbox csb.app, sub-folders, file://).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000
  }
});
