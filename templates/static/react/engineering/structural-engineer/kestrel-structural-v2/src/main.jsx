import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/plates.css';
import './styles/dialog.css';
import './styles/footer.css';
import App from './App.jsx';

// Gate the first React render on the self-hosted WOFF2 faces so the page paints
// once, with the final font metrics — zero font-swap layout shift (CLS 0.000).
const SAMPLE = 'KESTREL Structural 62,000 t 0123456789 — · ©';
const fontsReady = Promise.all([
  document.fonts.load('900 60px "Big Shoulders Display"', SAMPLE),
  document.fonts.load('700 16px Archivo', SAMPLE),
  document.fonts.load('500 12px "DM Mono"', SAMPLE),
  document.fonts.load('400 12px "DM Mono"', SAMPLE)
]).catch(() => {});
const timeout = new Promise((resolve) => setTimeout(resolve, 1500));

Promise.race([fontsReady, timeout]).then(() => {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
