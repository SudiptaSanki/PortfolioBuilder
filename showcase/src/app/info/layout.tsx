import type { Metadata } from 'next';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Multi-Shard Hosting Architecture & Catalog Telemetry',
  description:
    'Inspect live catalog statistics, stack distribution, and multi-provider static shard telemetry across GitHub Pages, Cloudflare Pages, Firebase Hosting, Vercel, and Netlify.',
  path: '/info/',
  keywords: ['multi-provider static hosting', 'shard architecture', 'catalog telemetry'],
});

const infoStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: `${SITE_ORIGIN}/info/`,
      name: 'Architecture & Shard Telemetry',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Architecture & Info', path: '/info/' },
    ]),
  ],
};

export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(infoStructuredData) }}
      />
      {children}
    </>
  );
}
