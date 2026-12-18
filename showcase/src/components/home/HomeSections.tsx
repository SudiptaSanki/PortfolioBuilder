import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import Reveal from '@/components/home/Reveal';

const REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';
const htmlCount = (catalogStats.stackMap as Record<string, number>).html || 0;

const STEPS = [
  {
    n: '1',
    title: 'Inspect live',
    body: 'Browse by industry, style, or role and preview the running site across desktop, tablet, and phone.',
    code: '/templates/?q=cream minimal doctor',
  },
  {
    n: '2',
    title: 'Copy the folder',
    body: 'Every template lives in its own folder on GitHub. Clone the repo or take just the folder you need.',
    code: 'templates/static/html/<industry>/<role>/<slug>',
  },
  {
    n: '3',
    title: 'Replace content and publish',
    body: 'Swap in your own copy, projects, and licensed photos, then deploy to GitHub Pages, Netlify, or Vercel.',
    code: 'git push origin main',
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="border-y border-white/[0.06] bg-[#060608]">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
        <Reveal className="max-w-[680px]">
          <h2 id="how-heading" className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
            From preview to your own domain
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
            {htmlCount} of the {catalogStats.templateCount} templates are plain HTML, CSS, and
            JavaScript with no build toolchain required.
          </p>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.n}
              delayMs={i * 70}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1a1a20] font-mono text-sm text-[#e7b86b]">
                {s.n}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-[#f4f4f5]">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#a1a1aa]">{s.body}</p>
              <code className="mt-6 block truncate rounded-lg border border-white/[0.06] bg-[#09090b] px-3 py-2 font-mono text-xs text-[#d4d4d8]">
                {s.code}
              </code>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Are the templates free to use?',
    a: 'Yes. Code authored by Portfolio Builder is MIT licensed, so you can learn from, fork, and customize templates without paying fees. Replace placeholder names, copy, and sample images with your own licensed material before publishing commercially.',
  },
  {
    q: 'Do I need React or Next.js to edit a template?',
    a: `No. ${htmlCount} of the ${catalogStats.templateCount} templates are plain HTML, CSS, and JavaScript. Open index.html in a browser and edit it in any editor. Framework templates are clearly labeled with their stack.`,
  },
  {
    q: 'Where do the designs and sample images come from?',
    a: 'Templates are created for educational and open-source showcase purposes by studying modern web design patterns and using open-source assets. They are independent works unaffiliated with third-party brands. Read the Terms and Attribution page for full details and removal requests.',
  },
  {
    q: 'Who owns community-contributed templates?',
    a: 'Each contributing developer keeps full ownership and sole legal responsibility for the code, UI, and assets they share. Portfolio Builder provides the open-source showcase platform and does not assume liability for third-party developer submissions.',
  },
  {
    q: 'What is Component Labs for?',
    a: `When a template needs an extra block or interaction, Labs lets you browse ${componentsMeta.totalPieces.toLocaleString('en-US')} components, edit HTML/CSS/JS live, and export standalone files or React code.`,
  },
  {
    q: 'What does the MCP server do?',
    a: 'It is a local Node script (mcp/server.js) with zero external dependencies that lets coding agents such as Claude Code, Cursor, VS Code, Windsurf, and Antigravity search templates, read source files, and look up components.',
  },
  {
    q: 'Can I submit my own portfolio template?',
    a: 'Yes. Run npm run submit:template from the repository to validate the folder layout and check for duplicates before opening a pull request.',
  },
];

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-4 text-base text-[#a1a1aa]">
            Need help with licensing, attribution, or submitting a template? Review the terms or
            open an issue on GitHub.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              href="/terms/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f4f4f5] transition-colors duration-200 hover:text-[#e7b86b]"
            >
              <span>Read terms and attribution</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`${REPO}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a1a1aa] transition-colors duration-200 hover:text-[#f4f4f5]"
            >
              <span>GitHub issues</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((f) => (
              <details key={f.q} className="pb-faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#f4f4f5] transition-colors duration-200 hover:text-white">
                  <span>{f.q}</span>
                  <Plus className="pb-faq-icon h-4 w-4 shrink-0 text-[#71717a]" />
                </summary>
                <p className="max-w-[680px] pb-6 text-sm leading-relaxed text-[#a1a1aa]">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-6">
      <Reveal className="rounded-3xl border border-white/[0.08] bg-[#111114] px-6 py-16 text-center sm:px-12 sm:py-24">
        <h2
          id="cta-heading"
          className="mx-auto max-w-[680px] text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl"
        >
          Find a starting point that fits your craft
        </h2>
        <p className="mx-auto mt-4 max-w-[540px] text-base text-[#a1a1aa] sm:text-lg">
          {catalogStats.templateCount} live templates across {catalogStats.industryCount} industries
          and {componentsMeta.totalPieces.toLocaleString('en-US')} UI components, ready to inspect.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/templates/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-5 py-3 text-sm font-semibold text-[#09090b] transition-colors duration-200 hover:bg-white active:scale-[0.98]"
          >
            <span>Browse templates</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/labs/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#18181c] px-5 py-3 text-sm font-semibold text-[#f4f4f5] transition-colors duration-200 hover:border-white/25 hover:bg-[#222228] active:scale-[0.98]"
          >
            <span>Open Component Labs</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
