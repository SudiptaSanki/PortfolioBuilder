import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import toolsRegistry from '@/data/tools-registry.json';

export const SITE_ORIGIN = 'https://portfoliobuilders.pages.dev';
export const SITE_NAME = 'Portfolio Builder';
export const GITHUB_REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_URL = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;

const htmlCount = (catalogStats.stackMap as Record<string, number>).html || 0;
const tplCountText = catalogStats.templateCount.toLocaleString('en-US');
const compCountText = componentsMeta.totalPieces.toLocaleString('en-US');

export interface FaqEntry {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    q: 'Are the templates free to use?',
    a: 'Yes. Code authored by Portfolio Builder is MIT licensed, so you can learn from, fork, and customize templates without paying fees. Replace placeholder names, copy, and sample images with your own licensed material before publishing commercially.',
  },
  {
    q: 'Do I need React or Next.js to edit a template?',
    a: `No. ${htmlCount} of the ${catalogStats.templateCount} templates are plain HTML, CSS, and JavaScript. Open index.html in a browser and edit it in any editor. Framework templates are clearly labeled with their stack.`,
  },
  {
    q: 'Where do the designs and sample images come from?',
    a: 'Templates are created for educational and open-source showcase purposes by studying modern web design patterns and using open-source assets. They are independent works unaffiliated with third-party brands. Read the Terms and Attribution page for full details and removal requests.',
  },
  {
    q: 'Who owns community-contributed templates?',
    a: 'Each contributing developer keeps full ownership and sole legal responsibility for the code, UI, and assets they share. Portfolio Builder provides the open-source showcase platform and does not assume liability for third-party developer submissions.',
  },
  {
    q: 'What is Component Labs for?',
    a: `When a template needs an extra block or interaction, Labs lets you browse ${compCountText} components, edit HTML/CSS/JS live, and export standalone files or React code.`,
  },
  {
    q: 'What does the MCP server do?',
    a: 'It is a local Node script (mcp/server.js) with zero external dependencies that lets coding agents such as Claude Code, Cursor, VS Code, Windsurf, and Antigravity search templates, read source files, and look up components.',
  },
  {
    q: 'Can I submit my own portfolio template?',
    a: 'Yes. Run npm run submit:template from the repository to validate the folder layout and check for duplicates before opening a pull request.',
  },
];

export const TEMPLATES_FAQS: FaqEntry[] = [
  {
    q: `How many portfolio templates are in Portfolio Builder?`,
    a: `Portfolio Builder currently hosts ${tplCountText} live deployed portfolio templates across ${catalogStats.industryCount} industries, including plain HTML/CSS/JS, React, Next.js, Vue, and interactive 3D WebGL / Three.js designs.`,
  },
  {
    q: 'Can I search templates by design style, color, or 3D effects?',
    a: 'Yes. The search bar supports typo-tolerant semantic search by profession, color palette, visual style (such as 3D websites, cyberpunk, fantasy 3D, AI bento, brutalist, minimal, editorial, or Y2K), and framework.',
  },
  {
    q: 'Can I edit a portfolio template visually without writing code?',
    a: 'Yes. Click any template card and choose Open in Visual Studio to import its sections into the drag-and-drop Visual Page Studio, edit text, colors, and spacing visually, preview in a live browser tab, and export clean code.',
  },
  {
    q: 'Which stacks and frameworks are included?',
    a: `Most templates (${htmlCount}) are zero-build HTML, CSS, and JavaScript. The directory also includes React, Next.js, and Vue 3 templates deployed live across isolated static hosting shards.`,
  },
];

export const GUIDE_FAQS: FaqEntry[] = [
  {
    q: 'How do non-coders customize a template on Portfolio Builder?',
    a: `Open any template from /templates/ and click Open in Visual Studio, or launch /labs/?mode=studio. Drag sections to reorder them, click any text, link, or image to edit inline, test in a standalone blob: tab, and download HTML, Tailwind, React, Next.js, Vue, or Svelte code.`,
  },
  {
    q: 'How can AI assistants like ChatGPT, Gemini, Claude, or Perplexity read Portfolio Builder?',
    a: `Portfolio Builder publishes /llms.txt (summary index), /llms-full.txt (complete reference manual), /.well-known/agent.json (machine-readable manifest), /data/templates-catalog.json (${tplCountText} templates), and /data/components-index.json (${compCountText} components).`,
  },
  {
    q: 'How do I connect Portfolio Builder to Claude Code, Cursor, Gemini CLI, or Antigravity?',
    a: `Clone the GitHub repository and register node mcp/server.js in your MCP settings. The zero-dependency stdio server exposes 6 tools for searching templates, reading source code, inspecting the ${compCountText} UI components, and recommending stacks.`,
  },
  {
    q: 'What browser studio tools are included without installing packages?',
    a: `The /tools/ page runs ${toolsRegistry.count} client-side generators directly in the browser: Shape Forge SVG, Refract GLSL Shaders, Fluid Type Lab, Spring & Easing Editor, Bento Blueprint, Foley WebAudio Kit, and Tabstop ARIA Kit.`,
  },
];

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetaInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${SITE_ORIGIN}${normalizedPath}`;

  return {
    title,
    description,
    keywords: [
      'portfolio templates',
      'free portfolio websites',
      'open source portfolio builder',
      'UI components',
      'HTML CSS JS templates',
      'React portfolio templates',
      '3D portfolio website',
      ...keywords,
    ],
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE_PATH],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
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
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
