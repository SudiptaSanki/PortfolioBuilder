'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SCENES, SCENE_MAP, STEM_ORDER, stemsFromScene, audibleMap } from '../data/content.js';
import { DriftwaveAudio } from '../lib/audioEngine.js';
import Stage from './Stage.jsx';
import SiteHeader from './SiteHeader.jsx';
import StudioProfile, { CreditsBand } from './StudioProfile.jsx';
import RemixDeck from './RemixDeck.jsx';
import Services from './Services.jsx';
import ReleaseArchive from './ReleaseArchive.jsx';
import Booking from './Booking.jsx';
import Footer from './Footer.jsx';

export default function Studio() {
  const [sceneId, setSceneId] = useState('night-drive');
  const [bpm, setBpm] = useState(96);
  const [stems, setStems] = useState(() => stemsFromScene('night-drive'));
  const [playing, setPlaying] = useState(false);
  const [audioState, setAudioState] = useState('idle');
  const [renderMode, setRenderMode] = useState('pending');
  const [motionOn, setMotionOn] = useState(false);

  const audioRef = useRef(null);
  if (!audioRef.current) audioRef.current = new DriftwaveAudio();

  // Latest state for the render loop (RAF reads this without re-subscribing).
  const stateRef = useRef({ sceneId, bpm, stems, playing });
  useEffect(() => {
    stateRef.current = { sceneId, bpm, stems, playing };
  }, [sceneId, bpm, stems, playing]);

  // Keep the audio engine in step with every mixer change (no-op before first Play).
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.ctx) a.updateMix(stems, bpm, sceneId);
    else {
      a.bpm = bpm;
      a.sceneId = sceneId;
    }
  }, [stems, bpm, sceneId]);

  useEffect(
    () => () => {
      const a = audioRef.current;
      if (a) a.stop();
    },
    []
  );

  // Scroll reveals: added only after mount so the static export is fully visible without JS.
  useEffect(() => {
    setMotionOn(true);
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -3% 0px' }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) el.classList.add('is-visible');
      else io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const togglePlay = useCallback(async () => {
    const a = audioRef.current;
    if (playing) {
      a.stop();
      setPlaying(false);
      setAudioState('suspended');
      return;
    }
    const ok = await a.start({ bpm, sceneId, stems });
    if (ok) {
      setPlaying(true);
      setAudioState(a.audioState());
    } else {
      setAudioState('unsupported');
    }
  }, [playing, bpm, sceneId, stems]);

  const changeBpm = useCallback((v) => setBpm(v), []);

  const applyScene = useCallback((id) => {
    const sc = SCENE_MAP[id];
    if (!sc) return;
    setSceneId(id);
    setBpm(sc.bpm);
    setStems(stemsFromScene(id));
  }, []);

  const toggleMute = useCallback((id) => {
    setStems((prev) => ({ ...prev, [id]: { ...prev[id], mute: !prev[id].mute } }));
  }, []);

  const toggleSolo = useCallback((id) => {
    setStems((prev) => ({ ...prev, [id]: { ...prev[id], solo: !prev[id].solo } }));
  }, []);

  const setGain = useCallback((id, v) => {
    const g = Math.max(0, Math.min(1, v));
    setStems((prev) => ({ ...prev, [id]: { ...prev[id], gain: g } }));
  }, []);

  const setCut = useCallback((id, v) => {
    const c = Math.max(0, Math.min(1, v));
    setStems((prev) => ({ ...prev, [id]: { ...prev[id], cut: c } }));
  }, []);

  const handleAudition = useCallback(
    (id) => {
      applyScene(id);
      window.setTimeout(() => {
        const el = document.getElementById('mixer');
        if (!el) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }, 60);
    },
    [applyScene]
  );

  const handleMode = useCallback((m) => setRenderMode(m), []);

  const audible = useMemo(() => audibleMap(stems), [stems]);
  const audibleCount = STEM_ORDER.filter((id) => audible[id]).length;
  const scene = SCENE_MAP[sceneId] || SCENES[0];

  const wakeKey = useMemo(
    () =>
      [
        sceneId,
        bpm,
        playing ? 1 : 0,
        ...STEM_ORDER.map(
          (id) =>
            `${stems[id].gain.toFixed(2)}:${stems[id].cut.toFixed(2)}:${stems[id].mute ? 1 : 0}:${
              stems[id].solo ? 1 : 0
            }`
        ),
      ].join('|'),
    [sceneId, bpm, playing, stems]
  );

  return (
    <div
      className={`dw-app${motionOn ? ' dw-app--motion' : ''}`}
      id="top"
      data-playing={playing ? 'true' : 'false'}
      data-scene={sceneId}
      data-bpm={bpm}
      data-render={renderMode}
      data-audio={audioState}
      data-audible={audibleCount}
    >
      <SiteHeader bpm={bpm} onBpm={changeBpm} playing={playing} onTogglePlay={togglePlay} />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <Stage audioRef={audioRef} stateRef={stateRef} onMode={handleMode} wakeKey={wakeKey} />
          <div className="hero-scrim" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker">Sound design studio · Porto and remote</p>
              <h1 id="hero-title">Drive the sound.</h1>
              <p className="hero-lead">
                Driftwave Synth is Ines Varga’s one-room studio in Porto. Press Play to unmute the
                four-stem remix console, or drag the stage to orbit while it stays quiet.
                <span className="hero-lead-more">
                  {' '}
                  Scores, sound design and scene presets all run live in your browser.
                </span>
              </p>
            </div>

            <div className="hero-side">
              <dl className="hero-readout" aria-label="Live stage state">
                <div>
                  <dt>Scene</dt>
                  <dd>{scene.name}</dd>
                </div>
                <div>
                  <dt>Tempo</dt>
                  <dd>
                    {bpm} BPM · {scene.key}
                  </dd>
                </div>
                <div>
                  <dt>Engine</dt>
                  <dd>{playing ? 'live FFT · Web Audio' : 'muted · preview clock'}</dd>
                </div>
                <div>
                  <dt>Stems</dt>
                  <dd>{audibleCount} of 4 audible</dd>
                </div>
              </dl>
            </div>
          </div>

          <a className="hero-scroll" href="#mixer">
            <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
            <span>Open the remix deck</span>
          </a>
        </section>

        <CreditsBand />
        <StudioProfile />

        <RemixDeck
          sceneId={sceneId}
          bpm={bpm}
          stems={stems}
          audible={audible}
          playing={playing}
          audioState={audioState}
          onScene={applyScene}
          onMute={toggleMute}
          onSolo={toggleSolo}
          onGain={setGain}
          onCut={setCut}
          onTogglePlay={togglePlay}
        />

        <Services />
        <ReleaseArchive onAudition={handleAudition} />
        <Booking />
      </main>

      <Footer />
    </div>
  );
}
