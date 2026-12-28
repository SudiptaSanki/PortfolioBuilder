import { useEffect, useRef, useState } from 'react';
import { STAGE } from '../data/site.js';
import { clamp, segment, smoothstep } from '../lib/math.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import HeroScene from './HeroScene.jsx';
import TruckScene from './TruckScene.jsx';
import TimelapseScene from './TimelapseScene.jsx';

const debug = (patch) => {
  if (typeof window === 'undefined') return;
  window.__pilar = Object.assign(window.__pilar || {}, patch);
};

export default function ExperienceStage() {
  const trackRef = useRef(null);
  const [p, setP] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const max = Math.max(1, track.offsetHeight - window.innerHeight);
      const next = clamp(-rect.top / max, 0, 1);
      setP((prev) => (Math.abs(prev - next) > 0.0002 ? next : prev));
      debug({
        stageP: Number(next.toFixed(4)),
        stageMaxScroll: max,
        stageHeight: track.offsetHeight,
        reducedMotion: reduced
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const t = window.setTimeout(update, 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  const portalP = segment(p, STAGE.portalStart, STAGE.portalEnd);
  const tlP = segment(p, STAGE.timelapseStart, 1);
  const portalUp = smoothstep(0.7, 0.985, portalP);
  const blackout = portalUp * (1 - smoothstep(0, 0.085, tlP));
  const portalActive = portalP > 0.52 && p < STAGE.timelapseStart + 0.02;

  return (
    <div
      id="experience"
      ref={trackRef}
      class="experience-track"
      style={{ height: `${STAGE.trackHeightVh}vh` }}
      data-experience
    >
      <div class="experience-stage">
        <TimelapseScene p={p} reduced={reduced} />
        <TruckScene p={p} reduced={reduced} />
        <HeroScene p={p} reduced={reduced} />

        <div
          class={`portal-blackout ${portalActive ? 'is-active' : ''}`}
          aria-hidden="true"
          style={{ opacity: blackout }}
        />
      </div>
    </div>
  );
}
