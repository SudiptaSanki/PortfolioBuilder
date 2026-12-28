import { useEffect, useState } from 'react';

const ROUTES = {
  '': 'home',
  '/': 'home',
  '/home': 'home',
  '/projects': 'projects',
  '/lab': 'lab',
  '/bookings': 'bookings'
};

export function parseRoute(hash) {
  let h = (hash || '').replace(/^#/, '');
  const q = h.indexOf('?');
  if (q >= 0) h = h.slice(0, q);
  if (!h) h = '/';
  if (h[0] !== '/') h = '/' + h;
  h = h.replace(/\/+$/, '') || '/';
  return ROUTES[h] || 'home';
}

export function parseHashQuery(hash) {
  const h = (hash || window.location.hash || '').replace(/^#/, '');
  const q = h.indexOf('?');
  if (q < 0) return {};
  const out = {};
  h.slice(q + 1)
    .split('&')
    .filter(Boolean)
    .forEach((pair) => {
      const [k, v] = pair.split('=');
      if (k) {
        try {
          out[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' '));
        } catch (e) {
          out[k] = v || '';
        }
      }
    });
  return out;
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onHash = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}
