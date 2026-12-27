import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const compCount = componentsMeta.totalPieces.toLocaleString('en-US');
const catCount = componentsMeta.categoryCount;
const packCount = catalogStats.packCount;
const packModCount = catalogStats.packModuleCount.toLocaleString('en-US');

export const metadata: Metadata = buildPageMetadata({
  title: `${compCount} Copyable CSS & JS UI Components & ${packCount} Packs`,
  description: `Explore ${compCount} live interactive CSS and JavaScript UI components across ${catCount} categories plus ${packCount} multi-stack component packs (${packModCount} modules). Tune live controls and copy clean code.`,
  path: '/components/',
  keywords: [
    'copyable UI components',
    'free CSS animations',
    'JavaScript UI effects',
    'React UI component packs',
    'WebGL shaders components',
    'hover cards buttons loaders',
  ],
});

const componentsStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_ORIGIN}/components/#webpage`,
      url: `${SITE_ORIGIN}/components/`,
      name: `${compCount} Copyable CSS & JS UI Components`,
      description: `Open-source library of ${compCount} live UI components across ${catCount} categories and ${packCount} component packs.`,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    {
      '@type': 'Dataset',
      name: 'Portfolio Builder UI Components & Packs Index',
      description: `Machine-readable catalog covering ${compCount} UI components across ${catCount} categories and ${packCount} standalone multi-stack packs (${packModCount} modules).`,
      url: `${SITE_ORIGIN}/components/`,
      license: 'https://opensource.org/licenses/MIT',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_ORIGIN}/data/components-index.json`,
        },
      ],
    },
    {
      '@type': 'ItemList',
      name: `UI Component Categories (${catCount})`,
      numberOfItems: (componentsMeta.categories || []).length,
      itemListElement: (componentsMeta.categories || []).map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${c.name} (${c.count} components)`,
        url: `${SITE_ORIGIN}/labs/?category=${encodeURIComponent(c.name)}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: `Multi-Stack Component Packs (${packCount})`,
      numberOfItems: (componentsRegistry.packs || []).length,
      itemListElement: (componentsRegistry.packs || []).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.name,
        url: `${SITE_ORIGIN}${p.href}`,
      })),
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Components', path: '/components/' },
    ]),
  ],
};

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(componentsStructuredData) }}
      />
      {children}
    </>
  );
}
