'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Code2,
  Layers,
  Palette,
  Search,
  Shapes,
  Sparkles,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import componentsMeta from '@/data/components-meta.json';

type WorkbenchView = 'shelf' | 'motion' | 'lab' | 'symbols';

const COMPONENT_PACKS = [
  {
    name: 'Core UI & Effects',
    kind: 'Multi-stack · 30 modules',
    href: '/component-packs/core-ui-and-effects-pack/index.html',
    detail: '20 core interface primitives and 10 special effects with HTML+CSS+JS, Tailwind, and React JSX exports.',
  },
  {
    name: 'Editorial & Canvas',
    kind: 'Multi-stack · 30 modules',
    href: '/component-packs/editorial-webgl-and-layout-pack/index.html',
    detail: 'Editorial grids, Canvas 2D shaders, and layout systems ready to copy across HTML, Tailwind, or React.',
  },
  {
    name: 'Kinetic & Tactile UI',
    kind: 'Multi-stack · 30 modules',
    href: '/component-packs/kinetic-tactile-ui-pack/index.html',
    detail: 'Tactile controls, pointer-driven surfaces, and spring motion components in three export targets.',
  },
  {
    name: 'Ghost Type & Blueprint',
    kind: 'Multi-stack · 24 modules',
    href: '/component-packs/ghost-type-and-blueprint-pack/index.html',
    detail: 'Technical ghost typography, wireframe overlays, and schematic blueprint grids across HTML, Tailwind, and React.',
  },
  {
    name: 'Winter & Festival Celebration',
    kind: 'Multi-stack · 30 modules',
    href: '/component-packs/winter-festival-celebration-pack/index.html',
    detail: 'Seasonal WebGL snowfall, interactive countdown modules, and celebratory UI banners in three stacks.',
  },
  {
    name: 'Festival & Kinetic Showtime',
    kind: 'Multi-stack · 24 modules',
    href: '/component-packs/festival-showtime-pack/index.html',
    detail: 'Marquee stage timers, cultural lineup grids, and kinetic event cards with multi-stack code copy.',
  },
  {
    name: 'Portfolio Motion Effects',
    kind: 'ES modules · 10 modules',
    href: '/component-packs/portfolio-motion-effects/index.html',
    detail: 'Glass Shatter, Silk Page, Flashlight Mode, Pour Scroll, Pond Ripple, Photo Trail, Book Flip, and Liquid Glass.',
  },
  {
    name: 'Kinetic Grid & Orbit',
    kind: 'ES modules · 6 modules',
    href: '/component-packs/kinetic-grid-and-orbit-pack/index.html',
    detail: 'Sliding Puzzle Grid, Gaussian Wave Matrix, SVG Orbit Dial, Random Cell Mask, Blueprint Glow, and Magnetic Repulsion.',
  },
];

const CRAFT_PACKS = [
  {
    name: 'Gesture and spring physics',
    detail: 'Swipe-to-dismiss cards, drag-detent sheets, pull-to-refresh springs, FLIP morphs, and reorderable lists.',
  },
  {
    name: 'Keyboard and command UI',
    detail: 'Command palettes with subsequence filtering, roving-tabindex menus, focus-ring testers, and shortcut keycaps.',
  },
  {
    name: 'Interaction craft',
    detail: 'Spring-interpolated scrubbers, spatially consistent toast stacks, midpoint unlock sliders, and feedback morphs.',
  },
  {
    name: 'View transitions and masks',
    detail: 'Exclusion clip-path tabs with dual ink layers and shared-element View Transition release cards.',
  },
  {
    name: 'Editorial collage',
    detail: 'Seeded torn-paper polygon dividers, masking-taped note cards, postage-stamp quotes, and multi-plane depth stages.',
  },
  {
    name: 'Data and SaaS micro-UI',
    detail: 'Hover-scrubbing sparklines, blur skeleton crossfades, click-to-edit table cells, and focusable bar charts.',
  },
];

