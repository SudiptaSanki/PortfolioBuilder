import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin & Monitoring Dashboard | Portfolio Builder',
  description:
    'Monitor centralized registry sync, template and component counts, hybrid duplicate detection candidates, contributor stats, and GitHub Actions CI/CD status.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
