'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Accessibility,
  ArrowUpRight,
  Code2,
  Grid,
  Shapes,
  Sparkles,
  Timer,
  Type,
  Volume2,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';

interface StudioTool {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  url: string;
  sourceUrl: string;
  specs: string[];
  kind: 'svg' | 'dev-tool';
}

const STUDIO_TOOLS: StudioTool[] = [
  {
    id: 'svg-studio',
    name: 'Shape Forge SVG',
    subtitle: '32 parametric SVG pattern engines across 8 families',
    description:
      'Tune grid, radial, flow, noise, isometric, distortion, organic, and physics pattern generators with seeded randomness and export clean SVG markup.',
    url: '/svg-studio/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/svg-studio',
    specs: ['32 engines', '8 families', 'Figma SVG copy'],
    kind: 'svg',
  },
  {
    id: 'shader-mesh-studio',
    name: 'Refract Shaders',
    subtitle: '9 real-time GLSL fragment shaders with CSS/HTML export',
    description:
      'Explore nine hardware-accelerated mesh gradient and chromatic refraction shaders with six curated palettes and copyable WebGL or `.glsl` code.',
    url: '/dev-tools/shader-mesh-studio/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/shader-mesh-studio',
    specs: ['9 shaders', '6 palettes', 'WebGL & GLSL'],
    kind: 'dev-tool',
  },
  {
    id: 'fluid-type-lab',
    name: 'Fluid Type Lab',
    subtitle: 'Clamp type scale, variable axes, and WCAG contrast',
    description:
      'Generate responsive `clamp()` modular type scales, inspect variable font axes, verify WCAG contrast ratios, and export CSS or Tailwind v4 `@theme` tokens.',
    url: '/dev-tools/fluid-type-lab/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/fluid-type-lab',
    specs: ['Fluid clamp()', 'WCAG checker', 'Tailwind v4'],
    kind: 'dev-tool',
  },
  {
    id: 'spring-easing-editor',
    name: 'Spring & Easing',
    subtitle: 'Closed-form spring solver and cubic-bezier editor',
    description:
      'Shape natural spring physics and cubic curves across four live interactive targets, then export CSS `linear()`, WAAPI, Motion, or SVG keyframe code.',
    url: '/dev-tools/spring-easing-editor/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/spring-easing-editor',
    specs: ['Closed-form spring', '4 live targets', 'CSS linear()'],
    kind: 'dev-tool',
  },
  {
    id: 'bento-grid-builder',
    name: 'Bento Blueprint',
    subtitle: 'CSS Grid, Subgrid, and container query layout composer',
    description:
      'Configure asymmetric bento layouts with responsive `@container` breakpoints across six templates and copy clean HTML, CSS, or Tailwind markup.',
    url: '/dev-tools/bento-grid-builder/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/bento-grid-builder',
    specs: ['6 presets', 'Subgrid & @container', 'HTML & Tailwind'],
    kind: 'dev-tool',
  },
  {
    id: 'webaudio-foley-kit',
    name: 'Foley WebAudio',
    subtitle: '12 procedural Web Audio UI sound recipes with zero assets',
    description:
      'Audition tactile clicks, snaps, chimes, and unlock cues synthesized in real time via Web Audio API nodes and export a standalone `ui-foley.js` helper.',
    url: '/dev-tools/webaudio-foley-kit/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/webaudio-foley-kit',
    specs: ['12 synth recipes', 'Zero audio files', 'ui-foley.js'],
    kind: 'dev-tool',
  },
  {
    id: 'accessible-patterns-kit',
    name: 'Tabstop ARIA Kit',
    subtitle: '6 headless keyboard and ARIA UI patterns with live DOM audit',
    description:
      'Test focus-trapped modals, roving-tabindex menus, comboboxes, toast stacks, chord registries, and command palettes with real-time DOM accessibility checks.',
    url: '/dev-tools/accessible-patterns-kit/index.html',
    sourceUrl: 'https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/showcase/public/dev-tools/accessible-patterns-kit',
    specs: ['6 ARIA patterns', 'Keyboard nav', 'Live DOM audit'],
    kind: 'dev-tool',
  },
];

function ToolIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'svg-studio':
      return <Shapes className={className} />;
    case 'shader-mesh-studio':
      return <Sparkles className={className} />;
    case 'fluid-type-lab':
      return <Type className={className} />;
    case 'spring-easing-editor':
      return <Timer className={className} />;
    case 'bento-grid-builder':
      return <Grid className={className} />;
    case 'webaudio-foley-kit':
      return <Volume2 className={className} />;
    default:
      return <Accessibility className={className} />;
  }
}

