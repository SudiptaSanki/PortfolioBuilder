import type { Metadata } from 'next';
import toolsRegistry from '@/data/tools-registry.json';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: `${toolsRegistry.count} Free Browser Frontend, SVG & GLSL Studio Tools`,
  description: `Run ${toolsRegistry.count} standalone browser generators without installing packages: Shape Forge SVG, Refract GLSL Shaders, Fluid Type Lab, Spring & Easing Editor, Bento Blueprint, Foley WebAudio Kit, and Tabstop ARIA Kit.`,
  path: '/tools/',
  keywords: [
    'SVG generator online',
    'GLSL shader generator',
    'fluid typography clamp generator',
    'CSS spring easing editor',
    'CSS grid bento layout builder',
    'WebAudio UI sound generator',
    'ARIA accessibility kit',
  ],
});

const toolsStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      url: `${SITE_ORIGIN}/tools/`,
      name: `${toolsRegistry.count} Free Browser Frontend Studio Tools`,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    {
      '@type': 'ItemList',
      name: 'Browser Studio Tools',
      numberOfItems: (toolsRegistry.tools || []).length,
      itemListElement: (toolsRegistry.tools || []).map((tool, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: tool.name,
          description: `${tool.subtitle}. ${tool.description}`,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web',
          isAccessibleForFree: true,
          url: `${SITE_ORIGIN}${tool.url}`,
        },
      })),
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Studio Tools', path: '/tools/' },
    ]),
  ],
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(toolsStructuredData) }}
      />
      {children}
    </>
  );
}
