'use client';
import { useEffect, useState } from 'react';
import DeskStage from './DeskStage.jsx';
import FallbackPage, { SrContent } from './AccessibleContent.jsx';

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

export default function TailorDesk() {
  const [mode, setMode] = useState('boot');

  useEffect(() => {
    const m = webglAvailable() ? 'webgl' : 'page';
    setMode(m);
    document.documentElement.classList.toggle('is-fallback', m === 'page');
  }, []);

  if (mode === 'boot') {
    return (
      <div className="desk-app" data-ready="0">
        <p className="desk-boot">Laying the cloth on the cutting table…</p>
        <SrContent />
      </div>
    );
  }
  if (mode === 'page') return <FallbackPage />;
  return <DeskStage />;
}
