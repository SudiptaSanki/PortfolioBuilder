/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, Pause, Play, Shuffle } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { fetchFullCatalog, getLoadedCatalog } from '@/lib/catalogLoader';
import { resolveTemplateUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';
import { sampleShowcaseRows, type ShowcaseRowSpec } from '@/lib/showcaseSampler';

interface FeaturedShowcaseWallProps {
  templates: any[];
  totalCount?: number;
}

const PER_ROW = 6;
const TILE_LOAD_TIMEOUT_MS = 4000;
const SHOWCASE_EXCLUDED_IDS: string[] = Array.isArray((catalogStats as any).excludedFromShowcaseIds)
  ? (catalogStats as any).excludedFromShowcaseIds
  : [];
const SHOWCASE_EXCLUDED_TAGS: string[] = Array.isArray((catalogStats as any).excludedFromShowcaseTags)
  ? (catalogStats as any).excludedFromShowcaseTags
  : [];

function getWallBudget(profile: DevicePreviewProfile): {
  maxLive: number;
  concurrent: number;
  staggerMs: number;
  exclude3d: boolean;
} {
  if (profile.tier === 'high') {
    return { maxLive: 12, concurrent: 3, staggerMs: 90, exclude3d: false };
  }
  if (profile.tier === 'balanced') {
    return { maxLive: 9, concurrent: 2, staggerMs: 140, exclude3d: false };
  }
  if (profile.tier === 'light') {
    return { maxLive: 4, concurrent: 1, staggerMs: 220, exclude3d: true };
  }
  return { maxLive: 2, concurrent: 1, staggerMs: 360, exclude3d: true };
}

export default function FeaturedShowcaseWall({
  templates,
  totalCount,
}: FeaturedShowcaseWallProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [docHidden, setDocHidden] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  // Deterministic SSR initial sample; upgraded when wall approaches viewport
  const [rows, setRows] = useState<ShowcaseRowSpec[]>(() =>
    sampleShowcaseRows(templates, {
      perRow: PER_ROW,
      randomize: false,
      excludeIds: SHOWCASE_EXCLUDED_IDS,
      excludeTags: SHOWCASE_EXCLUDED_TAGS,
    })
  );

  // Staggered live-iframe queue state across all 3 moving rows
  const [mountedIds, setMountedIds] = useState<Set<string>>(() => new Set());
  const [loadedIds, setLoadedIds] = useState<Set<string>>(() => new Set());
  const [timedOutIds, setTimedOutIds] = useState<Set<string>>(() => new Set());

  const sectionRef = useRef<HTMLElement | null>(null);
  const fullPoolRef = useRef<any[]>(getLoadedCatalog() || templates);
  const profileRef = useRef<DevicePreviewProfile>(SSR_DEFAULT_PREVIEW_PROFILE);
  const fetchedCatalogRef = useRef(false);
  const loadedIdsRef = useRef<Set<string>>(new Set());
  const tileTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  // Detect browser/device tier on mount (do not fetch 1.15 MB catalog until near viewport)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const profile = detectDevicePreviewProfile();
    profileRef.current = profile;
    const raf = requestAnimationFrame(() => setDeviceProfile(profile));
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Lazy-fetch full catalog once the wall approaches viewport and shuffle cleanly
  useEffect(() => {
    if (!inView || fetchedCatalogRef.current || typeof window === 'undefined') return;
    fetchedCatalogRef.current = true;
    let active = true;
    const budget = getWallBudget(profileRef.current);

    const dealFresh = (pool: any[]) => {
      if (!active) return;
      fullPoolRef.current = pool;
      tileTimersRef.current.forEach((t) => clearTimeout(t));
      tileTimersRef.current.clear();
      setRows(
        sampleShowcaseRows(pool, {
          perRow: PER_ROW,
          randomize: true,
          exclude3d: budget.exclude3d,
          max3dPerRow: budget.exclude3d ? 0 : 1,
          excludeIds: SHOWCASE_EXCLUDED_IDS,
          excludeTags: SHOWCASE_EXCLUDED_TAGS,
        })
      );
      setMountedIds(new Set());
      loadedIdsRef.current = new Set();
      setLoadedIds(new Set());
      setTimedOutIds(new Set());
      setShuffleKey((k) => k + 1);
    };

    const existing = getLoadedCatalog();
    if (existing && existing.length > 0) {
      const raf = requestAnimationFrame(() => dealFresh(existing));
      return () => {
        active = false;
        cancelAnimationFrame(raf);
      };
    }

    fetchFullCatalog()
      .then((items) => dealFresh(items))
      .catch(() => dealFresh(templates));

    return () => {
      active = false;
    };
  }, [inView, templates]);

  // Activate/suspend live iframes based on viewport visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '320px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Build interleaved load priority across rows; right-scrolling rows start visible at the right edge
  const interleavedIds = useMemo(() => {
    const ids: string[] = [];
    for (let col = 0; col < PER_ROW; col++) {
      for (const row of rows) {
        const pickIdx =
          row.direction === 'right' ? Math.max(0, row.templates.length - 1 - col) : col;
        const item = row.templates[pickIdx];
        if (!item) continue;
        const resolved = resolveTemplateUrl(item);
        if (resolved.isAvailable && resolved.embeddable) {
          ids.push(String(item.id || item.path || item.name));
        }
      }
    }
    return ids;
  }, [rows]);

  const shouldRenderIframes = inView && !docHidden;

  // Pump staggered auto-loading iframes cleanly within device budget + safety timeouts
  useEffect(() => {
    if (!shouldRenderIframes || interleavedIds.length === 0) return;

    const budget = getWallBudget(deviceProfile);
    const targetIds = interleavedIds.slice(0, budget.maxLive);
    let idx = 0;
    let cancelled = false;
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    const perTileTimers = tileTimersRef.current;

    const mountNextBatch = () => {
      if (cancelled || idx >= targetIds.length) return;
      const batch = targetIds.slice(idx, idx + budget.concurrent);
      idx += batch.length;

      setMountedIds((prev) => {
        const next = new Set(prev);
        for (const id of batch) next.add(id);
        return next;
      });

      for (const id of batch) {
        if (perTileTimers.has(id) || loadedIdsRef.current.has(id)) continue;
        const st = setTimeout(() => {
          perTileTimers.delete(id);
          if (loadedIdsRef.current.has(id)) return;
          setTimedOutIds((prev) => {
            if (prev.has(id)) return prev;
            const next = new Set(prev);
            next.add(id);
            return next;
          });
        }, TILE_LOAD_TIMEOUT_MS);
        perTileTimers.set(id, st);
      }

      if (idx < targetIds.length) {
        const t = setTimeout(mountNextBatch, budget.staggerMs * 4);
        timers.push(t);
      }
    };

    const startTimer = setTimeout(mountNextBatch, 120);
    timers.push(startTimer);

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      perTileTimers.forEach((t) => clearTimeout(t));
      perTileTimers.clear();
    };
  }, [shouldRenderIframes, interleavedIds, deviceProfile, shuffleKey]);

  const handleShuffle = useCallback(() => {
    const budget = getWallBudget(profileRef.current);
    tileTimersRef.current.forEach((t) => clearTimeout(t));
    tileTimersRef.current.clear();
    setRows(
      sampleShowcaseRows(fullPoolRef.current, {
        perRow: PER_ROW,
        randomize: true,
        exclude3d: budget.exclude3d,
        max3dPerRow: budget.exclude3d ? 0 : 1,
        excludeIds: SHOWCASE_EXCLUDED_IDS,
        excludeTags: SHOWCASE_EXCLUDED_TAGS,
      })
    );
    setMountedIds(new Set());
    loadedIdsRef.current = new Set();
    setLoadedIds(new Set());
    setTimedOutIds(new Set());
    setShuffleKey((k) => k + 1);
  }, []);

  const markLoaded = useCallback((id: string) => {
    const timer = tileTimersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      tileTimersRef.current.delete(id);
    }
    loadedIdsRef.current.add(id);
    setTimedOutIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setLoadedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const totalDisplay = totalCount ?? catalogStats.templateCount;

  if (!rows.length) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Live randomized portfolio streams"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#060608] py-16 sm:py-24"
    >
      {/* Section Header */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            See them in action
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Live previews across our newest releases, mid-journey builds, and classic archive.
            Hover any row to pause, shuffle for a fresh set, or select a tile to inspect.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] transition-colors duration-200 hover:border-white/25 hover:text-white active:scale-[0.98]"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#e7b86b]" />
            <span>Shuffle</span>
          </button>

          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            aria-pressed={motionPaused}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] transition-colors duration-200 hover:border-white/25 hover:text-white active:scale-[0.98]"
          >
            {motionPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#e7b86b]" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#a1a1aa]" />
                <span>Pause</span>
              </>
            )}
          </button>

          <Link
            href="/templates/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors duration-200 hover:bg-white active:scale-[0.98] sm:text-sm"
          >
            <span>Browse all {totalDisplay}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Three Living Bidirectional Streams */}
      <div className="relative mt-10 space-y-6 sm:space-y-7">
        {/* Subtle Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-gradient-to-r from-[#060608] to-transparent sm:block sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-gradient-to-l from-[#060608] to-transparent sm:block sm:w-24"
        />

        {rows.map((row) => (
          <div key={`${row.era}-${shuffleKey}`} className="space-y-2.5">
            <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-6">
              <span className="text-xs font-medium text-[#a1a1aa]">{row.label}</span>
              <span className="font-mono text-[11px] text-[#71717a]">
                {row.templates.length} live sites
              </span>
            </div>

            <div className="pb-drift-row">
              <div
                className="pb-drift-track gap-4 px-5 sm:gap-5 sm:px-8"
                data-dir={row.direction}
                data-paused={motionPaused ? 'true' : 'false'}
                style={
                  {
                    '--pb-drift-duration': `${row.durationSec}s`,
                  } as React.CSSProperties
                }
              >
                {row.templates.map((t, colIdx) => {
                  const id = String(t.id || t.path || `${row.era}-${colIdx}`);
                  return (
                    <LiveShowcaseTile
                      key={id}
                      template={t}
                      mounted={shouldRenderIframes && mountedIds.has(id)}
                      loaded={loadedIds.has(id)}
                      timedOut={timedOutIds.has(id)}
                      onLoad={() => markLoaded(id)}
                      onSelect={() => setSelectedTemplate(t)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </section>
  );
}

function LiveShowcaseTile({
  template,
  mounted,
  loaded,
  timedOut,
  onLoad,
  onSelect,
}: {
  template: any;
  mounted: boolean;
  loaded: boolean;
  timedOut: boolean;
  onLoad: () => void;
  onSelect: () => void;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.32);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => {
      const w = el.clientWidth || 400;
      setScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const resolved = resolveTemplateUrl(template);
  const palette = template.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
  const isLight = getLuminance(palette.bg) > 0.45;
  const safeAccent = getSafeAccentColor(palette.bg, palette.fg, palette.accent);
  const mutedFg = isLight ? 'rgba(24,24,27,0.72)' : 'rgba(244,244,245,0.72)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const isLoading = mounted && !loaded && !timedOut;
  const showScreenshot =
    !imgFailed &&
    template.previewKind === 'screenshot' &&
    typeof template.preview === 'string' &&
    template.preview.startsWith('https://');
  const sandboxAttr = resolved.isSameOriginFallback
    ? 'allow-scripts'
    : 'allow-scripts allow-same-origin';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Inspect ${template.name}`}
      className="group relative flex w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#111114] text-left transition-colors duration-300 hover:border-white/30 sm:w-[390px] lg:w-[440px]"
    >
      {/* Live 16:10 Viewport Stage */}
      <div
        ref={stageRef}
        className={`relative aspect-[16/10] w-full overflow-hidden ${
          isLoading ? (isLight ? 'pb-shimmer pb-shimmer-light' : 'pb-shimmer') : ''
        }`}
        style={{ backgroundColor: palette.bg, color: palette.fg }}
      >
        {/* Instant high-contrast architectural card underneath */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5"
          style={{ backgroundColor: palette.bg }}
        >
          <div className="flex items-center justify-between gap-2" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full" style={{ backgroundColor: safeAccent }} />
            <span
              className="rounded px-2 py-0.5 font-mono text-[11px]"
              style={{
                backgroundColor: subtleSurface,
                border: `1px solid ${subtleBorder}`,
                color: mutedFg,
              }}
            >
              {template.stack || 'HTML'}
            </span>
          </div>

          <div className="my-auto py-2">
            <p className="truncate font-mono text-xs font-medium" style={{ color: safeAccent }}>
              {template.role || template.category}
            </p>
            <p className="mt-1 line-clamp-2 text-base font-semibold leading-snug tracking-tight sm:text-lg">
              {template.headline || template.name}
            </p>
          </div>

          <div className="flex gap-2 opacity-60" aria-hidden="true">
            <div
              className="h-7 flex-[2] rounded"
              style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
            <div
              className="h-7 flex-1 rounded"
              style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
          </div>
        </div>

        {/* Verified Screenshot Thumbnail Underneath (when available) */}
        {showScreenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={template.preview}
            alt={template.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 z-[2] h-full w-full object-cover object-top"
          />
        )}

        {/* Auto-Loaded Real Live Iframe (no loading="lazy" so budget-selected right-edge tiles boot immediately) */}
        {mounted && resolved.isAvailable && resolved.embeddable && (
          <iframe
            src={resolved.previewUrl}
            title={template.name}
            onLoad={onLoad}
            sandbox={sandboxAttr}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1280,
              height: 800,
              border: 'none',
              pointerEvents: 'none',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              background: palette.bg,
              opacity: loaded ? 1 : 0,
              transition: 'opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: 3,
            }}
          />
        )}

        {/* Quiet Hover Inspect Pill */}
        <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#09090b]/90 px-2.5 py-1 text-xs font-medium text-[#f4f4f5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
          <span>Inspect</span>
        </div>
      </div>

      {/* Slim Bottom Metadata Bar */}
      <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-[#0d0d10] px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-[#f4f4f5]">{template.name}</p>
          <p className="truncate text-[11px] text-[#71717a]">{template.role || template.category}</p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-[#71717a]">
          {template.registeredAt ? template.registeredAt.slice(5) : template.stack || 'HTML'}
        </span>
      </div>
    </button>
  );
}
