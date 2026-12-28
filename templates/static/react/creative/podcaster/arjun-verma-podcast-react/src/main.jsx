import { createRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/sheets.css';
import App from './App.jsx';

/* Hold the first render until every self-hosted face (WOFF2 data URIs in
   fonts.css) has loaded, so the hero lands with its final metrics and nothing
   shifts after paint. A 1.6 s cap keeps slow devices moving. */
async function boot() {
  try {
    const faces = [
      '400 1em "Great Vibes"',
      '400 1em Archivo',
      '600 1em Archivo',
      'italic 800 1em Archivo',
      'italic 900 1em Archivo',
      '400 1em "IBM Plex Mono"',
      '500 1em "IBM Plex Mono"'
    ];
    await Promise.race([
      Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null))),
      new Promise((resolve) => setTimeout(resolve, 1600))
    ]);
  } catch (e) {
    /* render anyway */
  }
  createRoot(document.getElementById('root')).render(<App />);
}

boot();
