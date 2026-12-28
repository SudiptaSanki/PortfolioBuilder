import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/nav-hero.css';
import './styles/builder.css';
import './styles/sections.css';
import './styles/dialog.css';
import App from './App.jsx';

// Decode the self-hosted WOFF2 faces before the first React paint, so the
// didone display type never swaps in after layout (Zero-CLS).
const fontsReady =
  typeof document !== 'undefined' && document.fonts
    ? Promise.all([
        document.fonts.load('700 32px "Bodoni Moda"'),
        document.fonts.load('600 32px "Bodoni Moda"'),
        document.fonts.load('500 16px "Familjen Grotesk"'),
        document.fonts.load('400 12px "IBM Plex Mono"'),
        document.fonts.load('500 12px "IBM Plex Mono"')
      ]).catch(() => {})
    : Promise.resolve();

fontsReady.then(() => {
  createRoot(document.getElementById('root')).render(<App />);
});
