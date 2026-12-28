'use client';

import { useEffect, useRef, useState } from 'react';
import SiteHeader from './SiteHeader';
import Stage from './Stage';
import ColorwaySection from './ColorwaySection';
import FieldNotes from './FieldNotes';
import ReserveSection from './ReserveSection';
import SiteFooter from './SiteFooter';

export default function Site() {
  const [reduced, setReduced] = useState(false);
  const [colorway, setColorway] = useState(0);
  const [active, setActive] = useState('top');
  const navRef = useRef({});

  // prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener('change', on);
    else mq.addListener(on);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', on);
      else mq.removeListener(on);
    };
  }, []);

  // nav helpers shared with sections and footer
  useEffect(() => {
    navRef.current.goReserve = (instant) => {
      document.getElementById('reserve')?.scrollIntoView({ behavior: instant || reduced ? 'instant' : 'smooth' });
    };
  }, [reduced]);

  // active section for the header underline
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.42;
      const stage = document.getElementById('stage');
      let cur = 'top';
      if (stage) {
        const top = stage.offsetTop;
        const dist = stage.offsetHeight - window.innerHeight;
        const p = dist > 0 ? Math.min(1, Math.max(0, (probe - top) / dist)) : 0;
        if (probe >= top && p >= 0.27 && p < 0.69) cur = 'anatomy';
      }
      for (const id of ['colorways', 'field-notes', 'reserve']) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) cur = id;
      }
      if (cur === 'top' || cur === 'anatomy') {
        // between the stage end and colorways the stage is still the nearest thing above
      }
      setActive((a) => (a === cur ? a : cur));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader navRef={navRef} active={active} />
      <main id="main">
        <Stage reduced={reduced} colorway={colorway} navRef={navRef} />
        <ColorwaySection reduced={reduced} colorway={colorway} setColorway={setColorway} navRef={navRef} />
        <FieldNotes />
        <ReserveSection reduced={reduced} colorway={colorway} />
      </main>
      <SiteFooter navRef={navRef} />
    </>
  );
}
