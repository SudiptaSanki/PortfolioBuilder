import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DEFAULT_FX, EDITIONS, priceOf } from './data/content.js';
import { LumenStage } from './lib/stage.js';
import TopBar from './components/TopBar.jsx';
import HeroFallback from './components/HeroFallback.jsx';
import EditionConfigurator from './components/EditionConfigurator.jsx';
import EditionsSection from './components/EditionsSection.jsx';
import FramingSection from './components/FramingSection.jsx';
import ProvenanceSection from './components/ProvenanceSection.jsx';
import VaultSection from './components/VaultSection.jsx';
import StudioSection from './components/StudioSection.jsx';
import ReserveSection from './components/ReserveSection.jsx';
import StudioLighting from './components/StudioLighting.jsx';
import Footer from './components/Footer.jsx';

const QUERY = new URLSearchParams(window.location.search);
const NO3D = QUERY.has('no3d') && QUERY.get('no3d') !== '0';
const VAULT_KEY = 'lumen-atelier-vault-v2';
const VAULT_VALUES = ['owned', 'wanted', 'onhold'];
const SPY_SECTIONS = ['editions', 'framing', 'provenance', 'vault', 'reserve'];

function loadVault() {
  try {
    const raw = window.localStorage.getItem(VAULT_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const out = {};
    EDITIONS.forEach((e) => {
      if (parsed && VAULT_VALUES.includes(parsed[e.id])) out[e.id] = parsed[e.id];
    });
    return out;
  } catch (err) {
    return {};
  }
}

export default function App() {
  const mountRef = useRef(null);
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  const [mode, setMode] = useState(NO3D ? 'fallback' : 'loading');
  const [formation, setFormation] = useState('fan');
  const [fx, setFx] = useState({ ...DEFAULT_FX });
  const [look, setLook] = useState('gallery');
  const [inspect, setInspect] = useState({ inspecting: false, flipped: false, index: 2 });
  const [selected, setSelected] = useState(2);
  const [config, setConfig] = useState({ type: 'card', finish: 'holo' });
  const [reservation, setReservation] = useState([]);
  const [vault, setVault] = useState(loadVault);
  const [lightingOpen, setLightingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  // Mirrors of the live state so a rebuilt stage (after a GPU context reset)
  // comes back with the same look, effects, formation and open edition.
  const liveRef = useRef({ look, fx, formation, inspect, heroActive: true });
  liveRef.current.look = look;
  liveRef.current.fx = fx;
  liveRef.current.formation = formation;
  liveRef.current.inspect = inspect;

  // ------------------------------------------------------------ boot the stage
  useEffect(() => {
    if (NO3D) return undefined;
    let cancelled = false;
    let io = null;
    let rebuilt = 0;
    const heroActive = { current: true };

    const startStage = () => {
      const container = mountRef.current;
      if (!container) return;
      try {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const cur = liveRef.current;
        const stage = new LumenStage(container, {
          reducedMotion: reduced,
          look: cur.look,
          onContextRestored: () => {
            // A GPU reset drops the composer targets, baked environment and
            // canvas uploads. Rebuild the stage on the next task and re-apply
            // everything the collector had chosen.
            window.setTimeout(() => {
              if (!cancelled) rebuildStage();
            }, 0);
          },
          onInspectChange: (s) => {
            setInspect({ inspecting: s.inspecting, flipped: s.flipped, index: s.index });
            if (s.formation) setFormation(s.formation);
            if (s.inspecting) setSelected(s.index);
          },
        });
        stageRef.current = stage;
        stage.onLookChange = (id) => setLook(id);

        const now = liveRef.current;
        Object.keys(now.fx).forEach((k) => {
          if (!now.fx[k]) stage.setFX(k, false);
        });
        if (now.formation && now.formation !== 'fan') stage.setFormation(now.formation);
        if (now.inspect.inspecting) stage.openEdition(now.inspect.index);
        stage.setActive(heroActive.current);
        setMode('live');

        if (rebuilt > 0) window.__LUMEN_STAGE_REBUILDS__ = rebuilt;
      } catch (err) {
        console.warn('Lumen Atelier: WebGL is unavailable, showing the flat catalogue.', err);
        setMode('fallback');
      }
    };

    const rebuildStage = () => {
      const prev = stageRef.current;
      stageRef.current = null;
      if (prev) prev.dispose();
      const container = mountRef.current;
      if (container) {
        while (container.firstChild) container.removeChild(container.firstChild);
      }
      rebuilt += 1;
      startStage();
    };

    const boot = async () => {
      // Wait for card typography so the canvas-painted serials render in the
      // real faces, with a hard ceiling so a slow font parse never blocks boot.
      try {
        await Promise.race([
          Promise.all([
            document.fonts.load('600 46px "Bodoni Moda"'),
            document.fonts.load('700 182px "Bodoni Moda"'),
            document.fonts.load('italic 400 23px "Bodoni Moda"'),
            document.fonts.load('500 14px Manrope'),
            document.fonts.load('600 25px Manrope'),
            document.fonts.load('500 12px "IBM Plex Mono"'),
            document.fonts.load('500 15px "IBM Plex Mono"'),
          ]).then(() => document.fonts.ready),
          new Promise((resolve) => setTimeout(resolve, 2600)),
        ]);
      } catch (err) {
        /* system faces are fine for canvas */
      }
      if (cancelled || !mountRef.current) return;
      startStage();

      // Pause rendering while the hero is scrolled out of view.
      if (heroRef.current && 'IntersectionObserver' in window) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              heroActive.current = entry.isIntersecting;
              if (stageRef.current) stageRef.current.setActive(entry.isIntersecting);
            });
          },
          { threshold: 0.04 }
        );
        io.observe(heroRef.current);
      }
    };
    boot();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => stageRef.current && stageRef.current.setReducedMotion(mq.matches);
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);

    return () => {
      cancelled = true;
      if (io) io.disconnect();
      if (mq.removeEventListener) mq.removeEventListener('change', onMq);
      else if (mq.removeListener) mq.removeListener(onMq);
      if (stageRef.current) {
        stageRef.current.dispose();
        stageRef.current = null;
      }
    };
  }, []);

  // Keyboard shortcuts stay quiet while the mobile menu holds focus.
  useEffect(() => {
    if (stageRef.current) stageRef.current.setKeysEnabled(!menuOpen);
  }, [menuOpen, mode]);

  // ------------------------------------------------------- persist the vault
  useEffect(() => {
    try {
      window.localStorage.setItem(VAULT_KEY, JSON.stringify(vault));
    } catch (err) {
      /* private mode: the vault stays in memory for this visit */
    }
  }, [vault]);

  // ---------------------------------------------------- top bar + scroll spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const els = SPY_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // -------------------------------------------------------------- selection
  const selectEdition = useCallback((i) => {
    const n = EDITIONS.length;
    const idx = ((i % n) + n) % n;
    setSelected(idx);
    const stage = stageRef.current;
    if (stage && stage.state.inspecting) stage.focusEdition(idx);
  }, []);

  const stepEdition = useCallback((dir) => {
    const n = EDITIONS.length;
    const stage = stageRef.current;
    if (stage && stage.state.inspecting) {
      stage.cycle(dir); // onInspectChange updates the selection
    } else {
      setSelected((s) => (s + dir + n) % n);
    }
  }, []);

  const inspectIn3D = useCallback((i) => {
    const n = EDITIONS.length;
    const idx = ((i % n) + n) % n;
    setSelected(idx);
    const stage = stageRef.current;
    if (!stage) {
      const target = document.getElementById('editions');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroRef.current) heroRef.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    stage.openEdition(idx);
  }, []);

  const closeSheet = useCallback(() => {
    if (stageRef.current) stageRef.current.closeInspect();
  }, []);

  // ------------------------------------------------------------- studio fx
  const pickFormation = useCallback((id) => {
    setFormation(id);
    setInspect((s) => ({ ...s, inspecting: false, flipped: false }));
    if (stageRef.current) stageRef.current.setFormation(id);
  }, []);

  const toggleFx = useCallback(
    (key) => {
      const next = !fx[key];
      setFx((prev) => ({ ...prev, [key]: next }));
      if (stageRef.current) stageRef.current.setFX(key, next);
    },
    [fx]
  );

  const chooseLook = useCallback((id) => {
    setLook(id);
    if (stageRef.current) stageRef.current.setLook(id);
  }, []);

  const dealAgain = useCallback(() => {
    setInspect((s) => ({ ...s, inspecting: false, flipped: false }));
    if (stageRef.current) stageRef.current.dealAgain();
  }, []);

  // --------------------------------------------------------------- vault
  const setVaultStatus = useCallback((id, state) => {
    setVault((prev) => {
      const next = { ...prev };
      if (!state) delete next[id];
      else next[id] = state;
      return next;
    });
  }, []);

  const toggleVaultSelected = useCallback(() => {
    const id = EDITIONS[selected].id;
    setVault((prev) => {
      if (prev[id]) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: 'wanted' };
    });
  }, [selected]);

  const clearVault = useCallback(() => setVault({}), []);

  // ------------------------------------------------------- reservation list
  const ed = EDITIONS[selected];
  const resItem = reservation.find((r) => r.editionId === ed.id) || null;
  const reservedIds = reservation.map((r) => r.editionId);
  const reservedStale = !!resItem && (resItem.type !== config.type || resItem.finish !== config.finish);

  const addOrUpdateReservation = useCallback(() => {
    const id = EDITIONS[selected].id;
    setReservation((prev) => [...prev.filter((r) => r.editionId !== id), { editionId: id, type: config.type, finish: config.finish }]);
  }, [selected, config]);

  const removeReservation = useCallback((id) => {
    setReservation((prev) => prev.filter((r) => r.editionId !== id));
  }, []);

  const current = { editionId: ed.id, type: config.type, finish: config.finish };
  const currentPrice = priceOf(ed.id, config.type, config.finish);

  const cfgProps = {
    config,
    onType: (id) => setConfig((c) => ({ ...c, type: id })),
    onFinish: (id) => setConfig((c) => ({ ...c, finish: id })),
    onToggleVault: toggleVaultSelected,
    inReservation: !!resItem,
    stale: reservedStale,
    onToggleReservation: addOrUpdateReservation,
    onPrev: () => stepEdition(-1),
    onNext: () => stepEdition(1),
  };

  const sheetOpen = inspect.inspecting;
  const heroClass = `hero${sheetOpen ? ' is-open' : ''}`;

  return (
    <div
      className="app"
      data-mode={mode}
      data-look={look}
      data-inspecting={sheetOpen ? 'true' : 'false'}
      data-inspecting-index={inspect.index}
      data-selected={ed.id}
      data-sheet={sheetOpen ? 'open' : 'closed'}
      data-cfg-price={currentPrice}
      data-reserved={reservation.length}
    >
      <TopBar
        scrolled={scrolled}
        active={active}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((o) => !o)}
        onMenuClose={() => setMenuOpen(false)}
      />

      {mode === 'fallback' ? (
        <HeroFallback selected={selected} onSelect={selectEdition} />
      ) : (
        <section className={heroClass} id="top" ref={heroRef} data-mode={mode} aria-label="Lumen Editions 2026, 3D studio">
          <div className="hero-inner">
            <div className="hero-stage" ref={mountRef}>
              {mode === 'loading' && (
                <div className="hero-loading" role="status" aria-live="polite">
                  <span>Lighting the studio</span>
                </div>
              )}
              <div className="hero-intro" {...(sheetOpen ? { inert: '' } : {})}>
                <h1>Five foil editions, printed once.</h1>
                <p>Numbered on the backplate, capped at a fixed run, retired when it closes.</p>
                <a className="hero-jump" href="#editions">
                  <span>See the editions and prices</span>
                  <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-hint" data-hint>
                <span className="hint-hover">Drag to orbit. Click a card to flip it and set framing and finish.</span>
                <span className="hint-touch">Drag sideways to orbit. Tap a card to set framing and finish.</span>
              </p>
            </div>

            <aside
              className="hero-sheet"
              id="edition-sheet"
              role="dialog"
              aria-modal="false"
              aria-label="Edition sheet"
              data-sheet-panel
              aria-hidden={!sheetOpen}
              {...(!sheetOpen ? { inert: '' } : {})}
            >
              <div className="hero-sheet-inner">
                <EditionConfigurator
                  variant="sheet"
                  edition={ed}
                  index={selected}
                  count={EDITIONS.length}
                  {...cfgProps}
                  vaultStatus={vault[ed.id] || null}
                  onClose={closeSheet}
                />
              </div>
            </aside>
          </div>
        </section>
      )}

      <main>
        <EditionsSection
          live={mode === 'live'}
          selected={selected}
          onSelect={selectEdition}
          onInspect={inspectIn3D}
          config={config}
          onType={cfgProps.onType}
          onFinish={cfgProps.onFinish}
          vault={vault}
          onToggleVault={toggleVaultSelected}
          reservedIds={reservedIds}
          reservedStale={reservedStale}
          onReserve={addOrUpdateReservation}
          onPrev={cfgProps.onPrev}
          onNext={cfgProps.onNext}
        />
        <FramingSection />
        <ProvenanceSection />
        <VaultSection vault={vault} onSet={setVaultStatus} onClear={clearVault} />
        <StudioSection />
        <ReserveSection reservation={reservation} current={current} onRemove={removeReservation} />
        {mode === 'live' && (
          <StudioLighting
            open={lightingOpen}
            onToggle={() => setLightingOpen((o) => !o)}
            formation={formation}
            inspecting={sheetOpen}
            onFormation={pickFormation}
            fx={fx}
            onToggleFx={toggleFx}
            look={look}
            onLook={chooseLook}
            onDeal={dealAgain}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
