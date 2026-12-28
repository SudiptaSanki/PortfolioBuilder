import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './fonts.css';
import './styles/main.css';

// The three families are inlined as WOFF2 data URIs in fonts.css. Warm them up
// before React renders text so the first paint already uses the real metrics —
// no fallback-font swap, no wordmark/jump reflow (zero CLS).
async function boot() {
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('400 16px "Archivo Black"'),
          document.fonts.load('400 16px "Space Grotesk"'),
          document.fonts.load('500 16px "Space Grotesk"'),
          document.fonts.load('600 16px "Space Grotesk"'),
          document.fonts.load('400 16px "IBM Plex Mono"'),
          document.fonts.load('500 16px "IBM Plex Mono"'),
          document.fonts.load('600 16px "IBM Plex Mono"')
        ]),
        new Promise((resolve) => {
          window.setTimeout(resolve, 900);
        })
      ]);
    } catch (err) {
      /* render with fallbacks if font loading is blocked */
    }
  }
  createRoot(document.getElementById('root')).render(<App />);
}

boot();
