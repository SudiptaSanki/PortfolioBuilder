import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './fonts.css';
import './styles/main.css';

// The three families are inlined as WOFF2 data URIs in fonts.css. Warm them up before the
// first React render so the giant hero type never flashes a fallback face.
async function boot() {
  if (document.fonts && document.fonts.load) {
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('700 32px "Unbounded"'),
          document.fonts.load('500 16px "Familjen Grotesk"'),
          document.fonts.load('400 12px "Commit Mono"'),
          document.fonts.load('700 12px "Commit Mono"')
        ]),
        new Promise((resolve) => {
          window.setTimeout(resolve, 800);
        })
      ]);
    } catch (err) {
      /* render with fallbacks if font loading is blocked */
    }
  }
  createRoot(document.getElementById('root')).render(<App />);
}

boot();
