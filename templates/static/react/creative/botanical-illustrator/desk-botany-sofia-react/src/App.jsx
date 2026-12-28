import { useCallback, useEffect, useState } from 'react';
import DeskApp from './components/DeskApp.jsx';
import AccessiblePortfolio from './components/AccessiblePortfolio.jsx';

function webglAvailable() {
  try {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('no3d')) return false;
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    return !!(gl && typeof gl.getParameter === 'function');
  } catch (e) {
    return false;
  }
}

export default function App() {
  const [mode, setMode] = useState(() => (webglAvailable() ? 'webgl' : 'page'));
  const onFail = useCallback(() => setMode('page'), []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-fallback', mode === 'page');
  }, [mode]);

  if (mode === 'page') return <AccessiblePortfolio mode="page" />;
  return <DeskApp onFail={onFail} />;
}
