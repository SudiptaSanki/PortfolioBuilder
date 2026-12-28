'use client';

import { useCallback, useEffect, useState } from 'react';
import Hero from './Hero';
import ShowIntro from './ShowIntro';
import Episodes from './Episodes';
import Guests from './Guests';
import Format from './Format';
import Inquire from './Inquire';
import SiteFooter from './SiteFooter';
import IndexDialog from './IndexDialog';
import EpisodeDialog from './EpisodeDialog';
import InquiryDialog from './InquiryDialog';
import { useReducedMotion } from './useReducedMotion';

export default function Site() {
  const reduced = useReducedMotion();
  const [indexOpen, setIndexOpen] = useState(false);
  const [episodeId, setEpisodeId] = useState(null);
  const [inquiry, setInquiry] = useState(null); // null | { episodeId?, type?, source?, at }
  const [pendingNav, setPendingNav] = useState(null);

  const openInquiry = useCallback((opts = {}) => {
    setIndexOpen(false);
    setEpisodeId(null);
    window.setTimeout(() => setInquiry({ ...opts, at: Date.now() }), 40);
  }, []);

  const closeInquiry = useCallback(() => setInquiry(null), []);

  const nominateFromEpisode = useCallback((id) => {
    setEpisodeId(null);
    window.setTimeout(
      () => setInquiry({ episodeId: id, type: 'Pitch a guest', source: 'episode', at: Date.now() }),
      40
    );
  }, []);

  // Index link -> close overlay -> scroll (after the scroll lock is released) -> focus target.
  const goTo = useCallback((id) => {
    setIndexOpen(false);
    setPendingNav(id);
  }, []);

  useEffect(() => {
    if (!pendingNav || indexOpen) return undefined;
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
  }, [pendingNav, indexOpen, reduced]);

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
        <Hero onOpenIndex={() => setIndexOpen(true)} reduced={reduced} />
        <ShowIntro />
        <Episodes onOpen={setEpisodeId} onInquire={() => openInquiry({ source: 'episodes' })} />
        <Guests />
        <Format onInquire={() => openInquiry({ source: 'format' })} />
        <Inquire onInquire={() => openInquiry({ source: 'cta' })} />
      </main>

      <SiteFooter onInquire={() => openInquiry({ source: 'footer' })} />

      <IndexDialog
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        onNavigate={goTo}
        onInquire={() => openInquiry({ source: 'index' })}
      />
      <EpisodeDialog
        episodeId={episodeId}
        onClose={() => setEpisodeId(null)}
        onNominate={nominateFromEpisode}
      />
      <InquiryDialog inquiry={inquiry} onClose={closeInquiry} />
    </>
  );
}
