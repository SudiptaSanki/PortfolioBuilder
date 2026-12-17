import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import catalogStats from '@/data/catalog-stats.json';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-start justify-center px-5 py-24 sm:px-6">
        <p className="font-mono text-xs text-[#e7b86b]">404</p>
        <h1 className="mt-3 max-w-[680px] text-4xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
          This page is not here
        </h1>
        <p className="mt-4 max-w-[52ch] text-base text-[#a1a1aa]">
          The route you asked for does not exist in this export. Browse the template directory or return to the homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/templates/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors duration-300 hover:bg-white active:scale-[0.98]"
          >
            <span>Browse {catalogStats.templateCount} templates</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#181818] px-4 py-2.5 text-sm font-semibold text-[#f4f4f5] transition-colors duration-300 hover:bg-[#272727] active:scale-[0.98]"
          >
            <span>Return home</span>
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
