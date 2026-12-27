import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Registry & Duplicate Audit Admin',
  description: 'Internal registry telemetry and duplicate audit console for Portfolio Builder.',
  path: '/admin/',
  noIndex: true,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
