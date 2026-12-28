import { useCallback, useEffect, useRef, useState } from 'react';
import { GARMENTS, NAV } from './data/site.js';
import useReducedMotion from './hooks/useReducedMotion.js';
import SiteHeader from './components/SiteHeader.jsx';
import HeroStage from './components/HeroStage.jsx';
import WinterLine from './components/WinterLine.jsx';
import GarmentDialog from './components/GarmentDialog.jsx';
import SpinningFiber from './components/SpinningFiber.jsx';
import LookbookNotes from './components/LookbookNotes.jsx';
import Inquiry from './components/Inquiry.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  const [stuck, setStuck] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [activeGarmentId, setActiveGarmentId] = useState(null);
  const [preset, setPreset] = useState({ id: '', colourway: '', n: 0 });

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Header state + scroll-spy against a probe line at 42% of the viewport.
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const compute = () => {
      setStuck(window.scrollY > 32);
      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }
      setActiveSection(current);
    };
    compute();
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', compute);
    return () => {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
    };
  }, []);

  // Reveal below-the-fold blocks as they enter (opacity/transform only, no CLS).
  // A block that has been scrolled clean past — by a fast flick or an anchor
  // jump — is revealed straight away too, so nothing is ever left hidden above
  // the viewport.
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('is-in'));
      return undefined;
    }
    const reveal = (b) => {
      if (!b.classList.contains('is-in')) {
        b.classList.add('is-in');
        io.unobserve(b);
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );
    blocks.forEach((b) => {
      if (!b.classList.contains('is-in')) io.observe(b);
    });
    let ticking = false;
    const sweep = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = window.innerHeight;
        for (const b of blocks) {
          if (!b.classList.contains('is-in') && b.getBoundingClientRect().top < vh * 0.94) reveal(b);
        }
      });
    };
    window.addEventListener('scroll', sweep, { passive: true });
    window.addEventListener('resize', sweep);
    sweep();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', sweep);
      window.removeEventListener('resize', sweep);
    };
  }, [reduced]);

  // Lock page scroll while a sheet or the menu is open.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', activeGarmentId !== null);
  }, [activeGarmentId]);

  const openGarment = useCallback((id) => setActiveGarmentId(id), []);
  const closeGarment = useCallback(() => setActiveGarmentId(null), []);

  const reserve = useCallback((id, colourway) => {
    setActiveGarmentId(null);
    setPreset((p) => ({ id, colourway, n: p.n + 1 }));
    window.setTimeout(() => {
      document.documentElement.classList.remove('is-locked');
      const el = document.getElementById('inquire');
      if (el) el.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth', block: 'start' });
      const name = document.getElementById('inq-name');
      if (name) {
        try {
          name.focus({ preventScroll: true });
        } catch (err) {
          name.focus();
        }
      }
    }, 90);
  }, []);

  const activeGarment = activeGarmentId
    ? GARMENTS.find((g) => g.id === activeGarmentId) || null
    : null;

  return (
    <div className="app" data-reduced={reduced ? '1' : '0'}>
      <a className="skip-link" href="#line">
        Skip to the winter line
      </a>

      <SiteHeader stuck={stuck} activeSection={activeSection} />

      <main>
        <HeroStage reduced={reduced} />
        <WinterLine onOpen={openGarment} />
        <SpinningFiber />
        <LookbookNotes />
        <Inquiry preset={preset} />
      </main>

      <SiteFooter />

      <GarmentDialog garment={activeGarment} onClose={closeGarment} onReserve={reserve} />
    </div>
  );
}
