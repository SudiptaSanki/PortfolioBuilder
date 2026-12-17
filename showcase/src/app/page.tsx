/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import HeroSearchBar from '@/components/HeroSearchBar';
import FeaturedShowcaseWall from '@/components/FeaturedShowcaseWall';
import HeroVisual from '@/components/home/HeroVisual';
import TaglineReveal from '@/components/home/TaglineReveal';
import FeatureRows from '@/components/home/FeatureRows';
import { FinalCta, HomeFaq, HowItWorks } from '@/components/home/HomeSections';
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

      <main>
        {/* Asymmetric Dark Marketing Hero with Live Adaptive Preview */}
        <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="max-w-[680px] text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
                Real portfolios you can inspect live and ship today
              </h1>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                Browse {catalogStats.templateCount} deployed templates across{' '}
                {catalogStats.industryCount} industries, assemble custom sections from{' '}
                {componentsMeta.totalPieces.toLocaleString('en-US')} components in Labs, or wire
                the local MCP server into your coding agent.
              </p>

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

              {/* Strictly 2 Concrete Verb + Object Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/templates/"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors duration-300 hover:bg-white active:scale-[0.98]"
                >
                  <span>Browse {catalogStats.templateCount} templates</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/labs/"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#181818] px-4 py-2.5 text-sm font-semibold text-[#f4f4f5] transition-colors duration-300 hover:bg-[#272727] active:scale-[0.98]"
                >
                  <span>Open Component Labs</span>
                  <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual templates={featuredTemplates as any[]} />
            </div>
          </div>

          {/* Verified Platform Spec Strip */}
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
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

        {/* Curved 3D Perspective Featured Showcase Wall */}
        <FeaturedShowcaseWall
          templates={featuredTemplates as any[]}
          totalCount={catalogStats.templateCount}
        />

        {/* Scroll-Activated Tagline Moment */}
        <section
          aria-label="Core value proposition"
          className="border-b border-white/[0.06] bg-[#09090b]"
        >
          <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6 sm:py-32">
            <TaglineReveal
              lines={[
                'Pick a real portfolio built for your craft.',
                'Inspect it live, edit the source, and publish for free.',
              ]}
              accentWords={['real', 'live,', 'free.']}
            />
          </div>
        </section>

        {/* Alternating Product Deep-Dive Rows */}
        <FeatureRows templates={featuredTemplates as any[]} />

        {/* 3-Step Workflow */}
        <HowItWorks />

        {/* Questions People Ask */}
        <HomeFaq />

        {/* Final Call to Action */}
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  );
}
