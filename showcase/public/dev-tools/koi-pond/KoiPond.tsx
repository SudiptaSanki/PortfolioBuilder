/**
 * KoiPond.tsx — Living Background #01 (Real Koi Pond) · zero-dependency React / TSX component.
 *
 * Files to copy beside this component:
 *   koi-pond-engine.js  ·  koi-pond-engine.d.ts  ·  assets/web/*.webp
 * (or assets/embedded-assets.js and pass `assets={window.KOI_POND_ASSETS}` to avoid any requests)
 *
 * Usage:
 *   <section style={{ position: 'relative', minHeight: '100svh', overflow: 'hidden' }}>
 *     <KoiPond style={{ position: 'absolute', inset: 0 }} fishMode="scatter" />
 *     <div style={{ position: 'relative', zIndex: 1 }}>Your headline here</div>
 *   </section>
 */
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { createKoiPond } from './koi-pond-engine.js';
import type {
  KoiPondAssets,
  KoiPondController,
  KoiPondFishMode,
  KoiPondOptions,
  KoiPondQuality
} from './koi-pond-engine.js';

export interface KoiPondProps {
  /** Simulation speed multiplier (1 = natural pace). @default 1 */
  speed?: number;
  /** Pointer / touch ripples and fish reactions. @default true */
  interactive?: boolean;
  /** 'scatter' — koi flee the pointer; 'curious' — koi glide toward it. @default 'scatter' */
  fishMode?: KoiPondFishMode;
  /** How many koi swim (1–12). @default 6 */
  fishCount?: number;
  /** Sunlight pools & shafts multiplier, 0–1.5. @default 1 */
  sunlight?: number;
  /** Freeze the pond on its current frame. @default false */
  paused?: boolean;
  /** 'high' caps DPR at 2 with 20-slice koi; 'medium' / 'low' trade detail for speed. @default 'high' */
  quality?: KoiPondQuality;
  /** 'auto' follows prefers-reduced-motion with a calm, slow pond. @default 'auto' */
  reducedMotion?: 'auto' | 'off';
  /** Override sprites: URLs or data URIs (read once on mount). */
  assets?: Partial<KoiPondAssets>;
  /** Deterministic scene seed. @default 20261227 */
  seed?: number;
  /** Accessible description of the background. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  /** Optional content rendered above the pond. */
  children?: ReactNode;
  onReady?: (pond: KoiPondController) => void;
}

export interface KoiPondHandle {
  readonly pond: KoiPondController | null;
  setOptions(next: Partial<KoiPondOptions>): void;
  pause(): void;
  play(): void;
  splash(x: number, y: number): void;
  setFishMode(mode: KoiPondFishMode): void;
}

const KoiPond = forwardRef<KoiPondHandle, KoiPondProps>(function KoiPond(props, ref) {
  const {
    speed = 1,
    interactive = true,
    fishMode = 'scatter',
    fishCount = 6,
    sunlight = 1,
    paused = false,
    quality = 'high',
    reducedMotion = 'auto',
    assets,
    seed,
    label = 'Living koi pond background',
    className,
    style,
    children,
    onReady
  } = props;

  const hostRef = useRef<HTMLDivElement | null>(null);
  const pondRef = useRef<KoiPondController | null>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  // Create once on mount; every prop below is forwarded through setOptions.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const pond = createKoiPond(host, {
      speed,
      interactive,
      fishMode,
      fishCount,
      sunlight,
      paused,
      quality,
      reducedMotion,
      ...(assets ? { assets } : {}),
      ...(seed != null ? { seed } : {}),
      onReady: (p) => onReadyRef.current?.(p)
    });
    pondRef.current = pond;
    return () => {
      pondRef.current = null;
      pond.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { pondRef.current?.setOptions({ speed }); }, [speed]);
  useEffect(() => { pondRef.current?.setOptions({ interactive }); }, [interactive]);
  useEffect(() => { pondRef.current?.setOptions({ fishMode }); }, [fishMode]);
  useEffect(() => { pondRef.current?.setOptions({ fishCount }); }, [fishCount]);
  useEffect(() => { pondRef.current?.setOptions({ sunlight }); }, [sunlight]);
  useEffect(() => { pondRef.current?.setOptions({ quality }); }, [quality]);
  useEffect(() => { pondRef.current?.setOptions({ reducedMotion }); }, [reducedMotion]);
  useEffect(() => { pondRef.current?.setPaused(paused); }, [paused]);

  useImperativeHandle(ref, () => ({
    get pond() { return pondRef.current; },
    setOptions(next) { pondRef.current?.setOptions(next); },
    pause() { pondRef.current?.pause(); },
    play() { pondRef.current?.play(); },
    splash(x, y) { pondRef.current?.splash(x, y); },
    setFishMode(mode) { pondRef.current?.setOptions({ fishMode: mode }); }
  }), []);

  // If the caller positions the wrapper with a utility class (e.g. Tailwind
  // "absolute inset-0"), do not override it with an inline position.
  const positionedByClass = typeof className === 'string' && /(^|\s)(absolute|fixed)(\s|$)/.test(className);
  const wrapStyle: CSSProperties = {
    overflow: 'hidden',
    ...(positionedByClass ? {} : { position: 'relative' }),
    ...style
  };
  if (style?.position) wrapStyle.position = style.position;

  return (
    <div
      ref={hostRef}
      className={className ? `koi-pond ${className}` : 'koi-pond'}
      style={wrapStyle}
      role="img"
      aria-label={label}
    >
      {children != null ? (
        <div className="koi-pond__content" style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      ) : null}
    </div>
  );
});

export default KoiPond;
