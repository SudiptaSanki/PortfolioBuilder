import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion, useFinePointer } from './hooks/useReducedMotion';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Lookbook from './components/Lookbook';
import Commissions from './components/Commissions';
import MaterialArchive from './components/MaterialArchive';
import StudioStory from './components/StudioStory';
import Closing from './components/Closing';
import Footer from './components/Footer';
import FittingDialog from './components/FittingDialog';
import { measureScrollbar, setLock } from './lib/scrollLock';

export default function App() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [booted, setBooted] = useState(false);
  const [clothUp, setClothUp] = useState(false);
  const [fitting, setFitting] = useState({ open: false, prefill: {} });

  const loading = !reduced && !booted;
  const ready = !loading;

  useEffect(() => {
    if (reduced) setBooted(true);
  }, [reduced]);

  useEffect(() => {
    setLock('is-loading', loading);
    return () => setLock('is-loading', false);
  }, [loading]);

  useEffect(() => {
    measureScrollbar();
    window.addEventListener('resize', measureScrollbar);
    return () => window.removeEventListener('resize', measureScrollbar);
  }, []);

  const handleClothReady = useCallback(() => setClothUp(true), []);

  const openFitting = useCallback((prefill = {}) => {
    setFitting({ open: true, prefill });
  }, []);

  const closeFitting = useCallback(() => {
    setFitting((f) => ({ ...f, open: false }));
  }, []);

  return (
    <div className="app" data-ready={ready ? '1' : '0'} data-reduced={reduced ? '1' : '0'}>
      {loading && <Preloader onDone={() => setBooted(true)} ready={clothUp} />}
      <Cursor enabled={fine && !reduced} />
      <Navbar onOpenFitting={openFitting} reduced={reduced} />
      <main id="top">
        <Hero ready={ready} reduced={reduced} onOpenFitting={openFitting} onClothReady={handleClothReady} />
        <Ticker />
        <Lookbook reduced={reduced} fine={fine} onOpenFitting={openFitting} />
        <Commissions onOpenFitting={openFitting} />
        <MaterialArchive />
        <StudioStory />
        <Closing onOpenFitting={openFitting} />
      </main>
      <Footer reduced={reduced} />
      <FittingDialog open={fitting.open} prefill={fitting.prefill} onClose={closeFitting} reduced={reduced} />
    </div>
  );
}