export default function ComponentsPage() {
  const [view, setView] = useState<WorkbenchView>('shelf');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [catQuery, setCatQuery] = useState('');
  const [frameReady, setFrameReady] = useState(false);
  const [workbenchMounted, setWorkbenchMounted] = useState(false);
  const workbenchRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = workbenchRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const raf = requestAnimationFrame(() => setWorkbenchMounted(true));
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWorkbenchMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: '240px 0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const iframeSrc = useMemo(() => {
    if (view === 'motion') return '/effects-shelf/index.html?embed=1&v=motion#motion';
    if (view === 'lab') return '/effects-shelf/index.html?embed=1&v=lab#lab';
    if (view === 'symbols') return '/effects-shelf/index.html?embed=1&v=symbols#symbols';
    if (selectedCategory) {
      return `/effects-shelf/index.html?embed=1&cat=${encodeURIComponent(selectedCategory)}#shelf`;
    }
    return '/effects-shelf/index.html?embed=1&v=shelf';
  }, [view, selectedCategory]);

  const standaloneUrl = useMemo(() => {
    if (view === 'motion') return '/effects-shelf/index.html#motion';
    if (view === 'lab') return '/effects-shelf/index.html#lab';
    if (view === 'symbols') return '/effects-shelf/index.html#symbols';
    if (selectedCategory) {
      return `/effects-shelf/index.html?cat=${encodeURIComponent(selectedCategory)}#shelf`;
    }
    return '/effects-shelf/index.html';
  }, [view, selectedCategory]);

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    if (!q) return componentsMeta.categories;
    return componentsMeta.categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.samples.some((s) => s.toLowerCase().includes(q))
    );
  }, [catQuery]);

  const openCategoryInWorkbench = (categoryName: string) => {
    setWorkbenchMounted(true);
    setView('shelf');
    setSelectedCategory(categoryName);
    setFrameReady(false);
    const el = workbenchRef.current;
    if (el) {
      if (typeof window !== 'undefined' && window.__pbLenis) {
        window.__pbLenis.scrollTo(el, { offset: -72 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const switchView = (nextView: WorkbenchView) => {
    setWorkbenchMounted(true);
    setView(nextView);
    if (nextView !== 'shelf') setSelectedCategory(null);
    setFrameReady(false);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      {/* Page Intro */}
      <section className="border-b border-[#1f1f24]">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-5xl">
                Copyable CSS and JavaScript components.
              </h1>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#a1a1aa]">
                Explore {componentsMeta.totalPieces.toLocaleString('en-US')} live interface pieces across{' '}
                {componentsMeta.categoryCount} categories, {componentsMeta.motionCount} documented effects in
                the Motion Encyclopedia, {componentsMeta.paletteCount} Page Lab palettes, and{' '}
                {componentsMeta.symbolCount} CC0 vector symbols. Open any piece to tune color, radius,
                and motion before exporting code.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/effects-shelf/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
              >
                <span>Open full workbench</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/effects-shelf/index.html#lab"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
              >
                <span>Launch Page Lab</span>
                <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
              </a>
            </div>
          </div>

          {/* Verified Spec Bar */}
          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#1f1f24] pt-6 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <dt className="text-xs text-[#71717a]">Live pieces</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.totalPieces.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Component families</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.familyCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Categories</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.categoryCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Page Lab palettes</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.paletteCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">CC0 symbols</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.symbolCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Export formats</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {componentsMeta.exportFormats.length}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Embedded Live Interactive Workbench */}
      <section ref={workbenchRef} id="workbench" className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-[#1f1f24] bg-[#0b0b0e]">
          {/* Workbench Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f24] bg-[#111114] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => switchView('shelf')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'shelf'
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:bg-[#19191f] hover:text-[#f4f4f5]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Component Shelf</span>
              </button>
              <button
                type="button"
                onClick={() => switchView('motion')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'motion'
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:bg-[#19191f] hover:text-[#f4f4f5]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Motion ({componentsMeta.motionCount})</span>
              </button>
              <button
                type="button"
                onClick={() => switchView('lab')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'lab'
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:bg-[#19191f] hover:text-[#f4f4f5]'
                }`}
              >
                <Palette className="h-3.5 w-3.5" />
                <span>Page Lab</span>
              </button>
              <button
                type="button"
                onClick={() => switchView('symbols')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  view === 'symbols'
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:bg-[#19191f] hover:text-[#f4f4f5]'
                }`}
              >
                <Shapes className="h-3.5 w-3.5" />
                <span>Symbols ({componentsMeta.symbolCount})</span>
              </button>

              {view === 'shelf' && selectedCategory && (
                <span className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-[#2f2f38] bg-[#18181e] px-2.5 py-1 text-xs text-[#e4e4e7]">
                  <span>{selectedCategory}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(null);
                      setFrameReady(false);
                    }}
                    aria-label="Clear category filter"
                    className="cursor-pointer text-[#a1a1aa] hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <a
                href="https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/effects-shelf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>View source</span>
              </a>
              <a
                href={standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#27272f] bg-[#17171c] px-2.5 py-1.5 font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a]"
              >
                <span>Open full screen</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Live Workbench Viewport */}
          <div className="relative h-[78vh] min-h-[580px] max-h-[860px] w-full bg-[#09090b]">
            {!frameReady && (
              <div
                className="pb-shimmer pointer-events-none absolute inset-0 z-10 flex flex-col bg-[#09090b]"
                aria-hidden="true"
              >
                {/* Structural Workbench Skeleton */}
                <div className="flex flex-1 overflow-hidden">
                  <div className="hidden w-56 shrink-0 flex-col gap-3 border-r border-[#1f1f24] bg-[#0c0c10] p-4 md:flex">
                    <div className="h-3 w-24 rounded bg-[#1d1d24]" />
                    <div className="mt-2 h-7 w-full rounded-md bg-[#16161c]" />
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div key={idx} className="h-3.5 w-3/4 rounded bg-[#14141a]" />
                    ))}
                  </div>
                  <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4 border-b border-[#18181f] pb-4">
                      <div className="h-8 w-56 rounded-lg bg-[#14141a]" />
                      <div className="flex gap-2">
                        <div className="h-8 w-20 rounded-md bg-[#14141a]" />
                        <div className="h-8 w-24 rounded-md bg-[#1a1a22]" />
                      </div>
                    </div>
                    <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col justify-between rounded-xl border border-[#1a1a21] bg-[#101015] p-4"
                        >
                          <div className="h-24 rounded-lg bg-[#16161d]" />
                          <div className="mt-3 space-y-2">
                            <div className="h-3 w-2/3 rounded bg-[#1c1c24]" />
                            <div className="h-2.5 w-1/2 rounded bg-[#15151b]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#18181f] bg-[#0b0b0f] px-4 py-2 text-xs">
                  <span className="text-[#a1a1aa]">Loading component workbench...</span>
                  <span className="font-mono text-[#71717a]">{standaloneUrl}</span>
                </div>
              </div>
            )}
            {workbenchMounted && (
              <iframe
                key={iframeSrc}
                src={iframeSrc}
                title="Portfolio Builder UI Component Workbench"
                onLoad={() => setFrameReady(true)}
                className={`h-full w-full border-0 transition-opacity duration-300 ${
                  frameReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>
        </div>
      </section>

      {/* Standalone Component Packs (8 packs / 184 modules) & Tools Bridge */}
      <section className="mx-auto max-w-[1400px] px-5 pt-6 pb-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1f1f24] pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
              {componentsMeta.packCount} standalone component packs ({componentsMeta.packModuleCount} modules)
            </h2>
            <p className="mt-1.5 text-sm text-[#a1a1aa]">
              Six multi-stack packs with HTML+CSS+JS, Tailwind, and React exports alongside two ES-module effect packs.
            </p>
          </div>
          <Link
            href="/tools/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#27272f] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
          >
            <span>Open Shape Forge SVG & dev tools</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#a1a1aa]" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPONENT_PACKS.map((pack) => (
            <a
              key={pack.href}
              href={pack.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-[#1f1f24] bg-[#111114] p-5 transition-colors hover:border-[#34343e] hover:bg-[#141418]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#e7b86b]">{pack.kind}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">{pack.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">{pack.detail}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 26 Categories Directory */}
      <section className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1f1f24] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
              All {componentsMeta.categoryCount} component categories
            </h2>
            <p className="mt-1.5 text-sm text-[#a1a1aa]">
              Select any category to load its pieces directly in the live workbench above.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
              placeholder="Filter categories or pieces..."
              className="w-full rounded-lg border border-[#1f1f24] bg-[#111114] py-2 pl-9 pr-3 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none transition-colors focus:border-[#52525b]"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((cat) => {
            const isSelected = view === 'shelf' && selectedCategory === cat.name;
            return (
              <div
                key={cat.name}
                onClick={() => openCategoryInWorkbench(cat.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCategoryInWorkbench(cat.name);
                  }
                }}
                className={`group cursor-pointer rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-[#e7b86b]/60 bg-[#15151a]'
                    : 'border-[#1f1f24] bg-[#111114] hover:border-[#34343e] hover:bg-[#141418]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-medium text-[#f4f4f5]">{cat.name}</h3>
                    <p className="mt-1 font-mono text-xs text-[#71717a] tabular-nums">
                      {cat.count} pieces · {cat.families} families · {cat.cssCount} CSS / {cat.jsCount} JS
                    </p>
                  </div>
                  <a
                    href={`/effects-shelf/index.html?cat=${encodeURIComponent(cat.name)}#shelf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${cat.name} in full screen`}
                    title={`Open ${cat.name} full screen`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#24242c] text-[#71717a] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {cat.samples.length > 0 && (
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#a1a1aa]">
                    {cat.samples.join(' · ')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Craft Packs & Exporters */}
      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-t border-[#1f1f24] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
              Export to six formats
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
              Every piece runs live in its own playground with live sliders for color, radius, motion,
              and glow. Copy clean code with zero runtime framework lock-in.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {componentsMeta.exportFormats.map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-md border border-[#24242c] bg-[#111114] px-2.5 py-1 font-mono text-xs text-[#d4d4d8]"
                >
                  {fmt}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f4f5] underline decoration-[#3f3f48] underline-offset-4 transition-colors hover:decoration-[#f4f4f5]"
              >
                <span>Browse all portfolio templates</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {CRAFT_PACKS.map((pack) => (
              <div
                key={pack.name}
                className="rounded-xl border border-[#1f1f24] bg-[#111114] p-5"
              >
                <h3 className="text-sm font-medium text-[#f4f4f5]">{pack.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">{pack.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1f1f24] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#71717a] sm:flex-row sm:px-6">
          <p>
            Portfolio Builder includes {componentsMeta.totalPieces.toLocaleString('en-US')} UI components
            and live portfolio templates under MIT license.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#f4f4f5]">
              Templates
            </Link>
            <Link href="/tools/" className="hover:text-[#f4f4f5]">
              Tools
            </Link>
            <Link href="/info/" className="hover:text-[#f4f4f5]">
              Overview
            </Link>
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f5]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
