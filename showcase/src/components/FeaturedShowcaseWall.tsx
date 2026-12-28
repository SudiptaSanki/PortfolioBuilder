/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, Pause, Play, Shuffle } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { fetchFullCatalog, getLoadedCatalog } from '@/lib/catalogLoader';
import { resolvePreviewThumbUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import { sampleShowcaseRows, type ShowcaseRowSpec } from '@/lib/showcaseSampler';

interface FeaturedShowcaseWallProps {
  templates: any[];
  totalCount?: number;
}

const PER_ROW = 6;
const SHOWCASE_EXCLUDED_IDS: string[] = Array.isArray((catalogStats as any).excludedFromShowcaseIds)
  ? (catalogStats as any).excludedFromShowcaseIds
  : [];
const SHOWCASE_EXCLUDED_TAGS: string[] = Array.isArray((catalogStats as any).excludedFromShowcaseTags)
  ? (catalogStats as any).excludedFromShowcaseTags
  : [];

/**
 * Prioritize templates with verified global edge WebP thumbnails so every card
 * in the 3-row moving wall renders instantaneously like Dribbble with zero iframe lag.
 */
function pickThumbBackedPool(pool: any[]): any[] {
  const withThumbs = pool.filter((t) => Boolean(resolvePreviewThumbUrl(t)));
  return withThumbs.length >= PER_ROW * 3 ? withThumbs : pool;
}

export default function FeaturedShowcaseWall({
  templates,
  totalCount,
}: FeaturedShowcaseWallProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  // Deterministic SSR initial sample; upgraded with fresh random sample once near viewport
  const [rows, setRows] = useState<ShowcaseRowSpec[]>(() =>
    sampleShowcaseRows(pickThumbBackedPool(templates), {
      perRow: PER_ROW,
      randomize: false,
      excludeIds: SHOWCASE_EXCLUDED_IDS,
      excludeTags: SHOWCASE_EXCLUDED_TAGS,
    })
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const fullPoolRef = useRef<any[]>(getLoadedCatalog() || templates);
  const fetchedCatalogRef = useRef(false);

  // Track visibility so marquee animations pause automatically when off-screen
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
      { rootMargin: '260px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lazy-fetch full catalog once the wall approaches viewport and deal a fresh thumb-backed set
  useEffect(() => {
    if (!inView || fetchedCatalogRef.current || typeof window === 'undefined') return;
    fetchedCatalogRef.current = true;
    let active = true;

    const dealFresh = (pool: any[]) => {
      if (!active) return;
      fullPoolRef.current = pool;
      setRows(
        sampleShowcaseRows(pickThumbBackedPool(pool), {
          perRow: PER_ROW,
          randomize: true,
          excludeIds: SHOWCASE_EXCLUDED_IDS,
          excludeTags: SHOWCASE_EXCLUDED_TAGS,
        })
      );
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

  const handleShuffle = useCallback(() => {
    setRows(
      sampleShowcaseRows(pickThumbBackedPool(fullPoolRef.current), {
        perRow: PER_ROW,
        randomize: true,
        excludeIds: SHOWCASE_EXCLUDED_IDS,
        excludeTags: SHOWCASE_EXCLUDED_TAGS,
      })
    );
    setShuffleKey((k) => k + 1);
  }, []);

  const totalDisplay = totalCount ?? catalogStats.templateCount;
  const effectivePaused = motionPaused || !inView || Boolean(selectedTemplate);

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
            Instant edge-cached previews across our newest releases, mid-journey builds, and classic
            archive. Hover any row to pause, shuffle for a fresh set, or click any card to inspect
            the live site.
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

      {/* Three Zero-Lag Hardware-Accelerated Streams */}
      <div className="relative mt-10 space-y-6 sm:space-y-7">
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
                {row.templates.length} sites · click to launch live
              </span>
            </div>

            <div className="pb-drift-row">
              <div
                className="pb-drift-track gap-4 px-5 sm:gap-5 sm:px-8"
                data-dir={row.direction}
                data-paused={effectivePaused ? 'true' : 'false'}
                style={
                  {
                    '--pb-drift-duration': `${row.durationSec}s`,
                  } as React.CSSProperties
                }
              >
                {row.templates.map((t, colIdx) => {
                  const id = String(t.id || t.path || `${row.era}-${colIdx}`);
                  return (
                    <EdgePreviewTile
                      key={id}
                      template={t}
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

function EdgePreviewTile({
  template,
  onSelect,
}: {
  template: any;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const thumb = resolvePreviewThumbUrl(template);
  const palette = template.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
  const isLight = getLuminance(palette.bg) > 0.45;
  const safeAccent = getSafeAccentColor(palette.bg, palette.fg, palette.accent);
  const mutedFg = isLight ? 'rgba(24,24,27,0.72)' : 'rgba(244,244,245,0.72)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const showImage = Boolean(thumb && !imgFailed);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Inspect ${template.name} live`}
      className="group relative flex w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#111114] text-left transition-colors duration-300 hover:border-white/30 sm:w-[390px] lg:w-[440px]"
    >
      {/* Dribbble-style 16:10 Edge WebP Stage (ZERO background iframes!) */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: palette.bg, color: palette.fg }}
      >
        {/* Instant zero-CLS architectural base underneath */}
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

        {/* Edge-Cached WebP Screenshot Thumbnail */}
        {showImage && thumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb.src}
            alt={template.name}
            width={720}
            height={450}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (thumb.fallbackSrc && img.src !== thumb.fallbackSrc) {
                img.src = thumb.fallbackSrc;
              } else {
                setImgFailed(true);
              }
            }}
            className="absolute inset-0 z-[2] h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        )}

        {/* Quiet Hover Inspect Pill */}
        <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#09090b]/90 px-2.5 py-1 text-xs font-medium text-[#f4f4f5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
          <span>Inspect live</span>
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
