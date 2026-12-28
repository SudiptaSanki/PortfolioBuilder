import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/dialogs.css';
import App from './App.jsx';

/* The WOFF2 faces are inlined data URIs, so they decode in a few milliseconds.
   Loading them before the first React paint keeps the first layout identical to
   the final typography — zero font-swap layout shift (CLS). */
function boot() {
  const root = createRoot(document.getElementById('root'));
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

let started = false;
const start = () => {
  if (started) return;
  started = true;
  boot();
};

if (document.fonts && document.fonts.load) {
  Promise.all([
    document.fonts.load('400 1em Sora'),
    document.fonts.load('600 1em Sora'),
    document.fonts.load('700 1em Sora'),
    document.fonts.load('400 1em Manrope'),
    document.fonts.load('600 1em Manrope'),
    document.fonts.load('700 1em Manrope'),
    document.fonts.load('400 1em "IBM Plex Mono"'),
    document.fonts.load('500 1em "IBM Plex Mono"')
  ])
    .then(() => document.fonts.ready)
    .catch(() => {})
    .then(start);
  window.setTimeout(start, 1200);
} else {
  start();
}
