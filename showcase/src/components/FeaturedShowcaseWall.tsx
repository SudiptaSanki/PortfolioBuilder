/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';

interface FeaturedShowcaseWallProps {
  templates: any[];
  totalCount?: number;
}

const FEATURED_REEL_IDS: string[] = catalogStats.featuredReelIds || [];

function getLuminance(hex: string): number {
  const m = (hex || '').trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return 0.1;
  const n = m[1];
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function FeaturedShowcaseWall({
  templates,
  totalCount,
}: FeaturedShowcaseWallProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);

  const wallTemplates = useMemo(() => {
    const byId = new Map<string, any>();
    for (const t of templates) {
      if (t.id) byId.set(t.id, t);
    }
    const picked: any[] = [];
    for (const id of FEATURED_REEL_IDS) {
      const found = byId.get(id);
      if (found) picked.push(found);
    }
    for (const t of templates) {
      if (!picked.includes(t)) picked.push(t);
      if (picked.length >= 12) break;
    }
    return picked.slice(0, 12);
  }, [templates]);

  const rows = useMemo(() => {
    return [
      wallTemplates.slice(0, 4),
      wallTemplates.slice(4, 8),
      wallTemplates.slice(8, 12),
    ].filter((r) => r.length > 0);
  }, [wallTemplates]);

  const totalDisplay = totalCount ?? catalogStats.templateCount;

  if (!wallTemplates.length) return null;

  return (
    <section
      aria-label="Featured showcase reel"
      className="relative overflow-hidden border-y border-[#1f1f24] bg-[#060608] py-16 sm:py-20"
    >
      {/* Top Section Header matching focused dark editorial aesthetic */}
      <div className="relative z-20 mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 sm:px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
            See them in action
          </h2>
          <p className="mt-1.5 text-sm text-[#a1a1aa]">
            Curated production portfolios across engineering, design, film, and 3D WebGL. Select any tile to inspect live.
          </p>
        </div>

        <Link
          href="/templates/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#2a2a34] bg-[#111116] px-4 py-2 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-[#4b4b5a] hover:bg-[#17171f]"
        >
          <span>Browse all {totalDisplay} templates</span>
          <ArrowRight className="h-4 w-4 text-[#a1a1aa]" />
        </Link>
      </div>

      {/* Zero-Lag Curved 3D Perspective Wall (pure GPU CSS, 0 iframes until clicked) */}
      <div className="relative mx-auto mt-10 max-w-[1480px] overflow-hidden px-4 sm:px-6">
        {/* Radial Edge Vignette Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060608] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060608] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#060608] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-[#060608] to-transparent"
        />

        <div
          className="space-y-4 sm:space-y-5"
          style={{
            perspective: '1300px',
            perspectiveOrigin: '50% 50%',
          }}
        >
          {rows.map((row, rowIdx) => {
            const rowShift =
              rowIdx === 0 ? 'lg:-translate-x-4' : rowIdx === 1 ? 'lg:translate-x-4' : 'lg:-translate-x-2';
            const rowOpacity = rowIdx === 1 ? 'opacity-100' : 'opacity-90';

            return (
              <div
                key={rowIdx}
                className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ${rowShift} ${rowOpacity}`}
              >
                {row.map((t, colIdx) => {
                  const palette = t.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
                  const isLight = getLuminance(palette.bg) > 0.45;
                  const mutedColor = isLight ? 'rgba(24,24,27,0.68)' : 'rgba(244,244,245,0.68)';
                  const tileSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
                  const tileBorder = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)';
                  const angle = colIdx === 0 ? 'rotateY(5deg)' : colIdx === 3 ? 'rotateY(-5deg)' : 'rotateY(0deg)';

                  return (
                    <button
                      key={t.id || t.path || colIdx}
                      type="button"
                      onClick={() => setSelectedTemplate(t)}
                      style={{
                        backgroundColor: palette.bg,
                        color: palette.fg,
                        transform: `${angle}`,
                      }}
                      className="group relative flex aspect-[16/10] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#24242f] p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#e7b86b]/70 hover:shadow-[0_20px_48px_rgba(0,0,0,0.65)] sm:p-5"
                    >
                      {/* Subtle Top Chrome Strip */}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className="h-1.5 w-10 rounded-full"
                          style={{ backgroundColor: palette.accent }}
                        />
                        <span
                          className="rounded px-2 py-0.5 font-mono text-[11px]"
                          style={{
                            backgroundColor: tileSurface,
                            border: `1px solid ${tileBorder}`,
                            color: mutedColor,
                          }}
                        >
                          {t.stack || 'HTML'}
                        </span>
                      </div>

                      {/* Center Typography Mock matching template aesthetic */}
                      <div className="relative z-10 my-auto py-2">
                        <p
                          className="truncate font-mono text-xs font-medium"
                          style={{ color: palette.accent }}
                        >
                          {t.role || t.category}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-lg font-semibold leading-snug tracking-tight">
                          {t.headline || t.name}
                        </h3>
                      </div>

                      {/* Bottom Spec Strip */}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="truncate text-xs" style={{ color: mutedColor }}>
                          {t.name}
                        </span>
                        <span
                          className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium opacity-85 transition-opacity group-hover:opacity-100"
                          style={{
                            backgroundColor: '#09090b',
                            color: '#f4f4f5',
                            border: '1px solid rgba(255,255,255,0.16)',
                          }}
                        >
                          <Eye className="h-3 w-3 text-[#e7b86b]" />
                          <span>Preview</span>
                        </span>
                      </div>

                      {/* Subtle corner tint accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20"
                        style={{ backgroundColor: palette.accent, filter: 'blur(36px)' }}
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Quiet bottom link strip */}
        <div className="relative z-20 mt-8 flex justify-center">
          <Link
            href="/templates/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#272731] bg-[#111116] px-5 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a] hover:text-white"
          >
            <span>Explore full {totalDisplay}-template catalog</span>
            <ArrowUpRight className="h-4 w-4 text-[#e7b86b]" />
          </Link>
        </div>
      </div>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </section>
  );
}
