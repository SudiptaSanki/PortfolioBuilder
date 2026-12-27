/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Maximize2, Monitor, Pause, Play, Smartphone, Tablet } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { resolveTemplateUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';
import { escapeHtml, generateSessionToken, escapeRawtextClose } from '@/lib/studioSanitize';

interface HeroVisualProps {
  templates: any[];
}

type StageViewport = 'desktop' | 'tablet' | 'mobile';

const HERO_IDS: string[] = Array.isArray((catalogStats as any).heroIds) && (catalogStats as any).heroIds.length > 0
  ? (catalogStats as any).heroIds
  : [
      'holt-industrial-spatial-studio',
      'kora-analog-darkroom-studio',
      'vektor-telemetry-infrastructure',
      'solenne-alabaster-interiors',
      'sato-16mm-film-director',
    ];

const DWELL_MS = 1400;
const HOLD_BOTTOM_MS = 1200;
const MAX_SCROLL_PX = 2600;
const SCROLL_SPEED_PX_S = 95;
const FETCH_TIMEOUT_MS = 3500;
const FALLBACK_TAB_MS = 6500;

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

function injectHeroTourBridge(rawHtml: string, baseDirUrl: string, token: string): string {
  const safeToken = escapeRawtextClose(JSON.stringify(token));
  const safeBase = escapeHtml(baseDirUrl);
  const injectedHead = `<base href="${safeBase}">
<style id="pb-hero-tour-style">
  html, body { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  html::-webkit-scrollbar, body::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
</style>`;

  const bridgeScript = `<script id="pb-hero-tour-script">
(function () {
  var TOKEN = ${safeToken};
  var running = false;
  var raf = 0;
  var lastTs = 0;
  var y = 0;
  var speed = ${SCROLL_SPEED_PX_S};
  var cap = ${MAX_SCROLL_PX};

  function emit(done) {
    var docH = Math.max(document.documentElement.scrollHeight || 0, document.body ? document.body.scrollHeight : 0);
    var maxY = Math.min(cap, Math.max(0, docH - window.innerHeight));
    try {
      window.parent.postMessage({ type: 'pb-hero-scroll', token: TOKEN, y: Math.round(y), maxY: Math.round(maxY), done: Boolean(done) }, '*');
    } catch (e) {}
    return maxY;
  }

  function step(ts) {
    if (!running) return;
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    var maxY = emit(false);
    if (maxY <= 20) {
      running = false;
      emit(true);
      return;
    }
    y = Math.min(maxY, y + speed * dt);
    window.scrollTo(0, y);
    if (y >= maxY - 1) {
      running = false;
      emit(true);
      return;
    }
    raf = requestAnimationFrame(step);
  }

  window.addEventListener('message', function (ev) {
    if (ev.source !== window.parent) return;
    var d = ev && ev.data;
    if (!d || d.token !== TOKEN) return;
    if (d.type === 'pb-hero-cmd') {
      if (d.cmd === 'start' || d.cmd === 'resume') {
        if (!running) { running = true; lastTs = 0; raf = requestAnimationFrame(step); }
      } else if (d.cmd === 'pause') {
        running = false;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      } else if (d.cmd === 'reset') {
        running = false;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        y = 0;
        window.scrollTo(0, 0);
        emit(false);
      }
    }
  });
})();
</script>`;

  let doc = rawHtml;
  if (/<head\b[^>]*>/i.test(doc)) {
    doc = doc.replace(/<head\b[^>]*>/i, (m) => `${m}\n${injectedHead}`);
  } else {
    doc = `<!DOCTYPE html><html><head>${injectedHead}</head><body>${doc}</body></html>`;
  }
  if (/<\/body>/i.test(doc)) {
    doc = doc.replace(/<\/body>/i, `${bridgeScript}\n</body>`);
  } else {
    doc += `\n${bridgeScript}`;
  }
  return doc;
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
  const [containerWidth, setContainerWidth] = useState(1280);
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [srcDocMap, setSrcDocMap] = useState<Record<string, string>>({});
  const [fetchFailedMap, setFetchFailedMap] = useState<Record<string, boolean>>({});

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const htmlCacheRef = useRef<Map<string, string>>(new Map());
  const [tourToken] = useState<string>(() => generateSessionToken());
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydration: detect device profile, reduced motion, and shuffle order without repeating last first ID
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

  // Track viewport visibility
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = picks[activeIndex] || picks[0];
  const resolved = active ? resolveTemplateUrl(active) : null;
  const activeKey = resolved ? `${active?.id || activeIndex}:${resolved.previewUrl}` : '';
  const canEmbed = Boolean(resolved && resolved.isAvailable && resolved.embeddable);
  const shouldAutoMount = Boolean(
    hydrated &&
      inView &&
      !docHidden &&
      canEmbed &&
      resolved &&
      (deviceProfile.tier !== 'eco' || manualLoadUrl === resolved.previewUrl)
  );

  // Prefetch active + next template HTML for cross-origin-safe srcDoc scrolling
  useEffect(() => {
    if (!shouldAutoMount || !active || !resolved) return;
    let cancelled = false;
    const targets = [active, picks[(activeIndex + 1) % picks.length]].filter(Boolean);

    targets.forEach((tpl) => {
      const r = resolveTemplateUrl(tpl);
      if (!r.isAvailable || !r.embeddable || !r.previewUrl.startsWith('https://')) return;
      if (htmlCacheRef.current.has(r.previewUrl) || fetchFailedMap[r.previewUrl]) return;

      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
      fetch(r.previewUrl, { signal: ctrl.signal })
        .then((resp) => (resp.ok ? resp.text() : Promise.reject(new Error('HTTP'))))
        .then((text) => {
          clearTimeout(timer);
          if (cancelled || !text || text.length < 40) return;
          const baseDir = r.previewUrl.slice(0, r.previewUrl.lastIndexOf('/') + 1);
          htmlCacheRef.current.set(r.previewUrl, text);
          const wrapped = injectHeroTourBridge(text, baseDir, tourToken);
          setSrcDocMap((prev) => (prev[r.previewUrl] ? prev : { ...prev, [r.previewUrl]: wrapped }));
        })
        .catch(() => {
          clearTimeout(timer);
          if (cancelled) return;
          setFetchFailedMap((prev) => (prev[r.previewUrl] ? prev : { ...prev, [r.previewUrl]: true }));
        });
    });

    return () => {
      cancelled = true;
    };
  }, [shouldAutoMount, active, resolved, picks, activeIndex, fetchFailedMap, tourToken]);

  const activeSrcDoc = resolved ? srcDocMap[resolved.previewUrl] : undefined;
  const isSrcDocMode = Boolean(activeSrcDoc);
  const isIframeLoaded = loadedKey === activeKey;

  const isTourActive =
    shouldAutoMount &&
    !userPaused &&
    !hovered &&
    !reducedMotion &&
    !selectedModal &&
    deviceProfile.tier !== 'eco';

  const tourState: 'playing' | 'paused' | 'idle' = !shouldAutoMount
    ? 'idle'
    : isTourActive
      ? 'playing'
      : 'paused';

  // Safety reveal if external font stalls onload
  useEffect(() => {
    if (!shouldAutoMount || !activeKey) return;
    const timer = setTimeout(() => {
      setLoadedKey((prev) => (prev === activeKey ? prev : activeKey));
    }, 3500);
    return () => clearTimeout(timer);
  }, [shouldAutoMount, activeKey]);

  // Listen for pb-hero-scroll telemetry from our srcDoc bridge
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onMessage = (ev: MessageEvent) => {
      if (ev.source !== iframeRef.current?.contentWindow) return;
      const d = ev.data;
      if (!d || d.token !== tourToken || d.type !== 'pb-hero-scroll') return;
      setScrollY(Number(d.y) || 0);
      if (d.done && isTourActive) {
        if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = setTimeout(() => {
          setScrollY(0);
          setActiveIndex((idx) => (idx + 1) % picks.length);
        }, HOLD_BOTTOM_MS);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, [isTourActive, picks.length, tourToken]);

  // Start / pause / fallback timer strictly after onLoad
  useEffect(() => {
    if (!isIframeLoaded || !shouldAutoMount) return;
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const sendCmd = (cmd: 'start' | 'pause' | 'reset') => {
      try {
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'pb-hero-cmd', token: tourToken, cmd },
          '*'
        );
      } catch {
        // Ignore cross-origin fallback frames
      }
    };

    if (!isTourActive) {
      if (isSrcDocMode) sendCmd('pause');
      return;
    }

    if (isSrcDocMode) {
      const startTimer = setTimeout(() => sendCmd('start'), DWELL_MS);
      return () => {
        clearTimeout(startTimer);
        sendCmd('pause');
      };
    }

    // Fallback direct-src timed tab cycling
    advanceTimerRef.current = setTimeout(() => {
      setScrollY(0);
      setActiveIndex((idx) => (idx + 1) % picks.length);
    }, FALLBACK_TAB_MS);
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, [isIframeLoaded, shouldAutoMount, isTourActive, isSrcDocMode, activeIndex, picks.length, tourToken]);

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

  return (
    <div
      ref={wrapperRef}
      data-tour-state={tourState}
      data-scroll-y={scrollY}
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

          {/* Live Viewport Switcher + Tour Play/Pause */}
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
              aria-label={userPaused ? 'Resume auto-tour' : 'Pause auto-tour'}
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

        {/* Full-Width Live Product Stage */}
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
            className="relative h-[360px] w-full cursor-pointer overflow-hidden text-left transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[520px] md:rounded-xl md:border md:border-white/[0.08] lg:h-[680px] xl:h-[740px]"
          >
            {/* Instant architectural fallback underneath */}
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
                    {shouldAutoMount && !isIframeLoaded ? 'Loading live site...' : 'Click to expand'}
                  </span>
                )}
              </div>
            </div>

            {/* Live Running Template Iframe (srcDoc auto-scroll bridge when CORS-fetched, direct src fallback otherwise) */}
            {shouldAutoMount && (
              <iframe
                ref={iframeRef}
                key={isSrcDocMode ? `doc:${activeKey}` : `src:${activeKey}`}
                src={isSrcDocMode ? undefined : resolved.previewUrl}
                srcDoc={isSrcDocMode ? activeSrcDoc : undefined}
                title={`Live showcase: ${active.name}`}
                data-tour-mode={isSrcDocMode ? 'srcdoc' : 'src'}
                onLoad={() => setLoadedKey(activeKey)}
                sandbox="allow-scripts"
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
                  transition: 'opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)',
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
                  setScrollY(0);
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
