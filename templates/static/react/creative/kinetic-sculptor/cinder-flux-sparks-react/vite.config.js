import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Every photograph is imported from src/assets and inlined as a data URI so the
// built dist stays text-only for the static CodeSandbox Define API.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 4000
  }
});
