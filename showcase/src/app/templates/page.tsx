'use client';

import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import TemplatesCatalog from '@/components/TemplatesCatalog';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />
      <TemplatesCatalog />

      <footer className="border-t border-[#1f1f24] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#71717a] sm:flex-row sm:px-6">
          <p>
            Portfolio Builder hosts {catalogStats.templateCount} open-source portfolio templates and{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} UI components.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-[#f4f4f5]">
              Home
            </Link>
            <Link href="/labs/" className="hover:text-[#f4f4f5]">
              Labs
            </Link>
            <Link href="/agent-kit/" className="hover:text-[#f4f4f5]">
              Agent Kit
            </Link>
            <Link href="/tools/" className="hover:text-[#f4f4f5]">
              Tools
            </Link>
            <Link href="/info/" className="hover:text-[#f4f4f5]">
              Overview
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
