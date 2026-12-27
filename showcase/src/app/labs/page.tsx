'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  Hammer,
  Layers,
  Menu,
  Package,
  Search,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import NewReleaseBadge from '@/components/NewReleaseBadge';
import LabsSandboxBuilder, {
  type IncomingStudioComponent,
} from '@/components/LabsSandboxBuilder';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import { computeNewBadgeSelection } from '@/lib/newBadgePolicy';
import {
  getEnrichedTaxonomy,
  MISSING_COMPONENT_AUDIT,
  type EnrichedGroup,
} from '@/lib/componentTaxonomy';
import { isValidTemplateId, sanitizeQueryParam } from '@/lib/studioSanitize';
import type { StudioPageDocument } from '@/lib/codeCompilers';

type PrimaryWorkspace = 'components' | 'studio';
type ShelfViewMode = 'shelf' | 'motion' | 'symbols' | 'packs';

export default function LabsPage() {
  const [workspace, setWorkspace] = useState<PrimaryWorkspace>('components');
  const [shelfSubView, setShelfSubView] = useState<ShelfViewMode>('shelf');
  const [selectedShelfCat, setSelectedShelfCat] = useState<string>('All');
  const [sidebarQuery, setSidebarQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    text: true,
    backgrounds: true,
    galleries: false,
    interface: true,
    sections: false,
    '3d-cursors': false,
    collections: true,
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [initialImportTemplateId, setInitialImportTemplateId] = useState<string | null>(null);
  const [incomingComponent, setIncomingComponent] = useState<IncomingStudioComponent | null>(null);
  const [handoffDoc, setHandoffDoc] = useState<StudioPageDocument | null>(null);
  const [handoffNonce, setHandoffNonce] = useState<number>(0);

  const [shelfReady, setShelfReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const pendingNavRef = useRef<{
    view: 'shelf' | 'motion' | 'lab' | 'symbols';
    cat?: string;
    query?: string;
  } | null>(null);

  const taxonomy = useMemo<EnrichedGroup[]>(
    () => getEnrichedTaxonomy(componentsMeta.categories),
    []
  );

  const { badgedIds: newPackBadgeIds } = useMemo(
    () => computeNewBadgeSelection(componentsRegistry.packs, { entityType: 'pack' }),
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
      if (!iframeRef.current?.contentWindow || ev.source !== iframeRef.current.contentWindow) {
        return;
      }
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
        return;
      }
      if (ev.data?.type === 'pb-add-to-studio' && ev.data?.component) {
        const c = ev.data.component;
        setIncomingComponent({
          id: String(c.id || 'comp').slice(0, 120),
          name: String(c.name || 'UI Component').slice(0, 120),
          category: String(c.category || 'Component').slice(0, 80),
          html: String(c.html || ''),
          css: String(c.css || ''),
          js: String(c.js || ''),
          jsMode: c.jsMode === 'global' ? 'global' : 'scoped-root',
          nonce: Date.now(),
        });
        try {
          iframeRef.current?.contentWindow?.postMessage(
            { type: 'pb-studio-ack', id: String(c.id || 'comp') },
            window.location.origin
          );
        } catch {
          // Ignore cross-frame timing errors
        }
        setWorkspace('studio');
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Parse deep links (?mode=studio|builder, ?handoff=1, ?import=<id>, ?tab=..., ?cat=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const modeParam = sanitizeQueryParam(params.get('mode'), 32);
    const tabParam = sanitizeQueryParam(params.get('tab'), 32);
    const catParam = sanitizeQueryParam(params.get('cat'), 80);
    const importRaw = sanitizeQueryParam(params.get('import'), 120);
    const importId = isValidTemplateId(importRaw) ? importRaw : '';
    const handoffParam = sanitizeQueryParam(params.get('handoff'), 16);

    let pendingLocal: IncomingStudioComponent | null = null;
    try {
      const raw = localStorage.getItem('pb:pending-studio-component');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.html === 'string' && parsed.html.trim()) {
          pendingLocal = {
            id: String(parsed.id || 'comp').slice(0, 120),
            name: String(parsed.name || 'UI Component').slice(0, 120),
            category: String(parsed.category || 'Component').slice(0, 80),
            html: String(parsed.html || ''),
            css: String(parsed.css || ''),
            js: String(parsed.js || ''),
            jsMode: parsed.jsMode === 'global' ? 'global' : 'scoped-root',
            nonce: Date.now(),
          };
          localStorage.removeItem('pb:pending-studio-component');
        }
      }
    } catch {
      // Ignore storage access errors
    }

    let pendingHandoff: StudioPageDocument | null = null;
    if (handoffParam === '1') {
      try {
        const rawDoc = sessionStorage.getItem('pb:studio-handoff-doc');
        sessionStorage.removeItem('pb:studio-handoff-doc');
        if (rawDoc) {
          const parsedDoc = JSON.parse(rawDoc);
          if (
            parsedDoc &&
            typeof parsedDoc === 'object' &&
            Array.isArray(parsedDoc.blocks) &&
            parsedDoc.blocks.length > 0 &&
            parsedDoc.blocks.every(
              (b: unknown) =>
                Boolean(b) &&
                typeof b === 'object' &&
                typeof (b as { uid?: unknown }).uid === 'string' &&
                typeof (b as { html?: unknown }).html === 'string'
            ) &&
            parsedDoc.palette &&
            typeof parsedDoc.palette === 'object'
          ) {
            pendingHandoff = parsedDoc as StudioPageDocument;
          }
        }
      } catch {
        // Ignore malformed handoff payload
      }
    }

    Promise.resolve().then(() => {
      if (pendingHandoff) {
        setHandoffDoc(pendingHandoff);
        setHandoffNonce(Date.now());
        setWorkspace('studio');
      }
      if (pendingLocal) {
        setIncomingComponent(pendingLocal);
        setWorkspace('studio');
      }
      if (importId) {
        setInitialImportTemplateId(importId);
        setWorkspace('studio');
      } else if (
        modeParam === 'studio' ||
        modeParam === 'builder' ||
        tabParam === 'sandbox' ||
        tabParam === 'lab'
      ) {
        setWorkspace('studio');
      } else if (tabParam === 'packs') {
        setWorkspace('components');
        setShelfSubView('packs');
      } else if (tabParam === 'motion') {
        setWorkspace('components');
        setShelfSubView('motion');
        postToShelf({ view: 'motion' });
      } else if (tabParam === 'symbols') {
        setWorkspace('components');
        setShelfSubView('symbols');
        postToShelf({ view: 'symbols' });
      } else if (catParam) {
        setWorkspace('components');
        setShelfSubView('shelf');
        setSelectedShelfCat(catParam);
        postToShelf({ view: 'shelf', cat: catParam });
      }
    });
  }, [postToShelf]);

  const selectCategory = (shelfCat: string) => {
    setWorkspace('components');
    setShelfSubView('shelf');
    setSelectedShelfCat(shelfCat);
    setMobileSidebarOpen(false);
    postToShelf({ view: 'shelf', cat: shelfCat, query: '' });
  };

  const selectSpecialView = (subView: ShelfViewMode) => {
    setWorkspace('components');
    setShelfSubView(subView);
    setMobileSidebarOpen(false);
    if (subView === 'motion') postToShelf({ view: 'motion' });
    else if (subView === 'symbols') postToShelf({ view: 'symbols' });
    else if (subView === 'shelf') postToShelf({ view: 'shelf', cat: selectedShelfCat });
  };

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showIframe = workspace === 'components' && shelfSubView !== 'packs';

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      {/* Two Clean Primary Workspaces Sub-Bar */}
      <div className="border-b border-white/[0.08] bg-[#0e0e13]">
        <div className="mx-auto flex max-w-[1460px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <div
            className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5 sm:gap-2"
            role="tablist"
            aria-label="Labs Workspaces"
          >
            {workspace === 'components' && (
              <button
                type="button"
                onClick={() => setMobileSidebarOpen((v) => !v)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2a2a36] bg-[#15151c] px-2.5 py-1.5 text-xs font-medium text-[#f4f4f5] lg:hidden"
              >
                <Menu className="h-3.5 w-3.5" />
                <span>Categories</span>
              </button>
            )}

            <button
              type="button"
              role="tab"
              aria-selected={workspace === 'components'}
              onClick={() => setWorkspace('components')}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:gap-2 sm:px-3.5 sm:text-sm ${
                workspace === 'components'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#d4d4d8] hover:bg-[#17171f] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Browse Components</span>
              <span className="hidden font-mono text-xs opacity-70 tabular-nums sm:inline">
                {componentsMeta.totalPieces.toLocaleString('en-US')}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={workspace === 'studio'}
              onClick={() => {
                setWorkspace('studio');
                setShelfReady(false);
              }}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:gap-2 sm:px-3.5 sm:text-sm ${
                workspace === 'studio'
                  ? 'bg-[#e7b86b] text-[#09090b]'
                  : 'border border-white/[0.1] bg-[#15151c] text-[#f4f4f5] hover:border-[#e7b86b]/60'
              }`}
            >
              <Hammer className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Visual Page Studio</span>
            </button>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 text-xs md:flex">
            <Link
              href="/guide/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2a36] bg-[#14141b] px-3 py-1.5 font-medium text-[#e4e4e7] transition-colors hover:border-[#e7b86b]/60 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>How Studio works</span>
            </Link>
            {workspace === 'components' && (
              <a
                href="/effects-shelf/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#24242e] bg-[#121217] px-3 py-1.5 text-[#a1a1aa] hover:text-white"
              >
                <span>Open shelf full screen</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Workspace */}
      <div className="flex flex-1 flex-col">
        {/* Workspace 2: Visual Page Studio (kept mounted so edits survive tab switches) */}
        <div className={workspace === 'studio' ? 'flex flex-1 flex-col' : 'hidden'}>
          <LabsSandboxBuilder
            initialTemplateId={initialImportTemplateId}
            incomingComponent={incomingComponent}
            handoffDoc={handoffDoc}
            handoffNonce={handoffNonce}
          />
        </div>

        {/* Workspace 1: Browse Components & Packs */}
        {workspace === 'components' && (
          <div className="flex flex-1 min-h-0">
            {/* Collapsible Left Category Sidebar */}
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
                    data-composite-input="true"
                    value={sidebarQuery}
                    onChange={(e) => setSidebarQuery(e.target.value)}
                    placeholder="Filter categories..."
                    aria-label="Filter component categories"
                    className="w-full rounded-lg border border-white/[0.1] bg-[#121218] py-2 pl-9 pr-8 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-white/30 focus:outline-none focus-visible:outline-none"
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
                    shelfSubView === 'shelf' && selectedShelfCat === 'All'
                      ? 'bg-[#f4f4f5] text-[#09090b]'
                      : 'text-[#e4e4e7] hover:bg-[#15151d]'
                  }`}
                >
                  <span>All components</span>
                  <span className="font-mono text-xs opacity-75 tabular-nums">
                    {componentsMeta.totalPieces.toLocaleString('en-US')}
                  </span>
                </button>

                {/* Special Collections Folded Cleanly Here */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => toggleGroup('collections')}
                    aria-expanded={expandedGroups.collections}
                    className="flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-semibold text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    <span className="flex items-center gap-1.5">
                      {expandedGroups.collections ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                      <span>Packs, Motion &amp; Symbols</span>
                    </span>
                  </button>

                  {expandedGroups.collections && (
                    <div className="mt-1 space-y-0.5 pl-2">
                      <button
                        type="button"
                        onClick={() => selectSpecialView('packs')}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                          shelfSubView === 'packs'
                            ? 'border border-[#e7b86b]/45 bg-[#1b1b24] font-medium text-[#f4f4f5]'
                            : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141b] hover:text-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Package className="h-3.5 w-3.5 text-[#e7b86b]" />
                          <span>Component Packs</span>
                        </span>
                        <span className="font-mono text-xs text-[#71717a] tabular-nums">
                          {componentsRegistry.packCount}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectSpecialView('motion')}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                          shelfSubView === 'motion'
                            ? 'border border-[#e7b86b]/45 bg-[#1b1b24] font-medium text-[#f4f4f5]'
                            : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141b] hover:text-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Activity className="h-3.5 w-3.5 text-[#e7b86b]" />
                          <span>Motion Index</span>
                        </span>
                        <span className="font-mono text-xs text-[#71717a] tabular-nums">
                          {componentsMeta.motionCount}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectSpecialView('symbols')}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                          shelfSubView === 'symbols'
                            ? 'border border-[#e7b86b]/45 bg-[#1b1b24] font-medium text-[#f4f4f5]'
                            : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141b] hover:text-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Code2 className="h-3.5 w-3.5 text-[#e7b86b]" />
                          <span>SVG Symbols</span>
                        </span>
                        <span className="font-mono text-xs text-[#71717a] tabular-nums">
                          {componentsMeta.symbolCount}
                        </span>
                      </button>
                    </div>
                  )}
                </div>

                {/* 6 Core Macro Groups */}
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
                              const active =
                                shelfSubView === 'shelf' && selectedShelfCat === sub.shelfCat;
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

            {/* Packs Grid View OR Persistent Zero-Reload Shelf Iframe */}
            {shelfSubView === 'packs' ? (
              <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
                <div className="mx-auto max-w-[1160px] space-y-10">
                  <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                      {componentsRegistry.packCount} Standalone Component Packs (
                      {componentsRegistry.packModuleCount} modules)
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
                      Self-contained multi-stack component collections exporting directly to HTML +
                      CSS + Vanilla JS, Tailwind, and React JSX.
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
                              <span className="font-mono text-xs text-[#e7b86b]">
                                {pack.kindLabel}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {newPackBadgeIds.has(pack.id) && <NewReleaseBadge />}
                                <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
                              </div>
                            </div>
                            <h2 className="mt-2.5 text-base font-semibold text-[#f4f4f5]">
                              {pack.name}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                              {pack.detail}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Missing Component Audit */}
                  <div className="border-t border-[#1f1f27] pt-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
                          Patterns detected across {catalogStats.templateCount} templates
                        </h2>
                        <p className="mt-1 max-w-2xl text-sm text-[#a1a1aa]">
                          Extract any of these recurring sections live from templates inside Visual
                          Page Studio today.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                setWorkspace('studio');
                setShelfReady(false);
              }}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#e7b86b] px-4 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f0c77e]"
                      >
                        <Hammer className="h-4 w-4" />
                        <span>Open Visual Page Studio</span>
                      </button>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                          <h3 className="mt-2.5 text-base font-semibold text-[#f4f4f5]">
                            {item.name}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                            {item.evidenceSummary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className={showIframe ? 'relative min-h-[calc(100vh-114px)] flex-1 bg-[#09090b]' : 'hidden'}>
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
                    <div className="font-mono text-xs text-[#a1a1aa]">
                      Loading component shelf...
                    </div>
                  </div>
                )}
                <iframe
                  ref={iframeRef}
                  src="/effects-shelf/index.html?embed=labs"
                  title="Portfolio Builder Component Shelf"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
                  onLoad={() => setShelfReady(true)}
                  className={`h-full min-h-[calc(100vh-114px)] w-full border-0 transition-opacity duration-300 ${
                    shelfReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
