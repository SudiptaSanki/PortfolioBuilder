import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV, WORKS } from './data/site.js';
import useReducedMotion from './hooks/useReducedMotion.js';
import SiteHeader from './components/SiteHeader.jsx';
import HallHero from './components/HallHero.jsx';
import Collection from './components/Collection.jsx';
import WorkDialog from './components/WorkDialog.jsx';
import Exhibitions from './components/Exhibitions.jsx';
import Architecture from './components/Architecture.jsx';
import Visit from './components/Visit.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [stuck, setStuck] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [activeWorkId, setActiveWorkId] = useState(null);
  const [preset, setPreset] = useState({ id: '', n: 0 });
  const reducedRef = useRef(reduced);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  // Header state + scroll-spy (a simple probe line at 42% of the viewport)
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const compute = () => {
      setStuck(window.scrollY > 24);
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
    const onScroll = () => compute();
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Scroll reveals for below-the-fold blocks (transform/opacity only — no CLS)
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    blocks.forEach((b) => {
      if (!b.classList.contains('is-in')) io.observe(b);
    });
    return () => io.disconnect();
  }, [reduced]);

  // Lock page scroll while a modal dialog is open (scrollbar-gutter keeps the layout still)
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', activeWorkId !== null);
  }, [activeWorkId]);

  const openWork = useCallback((id) => setActiveWorkId(id), []);
  const closeWork = useCallback(() => setActiveWorkId(null), []);

  const inquireAbout = useCallback((workId) => {
    setActiveWorkId(null);
    setPreset((p) => ({ id: workId, n: p.n + 1 }));
    window.setTimeout(() => {
      document.documentElement.classList.remove('is-locked');
      const el = document.getElementById('visit');
      if (el) el.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth', block: 'start' });
      // the dialog hands focus back to its trigger as it closes; land it on the form instead
      const name = document.getElementById('pv-name');
      if (name) {
        try {
          name.focus({ preventScroll: true });
        } catch (err) {
          name.focus();
        }
      }
    }, 90);
  }, []);

  const activeWork = activeWorkId ? WORKS.find((w) => w.id === activeWorkId) || null : null;

  return (
    <div className="app" data-reduced={reduced ? '1' : '0'}>
      <a className="skip-link" href="#collection">
        Skip to the collection
      </a>

      <SiteHeader stuck={stuck} activeSection={activeSection} />

      <main>
        <HallHero reduced={reduced} onOpenWork={openWork} />
        <Collection onOpenWork={openWork} />
        <Exhibitions />
        <Architecture />
        <Visit preset={preset} />
      </main>

      <SiteFooter />

      <WorkDialog work={activeWork} onClose={closeWork} onInquire={inquireAbout} />
    </div>
  );
}
