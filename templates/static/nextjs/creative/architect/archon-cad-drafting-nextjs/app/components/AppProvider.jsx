'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import DemoDialog from './DemoDialog.jsx';
import { sfx, isSoundOn } from '../lib/sound';

const DemoCtx = createContext({ openDemo: () => {}, closeDemo: () => {} });

export function useDemo() {
  return useContext(DemoCtx);
}

export default function AppProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openDemo = useCallback(() => {
    if (isSoundOn()) sfx.click();
    setOpen(true);
  }, []);
  const closeDemo = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openDemo, closeDemo }), [openDemo, closeDemo]);

  return (
    <DemoCtx.Provider value={value}>
      {children}
      <DemoDialog open={open} onClose={closeDemo} />
    </DemoCtx.Provider>
  );
}
