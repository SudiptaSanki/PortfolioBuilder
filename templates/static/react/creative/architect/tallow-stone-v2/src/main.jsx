import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/work.css';
import './styles/dialog.css';
import App from './App.jsx';

/* Wait for the self-hosted WOFF2 faces (inlined as data URIs in fonts.css) to be
   parsed and ready before the first mount. The whole page is client-rendered, so
   holding the mount for a few milliseconds means the very first layout already
   uses Fraunces / Instrument Sans / DM Mono — no fallback-metric reflow, no
   font-swap layout shift, even on a slow live connection. A short timeout makes
   sure the page still mounts if the Font Loading API is unavailable. */
const FACES = [
  '900 16px Fraunces',
  '800 16px Fraunces',
  '400 16px "Instrument Sans"',
  '500 16px "Instrument Sans"',
  '400 16px "DM Mono"',
  '500 16px "DM Mono"'
];

let mounted = false;
function mount() {
  if (mounted) return;
  mounted = true;
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

let ready = Promise.resolve();
if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
  ready = Promise.all(FACES.map((f) => document.fonts.load(f).catch(() => null)));
  if (document.fonts.ready) ready = ready.then(() => document.fonts.ready.catch(() => null));
}
ready.then(mount, mount);
window.setTimeout(mount, 1500);
