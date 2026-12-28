'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Hammer,
  Monitor,
  MousePointerClick,
  Pause,
  Play,
  Smartphone,
} from 'lucide-react';
import fixtures from '@/data/labs-walkthrough-fixtures.json';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';
import { escapeRawtextClose, sanitizeUrl } from '@/lib/studioSanitize';

type WalkthroughStep = 0 | 1 | 2 | 3;

const STEP_META: Array<{ label: string; caption: string }> = [
  {
    label: '1. Load Holt',
    caption: 'Real extracted hero and base styles from holt-industrial-spatial-studio.',
  },
  {
    label: '2. Tune accent',
    caption: 'Swap theme palette tokens live without reloading source files.',
  },
  {
    label: '3. Insert block',
    caption: 'Append a real Effects Shelf section directly into the active page.',
  },
  {
    label: '4. Switch to Kora',
    caption: 'Open kora-analog-darkroom-studio in warm paper and preview Mobile width.',
  },
];

const STEP_DURATION_MS = 5500;

function compileWalkthroughHtml(step: WalkthroughStep): {
  html: string;
  title: string;
  viewport: 'desktop' | 'mobile';
  handoffDoc: Record<string, unknown>;
} {
  const holt = fixtures.templates.holt;
  const kora = fixtures.templates.kora;
  const [stripComp, ctaComp] = fixtures.components;

  const isKora = step === 3;
  const activeTpl = isKora ? kora : holt;
  const palette =
    step === 1 || step === 2
      ? {
          id: 'cobalt-studio',
          name: 'Cobalt Accent',
          bg: '#f5f4f0',
          surface: '#eae7df',
          text: '#141413',
          muted: '#57534e',
          accent: '#b45309',
        }
      : activeTpl.palette;

  const links = (activeTpl.externalStylesheets || [])
    .map((u) => sanitizeUrl(u, 'stylesheet'))
    .filter(Boolean)
    .map((u) => `<link rel="stylesheet" href="${u}">`)
    .join('\n');

  const blocks = [
    {
      uid: `wk-${activeTpl.id}-hero`,
      sourceTemplateId: activeTpl.id,
      sourceTemplateName: activeTpl.name,
      kind: 'hero',
      label: `${activeTpl.name} Hero`,
      html: activeTpl.html,
      css: '',
      js: '',
      externalStylesheets: activeTpl.externalStylesheets || [],
    },
  ];

  if (step === 2) {
    blocks.push({
      uid: 'wk-strip-comp',
      sourceTemplateId: '',
      sourceTemplateName: 'Effects Shelf',
      kind: 'section',
      label: stripComp.name,
      html: stripComp.html,
      css: stripComp.css,
      js: '',
      externalStylesheets: [],
    });
    blocks.push({
      uid: 'wk-cta-comp',
      sourceTemplateId: '',
      sourceTemplateName: 'Effects Shelf',
      kind: 'section',
      label: ctaComp.name,
      html: ctaComp.html,
      css: ctaComp.css,
      js: '',
      externalStylesheets: [],
    });
  }

  const accentOverrideCss =
    step === 1 || step === 2
      ? `:root, body { --accent: ${palette.accent} !important; --pb-accent: ${palette.accent} !important; --pb-bg: ${palette.bg}; --pb-surface: ${palette.surface}; --pb-text: ${palette.text}; }`
      : `:root { --pb-bg: ${palette.bg}; --pb-surface: ${palette.surface}; --pb-text: ${palette.text}; --pb-accent: ${palette.accent}; }`;

  const extraCss = escapeRawtextClose(
    [
      activeTpl.baseCss,
      step === 2 ? stripComp.css : '',
      step === 2 ? ctaComp.css : '',
      accentOverrideCss,
      'html, body { margin: 0; padding: 0; overflow-x: hidden; }',
      '.reveal { opacity: 1 !important; transform: none !important; }',
      '.cur, .cursor { display: none !important; }',
    ].join('\n\n')
  );

  const bodyHtml = [
    activeTpl.html,
    step === 2 ? stripComp.html : '',
    step === 2 ? ctaComp.html : '',
  ]
    .filter(Boolean)
    .join('\n');

  const safeClass = String(activeTpl.bodyClass || '').replace(/[^a-zA-Z0-9 _-]/g, '');

  const html = `<!DOCTYPE html>
<html lang="en" class="js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline' https:; font-src https: data:; img-src https: data: blob:;">
<base href="${activeTpl.baseUrl}">
${links}
<style>${extraCss}</style>
</head>
<body class="${safeClass}" style="background:${palette.bg};color:${palette.text};">
${bodyHtml}
</body>
</html>`;

  const handoffDoc = {
    title: `${activeTpl.name} Remix`,
    palette,
    blocks,
    templateBaseStyles: { [activeTpl.id]: activeTpl.baseCss },
    documentClasses: { [activeTpl.id]: activeTpl.bodyClass || '' },
  };

  return {
    html,
    title: activeTpl.name,
    viewport: step === 3 ? 'mobile' : 'desktop',
    handoffDoc,
  };
}