export default function ToolsPage() {
  const [activeId, setActiveId] = useState<string>('svg-studio');
  const [frameReady, setFrameReady] = useState(false);
  const [workbenchMounted, setWorkbenchMounted] = useState(false);
  const workbenchRef = useRef<HTMLElement | null>(null);

  const activeTool = useMemo(
    () => STUDIO_TOOLS.find((t) => t.id === activeId) || STUDIO_TOOLS[0],
    [activeId]
  );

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

  const selectTool = (id: string, scrollIntoView = false) => {
    setWorkbenchMounted(true);
    setActiveId(id);
    setFrameReady(false);
    if (scrollIntoView && workbenchRef.current) {
      if (typeof window !== 'undefined' && window.__pbLenis) {
        window.__pbLenis.scrollTo(workbenchRef.current, { offset: -72 });
      } else {
        workbenchRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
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
                Interactive SVG studio and developer tools.
              </h1>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#a1a1aa]">
                Run 7 self-contained frontend generators directly in your browser: 32 parametric SVG
                pattern engines, 9 GLSL fragment shaders, fluid typography, spring curves, bento
                grids, procedural Web Audio UI foley, and ARIA keyboard patterns.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/svg-studio/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
              >
                <span>Open Shape Forge SVG</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/dev-tools/shader-mesh-studio/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
              >
                <span>Open Refract Shaders</span>
                <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
              </a>
            </div>
          </div>

          {/* Spec Strip */}
          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#1f1f24] pt-6 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <dt className="text-xs text-[#71717a]">Browser tools</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {STUDIO_TOOLS.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">SVG pattern engines</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                32
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">GLSL shaders</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                9
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Web Audio recipes</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                12
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">ARIA patterns</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                6
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Embedded Tool Workbench */}
      <section ref={workbenchRef} id="workbench" className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-[#1f1f24] bg-[#0b0b0e]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f24] bg-[#111114] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {STUDIO_TOOLS.map((tool) => {
                const active = tool.id === activeId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => selectTool(tool.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#f4f4f5] text-[#09090b]'
                        : 'text-[#a1a1aa] hover:bg-[#19191f] hover:text-[#f4f4f5]'
                    }`}
                  >
                    <ToolIcon id={tool.id} className="h-3.5 w-3.5" />
                    <span>{tool.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <a
                href={activeTool.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>View source</span>
              </a>
              <a
                href={activeTool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#27272f] bg-[#17171c] px-2.5 py-1.5 font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a]"
              >
                <span>Open full screen</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="relative h-[78vh] min-h-[580px] max-h-[860px] w-full bg-[#09090b]">
            {!frameReady && (
              <div
                className="pb-shimmer pointer-events-none absolute inset-0 z-10 flex flex-col bg-[#09090b]"
                aria-hidden="true"
              >
                <div className="flex flex-1 flex-col gap-5 p-6">
                  <div className="flex items-center justify-between border-b border-[#18181f] pb-4">
                    <div className="h-6 w-48 rounded bg-[#16161c]" />
                    <div className="flex gap-2">
                      <div className="h-7 w-20 rounded bg-[#14141a]" />
                      <div className="h-7 w-24 rounded bg-[#1a1a22]" />
                    </div>
                  </div>
                  <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="rounded-xl border border-[#1a1a21] bg-[#101015] lg:col-span-4" />
                    <div className="rounded-xl border border-[#1a1a21] bg-[#101015] lg:col-span-8" />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#18181f] bg-[#0b0b0f] px-4 py-2 text-xs">
                  <span className="text-[#a1a1aa]">Loading {activeTool.name}...</span>
                  <span className="font-mono text-[#71717a]">{activeTool.url}</span>
                </div>
              </div>
            )}
            {workbenchMounted && (
              <iframe
                key={activeTool.url}
                src={activeTool.url}
                title={activeTool.name}
                onLoad={() => setFrameReady(true)}
                className={`h-full w-full border-0 transition-opacity duration-300 ${
                  frameReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>
        </div>
      </section>

      {/* Tool Directory Cards */}
      <section className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6">
        <div className="border-b border-[#1f1f24] pb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            All 7 self-contained tools
          </h2>
          <p className="mt-1.5 text-sm text-[#a1a1aa]">
            Every tool runs offline with embedded WOFF2 fonts and zero runtime framework dependencies.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_TOOLS.map((tool) => {
            const active = tool.id === activeId;
            return (
              <div
                key={tool.id}
                onClick={() => selectTool(tool.id, true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectTool(tool.id, true);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border p-5 transition-colors ${
                  active
                    ? 'border-[#e7b86b]/60 bg-[#15151a]'
                    : 'border-[#1f1f24] bg-[#111114] hover:border-[#34343e] hover:bg-[#141418]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#24242c] bg-[#16161b] text-[#e4e4e7]">
                        <ToolIcon id={tool.id} className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-base font-medium text-[#f4f4f5]">{tool.name}</h3>
                        <p className="text-xs text-[#71717a]">{tool.subtitle}</p>
                      </div>
                    </div>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${tool.name} full screen`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#24242c] text-[#71717a] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#a1a1aa]">{tool.description}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tool.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded border border-[#24242c] bg-[#16161b] px-2 py-0.5 font-mono text-[10.5px] text-[#d4d4d8]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1f1f24] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#71717a] sm:flex-row sm:px-6">
          <p>Portfolio Builder tools run cleanly in the browser under MIT license.</p>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#f4f4f5]">
              Templates
            </Link>
            <Link href="/components/" className="hover:text-[#f4f4f5]">
              Components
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
