import { useEffect, useState } from 'react';

const ROUTES = {
  '': 'overview',
  '/': 'overview',
  '/courses': 'courses',
  '/lab': 'lab',
  '/office-hours': 'office'
};

export function parseRoute(hash) {
  let h = (hash || '').replace(/^#/, '');
  if (!h) h = '/';
  if (h[0] !== '/') h = '/' + h;
  h = h.replace(/\/+$/, '') || '/';
  return ROUTES[h] || 'overview';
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
