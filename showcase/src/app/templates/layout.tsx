import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';

export const metadata: Metadata = {
  title: `Templates (${catalogStats.templateCount}) | Portfolio Builder`,
  description: `Search and preview ${catalogStats.templateCount} open-source portfolio templates across ${catalogStats.industryCount} industries.`,
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
