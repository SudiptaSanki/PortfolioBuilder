'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ClubContext = createContext({ palette: 'acid', setPalette: () => {} });

export function useClub() {
  return useContext(ClubContext);
}

export default function ClubProvider({ children }) {
  const [palette, setPaletteState] = useState('acid');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ip-palette');
      if (saved && ['acid', 'cyan', 'crimson', 'amber'].includes(saved)) {
        setPaletteState(saved);
        document.documentElement.dataset.palette = saved;
      } else {
        document.documentElement.dataset.palette = 'acid';
      }
    } catch (e) {
      document.documentElement.dataset.palette = 'acid';
    }
  }, []);

  const setPalette = useCallback((next) => {
    if (!['acid', 'cyan', 'crimson', 'amber'].includes(next)) return;
    setPaletteState(next);
    document.documentElement.dataset.palette = next;
    try {
      window.localStorage.setItem('ip-palette', next);
    } catch (e) {
      /* private mode — palette still applies for this page view */
    }
  }, []);

  return <ClubContext.Provider value={{ palette, setPalette }}>{children}</ClubContext.Provider>;
}
