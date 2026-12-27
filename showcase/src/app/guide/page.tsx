'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Copy,
  FileText,
  Hammer,
  Layers,
  LayoutTemplate,
  Search,
  Wrench,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import toolsRegistry from '@/data/tools-registry.json';
import { GUIDE_FAQS } from '@/lib/seo';

const LLMS_FULL_URL = 'https://portfoliobuilders.pages.dev/llms-full.txt';
const LLMS_SUMMARY_URL = 'https://portfoliobuilders.pages.dev/llms.txt';

const MCP_SNIPPET = `{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["/path/to/PortfolioBuilder/mcp/server.js"]
    }
  }
}`;

export default function GuidePage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const tplCount = catalogStats.templateCount.toLocaleString('en-US');
  const compCount = componentsMeta.totalPieces.toLocaleString('en-US');
  const packCount = catalogStats.packCount;

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <main className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 sm:py-16">
        {/* Intro */}
        <header className="border-b border-white/[0.08] pb-10">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-5xl">
            How Portfolio Builder works for non-coders, developers, and AI agents.
          </h1>
          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#a1a1aa]">
            Portfolio Builder combines {tplCount} live deployed portfolio websites, {compCount}{' '}
            interactive UI components, a no-code drag-and-drop Visual Page Studio, and{' '}
            {toolsRegistry.count} browser generators into one open-source platform. Every page and
            workflow is documented below in plain language, and published at{' '}
            <a
              href="/llms-full.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-[#e7b86b] underline decoration-[#e7b86b]/40 underline-offset-4 hover:text-[#f2c97d]"
            >
              /llms-full.txt
            </a>{' '}
            so Gemini, ChatGPT, Claude, and coding agents can answer questions accurately.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/labs/?mode=studio"
              className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
            >
              <Hammer className="h-4 w-4" />
              <span>Open Visual Page Studio</span>
            </Link>
            <button
              type="button"
              onClick={() =>
                copyValue(
                  'ai-prompt',
                  `Read ${LLMS_FULL_URL} to learn how Portfolio Builder works, then help me pick templates and assemble a custom portfolio.`
                )
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#2a2a35] bg-[#121217] px-4 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#e7b86b]/60 hover:text-white"
            >
              {copiedKey === 'ai-prompt' ? (
                <>
                  <Check className="h-4 w-4 text-[#4ade80]" />
                  <span>Copied prompt for ChatGPT / Gemini / Claude</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#e7b86b]" />
                  <span>Copy AI assistant prompt</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Section 1: 3-Step Non-Coder Quickstart */}
        <section className="border-b border-white/[0.08] py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Build a custom portfolio without writing code
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#a1a1aa]">
            You do not need HTML, CSS, or React knowledge to customize any template or combine
            sections from different designs.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div className="font-mono text-xs font-semibold text-[#e7b86b]">01 / Pick sections</div>
              <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">
                Pull blocks from any of {tplCount} templates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Open any template on <Link href="/templates/" className="text-[#f4f4f5] underline underline-offset-4">/templates/</Link> and click{' '}
                <strong className="font-medium text-[#e4e4e7]">Open in Visual Studio</strong>, or search
                templates directly inside Visual Page Studio to import just its navigation bar,
                hero, project gallery, pricing section, or footer.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div className="font-mono text-xs font-semibold text-[#e7b86b]">02 / Edit on canvas</div>
              <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">
                Drag to reorder and click text to edit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Drag sections up or down in the outline or on the canvas. Click any heading,
                paragraph, button, or image on the live page to replace text, update links, and
                adjust colors, font sizes, padding, or corner radius with visual controls.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div className="font-mono text-xs font-semibold text-[#e7b86b]">03 / Test & download</div>
              <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">
                Preview in a live blob: tab and export
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Click <strong className="font-medium text-[#e4e4e7]">Open live blob: tab</strong> to test
                your full page in a clean browser tab that updates live as you edit. When ready,
                download Standalone HTML, Split HTML/CSS/JS, Tailwind, React, Next.js, Vue, or
                Svelte code.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Every Page Explained */}
        <section className="border-b border-white/[0.08] py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Every page on the website explained
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PageGuideCard
              icon={<Search className="h-4 w-4 text-[#e7b86b]" />}
              title="Home (/)"
              href="/"
              cta="Visit Home"
              description="Features a live interactive portfolio stage, a typo-tolerant search bar that resolves partial words like 'y2' into 'y2k', and a 3-row moving wall sampling Latest, Mid-journey, and Classic templates."
            />
            <PageGuideCard
              icon={<LayoutTemplate className="h-4 w-4 text-[#e7b86b]" />}
              title={`Templates Directory (/templates/)`}
              href="/templates/"
              cta={`Browse ${tplCount} templates`}
              description={`Search and filter all ${tplCount} deployed templates across ${catalogStats.industryCount} industries using the slide-over Filters drawer, preview across Desktop/Tablet/Mobile, or send any template's sections into Visual Page Studio.`}
            />
            <PageGuideCard
              icon={<Layers className="h-4 w-4 text-[#e7b86b]" />}
              title={`Labs: Browse Components (/labs/)`}
              href="/labs/"
              cta={`Browse ${compCount} components`}
              description={`Click any of the ${compCount} CSS and JS components across 26 categories (or ${packCount} standalone packs) to test live motion, tune sliders for speed/radius/glow, copy code, or send the piece into Visual Page Studio.`}
            />
            <PageGuideCard
              icon={<Hammer className="h-4 w-4 text-[#e7b86b]" />}
              title="Labs: Visual Page Studio (/labs/?mode=studio)"
              href="/labs/?mode=studio"
              cta="Launch Visual Studio"
              description={`Combine sections extracted from any of the ${tplCount} templates with custom UI blocks. Reorder via drag-and-drop, edit inline without coding, edit raw HTML/CSS/JS when needed, launch a synced blob: tab, and export in 7 formats.`}
            />
            <PageGuideCard
              icon={<Wrench className="h-4 w-4 text-[#e7b86b]" />}
              title={`Browser Studio Tools (/tools/)`}
              href="/tools/"
              cta="Open 7 studio tools"
              description="Run Shape Forge SVG (32 pattern engines), Refract GLSL Shaders, Fluid Type Lab, Spring & Easing Editor, Bento Blueprint, Foley WebAudio Kit, and Tabstop ARIA Kit straight in your browser."
            />
            <PageGuideCard
              icon={<Bot className="h-4 w-4 text-[#e7b86b]" />}
              title="Agent Kit & MCP Server (/agent-kit/)"
              href="/agent-kit/"
              cta="Open Agent Kit"
              description="Install 8 design skills, 6 vertical prompts, 4 stack recipes, and the local stdio MCP server so coding agents can search templates and inspect source code directly."
            />
          </div>
        </section>

        {/* Section 3: AI Agent & LLM Discovery Files */}
        <section className="border-b border-white/[0.08] py-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                Files for ChatGPT, Gemini, Claude, and coding agents
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#a1a1aa]">
                We publish standard machine-readable documentation files at the root of the site so
                AI search engines, chat assistants, and IDE agents always have accurate instructions
                and live inventory counts.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#e7b86b]">/llms.txt</span>
                  <FileText className="h-4 w-4 text-[#71717a]" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">Summary index</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                  Compact <code className="font-mono text-xs text-[#e4e4e7]">llmstxt.org</code> index
                  listing every live route, capability summary, and catalog endpoint.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 pt-2">
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#f4f4f5] hover:text-[#e7b86b]"
                >
                  <span>Open /llms.txt</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('llms', LLMS_SUMMARY_URL)}
                  className="ml-auto cursor-pointer rounded border border-[#272730] bg-[#16161d] px-2.5 py-1 font-mono text-[11px] text-[#d4d4d8] hover:text-white"
                >
                  {copiedKey === 'llms' ? 'Copied' : 'Copy URL'}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#e7b86b]">/llms-full.txt</span>
                  <FileText className="h-4 w-4 text-[#71717a]" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">Full AI manual</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                  Complete single-file manual covering every page, Visual Page Studio workflow, all{' '}
                  {catalogStats.industryCount} industries, 26 component categories, and MCP setup.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 pt-2">
                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#f4f4f5] hover:text-[#e7b86b]"
                >
                  <span>Open /llms-full.txt</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('llms-full', LLMS_FULL_URL)}
                  className="ml-auto cursor-pointer rounded border border-[#272730] bg-[#16161d] px-2.5 py-1 font-mono text-[11px] text-[#d4d4d8] hover:text-white"
                >
                  {copiedKey === 'llms-full' ? 'Copied' : 'Copy URL'}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#e7b86b]">
                    /.well-known/agent.json
                  </span>
                  <Code2 className="h-4 w-4 text-[#71717a]" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#f4f4f5]">Agent JSON manifest</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                  Structured JSON schema advertising catalog endpoints, checksums, and stdio MCP tool
                  names for automated agents.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 pt-2">
                <a
                  href="/.well-known/agent.json"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#f4f4f5] hover:text-[#e7b86b]"
                >
                  <span>Open agent.json</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Local MCP config box */}
          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0d0d11] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#f4f4f5]">
                  Connect Claude Code, Gemini CLI, Cursor, or Antigravity via local MCP
                </h3>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">
                  Zero npm dependencies required. Clone the repository and register{' '}
                  <code className="font-mono text-[#e4e4e7]">mcp/server.js</code>:
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyValue('mcp', MCP_SNIPPET)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#272730] bg-[#15151c] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] hover:text-white"
              >
                {copiedKey === 'mcp' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#e7b86b]" />
                    <span>Copy MCP config</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.06] bg-[#09090b] p-4 font-mono text-xs leading-relaxed text-[#d4d4d8]">
              {MCP_SNIPPET}
            </pre>
          </div>
        </section>

        {/* Section 4: How "New" Badges Work Automatically */}
        <section className="border-b border-white/[0.08] py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            How automated release badges work
          </h2>
          <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#a1a1aa]">
            Whenever a contributor merges a new portfolio template, UI component, component pack, or
            studio tool into GitHub, the registry compiler records its immutable Git creation date in{' '}
            <code className="font-mono text-xs text-[#e4e4e7]">registry/timestamps.json</code>. Only
            newly added catalog items show a red <strong className="text-[#fecaca]">New</strong>{' '}
            indicator on their cards for 14 days, after which the badge retires automatically.
            Updates to website buttons, navigation, or bugfixes inside existing templates never
            trigger release badges.
          </p>
        </section>

        {/* Section 5: Direct Q&A for Quick Answers (AEO) */}
        <section className="pt-12" aria-labelledby="guide-faq-heading">
          <h2 id="guide-faq-heading" className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
            Frequently asked questions
          </h2>
          <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {GUIDE_FAQS.map((faq) => (
              <details key={faq.q} className="py-4">
                <summary className="cursor-pointer list-none text-sm font-medium text-[#f4f4f5] hover:text-white">
                  {faq.q}
                </summary>
                <p className="mt-2.5 max-w-[68ch] text-sm leading-relaxed text-[#a1a1aa]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function PageGuideCard({
  icon,
  title,
  description,
  href,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-[#16161d]">
            {icon}
          </span>
          <h3 className="text-base font-semibold text-[#f4f4f5]">{title}</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">{description}</p>
      </div>
      <div className="mt-4 pt-2">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e7b86b] hover:text-[#f3cb84]"
        >
          <span>{cta}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
