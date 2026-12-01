/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveTemplateUrl } from '@/lib/urlResolver';

interface FilmRollShowcaseProps {
  templates: any[];
  onOpenCatalog: () => void;
}

const FEATURED_REEL_IDS = [
  'aether-reach-3d-world',
  'prism-webgl-product-studio',
  'alder-aerial-flight-corridor',
  'kora-analog-darkroom-studio',
  'obsidian-kinetic-motion-studio',
  'solenne-alabaster-interiors',
  'sato-16mm-film-director',
  'holt-industrial-spatial-studio',
  'meridian-interaction-spring-lab',
  'vektor-telemetry-infrastructure',
];

const SPROCKET_COUNT = 10;

function getLuminance(hex: string): number {
  const m = (hex || '').trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return 0.1;
  const n = m[1];
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function FilmRollShowcase({
  templates,
  onOpenCatalog,
}: FilmRollShowcaseProps) {
  const reelTemplates = useMemo(() => {
    const byId = new Map<string, any>();
    for (const t of templates) {
      if (t.id) byId.set(t.id, t);
    }
    const picked: any[] = [];
    for (const id of FEATURED_REEL_IDS) {
      const found = byId.get(id);
      if (found) picked.push(found);
    }
    if (picked.length < 8) {
      for (const t of templates) {
        if (!picked.includes(t)) picked.push(t);
        if (picked.length >= 10) break;
      }
    }
    return picked;
  }, [templates]);

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const smoothProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [loadedLiveId, setLoadedLiveId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    const syncWidth = () => setViewportWidth(window.innerWidth);
    syncMotion();
    syncWidth();
    mq.addEventListener('change', syncMotion);
    window.addEventListener('resize', syncWidth, { passive: true });
    return () => {
      mq.removeEventListener('change', syncMotion);
      window.removeEventListener('resize', syncWidth);
    };
  }, []);

  // Debounce live iframe mounting so rapid scrolling stays locked at 60fps
  useEffect(() => {
    const timer = setTimeout(() => {
      setSettledIndex(activeIndex);
    }, 280);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Smooth scroll-driven curved film roll geometry loop (GPU compositor transforms only)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const count = reelTemplates.length;
    if (count === 0) return;

    const updateTargetFromScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyStart = 60;
      const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - stickyStart));
      const raw = (stickyStart - rect.top) / scrollable;
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateTargetFromScroll();
    smoothProgressRef.current = targetProgressRef.current;

    let rafId = 0;
    let lastReportedIdx = -1;

    const tick = () => {
      updateTargetFromScroll();
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const next = Math.abs(target - current) < 0.0004 ? target : current + (target - current) * 0.12;
      smoothProgressRef.current = next;

      // Opening unspool phase: 0 -> 1 over first 14% of reel travel
      const unspool = Math.min(1, next / 0.14);
      const easeUnspool = 1 - Math.pow(1 - unspool, 3);
      const centerFloat = next * (count - 1);

      const vw = window.innerWidth;
      const frameW = Math.min(450, Math.max(268, vw * 0.31));
      const arcRadiusX = frameW * 2.18;
      const arcDepthZ = vw < 768 ? 260 : 440;
      const arcBowY = vw < 768 ? 32 : 48;

      for (let i = 0; i < count; i++) {
        const node = frameRefs.current[i];
        if (!node) continue;

        const delta = i - centerFloat;
        const absDelta = Math.abs(delta);
        const angle = delta * 0.42;

        // Curved cylindrical sweep + coiled opening entrance
        const coilOffsetX = (1 - easeUnspool) * (i * 26 + 96);
        const coilOffsetZ = -(1 - easeUnspool) * (i * 44);
        const coilRotateY = -(1 - easeUnspool) * 18;
        const coilRotateZ = (1 - easeUnspool) * (i * 1.4);

        const tx = Math.sin(angle) * arcRadiusX + coilOffsetX;
        const tz = (Math.cos(angle) - 1) * arcDepthZ - absDelta * 45 + coilOffsetZ;
        const ty = Math.pow(absDelta, 1.75) * arcBowY - delta * 12;
        const ry = -delta * 24 + coilRotateY;
        const rz = delta * 4.2 + coilRotateZ;
        const scale = Math.max(0.74, 1.03 - absDelta * 0.085);
        const brightness = Math.max(0.42, 1 - absDelta * 0.24);
        const visible = absDelta <= 3.15;
        const zIndex = Math.round(100 - absDelta * 20);

        node.style.transform = `perspective(1450px) translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        node.style.filter = `brightness(${brightness.toFixed(3)})`;
        node.style.visibility = visible ? 'visible' : 'hidden';
        node.style.zIndex = String(zIndex);
        node.style.pointerEvents = absDelta < 2.25 ? 'auto' : 'none';
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, next).toFixed(4)})`;
      }

      const nearest = Math.max(0, Math.min(count - 1, Math.round(centerFloat)));
      if (nearest !== lastReportedIdx) {
        lastReportedIdx = nearest;
        setActiveIndex(nearest);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reelTemplates.length, reducedMotion]);

  const scrollToFrame = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(reelTemplates.length - 1, index));
      if (reducedMotion) {
        setActiveIndex(clamped);
        return;
      }
      const el = runwayRef.current;
      if (!el || typeof window === 'undefined') return;
      const stickyStart = 60;
      const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - stickyStart));
      const elTop = el.getBoundingClientRect().top + window.scrollY;
      const ratio = reelTemplates.length > 1 ? clamped / (reelTemplates.length - 1) : 0;
      const targetY = elTop - stickyStart + ratio * scrollable;

      if (window.__pbLenis) {
        window.__pbLenis.scrollTo(targetY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [reelTemplates.length, reducedMotion]
  );

  const activeTemplate = reelTemplates[activeIndex] || reelTemplates[0];
  const activeResolved = activeTemplate ? resolveTemplateUrl(activeTemplate) : null;
  const framePixelWidth = Math.min(450, Math.max(268, viewportWidth * 0.31));
  const iframeScale = (framePixelWidth - 20) / 1280;

  if (!reelTemplates.length) return null;

  return (
    <section
      aria-label="Featured template film roll"
      ref={runwayRef}
      className={
        reducedMotion
          ? 'border-y border-[#1f1f24] bg-[#070709] py-12'
          : 'relative h-[265vh] min-h-[1680px] border-y border-[#1f1f24] bg-[#070709]'
      }
    >
      <div
        className={
          reducedMotion
            ? 'mx-auto max-w-[1400px] px-5 sm:px-6'
            : 'sticky top-[60px] flex h-[calc(100vh-60px)] min-h-[560px] max-h-[820px] flex-col justify-between overflow-hidden'
        }
      >
        {/* Top Film Reel Strip Header */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-5 sm:px-6">
          <div className="flex items-center gap-3 text-xs text-[#a1a1aa]">
            <span className="font-mono text-[#e7b86b] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(reelTemplates.length).padStart(2, '0')}
            </span>
            <span className="text-[#3f3f48]">|</span>
            <span>Featured showcase reel</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            {!reducedMotion && (
              <span className="hidden text-[#71717a] sm:inline">Scroll to unroll curve</span>
            )}
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex cursor-pointer items-center gap-1 text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
            >
              <span>Skip to all {templates.length}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Curved 3D Film Roll Stage */}
        {reducedMotion ? (
          <div className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {reelTemplates.map((t, i) => {
              const res = resolveTemplateUrl(t);
              const palette = t.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
              return (
                <a
                  key={t.id || i}
                  href={res.isAvailable ? res.previewUrl : res.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="film-frame w-[320px] shrink-0 snap-center overflow-hidden"
                  data-active={i === activeIndex ? 'true' : 'false'}
                >
                  <SprocketRail frameNumber={i + 1} label={t.role || t.category} />
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden p-4"
                    style={{ background: palette.bg, color: palette.fg }}
                  >
                    <p className="text-sm font-semibold">{t.headline || t.name}</p>
                  </div>
                  <SprocketRail frameNumber={i + 1} bottom />
                </a>
              );
            })}
          </div>
        ) : (
          <div className="film-stage relative flex-1 w-full select-none">
            {/* Subtle recessed horizon vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#070709] to-transparent sm:w-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#070709] to-transparent sm:w-40"
            />

            <div className="film-track">
              {reelTemplates.map((t, i) => {
                const isActive = i === activeIndex;
                const shouldMountLive = isActive && i === settledIndex;
                const resolved = resolveTemplateUrl(t);
                const palette = t.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
                const isLight = getLuminance(palette.bg) > 0.45;
                const mutedFg = isLight ? 'rgba(24,24,27,0.68)' : 'rgba(244,244,245,0.68)';
                const targetUrl = resolved.isAvailable ? resolved.previewUrl : resolved.githubUrl;

                return (
                  <div
                    key={t.id || t.path || i}
                    ref={(el) => {
                      frameRefs.current[i] = el;
                    }}
                    data-active={isActive ? 'true' : 'false'}
                    role="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={
                      isActive
                        ? `Open live site for ${t.name}`
                        : `Focus ${t.name} in film roll`
                    }
                    onClick={() => {
                      if (isActive) {
                        window.open(targetUrl, '_blank', 'noopener,noreferrer');
                      } else {
                        scrollToFrame(i);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isActive) {
                          window.open(targetUrl, '_blank', 'noopener,noreferrer');
                        } else {
                          scrollToFrame(i);
                        }
                      }
                    }}
                    style={{ width: framePixelWidth }}
                    className="film-frame cursor-pointer overflow-hidden"
                  >
                    {/* Top 35mm Film Sprocket Strip */}
                    <SprocketRail frameNumber={i + 1} label={t.role || t.category} />

                    {/* Film Aperture Frame */}
                    <div className="px-2.5 py-2">
                      <div
                        className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#1f1f26]"
                        style={{ background: palette.bg, color: palette.fg }}
                      >
                        {/* Real Palette Architectural Preview Underlay */}
                        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
                          <div>
                            <div
                              className="font-mono text-[10px] font-medium"
                              style={{ color: palette.accent }}
                            >
                              {t.role || t.category}
                            </div>
                            <div className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug sm:text-lg">
                              {t.headline || t.name}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="truncate font-mono" style={{ color: mutedFg }}>
                              {resolved.displayUrlPath}
                            </span>
                            <span
                              className="shrink-0 font-mono text-[10px]"
                              style={{ color: palette.accent }}
                            >
                              {isActive ? 'Live preview' : 'Click to focus'}
                            </span>
                          </div>
                        </div>

                        {/* Live Rendered Site in Active Center Film Frame */}
                        {shouldMountLive && resolved.isAvailable && (
                          <iframe
                            src={resolved.previewUrl}
                            title={t.name}
                            sandbox="allow-scripts allow-same-origin"
                            onLoad={() => setLoadedLiveId(t.id)}
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: 1280,
                              height: 800,
                              border: 'none',
                              pointerEvents: 'none',
                              transform: `scale(${iframeScale})`,
                              transformOrigin: 'top left',
                              background: palette.bg,
                              opacity: loadedLiveId === t.id ? 1 : 0,
                              transition: 'opacity 0.35s ease',
                              zIndex: 2,
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Bottom 35mm Film Sprocket Strip */}
                    <SprocketRail frameNumber={i + 1} bottom />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Cinema Readout & Frame Scrubber */}
        <div className="relative z-20 border-t border-[#18181f] bg-[#09090b]/95 px-5 py-4 backdrop-blur-sm sm:px-6">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Active Template Caption */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#e7b86b] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')}A
                </span>
                <h2 className="truncate text-base font-semibold tracking-tight text-[#f4f4f5]">
                  {activeTemplate?.name}
                </h2>
              </div>
              <p className="mt-0.5 truncate text-xs text-[#a1a1aa]">
                {activeTemplate?.role} · {activeTemplate?.theme}
              </p>
            </div>

            {/* Interactive Frame Scrubber */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Film roll frames">
                {reelTemplates.map((t, i) => (
                  <button
                    key={t.id || i}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIndex}
                    aria-label={`Frame ${i + 1}: ${t.name}`}
                    onClick={() => scrollToFrame(i)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      i === activeIndex
                        ? 'w-7 bg-[#e7b86b]'
                        : 'w-2 bg-[#2c2c34] hover:bg-[#52525b]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Frame Controls & Live Launch */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToFrame(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous template"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#24242c] bg-[#111114] text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToFrame(activeIndex + 1)}
                disabled={activeIndex === reelTemplates.length - 1}
                aria-label="Next template"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#24242c] bg-[#111114] text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              {activeResolved && (
                <a
                  href={activeResolved.isAvailable ? activeResolved.previewUrl : activeResolved.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3.5 py-1.5 text-xs font-medium text-[#09090b] transition-colors hover:bg-white"
                >
                  <span>Open live site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Continuous Thin Reel Travel Line */}
          {!reducedMotion && (
            <div className="mx-auto mt-3 h-[2px] max-w-[1400px] overflow-hidden rounded-full bg-[#18181f]">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#e7b86b]/70"
                style={{ transform: 'scaleX(0.04)' }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SprocketRail({
  frameNumber,
  label,
  bottom = false,
}: {
  frameNumber: number;
  label?: string;
  bottom?: boolean;
}) {
  return (
    <div
      className={`film-sprocket-rail ${
        bottom ? 'border-t' : 'border-b'
      }`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2">
        {Array.from({ length: SPROCKET_COUNT / 2 }).map((_, idx) => (
          <span key={idx} className="film-sprocket-hole" />
        ))}
      </div>
      <span className="mx-2 truncate font-mono text-[9px] tracking-[0.06em] text-[#e7b86b]/75 tabular-nums">
        {bottom
          ? `PB 35MM · ${String(frameNumber).padStart(2, '0')}A`
          : (label || 'PORTFOLIO').slice(0, 22)}
      </span>
      <div className="flex items-center gap-2">
        {Array.from({ length: SPROCKET_COUNT / 2 }).map((_, idx) => (
          <span key={idx} className="film-sprocket-hole" />
        ))}
      </div>
    </div>
  );
}
