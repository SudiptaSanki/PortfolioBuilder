import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import featuredTemplates from '@/data/featured-templates.json';
import HomeClient from '@/components/home/HomeClient';
import {
  HOME_FAQS,
  SITE_ORIGIN,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const tplCount = catalogStats.templateCount.toLocaleString('en-US');
const compCount = componentsMeta.totalPieces.toLocaleString('en-US');

export const metadata: Metadata = buildPageMetadata({
  title: `Portfolio Builder: ${tplCount} Live Portfolio Templates & ${compCount} UI Components`,
  description: `Inspect ${tplCount} deployed open-source portfolio templates across ${catalogStats.industryCount} industries, customize sections visually in Visual Page Studio, or copy ${compCount} CSS and JS UI components.`,
  path: '/',
  keywords: [
    'free portfolio templates',
    'live portfolio showcase',
    'developer portfolio templates',
    'designer portfolio templates',
    '3D cyberpunk portfolio',
    'copyable UI components',
  ],
});

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}/#webpage`,
      url: `${SITE_ORIGIN}/`,
      name: `Portfolio Builder: ${tplCount} Live Portfolio Templates & ${compCount} UI Components`,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#app` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'HowTo',
      name: 'How to launch a free portfolio website from Portfolio Builder',
      description: `Inspect live deployed templates, copy source files or edit visually in Visual Page Studio, and deploy to free static hosting.`,
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Inspect live',
          text: 'Browse by industry, style, or role and preview the running site across desktop, tablet, and phone.',
          url: `${SITE_ORIGIN}/templates/`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Copy the folder or open in Visual Studio',
          text: 'Every template lives in its own folder on GitHub, or can be imported straight into Visual Page Studio for no-code editing.',
          url: `${SITE_ORIGIN}/labs/?mode=studio`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Replace content and publish',
          text: 'Swap in your own copy, projects, and licensed photos, then deploy to GitHub Pages, Cloudflare Pages, Netlify, Firebase, or Vercel.',
          url: `${SITE_ORIGIN}/guide/`,
        },
      ],
    },
    buildFaqJsonLd(HOME_FAQS),
    {
      '@type': 'ItemList',
      name: 'Featured Live Portfolio Templates',
      numberOfItems: Math.min(12, featuredTemplates.length),
      itemListElement: featuredTemplates.slice(0, 12).map((tpl, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: tpl.name,
        url: `${SITE_ORIGIN}/templates/?q=${encodeURIComponent(tpl.name)}`,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeStructuredData) }}
      />
      <HomeClient />
    </>
  );
}
