/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import componentsMeta from '@/data/components-meta.json';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import HeroSearchBar from '@/components/HeroSearchBar';
import FeaturedShowcaseWall from '@/components/FeaturedShowcaseWall';
import HeroVisual from '@/components/home/HeroVisual';
import TaglineReveal from '@/components/home/TaglineReveal';
import FeatureRows from '@/components/home/FeatureRows';
import { FinalCta, HomeFaq, HowItWorks } from '@/components/home/HomeSections';
import SponsorsSection from '@/components/SponsorsSection';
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

export default function HomeClient() {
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
        {/* Architectural Product Hero */}
        <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-6 sm:pt-14 lg:pb-24 lg:pt-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-[64px]">
                The open directory of {catalogStats.templateCount} live portfolios.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[48ch] text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                Inspect deployed sites across {catalogStats.industryCount} industries, copy the
                source folder from GitHub, or pull{' '}
                {componentsMeta.totalPieces.toLocaleString('en-US')} UI components from Labs.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/templates/"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors duration-200 hover:bg-white active:scale-[0.98]"
                >
                  <span>Browse templates</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/labs/?mode=studio"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#141418] px-4 py-2.5 text-sm font-semibold text-[#f4f4f5] transition-colors duration-200 hover:border-white/25 hover:bg-[#1a1a20] active:scale-[0.98]"
                >
                  <span>Open Visual Studio</span>
                  <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Glitch-Free Inline Search Bar */}
          <HeroSearchBar
            query={query}
            totalCount={catalogStats.templateCount}
            catalog={catalog}
            searchIndex={searchIndex}
            catalogLoading={catalogStatus === 'loading'}
            onFocusLoad={ensureFullCatalog}
            onQueryChange={setQuery}
            onSubmitToCatalog={handleSubmitSearch}
            className="mt-8 max-w-2xl"
          />

          {/* Full-Width Interactive Live Product Stage */}
          <div className="mt-10">
            <HeroVisual templates={featuredTemplates as any[]} />
          </div>
        </section>

        {/* Moving Randomized Multi-Era Live Showcase Streams */}
        <FeaturedShowcaseWall
          templates={featuredTemplates as any[]}
          totalCount={catalogStats.templateCount}
        />

        {/* Scroll-Driven Editorial Statement Band */}
        <section
          aria-label="Core value statement"
          className="border-b border-white/[0.06] bg-[#09090b]"
        >
          <div className="mx-auto max-w-[1400px] px-5 py-28 sm:px-6 sm:py-36">
            <TaglineReveal
              lines={[
                'Pick a portfolio built for your work.',
                'Inspect it live, edit the code, and host it free.',
              ]}
              accentWords={['work', 'live', 'free']}
            />
            <p className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#71717a]">
              <span>{catalogStats.templateCount} MIT-licensed templates</span>
              <span>{catalogStats.industryCount} industries</span>
              <span>{componentsMeta.totalPieces.toLocaleString('en-US')} UI components</span>
              <span>Local MCP server included</span>
            </p>
          </div>
        </section>

        {/* Product Deep-Dive Sections */}
        <FeatureRows templates={featuredTemplates as any[]} />

        {/* Three-Step Adoption Workflow */}
        <HowItWorks />

        {/* Honest Open-Tier Sponsors Showcase */}
        <SponsorsSection />

        {/* Frequently Asked Questions */}
        <HomeFaq />

        {/* Closing Call to Action */}
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  );
}