export default function LabsWalkthrough() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stageBoxRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(1280);
  const [inView, setInView] = useState(false);
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  const [step, setStep] = useState<WalkthroughStep>(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [interact, setInteract] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const blobCacheRef = useRef<Map<WalkthroughStep, string>>(new Map());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const profile = detectDevicePreviewProfile();
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Promise.resolve().then(() => {
      setDeviceProfile(profile);
      setReducedMotion(rm);
      if (rm || profile.tier === 'eco') setPlaying(false);
    });
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      Promise.resolve().then(() => setInView(true));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: '240px 0px', threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const compiled = useMemo(() => compileWalkthroughHtml(step), [step]);

  // Cache compiled blob URL per step to avoid repeated blob creation/teardown churn
  useEffect(() => {
    if (!inView || typeof window === 'undefined') return;
    let url = blobCacheRef.current.get(step);
    if (!url) {
      const blob = new Blob([compiled.html], { type: 'text/html;charset=utf-8' });
      url = URL.createObjectURL(blob);
      blobCacheRef.current.set(step, url);
    }
    const nextUrl = url;
    Promise.resolve().then(() => setPreviewUrl(nextUrl));
  }, [compiled.html, inView, step]);

  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      cache.forEach((u) => URL.revokeObjectURL(u));
      cache.clear();
    };
  }, []);

  useEffect(() => {
    const el = stageBoxRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = () => setStageWidth(el.clientWidth || 1280);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [compiled.viewport]);

  // Auto-advance loop
  useEffect(() => {
    if (!inView || !playing || hovered || interact || reducedMotion) return;
    if (deviceProfile.tier === 'eco') return;
    const id = setInterval(() => {
      setStep((s) => (((s + 1) % 4) as WalkthroughStep));
    }, STEP_DURATION_MS);
    return () => clearInterval(id);
  }, [inView, playing, hovered, interact, reducedMotion, deviceProfile.tier]);

  const handleOpenInStudio = () => {
    try {
      sessionStorage.setItem('pb:studio-handoff-doc', JSON.stringify(compiled.handoffDoc));
    } catch {
      // Ignore storage quota failures
    }
  };

  return (
    <div
      ref={sectionRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="col-span-1 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0d11]"
    >
      {/* Top Walkthrough Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101015] px-4 py-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Live Visual Page Studio walkthrough steps"
        >
          {STEP_META.map((item, idx) => {
            const active = idx === step;
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setStep(idx as WalkthroughStep);
                  setPlaying(false);
                }}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#e7b86b]/60 bg-[#1c1811] text-[#f4f4f5]'
                    : 'border-transparent bg-transparent text-[#a1a1aa] hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={!playing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#16161c] px-2.5 py-1 text-xs font-medium text-[#e4e4e7] hover:border-white/25"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 text-[#e7b86b]" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setInteract((v) => !v);
              setPlaying(false);
            }}
            aria-pressed={interact}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
              interact
                ? 'border-[#e7b86b]/70 bg-[#1c1811] text-[#f3cb84]'
                : 'border-white/[0.1] bg-[#16161c] text-[#e4e4e7] hover:border-white/25'
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" />
            <span>{interact ? 'Interactive on' : 'Interact directly'}</span>
          </button>

          <Link
            href="/labs/?mode=studio&handoff=1"
            onClick={handleOpenInStudio}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#f4f4f5] px-3 py-1 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Open in Visual Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Sandboxed blob: Preview Stage (tall unclipped desktop viewport) */}
      <div className="flex flex-col items-center bg-[#060608] p-3 sm:p-5">
        <div
          ref={stageBoxRef}
          className={`relative h-[540px] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#f8f7f3] transition-[max-width] duration-300 sm:h-[640px] lg:h-[740px] ${
            compiled.viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-full'
          }`}
        >
          {inView && previewUrl ? (
            (() => {
              const isDesktop = compiled.viewport === 'desktop';
              const virtualW = 1360;
              const scale = isDesktop ? Math.min(1, stageWidth / virtualW) : 1;
              return (
                <iframe
                  key={previewUrl}
                  src={previewUrl}
                  title={`Visual Page Studio live step: ${compiled.title}`}
                  sandbox="allow-scripts"
                  referrerPolicy="no-referrer"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: isDesktop ? virtualW : '100%',
                    height: isDesktop ? `${100 / scale}%` : '100%',
                    border: 0,
                    pointerEvents: interact ? 'auto' : 'none',
                    transform: isDesktop ? `scale(${scale})` : 'none',
                    transformOrigin: 'top left',
                    display: 'block',
                  }}
                />
              );
            })()
          ) : (
            <div className="flex h-full items-center justify-center bg-[#0e0e12] text-xs text-[#a1a1aa]">
              Real template preview loads as you scroll here.
            </div>
          )}
        </div>

        {/* Footer Caption */}
        <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1aa]">
          <span>{STEP_META[step].caption}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
            {compiled.viewport === 'mobile' ? (
              <Smartphone className="h-3.5 w-3.5" />
            ) : (
              <Monitor className="h-3.5 w-3.5" />
            )}
            <span>{compiled.viewport === 'mobile' ? '390px mobile' : 'Desktop'} · sandboxed blob:</span>
          </span>
        </div>
      </div>
    </div>
  );
}
