/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, Monitor, Smartphone, Tablet } from 'lucide-react';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { resolveTemplateUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';

interface HeroVisualProps {
  templates: any[];
}

const FLAGSHIP_IDS = [
  'vektor-telemetry-infrastructure',
  'kora-analog-darkroom-studio',
  'solenne-alabaster-interiors',
  'obsidian-kinetic-motion-studio',
];

export default function HeroVisual({ templates }: HeroVisualProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedModal, setSelectedModal] = useState<any | null>(null);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [manualLoadUrl, setManualLoadUrl] = useState<string | null>(null);
  const [frameScale, setFrameScale] = useState(0.5);
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  const stageRef = useRef<HTMLDivElement | null>(null);

  const picks = useMemo(() => {
    const byId = new Map<string, any>(templates.map((t) => [t.id, t]));
    const picked: any[] = [];
    for (const id of FLAGSHIP_IDS) {
      const found = byId.get(id);
      if (found) picked.push(found);
    }
    for (const t of templates) {
      if (picked.length >= 4) break;
      if (!picked.includes(t)) picked.push(t);
    }
    return picked.slice(0, 4);
  }, [templates]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = requestAnimationFrame(() => {
      setDeviceProfile(detectDevicePreviewProfile());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => {
      const w = el.clientWidth || 640;
      setFrameScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const active = picks[activeIndex] || picks[0];
  if (!active) return null;

  const resolved = resolveTemplateUrl(active);
  const canEmbed = resolved.isAvailable && resolved.embeddable;
  const shouldAutoMount = canEmbed && (deviceProfile.tier !== 'eco' || manualLoadUrl === resolved.previewUrl);
  const isIframeLoaded = loadedUrl === resolved.previewUrl;

  const palette = active.palette || { bg: '#09090b', fg: '#f4f4f5', accent: '#e7b86b' };
  const isLight = getLuminance(palette.bg) > 0.45;
  const safeAccent = getSafeAccentColor(palette.bg, palette.fg, palette.accent);
  const mutedFg = isLight ? 'rgba(24,24,27,0.7)' : 'rgba(244,244,245,0.7)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-[0_32px_72px_rgba(0,0,0,0.55)]">
        {/* Browser window chrome */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#313131]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#313131]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#313131]" />
          </div>
          <div className="min-w-0 flex-1 truncate rounded-lg bg-[#09090b] px-3 py-1 font-mono text-xs text-[#a1a1aa]">
            {resolved.displayUrlPath}
          </div>
          <div
            className="hidden items-center gap-1 rounded-lg bg-[#09090b] p-1 sm:flex"
            aria-hidden="true"
          >
            <span className="rounded-md bg-[#272727] p-1 text-[#f4f4f5]">
              <Monitor className="h-3.5 w-3.5" />
            </span>
            <span className="p-1 text-[#71717a]">
              <Tablet className="h-3.5 w-3.5" />
            </span>
            <span className="p-1 text-[#71717a]">
              <Smartphone className="h-3.5 w-3.5" />
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedModal(active)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#18181c] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] transition-colors duration-300 hover:border-white/25 hover:bg-[#222228] active:scale-[0.98]"
          >
            <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
            <span>Inspect live</span>
          </button>
        </div>

        {/* 16:9 Live Preview Stage */}
        <div
          ref={stageRef}
          onClick={() => setSelectedModal(active)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedModal(active);
            }
          }}
          aria-label={`Inspect ${active.name} live`}
          className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden text-left"
          style={{ backgroundColor: palette.bg, color: palette.fg }}
        >
          {/* Instant high-contrast architectural palette card underneath */}
          <div
            className="absolute inset-0 flex flex-col justify-between p-6"
            style={{ backgroundColor: palette.bg }}
          >
            <div className="flex items-center justify-between" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full" style={{ backgroundColor: safeAccent }} />
              <span className="font-mono text-xs" style={{ color: mutedFg }}>
                {active.stack || 'HTML/CSS/JS'}
              </span>
            </div>

            <div className="my-auto py-3">
              <p className="font-mono text-xs font-medium" style={{ color: safeAccent }}>
                {active.role || active.category}
              </p>
              <p className="mt-2 max-w-[26ch] text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {active.headline || active.name}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-1 gap-2" aria-hidden="true">
                <div
                  className="h-7 flex-[2] rounded"
                  style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
                />
                <div
                  className="h-7 flex-1 rounded"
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
                  className="relative z-10 shrink-0 cursor-pointer rounded-md border border-white/15 bg-[#09090b]/85 px-2.5 py-1 font-mono text-xs text-[#f4f4f5] hover:border-[#e7b86b]"
                >
                  Load live preview
                </button>
              ) : (
                <span className="shrink-0 font-mono text-xs" style={{ color: mutedFg }}>
                  {shouldAutoMount && !isIframeLoaded ? 'Loading live site...' : 'Click to expand'}
                </span>
              )}
            </div>
          </div>

          {/* Live Template Iframe */}
          {shouldAutoMount && (
            <iframe
              key={resolved.previewUrl}
              src={resolved.previewUrl}
              title={`Live hero preview: ${active.name}`}
              onLoad={() => setLoadedUrl(resolved.previewUrl)}
              sandbox="allow-scripts allow-same-origin"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: 1280,
                height: 720,
                border: 'none',
                pointerEvents: 'none',
                transform: `scale(${frameScale})`,
                transformOrigin: 'top left',
                background: palette.bg,
                opacity: isIframeLoaded ? 1 : 0,
                transition: 'opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 3,
              }}
            />
          )}
        </div>

        {/* Bottom Flagship Switcher Strip */}
        <div
          className="grid grid-cols-2 gap-1.5 border-t border-white/[0.07] bg-[#0b0b0e] p-2 sm:grid-cols-4"
          role="tablist"
          aria-label="Switch featured live template"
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
                onClick={() => setActiveIndex(idx)}
                className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-300 ${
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
                  <span className="block truncate text-xs font-medium">
                    {String(t.name).split(' ')[0]}
                  </span>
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
