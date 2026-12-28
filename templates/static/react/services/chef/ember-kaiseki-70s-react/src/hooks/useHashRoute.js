import { useEffect, useState } from 'react';

const ROUTES = {
  '': 'hearth',
  '/': 'hearth',
  '/courses': 'courses',
  '/fermentation-lab': 'lab',
  '/bookings': 'bookings'
};

export function parseRoute(hash) {
  let h = (hash || '').replace(/^#/, '');
  const q = h.indexOf('?');
  if (q >= 0) h = h.slice(0, q);
  if (!h) h = '/';
  if (h[0] !== '/') h = '/' + h;
  h = h.replace(/\/+$/, '') || '/';
  return ROUTES[h] || 'hearth';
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
