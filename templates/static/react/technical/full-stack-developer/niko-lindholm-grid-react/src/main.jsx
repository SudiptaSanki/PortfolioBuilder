import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/dialogs.css';
import App from './App.jsx';

/* Wait for every self-hosted face (inlined WOFF2 in fonts.css) before the first
   React render, so the initial layout already uses Syne / Space Grotesk / JetBrains
   Mono and font swaps never shift the page. A 1.4 s cap keeps slow devices moving. */
async function boot() {
  try {
    const faces = [
      '600 1em Syne',
      '700 1em Syne',
      '800 1em Syne',
      '300 1em "Space Grotesk"',
      '500 1em "Space Grotesk"',
      '700 1em "Space Grotesk"',
      '400 1em "JetBrains Mono"',
      '500 1em "JetBrains Mono"'
    ];
    await Promise.race([
      Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null))),
      new Promise((resolve) => setTimeout(resolve, 1400))
    ]);
  } catch (e) {
    /* render anyway */
  }
  createRoot(document.getElementById('root')).render(<App />);
}

boot();
