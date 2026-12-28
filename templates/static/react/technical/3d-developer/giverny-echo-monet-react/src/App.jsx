import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TIMES } from './data/content.js';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import Chronicle from './components/Chronicle.jsx';
import Plates from './components/Plates.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';

function detectMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has('no3d')) return 'fallback';
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
    return gl ? 'live' : 'fallback';
  } catch (e) {
    return 'fallback';
  }
}

function hexToRgba(hex, alpha) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export default function App() {
  const [time, setTime] = useState('dawn');
  const [mode] = useState(detectMode);

  const onTime = useCallback((next) => {
    if (!TIMES[next]) return;
    setTime((prev) => (prev === next ? prev : next));
  }, []);

  // one page-wide connected reveal observer for headings, hours, plates and visit
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const reduced =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.setAttribute('data-shown', '1'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '1');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const accentStyle = useMemo(() => {
    const c = TIMES[time].ui;
    return {
      '--accent': c,
      '--accent-soft': hexToRgba(c, 0.18),
      '--accent-line': hexToRgba(c, 0.46),
    };
  }, [time]);

  return (
    <div className="app" id="top" data-time={time} data-mode={mode} style={accentStyle}>
      <a className="skip-link" href="#chronicle">
        Skip to the exhibition
      </a>
      <TopBar time={time} onTime={onTime} />
      <main>
        <Hero time={time} mode={mode} />
        <Chronicle />
        <Plates />
        <Visit />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
