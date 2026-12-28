'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { CASES } from '../lib/data';
import TabBar from './TabBar';
import Hero from './Hero';
import PaymentDemo from './PaymentDemo';
import CaseCard from './CaseCard';
import CvStrip from './CvStrip';
import PrFeedDemo from './PrFeedDemo';
import DotMatrixDemo from './DotMatrixDemo';
import TokenSphereDemo from './TokenSphereDemo';
import ExperienceSection from './ExperienceSection';
import ContactSection from './ContactSection';
import CaseSheet from './CaseSheet';
import CVSheet from './CVSheet';
import SiteFooter from './SiteFooter';

const SECTION_IDS = ['work', 'play', 'experience', 'contact'];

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

  // Scroll spy for the four tabs plus the compact stuck state for the notched tab bar.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      setStuck(window.scrollY > 34);
      const line = Math.max(150, window.innerHeight * 0.45);
      let active = 'work';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      setTab(active);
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

  const scrollToEl = useCallback((el, block = 'start') => {
    if (!el) return;
    const reduce = reducedRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block });
  }, []);

  const goTo = useCallback(
    (id) => {
      if (id === 'cv') {
        setCvOpen(true);
        return;
      }
      setTab(id);
      scrollToEl(document.getElementById(id), 'start');
    },
    [scrollToEl]
  );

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
        scrollToEl(document.getElementById(target), 'center');
      }, 70);
    },
    [scrollToEl]
  );

  const activeCase = caseId ? CASES.find((c) => c.id === caseId) || null : null;

  return (
    <main className="page" id="main">
      <div className="frame">
        <TabBar tab={tab} stuck={stuck} onNav={goTo} onTop={goTop} />

        <div className="sheet" data-testid="sheet">
          <Hero onBookCall={() => goTo('contact')} onReadCV={() => goTo('experience')} />

          <section className="work" id="work" aria-labelledby="work-title" tabIndex={-1}>
            <div className="sec-head" data-reveal>
              <div className="sec-head__row">
                <h2 className="sec-head__title" id="work-title">
                  Selected work
                </h2>
                <p className="sec-head__meta">Three projects, one you can try</p>
              </div>
              <p className="sec-head__lede">
                A payment flow, a design system and a review queue. The cards open the full stories; the payment card
                is live.
              </p>
            </div>

            <div className="bento bento--work" data-testid="work-bento">
              <PaymentDemo onOpenCase={() => openCase('halcyon')} />
              {CASES.map((c) => (
                <CaseCard key={c.id} data={c} onOpen={() => openCase(c.id)} />
              ))}
              <CvStrip onRead={goTo} onOpen={openCV} />
            </div>

            <p className="sec-next" data-reveal>
              <a
                href="#play"
                className="next-link"
                data-testid="next-play"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('play');
                }}
              >
                <span>Next: Playground</span>
                <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </p>
          </section>

          <section className="play" id="play" aria-labelledby="play-title" tabIndex={-1}>
            <div className="sec-head" data-reveal>
              <div className="sec-head__row">
                <h2 className="sec-head__title" id="play-title">
                  Playground
                </h2>
                <p className="sec-head__meta">Three interface studies</p>
              </div>
              <p className="sec-head__lede">
                Live components with real state. Merge a pull request, switch a loader pattern, or spin the token to
                see the numbers behind Atlas.
              </p>
            </div>

            <div className="bento bento--play" data-testid="play-bento">
              <PrFeedDemo />
              <DotMatrixDemo />
              <TokenSphereDemo />
            </div>

            <p className="sec-next" data-reveal>
              <a
                href="#experience"
                className="next-link"
                data-testid="next-experience"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('experience');
                }}
              >
                <span>Next: Experience</span>
                <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </p>
          </section>

          <ExperienceSection onOpenCV={openCV} onNext={() => goTo('contact')} />

          <ContactSection onOpenCV={openCV} />

          <SiteFooter onNav={goTo} onTop={goTop} />
        </div>
      </div>

      <CaseSheet caseData={activeCase} open={!!activeCase} onClose={closeCase} onTry={tryFromCase} />
      <CVSheet open={cvOpen} onClose={closeCV} />
    </main>
  );
}
