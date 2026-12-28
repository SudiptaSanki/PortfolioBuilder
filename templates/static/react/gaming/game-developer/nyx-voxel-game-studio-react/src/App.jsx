import { useCallback, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WorldsShowcase from './components/WorldsShowcase.jsx';
import Capabilities from './components/Capabilities.jsx';
import DevlogTimeline from './components/DevlogTimeline.jsx';
import StudioTeam from './components/StudioTeam.jsx';
import InquirySection from './components/InquirySection.jsx';
import Footer from './components/Footer.jsx';
import WorldDialog from './components/WorldDialog.jsx';
import InquiryDialog from './components/InquiryDialog.jsx';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [worldIndex, setWorldIndex] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useReveal([]);

  const openInquiry = useCallback(() => setInquiryOpen(true), []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);
  const openWorld = useCallback((i) => setWorldIndex(i), []);
  const closeWorld = useCallback(() => setWorldIndex(null), []);

  return (
    <div className={`app${reduced ? ' is-reduced' : ''}`} data-app>
      <Preloader reduced={reduced} />
      <Cursor />
      <a href="#hero" className="skip-link">
        Skip to content
      </a>
      <Navbar open={menuOpen} setOpen={setMenuOpen} onOpenInquiry={openInquiry} />

      <main id="main">
        <Hero reduced={reduced} onOpenInquiry={openInquiry} />
        <WorldsShowcase reduced={reduced} onOpenWorld={openWorld} />
        <Capabilities />
        <DevlogTimeline />
        <StudioTeam />
        <InquirySection onOpenInquiry={openInquiry} />
      </main>

      <Footer />

      <WorldDialog index={worldIndex} onClose={closeWorld} onSelect={setWorldIndex} />
      <InquiryDialog open={inquiryOpen} onClose={closeInquiry} />
    </div>
  );
}
