import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Kestrel Structural · KESTREL · 72
// The 72 WebP frames are imported from src/assets/frames and inlined as data URIs
// (assetsInlineLimit) so the dist/ output is text-only and deploys to the
// CodeSandbox Define API as a static sandbox. The framesInline module is loaded
// through a dynamic import inside ScrollFrameStage, which keeps it in its own
// async chunk instead of the initial bundle.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('framesInline')) return 'frames';
          return undefined;
        }
      }
    }
  }
});
