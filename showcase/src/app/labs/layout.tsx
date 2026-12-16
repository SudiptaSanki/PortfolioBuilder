import type { Metadata } from 'next';
import componentsMeta from '@/data/components-meta.json';

export const metadata: Metadata = {
  title: `Component Labs (${componentsMeta.totalPieces.toLocaleString('en-US')}) | Portfolio Builder`,
  description: `Categorized component library, live Sandbox Builder, Page Lab (${componentsMeta.paletteCount} palettes), Motion Encyclopedia, and standalone component packs.`,
};

export default function LabsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
