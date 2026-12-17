import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import Reveal from '@/components/home/Reveal';

const REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';
const htmlCount = (catalogStats.stackMap as Record<string, number>).html || 0;

/* ---------- How it works ---------- */

const STEPS = [
  {
    n: '1',
    title: 'Pick a template',
    body: 'Search by field, color, or mood and preview the live site on desktop, tablet, and phone.',
    code: '/templates/?q=cream minimal doctor',
  },
  {
    n: '2',
    title: 'Take the folder',
    body: 'Each template is a self contained folder in the repo. Clone the repo or copy just that folder.',
    code: 'templates/static/html/<industry>/<role>/<slug>',
  },
  {
    n: '3',
    title: 'Make it yours and publish',
    body: 'Swap in your words, work, and photos, then push to GitHub Pages, Netlify, or any static host.',
    code: 'git push origin main',
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="border-y border-white/[0.06] bg-[#060608]">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <h2 id="how-heading" className="text-4xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
              From template to your own site
            </h2>
            <p className="mt-4 text-lg text-[#a1a1aa]">
              {htmlCount} of the {catalogStats.templateCount} templates are plain HTML, CSS, and JavaScript. No build
              step, no framework to learn.
            </p>
          </div>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delayMs={i * 80} className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#111114] p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#1f1f1f] font-mono text-sm text-[#e7b86b]">
                {s.n}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-[#f4f4f5]">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-[#a1a1aa]">{s.body}</p>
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

/* ---------- FAQ ---------- */

const FAQS = [
  {
    q: 'Are the templates free to use?',
    a: 'Yes. The whole project is MIT licensed, so you can use any template for a personal or commercial site, change it as much as you like, and you do not need to ask first.',
  },
  {
    q: 'Do I need to know React or Next.js?',
    a: `No. ${htmlCount} of the ${catalogStats.templateCount} templates are plain HTML, CSS, and JavaScript. Open index.html in a browser and edit it in any text editor. The few framework templates are labeled with their stack.`,
  },
  {
    q: 'How do I get the code for a template?',
    a: 'Open the template preview and choose the source link. It takes you to the template folder on GitHub, where you can download it or clone the full repository.',
  },
  {
    q: 'Where can I host my portfolio?',
    a: 'Anywhere that serves static files. GitHub Pages, Netlify, Vercel, Cloudflare Pages, and Firebase Hosting all have free plans that fit a portfolio.',
  },
  {
    q: 'What is the Component Lab for?',
    a: `When a template is close but missing a section, the Lab lets you browse ${componentsMeta.totalPieces.toLocaleString('en-US')} components, edit them live, and export the code as HTML or a React component.`,
  },
  {
    q: 'What does the MCP server do?',
    a: 'It is a small Node script in the repo (mcp/server.js) that lets coding agents such as Claude Code, Cursor, VS Code, Windsurf, and Antigravity search templates, read their source, and look up components.',
  },
  {
    q: 'Can I submit my own template?',
    a: 'Yes. Run npm run submit:template from the repo. It checks the folder structure and looks for near duplicates before you open a pull request. The contributing guide covers the rest.',
  },
];

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="faq-heading" className="text-4xl font-semibold tracking-tight text-[#f4f4f5]">
            Questions people ask
          </h2>
          <p className="mt-4 text-base text-[#a1a1aa]">
            Something else on your mind? Open an issue on GitHub and we will answer it there.
          </p>
          <a
            href={`${REPO}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5] transition-colors duration-300 hover:text-[#e7b86b]"
          >
            <span>Ask on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((f) => (
              <details key={f.q} className="pb-faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#f4f4f5] transition-colors duration-300 hover:text-white">
                  <span>{f.q}</span>
                  <Plus className="pb-faq-icon h-4 w-4 shrink-0 text-[#71717a]" />
                </summary>
                <p className="max-w-[680px] pb-6 text-sm text-[#a1a1aa]">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Final call to action ---------- */

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-6">
      <Reveal className="rounded-3xl border border-white/[0.08] bg-[#111114] px-6 py-16 text-center sm:px-12 sm:py-24">
        <h2
          id="cta-heading"
          className="mx-auto max-w-[680px] text-4xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl"
        >
          Your portfolio is probably already in here
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-lg text-[#a1a1aa]">
          {catalogStats.templateCount} templates across {catalogStats.industryCount} industries. Free, open source, and
          ready to publish.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/templates/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-5 py-3 text-sm font-semibold text-[#09090b] transition-colors duration-300 hover:bg-white active:scale-[0.98]"
          >
            <span>Browse {catalogStats.templateCount} templates</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/labs/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#181818] px-5 py-3 text-sm font-semibold text-[#f4f4f5] transition-colors duration-300 hover:bg-[#272727] active:scale-[0.98]"
          >
            <span>Open Component Labs</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
