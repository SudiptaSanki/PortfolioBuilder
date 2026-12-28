/* Copy-ready integration snippets shown in the Code drawer. */

export const SNIPPETS = {
  react: `// Hero.tsx — koi pond behind your headline (React 18+)
import KoiPond from './KoiPond';

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '100svh', overflow: 'hidden', background: '#061a16' }}>
      <KoiPond
        style={{ position: 'absolute', inset: 0 }}
        speed={1}
        interactive
        fishMode="scatter"      // 'scatter' | 'curious'
        fishCount={6}
        sunlight={1}            // 0–1.5
        paused={false}
        quality="high"          // 'high' | 'medium' | 'low'
      />

      <div style={{ position: 'relative', zIndex: 1, padding: '22vh 6vw', color: '#f4efe2' }}>
        <h1>Your headline here</h1>
        <p>A real koi pond, alive behind your words.</p>
      </div>
    </section>
  );
}

/* Files to copy:
   KoiPond.tsx · src/koi-pond-engine.js · src/koi-pond-engine.d.ts
   assets/web/*.webp  (or assets/embedded-assets.js and pass
   assets={window.KOI_POND_ASSETS} to skip the network entirely)  */

/* Imperative control: keep the ref
   const ref = useRef<KoiPondHandle>(null);
   <KoiPond ref={ref} />
   ref.current?.setFishMode('curious');
   ref.current?.pause(); ref.current?.play(); ref.current?.splash(x, y);  */`,

  html: `<section class="hero">
  <div id="koi-pond" class="hero__pond"></div>
  <div class="hero__content">
    <h1>Your headline here</h1>
    <p>A real koi pond, alive behind your words.</p>
  </div>
</section>

<style>
  .hero { position: relative; min-height: 100svh; overflow: hidden; background: #061a16; }
  .hero__pond { position: absolute; inset: 0; }            /* engine fills this */
  .hero__content { position: relative; z-index: 1; padding: 22vh 6vw; color: #f4efe2; }
</style>

<!-- sprites as data URIs: window.KOI_POND_ASSETS (or omit to load ./assets/web/*.webp) -->
<script src="./assets/embedded-assets.js"></script>
<script type="module">
  import { createKoiPond } from './src/koi-pond-engine.js';

  const pond = createKoiPond(document.getElementById('koi-pond'), {
    assets: window.KOI_POND_ASSETS,
    speed: 1,
    interactive: true,       // pointer + touch ripples
    fishMode: 'scatter',     // 'scatter' | 'curious'
    fishCount: 6,
    sunlight: 1,
    quality: 'high',
    reducedMotion: 'auto',   // follows prefers-reduced-motion
    onReady(p) { console.log('koi pond ready', p); }
  });

  // Runtime controls
  // pond.setOptions({ speed: 2, fishMode: 'curious', interactive: false });
  // pond.pause(); pond.play(); pond.splash(640, 380); pond.destroy();
</script>`,

  tailwind: `// HeroTailwind.tsx — Tailwind v3/v4, React 18+
import KoiPond from './KoiPond';

export default function Hero() {
  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-[#061a16]">
      <KoiPond
        className="absolute inset-0"
        speed={1}
        interactive
        fishMode="curious"
        fishCount={6}
        sunlight={1}
        quality="high"
      />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-stone-100/70">
          Living Background · 01
        </p>
        <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-stone-50 drop-shadow-[0_2px_28px_rgba(0,12,10,0.55)] md:text-7xl">
          Your headline here
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-100/80">
          A real koi pond, alive behind your words.
        </p>
      </div>
    </section>
  );
}

/* The pond wrapper accepts className and style — pass "absolute inset-0"
   (or "fixed inset-0") to make it a full-bleed background. Content layers
   above it with z-10. Pointer ripples keep working under the copy because
   the engine listens on window and ignores buttons, links and inputs. */`
};
