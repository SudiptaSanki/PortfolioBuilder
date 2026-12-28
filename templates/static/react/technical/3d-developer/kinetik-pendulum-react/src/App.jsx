import { useCallback, useMemo, useState } from 'react';
import { PALETTES, PRESETS, DEFAULT_PRESET } from './data/content.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useAudio } from './hooks/useAudio.js';
import PendulumHero from './components/PendulumHero.jsx';
import CustomiseDrawer from './components/CustomiseDrawer.jsx';
import Work from './components/Work.jsx';
import StudioBand from './components/StudioBand.jsx';
import KickoffDialog from './components/KickoffDialog.jsx';
import Footer from './components/Footer.jsx';

const presetById = (id) => PRESETS.find((p) => p.id === id) || DEFAULT_PRESET;

const fromPreset = (p) => ({
  brand: p.brand,
  questionsText: p.questions.join('\n'),
  answer: p.answer,
  tagline: p.tagline,
  site: p.site,
  paletteId: p.palette,
  wipe: true,
  speed: 1,
  tileScale: 1
});

export default function App() {
  const reduced = useReducedMotion();
  const audio = useAudio();
  const [presetId, setPresetId] = useState(DEFAULT_PRESET.id);
  const [cfg, setCfg] = useState(() => fromPreset(DEFAULT_PRESET));
  const [qi, setQi] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [kickoff, setKickoff] = useState({ open: false, need: 'Brand' });

  const palette = useMemo(
    () => PALETTES.find((p) => p.id === cfg.paletteId) || PALETTES[0],
    [cfg.paletteId]
  );

  const questions = useMemo(() => {
    const qs = cfg.questionsText.split('\n').map((s) => s.trim()).filter(Boolean);
    return qs.length ? qs.slice(0, 8) : ['Need branding?'];
  }, [cfg.questionsText]);

  const heroConfig = useMemo(() => ({ ...cfg, questions }), [cfg, questions]);

  const applyPreset = useCallback((id) => {
    const p = presetById(id);
    setPresetId(p.id);
    setCfg(fromPreset(p));
    setQi(0);
  }, []);

  const onManualChange = useCallback((patch) => {
    setCfg((c) => ({ ...c, ...patch }));
    if ('brand' in patch || 'answer' in patch || 'questionsText' in patch) setPresetId(null);
  }, []);

  const onPalette = useCallback((id) => {
    setCfg((c) => ({ ...c, paletteId: id }));
    setPresetId((prev) => {
      const p = prev ? presetById(prev) : null;
      return p && p.palette === id ? prev : null;
    });
  }, []);

  const onReset = useCallback(() => applyPreset(DEFAULT_PRESET.id), [applyPreset]);

  const openKickoff = useCallback((need = 'Brand') => {
    setKickoff({ open: true, need });
  }, []);
  const closeKickoff = useCallback(() => setKickoff((k) => ({ ...k, open: false })), []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const scrollWork = useCallback(() => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  return (
    <div className="app">
      <PendulumHero
        config={heroConfig}
        palette={palette}
        reduced={reduced}
        audio={audio}
        qi={qi}
        setQi={setQi}
        customiseOpen={drawerOpen}
        onOpenCustomise={openDrawer}
        onPreset={applyPreset}
        activePreset={presetId}
        onTalk={() => openKickoff('Brand')}
        onScrollWork={scrollWork}
      />

      <main>
        <Work onStart={openKickoff} />
        <StudioBand reduced={reduced} />
      </main>

      <Footer brand={cfg.brand} tagline={cfg.tagline} onTalk={() => openKickoff('Brand')} />

      {drawerOpen ? (
        <CustomiseDrawer
          cfg={cfg}
          palette={palette}
          onChange={onManualChange}
          onPalette={onPalette}
          onClose={closeDrawer}
          onReset={onReset}
        />
      ) : null}

      <KickoffDialog open={kickoff.open} initialNeed={kickoff.need} onClose={closeKickoff} />
    </div>
  );
}
