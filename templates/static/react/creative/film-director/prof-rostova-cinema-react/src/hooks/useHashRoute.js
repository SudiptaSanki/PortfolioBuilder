import { useEffect, useState } from 'react';

const ROUTES = {
  '': 'stage',
  '/': 'stage',
  '/seminars': 'seminars',
  '/grade-lab': 'lab',
  '/screenings': 'screenings'
};

export function parseRoute(hash) {
  let h = (hash || '').replace(/^#/, '');
  if (!h) h = '/';
  if (h[0] !== '/') h = '/' + h;
  h = h.replace(/\/+$/, '') || '/';
  return ROUTES[h] || 'stage';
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
