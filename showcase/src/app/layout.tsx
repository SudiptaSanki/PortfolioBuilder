import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import { AuthProvider } from '@/context/AuthContext';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import {
  GITHUB_REPO,
  OG_IMAGE_PATH,
  OG_IMAGE_URL,
  SITE_NAME,
  SITE_ORIGIN,
  serializeJsonLd,
} from '@/lib/seo';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const tplCount = catalogStats.templateCount.toLocaleString('en-US');
const indCount = catalogStats.industryCount;
const compCount = componentsMeta.totalPieces.toLocaleString('en-US');
const packCount = catalogStats.packCount;
const packModCount = catalogStats.packModuleCount.toLocaleString('en-US');
const toolCount = catalogStats.toolCount;

const defaultTitle = `Portfolio Builder: ${tplCount} Live Portfolio Templates & ${compCount} UI Components`;
const defaultDescription = `Browse ${tplCount} live open-source portfolio templates across ${indCount} industries (HTML, React, Next.js, Vue, 3D WebGL), ${compCount} copyable CSS and JS UI components, ${packCount} packs (${packModCount} modules), Visual Page Studio, and ${toolCount} browser tools.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: SITE_NAME,
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: defaultDescription,
  keywords: [
    'portfolio templates',
    'free portfolio website templates',
    'open source portfolio builder',
    'UI components library',
    'CSS JS effects',
    '3D WebGL portfolio',
    'React portfolio template',
    'Next.js portfolio template',
    'Vue portfolio template',
    'HTML portfolio template',
    'Visual Page Studio',
    'MCP server portfolio',
  ],
  authors: [{ name: SITE_NAME, url: GITHUB_REPO }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: '/site.webmanifest',
  category: 'technology',
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: `${SITE_ORIGIN}/`,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `Portfolio Builder: ${tplCount} Live Portfolio Templates and ${compCount} UI Components`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [OG_IMAGE_PATH],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/icon.png`,
        width: 512,
        height: 512,
      },
      sameAs: [GITHUB_REPO],
      description: `Open-source web design directory and frontend studio hosting ${tplCount} live portfolio websites and ${compCount} reusable UI components under the MIT license.`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      alternateName: ['PortfolioBuilder', 'Portfolio Builders'],
      url: `${SITE_ORIGIN}/`,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      inLanguage: 'en-US',
      description: defaultDescription,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_ORIGIN}/templates/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_ORIGIN}/#app`,
      name: 'Portfolio Builder & Visual Page Studio',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      license: 'https://opensource.org/licenses/MIT',
      url: `${SITE_ORIGIN}/`,
      image: OG_IMAGE_URL,
      softwareHelp: `${SITE_ORIGIN}/guide/`,
      codeRepository: GITHUB_REPO,
      featureList: [
        `${tplCount} live deployed portfolio templates across ${indCount} industries`,
        `${compCount} copyable CSS and JavaScript UI components across 26 categories`,
        `${packCount} standalone multi-stack component packs (${packModCount} modules)`,
        'No-code Visual Page Studio with live section import and synced blob: tab preview',
        '7-format code export (HTML, Split, Tailwind, React, Next.js, Vue, Svelte)',
        `${toolCount} browser frontend and SVG generator tools`,
        'Zero-dependency local stdio MCP server for AI coding agents',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <link rel="preconnect" href="https://sudiptasanki.github.io" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://sudiptasanki.github.io" />
        <link rel="preconnect" href="https://raw.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://raw.githubusercontent.com" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://esm.sh" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://portfolio4builders.web.app" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://portfolio4builders.vercel.app" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://portfolio4builders.netlify.app" crossOrigin="anonymous" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Summary Index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Reference" />
        <link rel="alternate" type="application/json" href="/.well-known/agent.json" title="AI Agent Manifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      </head>
      <body className="antialiased bg-[#09090b] text-[#f4f4f5]">
        <AuthProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </AuthProvider>
      </body>
    </html>
  );
}
