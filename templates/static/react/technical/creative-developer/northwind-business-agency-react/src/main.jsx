import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/cases.css';
import './styles/services.css';
import './styles/process.css';
import './styles/studio.css';
import './styles/clients.css';
import './styles/dialog.css';
import './styles/footer.css';
import App from './App.jsx';

// Gate the first React render on the self-hosted WOFF2 faces so the page paints
// once, with the final font metrics — zero font-swap layout shift (CLS 0.000).
const SAMPLE = 'NORTHWIND Digital +38% 4.2× 0123456789 — · ©';
const fontsReady = Promise.all([
  document.fonts.load('400 16px "Switzer"', SAMPLE),
  document.fonts.load('500 14px "Switzer"', SAMPLE),
  document.fonts.load('600 24px "Switzer"', SAMPLE),
  document.fonts.load('700 60px "Switzer"', SAMPLE),
  document.fonts.load('400 24px "Instrument Serif"', SAMPLE),
  document.fonts.load('italic 400 24px "Instrument Serif"', SAMPLE),
  document.fonts.load('400 12px "Commit Mono"', SAMPLE),
  document.fonts.load('700 12px "Commit Mono"', SAMPLE)
]).catch(() => {});
const timeout = new Promise((resolve) => setTimeout(resolve, 1500));

Promise.race([fontsReady, timeout]).then(() => {
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
