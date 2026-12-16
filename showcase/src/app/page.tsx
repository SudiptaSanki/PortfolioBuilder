/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Cpu,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import SiteHeader from '@/components/SiteHeader';
import HeroSearchBar from '@/components/HeroSearchBar';
import FeaturedShowcaseWall from '@/components/FeaturedShowcaseWall';
import { COMPONENT_GROUPS } from '@/lib/componentTaxonomy';
import {
  fetchFullCatalog,
  getLoadedCatalog,
  getLoadedSearchIndex,
} from '@/lib/catalogLoader';
import {
  createSearchIndex,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';

const TOP_INDUSTRIES = [...(catalogStats.categoriesMeta || [])]
  .sort((a, b) => b.count - a.count)
  .slice(0, 6);

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [catalog, setCatalog] = useState<SearchableTemplate[]>(
    () => (getLoadedCatalog() || featuredTemplates) as SearchableTemplate[]
  );
  const [catalogStatus, setCatalogStatus] = useState<'featured' | 'loading' | 'ready'>(
    () => (getLoadedCatalog() ? 'ready' : 'featured')
  );

  const ensureFullCatalog = useCallback(() => {
    const existing = getLoadedCatalog();
    if (existing) {
      setCatalog(existing as SearchableTemplate[]);
      setCatalogStatus('ready');
      return;
    }
    setCatalogStatus('loading');
    fetchFullCatalog()
      .then((items) => {
        setCatalog(items as SearchableTemplate[]);
        setCatalogStatus('ready');
      })
      .catch(() => {
        setCatalogStatus('featured');
      });
  }, []);

  // Support legacy ?q=... links by forwarding smoothly to /templates/?q=...
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const qParam = new URLSearchParams(window.location.search).get('q');
    if (qParam && qParam.trim()) {
      router.replace(`/templates/?q=${encodeURIComponent(qParam.trim())}`);
    }
  }, [router]);

  const searchIndex = useMemo<SearchIndex<SearchableTemplate>>(() => {
    const loaded = getLoadedCatalog();
    const sharedIdx = getLoadedSearchIndex();
    if (loaded && sharedIdx && catalog === loaded) {
      return sharedIdx as SearchIndex<SearchableTemplate>;
    }
    return createSearchIndex(catalog);
  }, [catalog]);

  const handleSubmitSearch = useCallback(
    (value: string) => {
      const cleaned = value.trim();
      router.push(cleaned ? `/templates/?q=${encodeURIComponent(cleaned)}` : '/templates/');
    },
    [router]
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      {/* Focused Editorial Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
            Portfolio templates, interactive labs, and AI skills.
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
            Browse {catalogStats.templateCount} deployed portfolio templates across{' '}
            {catalogStats.industryCount} industries, assemble pages with{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} live components inside Labs,
            or connect coding agents via our open-source MCP server.
          </p>

          {/* Search forwards cleanly to dedicated /templates/ catalog */}
          <HeroSearchBar
            query={query}
            totalCount={catalogStats.templateCount}
            catalog={catalog}
            searchIndex={searchIndex}
            catalogLoading={catalogStatus === 'loading'}
            onFocusLoad={ensureFullCatalog}
            onQueryChange={setQuery}
            onSubmitToCatalog={handleSubmitSearch}
          />

          {/* Max 2 Concrete Verb + Object Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/templates/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
            >
              <span>Browse {catalogStats.templateCount} templates</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/labs/"
              className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
            >
              <span>Open Component Labs</span>
              <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
            </Link>
          </div>
        </div>

        {/* Verified Platform Spec Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#1f1f24] pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-[#71717a]">Deployed portfolios</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {catalogStats.templateCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">Live UI components</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {componentsMeta.totalPieces.toLocaleString('en-US')}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">Component packs</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {componentsRegistry.packCount} packs ({componentsRegistry.packModuleCount})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">MCP agent tools</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              6 tools
            </dd>
          </div>
        </dl>
      </section>

      {/* Curved 3D Perspective Featured Showcase Wall (Zero Background Reloads) */}
      <FeaturedShowcaseWall
        templates={featuredTemplates as any[]}
        totalCount={catalogStats.templateCount}
      />

      {/* Platform Features Overview (Asymmetric Editorial Architecture) */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl border-b border-[#1f1f24] pb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
            Four tools in one open-source directory
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Templates live on their own fast route, components run inside a sandboxed builder, and AI coding tools read everything directly through MCP.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Feature 1: Dedicated Templates Directory */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1f1f24] bg-[#111114] p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#e7b86b]">
                  <Layers className="h-4 w-4" />
                  <span>Templates Catalog</span>
                </span>
                <span className="font-mono text-xs text-[#71717a]">/templates/</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f4f4f5]">
                Search {catalogStats.templateCount} sites by color, vibe, or profession
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Filter across {catalogStats.industryCount} industries with typo-tolerant semantic search. Preview any portfolio live in Desktop, Tablet, or Mobile mode on demand without unnecessary iframe reloading.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {TOP_INDUSTRIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/templates/?category=${encodeURIComponent(cat.id)}`}
                    className="flex items-center justify-between rounded-lg border border-[#1f1f28] bg-[#0b0b0e] px-3 py-2 text-xs text-[#d4d4d8] transition-colors hover:border-[#3a3a48] hover:text-white"
                  >
                    <span className="truncate">{cat.label}</span>
                    <span className="ml-2 font-mono text-[11px] text-[#71717a] tabular-nums">
                      {cat.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4">
              <Link
                href="/templates/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2 text-xs font-medium text-[#09090b] transition-colors hover:bg-white sm:text-sm"
              >
                <span>Open templates catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Feature 2: Component Labs & Sandbox Builder */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1f1f24] bg-[#111114] p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#e7b86b]">
                  <Blocks className="h-4 w-4" />
                  <span>Component Labs</span>
                </span>
                <span className="font-mono text-xs text-[#71717a]">/labs/</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f4f4f5]">
                Categorized shelf, Page Lab, and live Sandbox Builder
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Browse {componentsMeta.totalPieces.toLocaleString('en-US')} components across six clear groups, or assemble blocks, edit HTML/CSS/JS live, inspect console output, and export complete source files.
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-[#d4d4d8]">
                {COMPONENT_GROUPS.map((g) => (
                  <li
                    key={g.id}
                    className="rounded-lg border border-[#1f1f28] bg-[#0b0b0e] px-3 py-2"
                  >
                    {g.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4">
              <Link
                href="/labs/"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2c2c38] bg-[#16161c] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#4b4b5a] sm:text-sm"
              >
                <span>Launch Component Labs</span>
                <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
              </Link>
            </div>
          </div>

          {/* Feature 3: Agent Kit & MCP Server */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1f1f24] bg-[#111114] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#e7b86b]">
                  <Terminal className="h-4 w-4" />
                  <span>Agent Kit & MCP Server</span>
                </span>
                <span className="font-mono text-xs text-[#71717a]">/agent-kit/</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f4f4f5]">
                Give AI coding agents real templates, components, and rules
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Connect Antigravity, Claude Code, Cursor, VS Code, or Windsurf to the local zero-dependency stdio MCP server with 6 inspection tools, 8 design skills, 6 prompt blueprints, and 4 assembly recipes.
              </p>

              <pre className="mt-5 overflow-x-auto rounded-xl border border-[#1f1f28] bg-[#070709] p-4 font-mono text-xs leading-relaxed text-[#d4d4d8]">
                <code>{`{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["mcp/server.js"]
    }
  }
}`}</code>
              </pre>
            </div>

            <div className="mt-6 pt-4">
              <Link
                href="/agent-kit/"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2c2c38] bg-[#16161c] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#4b4b5a] sm:text-sm"
              >
                <span>Open Agent Kit & MCP docs</span>
                <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
              </Link>
            </div>
          </div>

          {/* Feature 4: Multi-Provider Shards & Browser Tools */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#1f1f24] bg-[#111114] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#e7b86b]">
                  <Cpu className="h-4 w-4" />
                  <span>Free Hosting Shards & Tools</span>
                </span>
                <span className="font-mono text-xs text-[#71717a]">/tools/ · /info/</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#f4f4f5]">
                Isolated shard deployment and 7 local browser dev utilities
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Static HTML sits on GitHub Pages, Next.js runs on Vercel, Vue/React/Svelte build for Netlify and Cloudflare Pages, and Firebase Hosting serves interactive backends without cross-build failures.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs text-[#d4d4d8]">
                <div className="rounded-lg border border-[#1f1f28] bg-[#0b0b0e] p-3">
                  <div className="font-mono text-[#e7b86b]">7 browser tools</div>
                  <div className="mt-1 text-[#a1a1aa]">Shape Forge SVG studio, generators, and contrast testers</div>
                </div>
                <div className="rounded-lg border border-[#1f1f28] bg-[#0b0b0e] p-3">
                  <div className="font-mono text-[#e7b86b]">Per-shard CI</div>
                  <div className="mt-1 text-[#a1a1aa]">GitHub Environment secrets scale cleanly across contributor accounts</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-4">
              <Link
                href="/tools/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c38] bg-[#16161c] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#4b4b5a] sm:text-sm"
              >
                <Wrench className="h-3.5 w-3.5 text-[#a1a1aa]" />
                <span>Open dev tools</span>
              </Link>
              <Link
                href="/info/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#24242c] bg-transparent px-4 py-2 text-xs font-medium text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:text-white sm:text-sm"
              >
                <span>View shard architecture</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1f1f24] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#71717a] sm:flex-row sm:px-6">
          <p>
            Portfolio Builder hosts {catalogStats.templateCount} open-source portfolio templates and{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} UI components.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/templates/" className="hover:text-[#f4f4f5]">
              Templates
            </Link>
            <Link href="/labs/" className="hover:text-[#f4f4f5]">
              Labs
            </Link>
            <Link href="/agent-kit/" className="hover:text-[#f4f4f5]">
              Agent Kit
            </Link>
            <Link href="/tools/" className="hover:text-[#f4f4f5]">
              Tools
            </Link>
            <Link href="/info/" className="hover:text-[#f4f4f5]">
              Overview
            </Link>
            <Link href="/admin/" className="hover:text-[#f4f4f5]">
              Admin
            </Link>
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f5]"
            >
              GitHub
            </a>
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f5]"
            >
              Contribute
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
