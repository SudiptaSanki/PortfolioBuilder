'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import sponsorsData from '@/data/sponsors.json';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import toolsRegistry from '@/data/tools-registry.json';

export default function SponsorsPage() {
  const tplCount = catalogStats.templateCount.toLocaleString('en-US');
  const compCount = componentsMeta.totalPieces.toLocaleString('en-US');

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <main className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 sm:py-16">
        {/* Header */}
        <header className="border-b border-white/[0.08] pb-10">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-5xl">
            Sponsor open-source portfolio infrastructure and put your brand in front of builders.
          </h1>
          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#a1a1aa]">
            Portfolio Builder currently has zero paid sponsors, which means every Founding Partner
            and Ecosystem slot is open. Sponsorship directly funds multi-shard static and SSR
            template hosting while giving your product native visibility where designers, students,
            and developers build websites daily.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={sponsorsData.inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-white"
            >
              <span>Submit sponsorship inquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/info/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#121217] px-4 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-white/25 hover:text-white"
            >
              <span>Inspect platform architecture</span>
            </Link>
          </div>

          {/* Verified Platform Inventory Strip */}
          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#71717a]">Deployed portfolios</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {tplCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Interactive UI components</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {compCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Browser studio tools</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {toolsRegistry.count}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#71717a]">Industries covered</dt>
              <dd className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                {catalogStats.industryCount}
              </dd>
            </div>
          </dl>
        </header>

        {/* Tier Breakdown */}
        <section className="border-b border-white/[0.08] py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Open sponsorship tiers
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[#a1a1aa]">
            Clean, static brand placements built directly into the interface. Never popups, tracking
            pixels, or third-party ad networks.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {sponsorsData.tiers.map((tier, idx) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  idx === 0
                    ? 'border-[#e7b86b]/45 bg-[#121217]'
                    : 'border-white/[0.08] bg-[#101014]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#f4f4f5]">{tier.name}</h3>
                    <span className="rounded border border-white/[0.1] bg-[#181820] px-2 py-0.5 font-mono text-[11px] text-[#e7b86b]">
                      {tier.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{tier.summary}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-xs text-[#d4d4d8]">
                    {tier.placements.map((pl) => (
                      <li key={pl} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e7b86b]" />
                        <span>{pl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={sponsorsData.inquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                    idx === 0
                      ? 'bg-[#f4f4f5] text-[#09090b] hover:bg-white'
                      : 'border border-white/[0.12] bg-[#16161d] text-[#f4f4f5] hover:border-white/25'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Reserve {tier.name} slot</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Guidelines */}
        <section className="pt-12">
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
            Sponsorship standards
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 text-sm leading-relaxed text-[#a1a1aa] sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <h3 className="font-semibold text-[#f4f4f5]">Relevant builder ecosystem fit</h3>
              <p className="mt-1.5">
                We partner with cloud hosts, developer tools, AI platforms, design software, domain
                registrars, and engineering education brands that bring real utility to our users.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <h3 className="font-semibold text-[#f4f4f5]">Zero user tracking</h3>
              <p className="mt-1.5">
                All sponsor cards are rendered statically as clean SVG/text links with{' '}
                <code className="font-mono text-xs text-[#e4e4e7]">rel=&quot;sponsored&quot;</code>{' '}
                and zero third-party cookies or client scripts.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
