import type { Metadata } from 'next';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

export const metadata: Metadata = {
  title: 'Sponsor Portfolio Builder: Founding & Ecosystem Brand Placements',
  description: `Showcase your developer, cloud, AI, or design brand across ${catalogStats.templateCount} live portfolio templates, ${componentsMeta.totalPieces.toLocaleString('en-US')} UI components, Visual Page Studio, and our open-source GitHub repository.`,
};

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
