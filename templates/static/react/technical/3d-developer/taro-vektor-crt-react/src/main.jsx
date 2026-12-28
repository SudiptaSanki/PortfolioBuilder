import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './fonts.css';
import './styles/main.css';

// Self-hosted WOFF2 faces are inlined in fonts.css. Warm them up before the first React render
// so the white index card and ledger never flash a fallback face or shift layout (Zero-CLS).
async function boot() {
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('400 14px "Azeret Mono"'),
          document.fonts.load('700 14px "Azeret Mono"'),
          document.fonts.load('800 14px "Azeret Mono"'),
          document.fonts.load('400 12px "IBM Plex Mono"'),
          document.fonts.load('500 12px "IBM Plex Mono"'),
          document.fonts.load('600 12px "IBM Plex Mono"'),
          document.fonts.load('700 12px "IBM Plex Mono"')
        ]),
        new Promise((resolve) => window.setTimeout(resolve, 900))
      ]);
    } catch (err) {
      /* render with fallbacks if font loading is blocked */
    }
  }
  createRoot(document.getElementById('root')).render(<App />);
}

boot();
