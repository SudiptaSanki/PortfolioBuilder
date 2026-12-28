import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import ariaCutout from '../assets/aria-cutout.webp';
import StudioBackdrop from './StudioBackdrop';
import type { StageSignals } from './StudioBackdrop';
import { useTypewriter } from '../hooks/useTypewriter';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { CONTACT_EMAIL } from '../data/site';
import { goToContact, scrollToSection } from '../lib/nav';

export const TYPEWRITER_TEXT =
  '"Glad you stopped in. Good taste tends to find us. Now, what are we building?"';

const PILL_BUTTONS: { label: string; run: () => void }[] = [
  { label: 'Pitch us an idea', run: () => goToContact({ topic: 'New project pitch' }) },
  { label: 'Come work here', run: () => scrollToSection('openings') },
  { label: 'Send a brief hello', run: () => goToContact({ topic: 'General hello' }) },
  { label: 'See how we operate', run: () => scrollToSection('studio') }
];

const WHITE_PILL =
  'hero-pill inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-transparent bg-chalk px-5 text-[14px] font-medium text-ink transition-colors duration-200 hover:bg-tangerine hover:text-ink sm:text-[15px]';

const OUTLINE_PILL =
  'hero-pill inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/45 bg-ink/35 px-5 text-[14px] text-chalk backdrop-blur-sm transition-colors duration-200 hover:border-tangerine hover:bg-tangerine hover:text-ink sm:text-[15px]';

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 38, 600, reduced);
  const { copied, copy } = useCopyEmail();

  const [entered, setEntered] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);

  const signals = useRef<StageSignals>({ p: 0, mx: 0, my: 0 });
  const shellRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Label sharpens from blur(4px) as A.R.I.A starts typing; pills fade up at 400 ms.
  useEffect(() => {
    if (reduced) {
      setEntered(true);
      setPillsVisible(true);
      return;
    }
    const sharpTimer = window.setTimeout(() => setEntered(true), 560);
    const pillTimer = window.setTimeout(() => setPillsVisible(true), 400);
    return () => {
      window.clearTimeout(sharpTimer);
      window.clearTimeout(pillTimer);
    };
  }, [reduced]);

  // Scroll + pointer signals → CSS variables (--p, --mx, --my) and the WebGL backdrop.
  useEffect(() => {
    const shell = shellRef.current;
    const stage = stageRef.current;
    if (!shell || !stage) return;
    const cur = signals.current;

    const write = (p: number, mx: number, my: number) => {
      cur.p = p;
      cur.mx = mx;
      cur.my = my;
      stage.style.setProperty('--p', p.toFixed(4));
      stage.style.setProperty('--mx', mx.toFixed(3));
      stage.style.setProperty('--my', my.toFixed(3));
      stage.dataset.p = p.toFixed(3);
    };

    if (reduced) {
      write(0, 0, 0);
      return;
    }

    let raf = 0;
    let last = performance.now();
    let sp = 0;
    let smx = 0;
    let smy = 0;
    let tx = 0;
    let ty = 0;

    const measure = () => {
      const rect = shell.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return 0;
      const top = window.scrollY + rect.top;
      return Math.min(1, Math.max(0, (window.scrollY - top) / total));
    };

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const dt = Math.min(0.1, Math.max(0.001, (now - last) / 1000));
      last = now;

      const target = measure();
      const k = 1 - Math.pow(0.0008, dt);
      sp += (target - sp) * k;
      if (Math.abs(target - sp) < 0.0004) sp = target;

      const kp = 1 - Math.pow(0.02, dt);
      smx += (tx - smx) * kp;
      smy += (ty - smy) * kp;

      write(sp, smx, smy);
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      tx = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
      ty = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="top" ref={shellRef} className="hero-shell" aria-label="Mainframe introduction">
      <div ref={stageRef} className="hero-stage" data-p="0.000">
        <StudioBackdrop signals={signals} reduced={reduced} />

        {/* Warm/cool halo behind the character */}
        <div
          aria-hidden="true"
          className="hero-halo pointer-events-none absolute right-[-10vw] top-[4%] z-[1] h-[88%] w-[70%] rounded-full blur-[70px] sm:w-[58%]"
          style={{
            background:
              'radial-gradient(50% 50% at 56% 44%, rgba(255,106,61,0.46) 0%, rgba(91,123,255,0.4) 46%, rgba(7,9,18,0) 74%)'
          }}
        />

        {/* Foreground light bar that slides on scroll */}
        <div
          aria-hidden="true"
          className="hero-fore pointer-events-none absolute left-[4%] top-[-30%] z-[4] hidden h-[160%] w-[15vw] opacity-50 blur-[44px] md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,106,61,0) 0%, rgba(255,158,110,0.3) 50%, rgba(255,106,61,0) 100%)'
          }}
        />

        {/* Character cutout — A.R.I.A */}
        <div className="hero-character pointer-events-none absolute bottom-0 right-[-6vw] z-[2] h-[80svh] sm:right-[-4vw] sm:h-[82svh] md:right-[2vw] md:h-[88svh] lg:right-[4vw] lg:h-[90svh]">
          <img
            src={ariaCutout}
            alt="A.R.I.A, Mainframe's studio character, standing in a white suit in the gel-lit studio"
            width={444}
            height={1700}
            draggable={false}
            className="h-full w-auto max-w-none select-none object-contain drop-shadow-[-8px_0_18px_rgba(255,106,61,0.5)] drop-shadow-[10px_0_22px_rgba(91,123,255,0.45)] drop-shadow-[0_34px_54px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Legibility scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-ink via-ink/55 to-transparent sm:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] hidden sm:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,9,18,0.9) 0%, rgba(7,9,18,0.62) 26%, rgba(7,9,18,0) 55%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-28 bg-gradient-to-b from-ink/85 to-transparent"
        />
        {/* Fade the stage into the ink page as it releases into Selected work */}
        <div aria-hidden="true" className="hero-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24" />

        {/* Hero copy */}
        <div className="hero-copy relative z-10 flex h-full flex-col justify-end px-5 pb-24 sm:justify-center sm:px-8 sm:pb-0 md:px-12 lg:px-16">
          <div className="max-w-[570px]">
            <p
              className="hero-label pointer-events-none mb-5 select-none text-[clamp(17px,2.1vw,24px)] leading-[1.3] text-chalk/95 text-shadow-soft sm:mb-6"
              style={{
                filter: entered ? 'blur(0px)' : 'blur(4px)',
                opacity: entered ? 1 : 0.5,
                transition: reduced
                  ? 'none'
                  : 'filter 1.1s cubic-bezier(0.22,0.61,0.36,1), opacity 1.1s ease'
              }}
              data-entered={entered}
            >
              Hey there, meet A.R.I.A,
              <br />
              Mainframe&rsquo;s Adaptive Response Interface Agent
            </p>

            <p
              className="hero-type tw-line mb-5 text-[clamp(17px,2.1vw,24px)] leading-[1.35] text-chalk text-shadow-soft sm:mb-6"
              data-done={done}
            >
              {displayed}
              {!done && (
                <span
                  aria-hidden="true"
                  className="ml-[2px] inline-block h-[1.1em] w-[2px] translate-y-[0.18em] bg-tangerine"
                  style={{ animation: 'blink 1s step-end infinite' }}
                />
              )}
            </p>

            <div
              className="flex flex-wrap items-center gap-2"
              style={{
                opacity: pillsVisible ? 1 : 0,
                transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
                transition: reduced ? 'none' : 'opacity 0.4s ease, transform 0.4s ease',
                pointerEvents: pillsVisible ? 'auto' : 'none'
              }}
              data-visible={pillsVisible}
            >
              {PILL_BUTTONS.map((pill) => (
                <button key={pill.label} type="button" className={WHITE_PILL} onClick={pill.run}>
                  {pill.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => void copy()}
                className={OUTLINE_PILL}
                aria-label={copied ? 'Email address copied' : `Copy email address ${CONTACT_EMAIL}`}
                title="Copy email address"
                data-copied={copied}
              >
                <span>
                  Reach us: <span className="underline underline-offset-2">{CONTACT_EMAIL}</span>
                </span>
                {copied ? (
                  <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="hero-cue pointer-events-none absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-3 sm:bottom-7">
          <span className="text-[12px] tracking-[0.02em] text-muted">Scroll</span>
          <span className="relative block h-9 w-px overflow-hidden bg-white/20">
            <span className="cue-dot absolute left-0 top-0 block h-4 w-px bg-tangerine" />
          </span>
        </div>
      </div>
    </section>
  );
}
