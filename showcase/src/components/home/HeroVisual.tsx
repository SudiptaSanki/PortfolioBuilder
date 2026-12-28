/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Maximize2, Monitor, Pause, Play, Smartphone, Tablet } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { resolvePreviewThumbUrl, resolveTemplateUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';

interface HeroVisualProps {
  templates: any[];
}

type StageViewport = 'desktop' | 'tablet' | 'mobile';

const HERO_IDS: string[] =
  Array.isArray((catalogStats as any).heroIds) && (catalogStats as any).heroIds.length > 0
    ? (catalogStats as any).heroIds
    : [
        'holt-industrial-spatial-studio',
        'kora-analog-darkroom-studio',
        'vektor-telemetry-infrastructure',
        'solenne-alabaster-interiors',
        'sato-16mm-film-director',
      ];

const CYCLE_INTERVAL_MS = 9000;

function shuffleAvoidingFirst<T extends { id?: string }>(items: T[], lastFirstId: string | null): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (arr.length > 1 && lastFirstId && arr[0]?.id === lastFirstId) {
    const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
    const tmp = arr[0];
    arr[0] = arr[swapIdx];
    arr[swapIdx] = tmp;
  }
  return arr;
}

export default function HeroVisual({ templates }: HeroVisualProps) {
  const basePicks = useMemo(() => {
    const byId = new Map<string, any>(templates.map((t) => [t.id, t]));
    const picked: any[] = [];
    for (const id of HERO_IDS) {
      const found = byId.get(id);
      if (found) picked.push(found);
    }
    for (const t of templates) {
      if (picked.length >= 5) break;
      if (!picked.includes(t)) picked.push(t);
    }
    return picked.slice(0, 5);
  }, [templates]);

  const [picks, setPicks] = useState<any[]>(basePicks);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewport, setViewport] = useState<StageViewport>('desktop');
  const [selectedModal, setSelectedModal] = useState<any | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [manualLoadUrl, setManualLoadUrl] = useState<string | null>(null);
  const [failedThumbKeys, setFailedThumbKeys] = useState<Record<string, boolean>>({});
  const [containerWidth, setContainerWidth] = useState(1280);
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const profile = detectDevicePreviewProfile();
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rm = mq.matches;
    const onRmChange = (ev: MediaQueryListEvent) => setReducedMotion(ev.matches);
    mq.addEventListener('change', onRmChange);

    let lastFirst: string | null = null;
    try {
      lastFirst = sessionStorage.getItem('pb:hero-last-first');
    } catch {
      lastFirst = null;
    }
    const shuffled = shuffleAvoidingFirst(basePicks, lastFirst);
    if (shuffled[0]?.id) {
      try {
        sessionStorage.setItem('pb:hero-last-first', String(shuffled[0].id));
      } catch {
        // Ignore storage restrictions
      }
    }

    const raf = requestAnimationFrame(() => {
      setHydrated(true);
      setDeviceProfile(profile);
      setReducedMotion(rm);
      setPicks(shuffled);
    });
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', onRmChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [basePicks]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = picks[activeIndex] || picks[0];
  const resolved = active ? resolveTemplateUrl(active) : null;
  const thumb = active ? resolvePreviewThumbUrl(active) : null;
  const activeKey = resolved ? `${active?.id || activeIndex}:${resolved.previewUrl}` : '';
  const canEmbed = Boolean(resolved && resolved.isAvailable && resolved.embeddable);

  // Mount ONE single live iframe directly via src (never srcDoc, so parent CSP never breaks external CSS/JS).
  // On eco/data-saver networks, paint the instant edge WebP poster first and let users click to load live.
  const shouldMountLive = Boolean(
    hydrated &&
      inView &&
      !docHidden &&
      canEmbed &&
      resolved &&
      (deviceProfile.tier !== 'eco' || manualLoadUrl === resolved.previewUrl)
  );
  const isIframeLoaded = loadedKey === activeKey;

  const isAutoPlaying =
    hydrated &&
    inView &&
    !docHidden &&
    !userPaused &&
    !hovered &&
    !reducedMotion &&
    !selectedModal &&
    deviceProfile.tier !== 'eco';

  useEffect(() => {
    if (!isAutoPlaying || picks.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((idx) => (idx + 1) % picks.length);
    }, CYCLE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [isAutoPlaying, picks.length]);

  useEffect(() => {
    const el = frameBoxRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => setContainerWidth(el.clientWidth || 1280);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewport]);

  if (!active || !resolved) return null;

  const palette = active.palette || { bg: '#09090b', fg: '#f4f4f5', accent: '#e7b86b' };
  const isLight = getLuminance(palette.bg) > 0.45;
  const safeAccent = getSafeAccentColor(palette.bg, palette.fg, palette.accent);
  const mutedFg = isLight ? 'rgba(24,24,27,0.72)' : 'rgba(244,244,245,0.72)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const virtualWidth = viewport === 'desktop' ? 1360 : viewport === 'tablet' ? 768 : 390;
  const scale = viewport === 'desktop' ? Math.min(1, containerWidth / virtualWidth) : 1;
  const frameBoxMaxWidth =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';
  const showThumb = Boolean(thumb && !failedThumbKeys[activeKey]);
  const sandboxAttr = resolved.isSameOriginFallback
    ? 'allow-scripts'
    : 'allow-scripts allow-same-origin';

  return (
    <div
      ref={wrapperRef}
      data-tour-state={isAutoPlaying ? 'playing' : 'paused'}
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111114] shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
        {/* Browser Chrome Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0d0d10] px-4 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e36]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e36]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e36]" />
            </div>
            <div className="min-w-0 max-w-md flex-1 truncate rounded-md border border-white/[0.06] bg-[#09090b] px-3 py-1 font-mono text-xs text-[#a1a1aa]">
              {resolved.displayUrlPath}
            </div>
          </div>

          {/* Live Viewport Switcher + Cycle Play/Pause */}
          <div className="flex items-center gap-2">
            <div
              className="hidden items-center gap-1 rounded-lg border border-white/[0.08] bg-[#09090b] p-0.5 md:flex"
              role="group"
              aria-label="Hero preview viewport"
            >
              {(
                [
                  { id: 'desktop', label: 'Desktop', Icon: Monitor },
                  { id: 'tablet', label: 'Tablet', Icon: Tablet },
                  { id: 'mobile', label: 'Mobile', Icon: Smartphone },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setViewport(id);
                    setUserPaused(true);
                  }}
                  aria-pressed={viewport === id}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-200 ${
                    viewport === id
                      ? 'bg-[#222229] text-[#f4f4f5]'
                      : 'text-[#71717a] hover:text-[#d4d4d8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              aria-label={userPaused ? 'Resume showcase rotation' : 'Pause showcase rotation'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#141418] px-2.5 py-1.5 text-xs font-medium text-[#d4d4d8] transition-colors hover:border-white/20 hover:text-white"
            >
              {userPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#e7b86b]" />
                  <span className="hidden sm:inline">Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#a1a1aa]" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={resolved.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#141418] px-3 py-1.5 text-xs font-medium text-[#d4d4d8] transition-colors duration-200 hover:border-white/20 hover:text-white sm:inline-flex"
            >
              <Code2 className="h-3.5 w-3.5 text-[#a1a1aa]" />
              <span>Source</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setUserPaused(true);
                setSelectedModal(active);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#18181f] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] transition-colors duration-200 hover:border-white/25 hover:bg-[#22222a] active:scale-[0.98]"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>Inspect</span>
            </button>
          </div>
        </div>

        {/* Full-Width Tall Live Product Stage */}
        <div className="flex justify-center bg-[#060608] p-0 md:p-3">
          <div
            ref={frameBoxRef}
            onClick={() => {
              setUserPaused(true);
              setSelectedModal(active);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setUserPaused(true);
                setSelectedModal(active);
              }
            }}
            aria-label={`Open ${active.name} in full preview modal`}
            style={{
              width: frameBoxMaxWidth,
              maxWidth: '100%',
              backgroundColor: palette.bg,
              color: palette.fg,
            }}
            className="relative h-[440px] w-full cursor-pointer overflow-hidden text-left transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[580px] md:rounded-xl md:border md:border-white/[0.08] lg:h-[740px] xl:h-[800px]"
          >
            {/* Instant architectural base underneath */}
            <div
              className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
              style={{ backgroundColor: palette.bg }}
            >
              <div className="flex items-center justify-between" aria-hidden="true">
                <span className="h-1.5 w-14 rounded-full" style={{ backgroundColor: safeAccent }} />
                <span className="font-mono text-xs" style={{ color: mutedFg }}>
                  {active.stack || 'HTML/CSS/JS'}
                </span>
              </div>

              <div className="my-auto max-w-2xl py-4">
                <p className="font-mono text-xs font-medium" style={{ color: safeAccent }}>
                  {active.role || active.category}
                </p>
                <p className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">
                  {active.headline || active.name}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-1 gap-3" aria-hidden="true">
                  <div
                    className="h-10 flex-[2] rounded-lg"
                    style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
                  />
                  <div
                    className="h-10 flex-1 rounded-lg"
                    style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
                  />
                </div>
                {deviceProfile.tier === 'eco' && canEmbed && manualLoadUrl !== resolved.previewUrl ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setManualLoadUrl(resolved.previewUrl);
                    }}
                    className="relative z-10 shrink-0 cursor-pointer rounded-md border border-white/15 bg-[#09090b]/85 px-3 py-1.5 font-mono text-xs text-[#f4f4f5] hover:border-[#e7b86b]"
                  >
                    Load live preview
                  </button>
                ) : (
                  <span className="shrink-0 font-mono text-xs" style={{ color: mutedFg }}>
                    Click to inspect live
                  </span>
                )}
              </div>
            </div>

            {/* Instant Edge-Cached WebP Poster (< 30ms global LCP from Cloudflare Edge) */}
            {showThumb && thumb && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumb.src}
                alt={active.name}
                fetchPriority="high"
                decoding="async"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (thumb.fallbackSrc && img.src !== thumb.fallbackSrc) {
                    img.src = thumb.fallbackSrc;
                  } else {
                    setFailedThumbKeys((prev) => ({ ...prev, [activeKey]: true }));
                  }
                }}
                className="absolute inset-0 z-[2] h-full w-full object-cover object-top"
              />
            )}

            {/* Direct Live Cross-Origin Iframe (native origin CSS/JS, fades in cleanly on real onLoad only) */}
            {shouldMountLive && (
              <iframe
                key={activeKey}
                src={resolved.previewUrl}
                title={`Live showcase: ${active.name}`}
                onLoad={() => setLoadedKey(activeKey)}
                sandbox={sandboxAttr}
                referrerPolicy="no-referrer"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: viewport === 'desktop' ? virtualWidth : '100%',
                  height: viewport === 'desktop' ? `${100 / scale}%` : '100%',
                  border: 'none',
                  pointerEvents: 'none',
                  transform: viewport === 'desktop' ? `scale(${scale})` : 'none',
                  transformOrigin: 'top left',
                  background: palette.bg,
                  opacity: isIframeLoaded ? 1 : 0,
                  transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: 3,
                }}
              />
            )}
          </div>
        </div>

        {/* Bottom Flagship Switcher Bar */}
        <div
          className="grid grid-cols-2 gap-1.5 border-t border-white/[0.08] bg-[#0b0b0e] p-2 sm:grid-cols-3 lg:grid-cols-5"
          role="tablist"
          aria-label="Switch featured live portfolio"
        >
          {picks.map((t, idx) => {
            const isSelected = idx === activeIndex;
            const dot = (t.palette && t.palette.accent) || '#e7b86b';
            return (
              <button
                key={t.id || idx}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIndex(idx);
                  setUserPaused(true);
                }}
                className={`flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors duration-200 ${
                  isSelected
                    ? 'border-white/20 bg-[#18181f] text-[#f4f4f5]'
                    : 'border-transparent bg-transparent text-[#a1a1aa] hover:bg-white/[0.04] hover:text-[#f4f4f5]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/15"
                  style={{ backgroundColor: dot }}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium">{t.name}</span>
                  <span className="block truncate text-[11px] text-[#71717a]">
                    {t.role || t.category}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <TemplatePreviewModal template={selectedModal} onClose={() => setSelectedModal(null)} />
    </div>
  );
}
