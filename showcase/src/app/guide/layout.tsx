import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

export const metadata: Metadata = {
  title: 'How Portfolio Builder Works: Platform, Visual Studio & AI Guide',
  description: `Step-by-step guide to browsing ${catalogStats.templateCount} live templates, customizing ${componentsMeta.totalPieces.toLocaleString('en-US')} UI components without coding in Visual Page Studio, testing in standalone blob: tabs, exporting to 6 frameworks, and connecting Gemini, ChatGPT, or Claude Code.`,
};

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
