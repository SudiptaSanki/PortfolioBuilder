'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import sponsorsData from '@/data/sponsors.json';

interface ActiveSponsor {
  id: string;
  name: string;
  tagline: string;
  url: string;
  tier: 'founding' | 'ecosystem' | 'community';
  logoText?: string;
}

export default function SponsorsSection() {
  const activeSponsors = (sponsorsData.activeSponsors || []) as ActiveSponsor[];
  const foundingSponsors = activeSponsors.filter((s) => s.tier === 'founding');
  const ecosystemSponsors = activeSponsors.filter((s) => s.tier === 'ecosystem');

  const openFoundingCount = Math.max(0, 3 - foundingSponsors.length);
  const openEcosystemCount = Math.max(0, 3 - ecosystemSponsors.length);

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="border-b border-white/[0.06] bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="sponsors-heading"
              className="text-2xl font-semibold tracking-[-0.025em] text-[#f4f4f5] sm:text-3xl"
            >
              Supported by industry sponsors.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              Portfolio Builder hosts all templates and browser tools free without ads, paywalls, or
              tracking scripts. Founding sponsorship slots are currently open for developer tools,
              cloud platforms, and design products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={sponsorsData.inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-white"
            >
              <span>Become a sponsor</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/sponsors/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#121216] px-4 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-white/25 hover:text-white"
            >
              <span>View placement tiers</span>
              <ArrowRight className="h-4 w-4 text-[#a1a1aa]" />
            </Link>
          </div>
        </div>

        {/* Founding Partner Row (3 Slots) */}
        <div className="mt-10">
          <div className="mb-3 flex items-center justify-between text-xs text-[#71717a]">
            <span className="font-medium text-[#d4d4d8]">Founding Partner Slots</span>
            <span className="font-mono">{openFoundingCount} of 3 available</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {foundingSponsors.map((sp) => (
              <a
                key={sp.id}
                href={sp.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="flex flex-col justify-between rounded-xl border border-white/[0.12] bg-[#111116] p-6 transition-colors hover:border-[#e7b86b]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold tracking-tight text-[#f4f4f5]">
                    {sp.logoText || sp.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#71717a]" />
                </div>
                <p className="mt-3 text-sm text-[#a1a1aa]">{sp.tagline}</p>
              </a>
            ))}

            {Array.from({ length: openFoundingCount }).map((_, idx) => (
              <a
                key={`open-founding-${idx}`}
                href={sponsorsData.inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-dashed border-[#2b2b36] bg-[#0d0d11] p-6 transition-colors hover:border-[#e7b86b]/60 hover:bg-[#111117]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#e4e4e7] group-hover:text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#2c2c38] bg-[#15151c] text-[#e7b86b]">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                    <span>Your brand here</span>
                  </span>
                  <span className="rounded border border-[#262630] bg-[#14141a] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]">
                    Founding #{foundingSponsors.length + idx + 1}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#71717a] group-hover:text-[#a1a1aa]">
                  Showcase your brand on the homepage, inside Visual Page Studio, and at the top of
                  our GitHub README.
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Ecosystem Sponsor Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ecosystemSponsors.map((sp) => (
            <a
              key={sp.id}
              href={sp.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#101014] px-4 py-3 text-sm font-medium text-[#f4f4f5] hover:border-white/20"
            >
              <span>{sp.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
            </a>
          ))}

          {Array.from({ length: openEcosystemCount }).map((_, idx) => (
            <Link
              key={`open-eco-${idx}`}
              href="/sponsors/"
              className="flex items-center justify-between rounded-lg border border-dashed border-[#24242e] bg-[#0c0c10] px-4 py-3 text-xs text-[#71717a] transition-colors hover:border-[#3a3a48] hover:text-[#d4d4d8]"
            >
              <span className="inline-flex items-center gap-2">
                <Plus className="h-3.5 w-3.5 text-[#71717a]" />
                <span>Open Ecosystem Sponsor Slot</span>
              </span>
              <span className="font-mono text-[11px]">Details</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
