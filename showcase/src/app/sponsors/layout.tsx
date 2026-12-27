import type { Metadata } from 'next';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sponsors & Open-Source Hosting Backers',
  description:
    'Support free open-source hosting for Portfolio Builder templates, Component Labs, and browser studio tools through transparent sponsorship tiers.',
  path: '/sponsors/',
  keywords: ['open source sponsorship', 'developer tool sponsors', 'Portfolio Builder sponsors'],
});

const sponsorsStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: `${SITE_ORIGIN}/sponsors/`,
      name: 'Portfolio Builder Sponsors',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Sponsors', path: '/sponsors/' },
    ]),
  ],
};

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(sponsorsStructuredData) }}
      />
      {children}
    </>
  );
}
