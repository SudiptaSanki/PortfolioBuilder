'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CASES } from '../lib/data';
import TabBar from './TabBar';
import Hero from './Hero';
import PaymentDemo from './PaymentDemo';
import CaseCard from './CaseCard';
import CvStrip from './CvStrip';
import PrFeedDemo from './PrFeedDemo';
import DotMatrixDemo from './DotMatrixDemo';
import TokenSphereDemo from './TokenSphereDemo';
import CaseSheet from './CaseSheet';
import CVSheet from './CVSheet';
import SiteFooter from './SiteFooter';

export default function Site() {
  const [tab, setTab] = useState('work');
  const [stuck, setStuck] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedRef.current = mq.matches;
    const sync = () => {
      reducedRef.current = mq.matches;
    };
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll spy for the quiet tabs + the compact stuck state for the notched tab bar.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      setStuck(window.scrollY > 34);
      const play = document.getElementById('play');
      if (!play) return;
      const line = Math.max(140, window.innerHeight * 0.5);
      setTab(play.getBoundingClientRect().top <= line ? 'play' : 'work');
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Gentle reveal on scroll for bento cards and section heads (transform/opacity only, no layout shift).
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.setAttribute('data-in', ''));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', '');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((id) => {
    if (id === 'cv') {
      setCvOpen(true);
      return;
    }
    setTab(id);
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = reducedRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const goTop = useCallback(() => {
    setTab('work');
    const reduce = reducedRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const openCV = useCallback(() => setCvOpen(true), []);
  const closeCV = useCallback(() => setCvOpen(false), []);
  const openCase = useCallback((id) => setCaseId(id), []);
  const closeCase = useCallback(() => setCaseId(null), []);

  const tryFromCase = useCallback(
    (target) => {
      setCaseId(null);
      window.setTimeout(() => {
        const el = document.getElementById(target);
        if (!el) return;
        const reduce = reducedRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }, 70);
    },
    []
  );

  const activeCase = caseId ? CASES.find((c) => c.id === caseId) || null : null;

  return (
    <main className="page" id="main">
      <div className="frame">
        <TabBar tab={tab} stuck={stuck} onNav={goTo} onOpenCV={openCV} onTop={goTop} />

        <div className="sheet" data-testid="sheet">
          <Hero onOpenCV={openCV} />

          <section className="work" aria-labelledby="work-title">
            <div className="sec-head" id="work" tabIndex={-1} data-reveal>
              <h2 className="sec-head__title" id="work-title">
                Selected work
              </h2>
              <p className="sec-head__meta">Featured demo and three case studies</p>
            </div>

            <div className="bento bento--work" data-testid="work-bento">
              <PaymentDemo onOpenCase={() => openCase('halcyon')} />
              {CASES.map((c) => (
                <CaseCard key={c.id} data={c} onOpen={() => openCase(c.id)} />
              ))}
              <CvStrip onOpen={openCV} />
            </div>
          </section>

          <section className="play" aria-labelledby="play-title">
            <div className="sec-head" id="play" tabIndex={-1} data-reveal>
              <h2 className="sec-head__title" id="play-title">
                Playground
              </h2>
              <p className="sec-head__meta">Three interface studies, live and touchable</p>
            </div>

            <div className="bento bento--play" data-testid="play-bento">
              <PrFeedDemo />
              <DotMatrixDemo />
              <TokenSphereDemo />
            </div>
          </section>

          <SiteFooter onNav={goTo} onOpenCV={openCV} onTop={goTop} />
        </div>
      </div>

      <CaseSheet caseData={activeCase} open={!!activeCase} onClose={closeCase} onTry={tryFromCase} />
      <CVSheet open={cvOpen} onClose={closeCV} />
    </main>
  );
}
