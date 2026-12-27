import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms, Attribution & Contributor Policy',
  description:
    'Educational purpose, MIT license terms, open-source asset attribution, contributor ownership retention, and takedown review policy for Portfolio Builder.',
  path: '/terms/',
  keywords: ['MIT license portfolio templates', 'attribution policy', 'contributor terms'],
});

const termsStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: `${SITE_ORIGIN}/terms/`,
      name: 'Terms, Attribution, and Contributor Policy',
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Terms & Attribution', path: '/terms/' },
    ]),
  ],
};

const REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';

const SECTIONS = [
  { id: 'educational-purpose', title: '1. Educational and open-source purpose' },
  { id: 'inspiration-and-assets', title: '2. Design inspiration and open-source assets' },
  { id: 'contributor-ownership', title: '3. Contributor ownership and developer liability' },
  { id: 'user-responsibilities', title: '4. Your responsibilities before publishing' },
  { id: 'attribution-and-takedown', title: '5. Attribution corrections and content removal' },
  { id: 'license-and-warranty', title: '6. MIT license, hosting, and warranty disclaimer' },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(termsStructuredData) }}
      />
      <SiteHeader />

      <main className="mx-auto max-w-[1400px] px-5 py-12 sm:px-6 sm:py-16">
        {/* Top Header */}
        <div className="border-b border-white/[0.08] pb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio Builder</span>
          </Link>
          <h1 className="mt-4 max-w-[760px] text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
            Terms, Attribution, and Contributor Policy
          </h1>
          <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#a1a1aa]">
            Plain terms explaining how Portfolio Builder templates, open-source assets, and
            community developer contributions are hosted, attributed, and governed.
          </p>
          <p className="mt-4 font-mono text-xs text-[#71717a]">Last updated: December 2026</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Section Index */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5 lg:sticky lg:top-[84px]">
              <p className="text-xs font-semibold text-[#f4f4f5]">On this page</p>
              <nav aria-label="Terms sections" className="mt-3 flex flex-col gap-1">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-lg px-2.5 py-2 text-xs text-[#a1a1aa] transition-colors hover:bg-white/[0.04] hover:text-[#f4f4f5]"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="text-xs font-medium text-[#f4f4f5]">Need a credit update or removal?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                  Open a GitHub issue with the template path or slug and our maintainers will review
                  it promptly.
                </p>
                <a
                  href={`${REPO}/issues/new`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#18181d] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-white/25"
                >
                  <span>Open GitHub issue</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e7b86b]" />
                </a>
              </div>
            </div>
          </aside>

          {/* Readable Policy Content */}
          <article className="space-y-12 lg:col-span-8">
            {/* Plain Summary */}
            <section className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6">
              <h2 className="text-base font-semibold text-[#f4f4f5]">Summary in plain language</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#d4d4d8]">
                <li>
                  <strong className="font-medium text-[#f4f4f5]">Educational showcase:</strong>{' '}
                  Portfolio Builder is an open-source reference and learning directory of templates,
                  UI components, and browser tools.
                </li>
                <li>
                  <strong className="font-medium text-[#f4f4f5]">Independent works:</strong>{' '}
                  Templates are inspired by thousands of public web design conventions and use
                  open-source resources. Shared visual patterns or common names do not imply
                  affiliation with any third-party brand.
                </li>
                <li>
                  <strong className="font-medium text-[#f4f4f5]">Contributor responsibility:</strong>{' '}
                  Each contributing developer holds full ownership and sole legal responsibility for
                  the code, UI, and assets they share. Portfolio Builder accepts no liability if a
                  contributor copies third-party UI or protected assets.
                </li>
                <li>
                  <strong className="font-medium text-[#f4f4f5]">Fast review and removal:</strong>{' '}
                  Any rights holder can request updated credit, asset replacement, or immediate
                  removal through GitHub Issues.
                </li>
              </ul>
            </section>

            {/* 1. Educational Purpose */}
            <section id="educational-purpose" className="scroll-mt-24 space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                1. Educational and open-source purpose
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Portfolio Builder is maintained as a public, open-source showcase of portfolio
                templates, reusable UI effects, and standalone browser utilities. Everything
                published on this platform is intended primarily for educational study, front-end
                experimentation, code reference, and starter scaffolding.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                By browsing, downloading, forking, or contributing to this repository or its hosted
                showcase sites, you acknowledge and agree to the terms described on this page.
              </p>
            </section>

            {/* 2. Design Inspiration & Open-Source Assets */}
            <section id="inspiration-and-assets" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                2. Design inspiration, open-source assets, and independent works
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Templates in this catalog have been built by studying and drawing broad visual
                inspiration from thousands of public websites, editorial grids, typography systems,
                and open-source front-end conventions across modern web design.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Because web design relies on shared layout patterns and open-source media libraries,
                certain placeholder names, color palettes, geometric arrangements, or open-source
                stock images may resemble or coincide with other sites on the internet. All
                core templates in Portfolio Builder are independent implementations created for
                demonstration purposes and are not affiliated with, endorsed by, sponsored by, or
                claiming ownership over any existing company, studio, trademark, or individual.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Sample persona names, studio titles, project descriptions, and metrics displayed
                inside template previews are fictional placeholders unless explicitly noted
                otherwise.
              </p>
            </section>

            {/* 3. Contributor Ownership & Platform Non-Liability */}
            <section id="contributor-ownership" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                3. Contributor ownership and third-party developer liability
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Portfolio Builder operates as a common open-source platform where developers can
                submit, host, and showcase their own templates, components, and UI work.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                <strong className="font-medium text-[#f4f4f5]">
                  Full ownership stays with the contributor.
                </strong>{' '}
                Any developer who submits a template, component pack, or external hosted showcase
                retains full ownership of their original contribution and assumes sole legal and
                intellectual property responsibility for the code, UI design, text, trademarks, and
                media included in their submission.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                <strong className="font-medium text-[#f4f4f5]">
                  No platform liability for third-party copying.
                </strong>{' '}
                Portfolio Builder provides hosting pointers and directory infrastructure only. While
                automated validation and duplicate checks are run on submissions, Portfolio Builder
                and its maintainers do not warrant that third-party contributor submissions are free
                of intellectual property claims. If any developer directly copies another party&apos;s
                UI, proprietary source code, brand assets, or copyrighted images, Portfolio Builder
                and its maintainers are not responsible and accept no liability for such actions or
                for any disputes arising from them.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                By opening a pull request or registering a community template, contributors confirm
                that they authored the work or hold valid open-source permissions to distribute it
                publicly.
              </p>
            </section>

            {/* 4. User Responsibilities */}
            <section id="user-responsibilities" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                4. Your responsibilities before publishing
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                If you copy or adapt a template from Portfolio Builder for a personal, client, or
                commercial website, you are solely responsible for:
              </p>
              <ul className="max-w-[70ch] list-disc space-y-2 pl-5 text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                <li>
                  Replacing all placeholder text, fictional brand names, logos, and sample case
                  studies with your own original material.
                </li>
                <li>
                  Verifying licenses for any fonts, icons, photographs, 3D models, or third-party
                  libraries you choose to keep or add.
                </li>
                <li>
                  Ensuring your deployed website complies with applicable copyright, trademark,
                  privacy, and accessibility laws in your jurisdiction.
                </li>
              </ul>
            </section>

            {/* 5. Attribution & Takedown */}
            <section id="attribution-and-takedown" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                5. Attribution corrections and content removal
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                We respect original creators, photographers, designers, and engineers. If you
                believe any template, image, name, or community contribution on Portfolio Builder
                infringes your copyright or trademark, uses an uncredited asset, or should be
                removed, please notify us via{' '}
                <a
                  href={`${REPO}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#e7b86b] underline decoration-[#e7b86b]/40 underline-offset-4 hover:decoration-[#e7b86b]"
                >
                  GitHub Issues
                </a>{' '}
                with:
              </p>
              <ul className="max-w-[70ch] list-disc space-y-2 pl-5 text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                <li>The exact template URL, slug, or file path in the repository.</li>
                <li>A brief description of the asset, text, or design element in question.</li>
                <li>
                  Whether you are requesting an attribution update, asset swap, or complete removal.
                </li>
              </ul>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Valid requests are reviewed and resolved promptly by updating credit, replacing the
                asset, or removing the entry from the repository and hosted shards.
              </p>
            </section>

            {/* 6. License & Warranty */}
            <section id="license-and-warranty" className="scroll-mt-24 space-y-3 border-t border-white/[0.08] pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                6. MIT license, external hosting, and warranty disclaimer
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Core source code in Portfolio Builder is distributed under the{' '}
                <a
                  href={`${REPO}/blob/main/LICENSE`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#e7b86b] underline decoration-[#e7b86b]/40 underline-offset-4 hover:decoration-[#e7b86b]"
                >
                  MIT License
                </a>
                . All templates, components, scripts, and live previews are provided &ldquo;as
                is&rdquo;, without warranty of any kind, express or implied, including warranties of
                merchantability, fitness for a particular purpose, uptime, or non-infringement.
              </p>
              <p className="max-w-[70ch] text-sm leading-7 text-[#a1a1aa] sm:text-[15px]">
                Live previews may be served from third-party static or edge hosting providers
                (including GitHub Pages, Cloudflare Pages, Netlify, Vercel, Firebase Hosting, or
                external contributor domains). Portfolio Builder does not control external
                contributor domains and is not liable for third-party content or service
                interruptions.
              </p>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
