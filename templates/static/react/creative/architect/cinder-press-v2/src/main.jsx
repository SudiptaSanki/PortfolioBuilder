import React from 'react';
import ReactDOM from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/plates.css';
import './styles/dialog.css';
import './styles/footer.css';
import App from './App.jsx';

// Every typeface is an inline WOFF2 data URI in fonts.css. Decode and load all
// faces before the first React paint so the page never reflows from fallback
// metrics (zero layout shift, zero FOUT). A short safety timer guarantees the
// app still boots if the Font Loading API is unavailable or slow.
const FACES = [
  '600 16px Panchang',
  '700 16px Panchang',
  '800 16px Panchang',
  "italic 400 16px 'Bodoni Moda'",
  '400 16px Switzer',
  '500 16px Switzer',
  '600 16px Switzer',
  '700 16px Switzer',
  '400 12px "Commit Mono"',
  '700 12px "Commit Mono"'
];

function boot() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
  let started = false;
  const start = () => {
    if (!started) {
      started = true;
      boot();
    }
  };
  Promise.all(FACES.map((f) => document.fonts.load(f).catch(() => null)))
    .then(() => document.fonts.ready)
    .then(start)
    .catch(start);
  window.setTimeout(start, 900);
} else {
  boot();
}
