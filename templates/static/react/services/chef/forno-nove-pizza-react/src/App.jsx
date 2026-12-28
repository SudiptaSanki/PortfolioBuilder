import { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Builder from './components/Builder.jsx';
import Menu from './components/Menu.jsx';
import Catering from './components/Catering.jsx';
import Story from './components/Story.jsx';
import Reviews from './components/Reviews.jsx';
import ClosingCta from './components/ClosingCta.jsx';
import Footer from './components/Footer.jsx';
import ReserveDialog from './components/ReserveDialog.jsx';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(reduced);
  const [dialog, setDialog] = useState({ open: false, mode: 'table', pie: null, tier: null });

  useReveal();

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced]);

  const handleDone = useCallback(() => setReady(true), []);

  const openReserve = useCallback((mode = 'table', extra = {}) => {
    setDialog({ open: true, mode, pie: extra.pie || null, tier: extra.tier || null });
  }, []);

  const closeReserve = useCallback(() => {
    setDialog((d) => ({ ...d, open: false }));
  }, []);

  return (
    <>
      <Preloader reduced={reduced} onDone={handleDone} />
      <a className="skip-link" href="#build">
        Skip to the pizza builder
      </a>
      <Cursor />
      <Navbar onReserve={() => openReserve('table')} />
      <main id="main">
        <Hero reduced={reduced} ready={ready} onReserve={() => openReserve('table')} />
        <Marquee reduced={reduced} />
        <Builder reduced={reduced} onReservePie={(pie) => openReserve('pie', { pie })} />
        <Menu />
        <Catering onReserveCatering={(tier) => openReserve('catering', { tier })} />
        <Story />
        <Reviews reduced={reduced} />
        <ClosingCta onReserve={(mode) => openReserve(mode)} />
      </main>
      <Footer />
      <ReserveDialog open={dialog.open} mode={dialog.mode} pie={dialog.pie} tier={dialog.tier} onClose={closeReserve} />
    </>
  );
}
