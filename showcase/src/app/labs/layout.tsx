import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const tplCount = catalogStats.templateCount.toLocaleString('en-US');
const compCount = componentsMeta.totalPieces.toLocaleString('en-US');

export const metadata: Metadata = buildPageMetadata({
  title: `Component Labs & Visual Page Studio (${compCount} Live UI Components)`,
  description: `Browse and tune ${compCount} interactive CSS and JavaScript UI components or build custom portfolios visually in Visual Page Studio with live section import from ${tplCount} templates and 7-format code export.`,
  path: '/labs/',
  keywords: [
    'visual page builder',
    'no-code portfolio builder',
    'CSS animation components',
    'interactive JavaScript UI components',
    'Tailwind React Vue Svelte exporter',
    'live blob preview studio',
  ],
});

const labsStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Portfolio Builder Component Labs & Visual Page Studio',
      url: `${SITE_ORIGIN}/labs/`,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: `Interactive frontend lab combining ${compCount} copyable UI components with a drag-and-drop Visual Page Studio and 7-format compiler.`,
    },
    {
      '@type': 'HowTo',
      name: 'How to assemble and export a portfolio in Visual Page Studio',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Import template sections or UI components',
          text: `Import real navigation, hero, gallery, and footer blocks from any of the ${tplCount} templates or pick from ${compCount} Effects Shelf components.`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Edit visually or inspect raw code',
          text: 'Drag sections to reorder, click any text or image to edit inline, tune colors, spacing, and typography, or switch to HTML, CSS, and JS Code View.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Preview in a live blob: tab and export',
          text: 'Open a live-synced standalone blob: tab to test full-screen behavior, then export Standalone HTML, Split files, Tailwind, React, Next.js, Vue 3, or Svelte.',
        },
      ],
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Labs & Visual Studio', path: '/labs/' },
    ]),
  ],
};

export default function LabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(labsStructuredData) }}
      />
      {children}
    </>
  );
}
