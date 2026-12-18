import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms, Attribution & Contributor Policy | Portfolio Builder',
  description:
    'Educational purpose, open-source asset attribution, independent design notice, contributor ownership, and platform non-liability policy for Portfolio Builder.',
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
