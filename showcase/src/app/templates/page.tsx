import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TemplatesCatalog from '@/components/TemplatesCatalog';
import catalogStats from '@/data/catalog-stats.json';
import {
  GITHUB_REPO,
  SITE_ORIGIN,
  TEMPLATES_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const tplCount = catalogStats.templateCount.toLocaleString('en-US');
const indCount = catalogStats.industryCount;

export const metadata: Metadata = buildPageMetadata({
  title: `${tplCount} Free Live Portfolio Templates (HTML, React, Next.js, Vue & 3D)`,
  description: `Search and preview ${tplCount} open-source portfolio templates across ${indCount} industries. Filter by 3D WebGL, cyberpunk, fantasy, AI bento, minimal, editorial, or stack and edit visually without coding.`,
  path: '/templates/',
  keywords: [
    '3D portfolio website templates',
    'cyberpunk portfolio template',
    'fantasy 3D portfolio',
    'AI bento dashboard portfolio',
    'React developer portfolio',
    'Next.js portfolio templates',
    'Vue portfolio templates',
    'HTML CSS portfolio templates',
    'minimal doctor portfolio',
    'architect portfolio website',
  ],
});

const POPULAR_SEARCHES = [
  { label: '3D Websites', q: '3d websites' },
  { label: 'Cyberpunk 3D', q: 'cyberpunk 3d' },
  { label: 'Fantasy 3D Realm', q: 'fantasy 3d' },
  { label: 'Multiverse 3D Portal', q: 'multiverse' },
  { label: 'AI Bento Dashboard', q: 'ai bento' },
  { label: 'React Portfolios', q: 'react' },
  { label: 'Next.js Portfolios', q: 'nextjs' },
  { label: 'Vue Portfolios', q: 'vue' },
  { label: 'Minimal Doctor', q: 'cream minimal doctor' },
  { label: 'Y2K Gaming', q: 'y2k gaming' },
  { label: 'Brutalist 3D', q: 'brutalist 3d' },
  { label: 'Dark Gold Architect', q: 'dark gold architect' },
];

const templatesStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_ORIGIN}/templates/#webpage`,
      url: `${SITE_ORIGIN}/templates/`,
      name: `${tplCount} Free Live Portfolio Templates`,
      description: `Live searchable catalog of ${tplCount} open-source portfolio websites across ${indCount} industries.`,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      mainEntity: { '@id': `${SITE_ORIGIN}/templates/#dataset` },
    },
    {
      '@type': 'Dataset',
      '@id': `${SITE_ORIGIN}/templates/#dataset`,
      name: 'Portfolio Builder Live Templates Catalog',
      description: `Machine-readable JSON catalog of ${tplCount} deployed MIT-licensed portfolio templates with industry taxonomy, role slugs, extracted color palettes, verified visual styles, and live preview URLs.`,
      url: `${SITE_ORIGIN}/templates/`,
      license: 'https://opensource.org/licenses/MIT',
      creator: { '@id': `${SITE_ORIGIN}/#organization` },
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_ORIGIN}/data/templates-catalog.json`,
        },
      ],
      sameAs: [GITHUB_REPO],
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Templates', path: '/templates/' },
    ]),
    {
      '@type': 'ItemList',
      name: `Portfolio Template Industries (${indCount})`,
      numberOfItems: (catalogStats.categoriesMeta || []).length,
      itemListElement: (catalogStats.categoriesMeta || []).map((cat, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${cat.label} Portfolio Templates (${cat.count})`,
        url: `${SITE_ORIGIN}/templates/?q=${encodeURIComponent(cat.id)}`,
      })),
    },
    buildFaqJsonLd(TEMPLATES_FAQS),
  ],
};

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(templatesStructuredData) }}
      />
      <SiteHeader />
      <TemplatesCatalog />

      {/* Crawlable AEO & Industry Reference Band */}
      <section
        aria-labelledby="templates-reference-heading"
        className="mx-auto max-w-[1400px] border-t border-white/[0.08] px-5 py-16 sm:px-6"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="templates-reference-heading"
              className="text-2xl font-semibold tracking-tight text-[#f4f4f5]"
            >
              Browse by style or industry
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#a1a1aa]">
              Every template in this directory runs live across desktop, tablet, and mobile
              viewports. Jump directly to a popular style search or inspect one of the {indCount}{' '}
              industries below.
            </p>

            <div className="mt-6">
              <h3 className="text-xs font-semibold text-[#e4e4e7]">Popular searches</h3>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#a1a1aa]">
                {POPULAR_SEARCHES.map((item) => (
                  <li key={item.q}>
                    <Link
                      href={`/templates/?q=${encodeURIComponent(item.q)}`}
                      className="underline decoration-white/15 underline-offset-4 transition-colors hover:text-[#f4f4f5] hover:decoration-[#e7b86b]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold text-[#e4e4e7]">All {indCount} industries</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#a1a1aa]">
                {(catalogStats.categoriesMeta || []).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/templates/?q=${encodeURIComponent(cat.id)}`}
                      className="transition-colors hover:text-[#f4f4f5]"
                    >
                      {cat.label}{' '}
                      <span className="font-mono text-[11px] text-[#71717a]">({cat.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
              Questions about the template directory
            </h2>
            <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {TEMPLATES_FAQS.map((faq) => (
                <details key={faq.q} className="group py-4">
                  <summary className="cursor-pointer list-none text-sm font-medium text-[#f4f4f5] hover:text-white">
                    {faq.q}
                  </summary>
                  <p className="mt-2.5 max-w-[66ch] text-sm leading-relaxed text-[#a1a1aa]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
