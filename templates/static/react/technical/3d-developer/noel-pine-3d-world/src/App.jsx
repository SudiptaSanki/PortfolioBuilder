import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHAPTERS, ASSEMBLY, DEFAULT_CONFIG, BRAND, summarizeConfig, priceFor, euro
} from './data/content.js';
import { MusicBox } from './lib/musicbox.js';
import WorldStage from './components/WorldStage.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Showcase from './components/Showcase.jsx';
import Gifts from './components/Gifts.jsx';
import Configurator from './components/Configurator.jsx';
import OrderDialog from './components/OrderDialog.jsx';
import Visit from './components/Visit.jsx';
import { ArrowDown } from './components/Icons.jsx';

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);
  return reduced;
}

export default function App() {
  const reduced = useReducedMotion();
  const [season, setSeason] = useState('night');
  const [audioOn, setAudioOn] = useState(false);
  const [cfg, setCfg] = useState({ ...DEFAULT_CONFIG });
  const [orderOpen, setOrderOpen] = useState(false);
  const [scroll, setScroll] = useState({ act: 'hero', flyCh: 0, asmStep: 0 });

  const worldRef = useRef(null);
  const audioRef = useRef(null);
  if (!audioRef.current) audioRef.current = new MusicBox();

  const onScrollState = useCallback((s) => {
    setScroll((prev) =>
      prev.act === s.act && prev.flyCh === s.flyCh && prev.asmStep === s.asmStep
        ? prev
        : { act: s.act, flyCh: s.flyCh, asmStep: s.asmStep }
    );
  }, []);

  const toggleSeason = useCallback((s) => {
    setSeason(s);
    if (audioRef.current && audioRef.current.enabled) audioRef.current.chime(s === 'day' ? 4 : 0);
  }, []);

  const toggleAudio = useCallback(async () => {
    const box = audioRef.current;
    if (!box) return;
    if (audioOn) {
      box.disable();
      setAudioOn(false);
    } else {
      const ok = await box.enable();
      if (ok) {
        setAudioOn(true);
        box.phrase();
      }
    }
  }, [audioOn]);

  const onShake = useCallback(() => {
    if (worldRef.current) worldRef.current.shake();
    if (audioRef.current) audioRef.current.gliss();
  }, []);

  const onFlip = useCallback((n) => {
    if (audioRef.current) audioRef.current.chime(n);
  }, []);

  const onTick = useCallback(() => {
    if (audioRef.current) audioRef.current.tick();
  }, []);

  const openOrder = useCallback(() => setOrderOpen(true), []);
  const closeOrder = useCallback(() => setOrderOpen(false), []);

  // keep a small debug hook for verification
  useEffect(() => {
    window.__noelUi = {
      getSeason: () => document.documentElement.dataset.season,
      getSummary: () => summarizeConfig(cfg),
      getTotal: () => priceFor(cfg),
      orderOpen
    };
  }, [cfg, orderOpen]);

  return (
    <>
      <a className="skip-link" href="#gifts">
        Skip to the winter shelf
      </a>
      <WorldStage season={season} reduced={reduced} worldRef={worldRef} onScrollState={onScrollState} />
      <Header
        season={season}
        onSeason={toggleSeason}
        audioOn={audioOn}
        onToggleAudio={toggleAudio}
        onCommission={openOrder}
      />

      <main>
        <Hero season={season} onShake={onShake} />

        {/* ============ ACT 2 · SCROLL-THROUGH CAMERA FLY-THROUGH ============ */}
        <section id="fly" className="fly" aria-label="Fly through the snowglobe village">
          <div className="fly-sticky">
            <div className="fly-head">
              <span className="fly-where">{BRAND.place}</span>
              <span className="fly-count" aria-hidden="true">
                <b>{String(scroll.flyCh + 1).padStart(2, '0')}</b> / 03
              </span>
            </div>
            <div className="fly-chapters">
              {CHAPTERS.map((c, i) => (
                <article
                  key={c.key}
                  className={`fly-chapter ${scroll.act === 'fly' && scroll.flyCh === i ? 'is-active' : ''}`}
                  aria-hidden={!(scroll.act === 'fly' && scroll.flyCh === i)}
                >
                  <p className="fly-label">{c.label}</p>
                  <h2>{c.title}</h2>
                  <p className="fly-body">{c.body}</p>
                </article>
              ))}
            </div>
            <ol className="fly-rail" aria-hidden="true">
              {CHAPTERS.map((c, i) => (
                <li key={c.key} className={scroll.act === 'fly' && scroll.flyCh === i ? 'is-on' : ''} />
              ))}
            </ol>
          </div>
        </section>

        {/* ============ ACT 3 · EXPLODED SNOWGLOBE ASSEMBLY ============ */}
        <section id="assembly" className="assembly" aria-label="Exploded snowglobe assembly">
          <div className="assembly-sticky">
            <div className="assembly-head">
              <p className="section-kicker">Taken apart</p>
              <h2>
                Four layers, <span>one globe.</span>
              </h2>
              <p className="assembly-hint">
                <ArrowDown /> Keep scrolling — the globe separates as you go.
              </p>
            </div>
            <ol className="assembly-labels">
              {ASSEMBLY.map((l, i) => (
                <li
                  key={l.key}
                  className={`${scroll.asmStep >= i + 1 ? 'is-on' : ''} ${scroll.asmStep === i + 1 ? 'is-current' : ''}`}
                >
                  <span className="asm-bar" aria-hidden="true" />
                  <div>
                    <h3>{l.name}</h3>
                    <p>{l.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Showcase reduced={reduced} />
        <Gifts onFlip={onFlip} />

        <Configurator
          cfg={cfg}
          setCfg={setCfg}
          season={season}
          onCommission={() => setOrderOpen(true)}
          onTick={onTick}
        />

        <Visit onCommission={openOrder} />
      </main>

      <OrderDialog open={orderOpen} onClose={closeOrder} cfg={cfg} onSuccess={() => audioRef.current && audioRef.current.phrase()} />
    </>
  );
}
