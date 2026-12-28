import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/nav.css';
import './styles/sections.css';
import './styles/dialogs.css';
import App from './App.jsx';

/* WOFF2 faces are inlined as data URIs and decode in a few milliseconds.
   Waiting for them before the first React paint keeps the first layout identical
   to the final typography — zero font-swap layout shift (CLS). */
function boot() {
  createRoot(document.getElementById('root')).render(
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
    document.fonts.load('400 1em "Space Grotesk"'),
    document.fonts.load('600 1em "Space Grotesk"'),
    document.fonts.load('500 1em "JetBrains Mono"'),
    document.fonts.load('700 1em "JetBrains Mono"'),
    document.fonts.load('700 1em Unbounded'),
    document.fonts.load('900 1em Unbounded')
  ])
    .then(() => document.fonts.ready)
    .catch(() => {})
    .then(start);
  window.setTimeout(start, 1200);
} else {
  start();
}
