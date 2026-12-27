import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import {
  GUIDE_FAQS,
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

const tplCount = catalogStats.templateCount.toLocaleString('en-US');
const compCount = componentsMeta.totalPieces.toLocaleString('en-US');

export const metadata: Metadata = buildPageMetadata({
  title: 'Platform Guide: Visual Page Studio, Templates, Components & AI MCP',
  description: `Plain-language guide explaining how non-coders, frontend engineers, and AI assistants (ChatGPT, Gemini, Claude, Cursor) use Portfolio Builder's ${tplCount} templates, ${compCount} components, and /llms-full.txt.`,
  path: '/guide/',
  keywords: [
    'how to build a free portfolio',
    'no-code portfolio guide',
    'llms.txt reference',
    'MCP server setup',
    'Portfolio Builder documentation',
  ],
});

const guideStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TechArticle',
      headline: 'How Portfolio Builder works for non-coders, developers, and AI agents',
      description: `Step-by-step documentation covering ${tplCount} templates, ${compCount} UI components, Visual Page Studio, /llms-full.txt, and local stdio MCP integration.`,
      url: `${SITE_ORIGIN}/guide/`,
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      dateModified: catalogStats.latestRegisteredAt,
      inLanguage: 'en-US',
    },
    buildFaqJsonLd(GUIDE_FAQS),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Platform Guide', path: '/guide/' },
    ]),
  ],
};

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(guideStructuredData) }}
      />
      {children}
    </>
  );
}
