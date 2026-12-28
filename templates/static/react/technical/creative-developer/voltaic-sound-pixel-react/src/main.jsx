import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './fonts.css';
import './styles/main.css';

/* Self-hosted WOFF2 faces are inlined in fonts.css. Warm them up before the first
   React render so the hero headline and navigation never flash a fallback face or
   shift layout (Zero-CLS). */
async function boot() {
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('700 14px "Panchang"'),
          document.fonts.load('800 14px "Panchang"'),
          document.fonts.load('400 14px "Switzer"'),
          document.fonts.load('500 14px "Switzer"'),
          document.fonts.load('600 14px "Switzer"'),
          document.fonts.load('700 14px "Switzer"'),
          document.fonts.load('400 14px "Commit Mono"'),
          document.fonts.load('700 14px "Commit Mono"')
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
