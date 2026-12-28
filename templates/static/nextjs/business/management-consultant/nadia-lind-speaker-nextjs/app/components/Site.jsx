'use client';

import { useCallback, useEffect, useState } from 'react';
import Hero from './Hero';
import Practice from './Practice';
import Talks from './Talks';
import Calendar from './Calendar';
import Clients from './Clients';
import Press from './Press';
import Inquire from './Inquire';
import SiteFooter from './SiteFooter';
import MenuDialog from './MenuDialog';
import TalkDialog from './TalkDialog';
import PressDialog from './PressDialog';
import InquiryDialog from './InquiryDialog';
import { useReducedMotion } from './useReducedMotion';

export default function Site() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [talkId, setTalkId] = useState(null);
  const [pressOpen, setPressOpen] = useState(false);
  const [inquiry, setInquiry] = useState(null); // null | { talkId?, source?, at }
  const [pendingNav, setPendingNav] = useState(null);

  const openInquiry = useCallback((opts = {}) => {
    setMenuOpen(false);
    setTalkId(null);
    setPressOpen(false);
    window.setTimeout(() => setInquiry({ ...opts, at: Date.now() }), 40);
  }, []);

  const closeInquiry = useCallback(() => setInquiry(null), []);

  // Menu link -> close overlay -> scroll (after the scroll lock is released) -> focus target.
  const goTo = useCallback((id) => {
    setMenuOpen(false);
    setPendingNav(id);
  }, []);

  useEffect(() => {
    if (!pendingNav || menuOpen) return undefined;
    const t = window.setTimeout(() => {
      const el = document.getElementById(pendingNav);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }
      setPendingNav(null);
    }, 70);
    return () => window.clearTimeout(t);
  }, [pendingNav, menuOpen, reduced]);

  // Scroll reveals: opacity + transform only, so layout shift stays at zero.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return undefined;

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [reduced]);

  return (
    <>
      <main id="main">
        <Hero onOpenMenu={() => setMenuOpen(true)} reduced={reduced} />
        <Practice />
        <Talks onOpen={setTalkId} onInquire={() => openInquiry({ source: 'talks' })} />
        <Calendar onInquire={() => openInquiry({ source: 'calendar' })} />
        <Clients />
        <Press onOpen={() => setPressOpen(true)} />
        <Inquire onInquire={() => openInquiry({ source: 'cta' })} />
      </main>

      <SiteFooter onInquire={() => openInquiry({ source: 'footer' })} />

      <MenuDialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={goTo}
        onInquire={() => openInquiry({ source: 'menu' })}
      />
      <TalkDialog talkId={talkId} onClose={() => setTalkId(null)} onRequest={(id) => openInquiry({ talkId: id, source: 'talk' })} />
      <PressDialog open={pressOpen} onClose={() => setPressOpen(false)} />
      <InquiryDialog inquiry={inquiry} onClose={closeInquiry} />
    </>
  );
}
