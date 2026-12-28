'use client';

import { useCallback, useEffect, useState } from 'react';
import SiteHeader from './SiteHeader';
import HeroStage from './HeroStage';
import CaseArchive from './CaseArchive';
import FieldNotes from './FieldNotes';
import ContactSection from './ContactSection';
import SiteFooter from './SiteFooter';
import { useReducedMotion } from './useReducedMotion';

const SPY = ['work', 'notes', 'contact'];

export default function Site() {
  const [mode, setMode] = useState('split');
  const [webglOk, setWebglOk] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const reduced = useReducedMotion();

  const onFail = useCallback(() => setWebglOk(false), []);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      let cur = '';
      const head = document.querySelector('.site-head');
      const line = (head ? head.getBoundingClientRect().bottom : 80) + 140;
      for (const id of SPY) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader mode={mode} onMode={setMode} scrolled={scrolled} active={active} showToggle={webglOk} />
      <main id="main">
        <HeroStage mode={mode} reduced={reduced} onFail={onFail} />
        <CaseArchive />
        <FieldNotes />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
