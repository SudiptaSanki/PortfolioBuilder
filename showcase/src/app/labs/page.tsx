'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Code2,
  Hammer,
  Layers,
  Menu,
  Palette,
  Package,
  Search,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import LabsSandboxBuilder from '@/components/LabsSandboxBuilder';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import {
  getEnrichedTaxonomy,
  MISSING_COMPONENT_AUDIT,
  type EnrichedGroup,
} from '@/lib/componentTaxonomy';

type LabsMode = 'components' | 'sandbox' | 'pagelab' | 'motion' | 'symbols' | 'packs';

export default function LabsPage() {
  const [mode, setMode] = useState<LabsMode>('components');
  const [selectedShelfCat, setSelectedShelfCat] = useState<string>('All');
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    text: true,
    backgrounds: true,
    galleries: false,
    interface: true,
    sections: false,
    '3d-cursors': false,
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [shelfReady, setShelfReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const pendingNavRef = useRef<{ view: 'shelf' | 'motion' | 'lab' | 'symbols'; cat?: string; query?: string } | null>(null);

  const taxonomy = useMemo<EnrichedGroup[]>(
    () => getEnrichedTaxonomy(componentsMeta.categories),
    []
  );

  const filteredGroups = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return taxonomy;
    return taxonomy
      .map((group) => {
        const groupMatches =
          group.label.toLowerCase().includes(q) || group.description.toLowerCase().includes(q);
        const matchingSubs = group.subcategories.filter(
          (sub) =>
            groupMatches ||
            sub.label.toLowerCase().includes(q) ||
            sub.shelfCat.toLowerCase().includes(q) ||
            sub.samples.some((s) => s.toLowerCase().includes(q))
        );
        if (matchingSubs.length === 0) return null;
        return { ...group, subcategories: matchingSubs };
      })
      .filter((g): g is EnrichedGroup => g !== null);
  }, [taxonomy, sidebarQuery]);

  const postToShelf = useCallback(
    (payload: { view: 'shelf' | 'motion' | 'lab' | 'symbols'; cat?: string; query?: string }) => {
      if (typeof window === 'undefined') return;
      if (shelfReady && iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          { type: 'pb-shelf-nav', ...payload },
          window.location.origin
        );
      } else {
        pendingNavRef.current = payload;
      }
    },
    [shelfReady]
  );

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (typeof window !== 'undefined' && ev.origin !== window.location.origin) return;
      if (ev.data?.type === 'pb-shelf-ready') {
        setShelfReady(true);
        const pending = pendingNavRef.current;
        if (pending && iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            { type: 'pb-shelf-nav', ...pending },
            window.location.origin
          );
          pendingNavRef.current = null;
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Support URL deep links (?tab=sandbox|lab|packs&cat=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const cat = params.get('cat');
    Promise.resolve().then(() => {
      if (tab === 'sandbox') setMode('sandbox');
      else if (tab === 'lab') {
        setMode('pagelab');
        postToShelf({ view: 'lab' });
      } else if (tab === 'motion') {
        setMode('motion');
        postToShelf({ view: 'motion' });
      } else if (tab === 'symbols') {
        setMode('symbols');
        postToShelf({ view: 'symbols' });
      } else if (tab === 'packs') {
        setMode('packs');
      } else if (cat) {
        setMode('components');
        setSelectedShelfCat(cat);
        postToShelf({ view: 'shelf', cat });
      }
    });
  }, [postToShelf]);

  const handleModeChange = (nextMode: LabsMode) => {
    setMode(nextMode);
    if (nextMode === 'components') {
      postToShelf({ view: 'shelf', cat: selectedShelfCat });
    } else if (nextMode === 'pagelab') {
      postToShelf({ view: 'lab' });
    } else if (nextMode === 'motion') {
      postToShelf({ view: 'motion' });
    } else if (nextMode === 'symbols') {
      postToShelf({ view: 'symbols' });
    }
  };

  const selectCategory = (shelfCat: string) => {
    setMode('components');
    setSelectedShelfCat(shelfCat);
    setMobileSidebarOpen(false);
    postToShelf({ view: 'shelf', cat: shelfCat, query: '' });
  };

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showIframe =
    mode === 'components' || mode === 'pagelab' || mode === 'motion' || mode === 'symbols';

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      {/* Labs Sub-Navigation Strip */}
      <div className="border-b border-white/[0.08] bg-[#0e0e13]">
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div
            className="no-scrollbar flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto"
            role="tablist"
            aria-label="Component Labs views"
          >
            {mode === 'components' && (
              <button
                type="button"
                onClick={() => setMobileSidebarOpen((v) => !v)}
                className="mr-1 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2a2a36] bg-[#15151c] px-3 py-1.5 text-sm font-medium text-[#f4f4f5] lg:hidden"
              >
                <Menu className="h-4 w-4" />
                <span>Categories</span>
              </button>
            )}

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'components'}
              onClick={() => handleModeChange('components')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'components'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Components</span>
              <span className="font-mono text-xs opacity-70 tabular-nums">
                {componentsMeta.totalPieces.toLocaleString('en-US')}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'sandbox'}
              onClick={() => handleModeChange('sandbox')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'sandbox'
                  ? 'bg-[#e7b86b] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Hammer className="h-4 w-4" />
              <span>Sandbox Builder</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'pagelab'}
              onClick={() => handleModeChange('pagelab')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'pagelab'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Palette className="h-4 w-4" />
              <span>Page Lab</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'motion'}
              onClick={() => handleModeChange('motion')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'motion'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Activity className="h-4 w-4" />
              <span>Motion ({componentsMeta.motionCount})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'symbols'}
              onClick={() => handleModeChange('symbols')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'symbols'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Code2 className="h-4 w-4" />
              <span>Symbols ({componentsMeta.symbolCount})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'packs'}
              onClick={() => handleModeChange('packs')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === 'packs'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Packs ({componentsRegistry.packCount})</span>
            </button>
          </div>

          <div className="hidden shrink-0 items-center gap-3 text-xs md:flex">
            <Link
              href="/agent-kit/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2a36] bg-[#14141b] px-3 py-1.5 font-medium text-[#e4e4e7] transition-colors hover:border-[#e7b86b]/60 hover:text-white"
            >
              <span>Agent Kit & MCP</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#e7b86b]" />
            </Link>
            <a
              href="/effects-shelf/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-[#24242e] bg-[#121217] px-3 py-1.5 text-[#a1a1aa] hover:text-white sm:inline-flex"
            >
              <span>Standalone window</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Workspace */}
      <div className="flex flex-1 flex-col">
        {/* Mode: Sandbox Builder */}
        {mode === 'sandbox' && <LabsSandboxBuilder />}

        {/* Mode: Standalone Packs & Missing Component Audit */}
        {mode === 'packs' && (
          <div className="mx-auto w-full max-w-[1400px] space-y-12 px-5 py-8 sm:px-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                {componentsRegistry.packCount} Standalone Component Packs ({componentsRegistry.packModuleCount} modules)
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                Self-contained multi-stack component collections exporting directly to HTML + CSS + Vanilla JS, Tailwind, and React JSX.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {componentsRegistry.packs.map((pack) => (
                  <a
                    key={pack.id}
                    href={pack.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col justify-between rounded-xl border border-[#23232c] bg-[#111115] p-5 transition-colors hover:border-[#e7b86b]/60 hover:bg-[#15151b]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#e7b86b]">{pack.kindLabel}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
                      </div>
                      <h2 className="mt-2.5 text-base font-semibold text-[#f4f4f5]">{pack.name}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">{pack.detail}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Verified Missing Component Audit vs Templates & React Bits Pro */}
            <div className="border-t border-[#1f1f27] pt-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                    Components detected in templates, queued for Labs expansion
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm text-[#a1a1aa]">
                    Scan across {catalogStats.templateCount} deployed templates compared against React Bits Pro categories shows six recurring interface groups built directly inside templates that are not yet standalone Shelf families.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode('sandbox')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#e7b86b] px-4 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f0c77e]"
                >
                  <Hammer className="h-4 w-4" />
                  <span>Try Waveform & CLI blocks in Sandbox</span>
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MISSING_COMPONENT_AUDIT.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#23232c] bg-[#101014] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#e7b86b]">{item.targetGroup}</span>
                      <span className="rounded bg-[#1a1a22] px-2 py-0.5 font-mono text-[#d4d4d8] tabular-nums">
                        {item.templateOccurrences} template matches
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-[#f4f4f5]">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                      {item.evidenceSummary}
                    </p>
                    <ul className="mt-3 space-y-1 border-t border-[#1d1d25] pt-3 text-xs text-[#d4d4d8]">
                      {item.recommendedModules.map((mod) => (
                        <li key={mod} className="font-mono">
                          + {mod}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Shared Persistent Workbench View (Components + Page Lab + Motion + Symbols: zero reloads) */}
        <div className={showIframe ? 'flex flex-1 min-h-0' : 'hidden'}>
          {/* React Bits Pro-Style Collapsible Left Sidebar (only shown in Components mode) */}
          {mode === 'components' && (
            <>
              {mobileSidebarOpen && (
                <div
                  className="fixed inset-0 z-40 bg-black/70 lg:hidden"
                  onClick={() => setMobileSidebarOpen(false)}
                />
              )}
              <aside
                aria-label="Component category tree"
                className={`${
                  mobileSidebarOpen
                    ? 'fixed inset-y-0 left-0 z-50 flex w-[285px] bg-[#0b0b0f] shadow-2xl'
                    : 'hidden lg:flex lg:w-[278px]'
                } shrink-0 flex-col border-r border-[#1f1f27] bg-[#0b0b0f]`}
              >
                <div className="flex items-center justify-between border-b border-[#1b1b22] p-3.5">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={sidebarQuery}
                      onChange={(e) => setSidebarQuery(e.target.value)}
                      placeholder="Filter categories..."
                      aria-label="Filter component categories"
                      className="w-full rounded-lg border border-[#24242f] bg-[#121218] py-2 pl-9 pr-8 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-[#e7b86b]"
                    />
                    {sidebarQuery && (
                      <button
                        type="button"
                        onClick={() => setSidebarQuery('')}
                        aria-label="Clear filter"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#71717a] hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {mobileSidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setMobileSidebarOpen(false)}
                      aria-label="Close categories"
                      className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#24242f] text-[#d4d4d8] lg:hidden"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => selectCategory('All')}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      selectedShelfCat === 'All'
                        ? 'bg-[#f4f4f5] text-[#09090b]'
                        : 'text-[#e4e4e7] hover:bg-[#15151d]'
                    }`}
                  >
                    <span>All components</span>
                    <span className="font-mono text-xs opacity-75 tabular-nums">
                      {componentsMeta.totalPieces.toLocaleString('en-US')}
                    </span>
                  </button>

                  <div className="mt-4 space-y-2.5">
                    {filteredGroups.map((group) => {
                      const isExpanded = Boolean(sidebarQuery.trim()) || expandedGroups[group.id];
                      return (
                        <div key={group.id}>
                          <button
                            type="button"
                            onClick={() => toggleGroup(group.id)}
                            aria-expanded={isExpanded}
                            className="flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-semibold text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
                          >
                            <span className="flex items-center gap-1.5">
                              {isExpanded ? (
                                <ChevronDown className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5" />
                              )}
                              <span>{group.label}</span>
                            </span>
                            <span className="font-mono text-xs text-[#71717a] tabular-nums">
                              {group.totalCount.toLocaleString('en-US')}
                            </span>
                          </button>

                          {isExpanded && (
                            <div className="mt-1 space-y-0.5 pl-2">
                              {group.subcategories.map((sub) => {
                                const active = selectedShelfCat === sub.shelfCat;
                                return (
                                  <button
                                    key={sub.shelfCat}
                                    type="button"
                                    onClick={() => selectCategory(sub.shelfCat)}
                                    title={sub.samples.join(' · ')}
                                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                                      active
                                        ? 'border border-[#e7b86b]/45 bg-[#1b1b24] font-medium text-[#f4f4f5]'
                                        : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141b] hover:text-white'
                                    }`}
                                  >
                                    <span className="truncate">{sub.label}</span>
                                    <span className="ml-2 shrink-0 font-mono text-xs text-[#71717a] tabular-nums">
                                      {sub.count}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </>
          )}

          {/* Persistent Zero-Reload Workbench Iframe */}
          <div className="relative min-h-[calc(100vh-120px)] flex-1 bg-[#09090b]">
            {!shelfReady && (
              <div
                className="pb-shimmer pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-[#09090b] p-6"
                aria-hidden="true"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#1d1d24] bg-[#101015] p-4"
                    >
                      <div className="h-36 rounded-lg bg-[#16161d]" />
                      <div className="mt-4 h-4 w-2/3 rounded bg-[#1d1d26]" />
                      <div className="mt-2 h-3 w-1/2 rounded bg-[#15151c]" />
                    </div>
                  ))}
                </div>
                <div className="text-xs font-mono text-[#a1a1aa]">
                  Loading Component Labs workbench...
                </div>
              </div>
            )}
            <iframe
              ref={iframeRef}
              src="/effects-shelf/index.html?embed=labs"
              title="Portfolio Builder Component Labs Workbench"
              onLoad={() => setShelfReady(true)}
              className={`h-full min-h-[calc(100vh-120px)] w-full border-0 transition-opacity duration-300 ${
                shelfReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
