import { useCallback, useEffect, useState } from 'react';
import { ALBUMS, BRAND } from './data/albums.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import Preloader from './components/Preloader.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import ArchiveIndex from './components/ArchiveIndex.jsx';
import Manifesto from './components/Manifesto.jsx';
import Press from './components/Press.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AlbumDialog from './components/AlbumDialog.jsx';

export default function App() {
  const reduced = useReducedMotion();
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  );
  const [layout, setLayout] = useState('wave');
  const [focus, setFocus] = useState(0);
  const [openIndex, setOpenIndex] = useState(-1);
  const [ready, setReady] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Theme: flip <html data-theme>, persist, update the browser chrome colour.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('spin-theme', theme);
    } catch (e) {
      // private mode: the theme simply does not persist
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F2F3F0' : '#090A0C');
  }, [theme]);

  // Header: solid once the page has scrolled past the top of the hero.
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for the three section links.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ids = ['index', 'manifesto', 'press'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((en) => {
          if (en.isIntersecting && (!best || en.boundingClientRect.top < best.boundingClientRect.top)) best = en;
        });
        if (best) setActiveSection(best.target.id);
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Reveal-on-scroll for the sections below the hero (instant for reduced motion).
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    const safety = window.setTimeout(() => els.forEach((el) => el.classList.add('is-in')), 16000);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, [reduced]);

  // Lock the page behind the modal sheet.
  useEffect(() => {
    document.documentElement.classList.toggle('is-sheet-open', openIndex >= 0);
    return () => document.documentElement.classList.remove('is-sheet-open');
  }, [openIndex]);

  useEffect(() => () => document.documentElement.classList.remove('is-sheet-open'), []);

  const openAlbum = useCallback((album) => {
    const idx = typeof album === 'number' ? album : ALBUMS.findIndex((a) => a.id === album.id);
    if (idx < 0) return;
    setFocus(idx);
    setOpenIndex(idx);
  }, []);

  const closeSheet = useCallback(() => setOpenIndex(-1), []);

  const navigateSheet = useCallback((i) => {
    const next = ((i % ALBUMS.length) + ALBUMS.length) % ALBUMS.length;
    setFocus(next);
    setOpenIndex(next);
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.title = `${BRAND.name} · Independent Archival Record Label, 1996–2026`;
  }, []);

  return (
    <>
      <Preloader done={ready} />
      <SiteHeader
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        layout={layout}
        onLayout={setLayout}
        stuck={stuck}
        activeSection={activeSection}
      />
      <main>
        <Hero
          albums={ALBUMS}
          focus={focus}
          layout={layout}
          theme={theme}
          reduced={reduced}
          onFocus={setFocus}
          onSelect={setFocus}
          onInspect={openAlbum}
          onReady={onReady}
        />
        <ArchiveIndex onOpen={openAlbum} />
        <Manifesto />
        <Press />
      </main>
      <SiteFooter />
      <AlbumDialog albumIndex={openIndex} onClose={closeSheet} onNavigate={navigateSheet} />
    </>
  );
}
