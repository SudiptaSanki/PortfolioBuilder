/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import { ArrowRight, Check, Search } from 'lucide-react';
import type { ReactNode } from 'react';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import lbStatus from '@/data/load-balancer-status.json';
import { COMPONENT_GROUPS } from '@/lib/componentTaxonomy';
import Reveal from '@/components/home/Reveal';

const fmt = (n: number) => n.toLocaleString('en-US');

/* ---------- Shared row layout ---------- */

interface RowProps {
  path: string;
  title: string;
  body: string;
  points: string[];
  cta: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  visual: ReactNode;
  flip?: boolean;
}

function FeatureRow({ path, title, body, points, cta, secondaryCta, visual, flip }: RowProps) {
  return (
    <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <p className="font-mono text-xs text-[#71717a]">{path}</p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">{title}</h3>
        <p className="mt-4 text-base text-[#a1a1aa]">{body}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-sm text-[#d4d4d8]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e7b86b]" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href={cta.href}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5] transition-colors duration-300 hover:text-[#e7b86b]"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#a1a1aa] transition-colors duration-300 hover:text-[#f4f4f5]"
            >
              <span>{secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>{visual}</div>
    </Reveal>
  );
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] ${className}`}>{children}</div>
  );
}

/* ---------- Visual 1: search + industries (real counts) ---------- */

function SearchVisual() {
  const cats = [...(catalogStats.categoriesMeta || [])].sort((a, b) => b.count - a.count).slice(0, 7);
  const max = cats[0]?.count || 1;
  return (
    <Panel>
      <div className="border-b border-white/[0.07] p-4">
        <Link
          href="/templates/?q=dark%20gold%20architect"
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 transition-colors duration-300 hover:border-white/20"
        >
          <Search className="h-4 w-4 text-[#71717a]" />
          <span className="flex-1 truncate text-sm text-[#f4f4f5]">dark gold architect</span>
          <span className="hidden font-mono text-xs text-[#71717a] sm:inline">color · tone · role</span>
        </Link>
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium text-[#f4f4f5]">Templates by industry</p>
          <p className="font-mono text-xs text-[#71717a]">
            {catalogStats.industryCount} industries
          </p>
        </div>
        <ul className="mt-4 space-y-1">
          {cats.map((c, i) => (
            <li key={c.id}>
              <Link
                href={`/templates/?category=${encodeURIComponent(c.id)}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-lg px-3 py-2 transition-colors duration-300 hover:bg-white/[0.04]"
              >
                <span className="truncate text-sm text-[#d4d4d8] group-hover:text-white">{c.label}</span>
                <span className="font-mono text-xs tabular-nums text-[#a1a1aa]">{c.count}</span>
                <span className="col-span-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${Math.max(4, (c.count / max) * 100)}%`,
                      backgroundColor: i === 0 ? '#e7b86b' : 'rgba(244,244,245,0.32)',
                    }}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

/* ---------- Visual 2: Labs editor (real group counts + export formats) ---------- */

function LabsVisual() {
  const catCount = new Map<string, number>(
    (componentsMeta.categories || []).map((c: any) => [c.name, c.count])
  );
  const groups = COMPONENT_GROUPS.map((g) => ({
    id: g.id,
    label: g.label,
    count: g.subcategories.reduce((n, s) => n + (catCount.get(s.shelfCat) || 0), 0),
  }));
  const formats: string[] = componentsMeta.exportFormats || [];
  const words = ['Interfaces', 'with', 'weight'];

  return (
    <Panel>
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex gap-4 font-mono text-xs">
          <span className="text-[#f4f4f5]">index.html</span>
          <span className="text-[#71717a]">styles.css</span>
          <span className="hidden text-[#71717a] sm:inline">main.js</span>
        </div>
        <span className="font-mono text-xs text-[#71717a]">Sandbox Builder</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12">
        {/* Group list */}
        <ul className="hidden border-r border-white/[0.07] p-3 sm:col-span-4 sm:block">
          {groups.map((g, i) => (
            <li
              key={g.id}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs ${
                i === 0 ? 'bg-[#1f1f1f] text-[#f4f4f5]' : 'text-[#a1a1aa]'
              }`}
            >
              <span className="truncate">{g.label}</span>
              <span className="ml-2 font-mono tabular-nums text-[#71717a]">{fmt(g.count)}</span>
            </li>
          ))}
        </ul>

        {/* Code + live preview */}
        <div className="sm:col-span-8">
          <pre className="overflow-x-auto border-b border-white/[0.07] p-4 font-mono text-xs leading-relaxed text-[#a1a1aa]">
            <code>
              <span className="text-[#71717a]">{'<'}</span>
              <span className="text-[#e7b86b]">h1</span>
              <span className="text-[#d4d4d8]"> data-split</span>
              <span className="text-[#71717a]">=</span>
              <span className="text-[#a3c9a8]">&quot;words&quot;</span>
              <span className="text-[#71717a]">{'>'}</span>
              <span className="text-[#f4f4f5]">Interfaces with weight</span>
              <span className="text-[#71717a]">{'</'}</span>
              <span className="text-[#e7b86b]">h1</span>
              <span className="text-[#71717a]">{'>'}</span>
              {'\n'}
              <span className="text-[#71717a]">{'<'}</span>
              <span className="text-[#e7b86b]">article</span>
              <span className="text-[#d4d4d8]"> class</span>
              <span className="text-[#71717a]">=</span>
              <span className="text-[#a3c9a8]">&quot;tilt-card&quot;</span>
              <span className="text-[#71717a]">{'>'}</span>
              <span className="text-[#71717a]">…</span>
              <span className="text-[#71717a]">{'</'}</span>
              <span className="text-[#e7b86b]">article</span>
              <span className="text-[#71717a]">{'>'}</span>
            </code>
          </pre>
          <div className="bg-[#09090b] p-6">
            <p className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
              {words.map((w, i) => (
                <span key={w} className="mr-2 inline-block" style={{ opacity: 1 - i * 0.22 }}>
                  {w}
                </span>
              ))}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#181818] p-4">
                <p className="text-xs text-[#71717a]">Hover reveal card</p>
                <p className="mt-1 text-sm font-medium text-[#f4f4f5]">Card effects</p>
              </div>
              <div className="rounded-xl border border-[#e7b86b]/40 bg-[#181818] p-4">
                <p className="text-xs text-[#71717a]">Split word reveal</p>
                <p className="mt-1 text-sm font-medium text-[#f4f4f5]">Text effects</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] px-4 py-3 text-xs text-[#71717a]">
        <span className="text-[#a1a1aa]">Export as</span>
        {formats.map((f) => (
          <span key={f} className="font-mono">
            {f}
          </span>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- Visual 3: agent transcript (real tool names, real template ids) ---------- */

function AgentVisual({ templates }: { templates: any[] }) {
  const picks = templates
    .filter((t) => t.palette && parseInt(String(t.palette.bg).slice(1, 3), 16) < 40)
    .filter((t) => ['technical', 'engineering'].includes(t.category))
    .slice(0, 3);
  const clients = ['Antigravity', 'Claude Code', 'Cursor', 'VS Code', 'Windsurf'];

  return (
    <Panel className="bg-[#0b0b0d]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <span className="font-mono text-xs text-[#a1a1aa]">agent session</span>
        <span className="font-mono text-xs text-[#71717a]">node mcp/server.js</span>
      </div>
      <div className="space-y-5 p-4 font-mono text-xs leading-relaxed sm:p-6">
        <div>
          <p className="text-[#71717a]">you</p>
          <p className="mt-1 text-sm text-[#f4f4f5]">Find a dark portfolio for an infrastructure engineer and start from its code.</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
          <p>
            <span className="text-[#e7b86b]">search_templates</span>
            <span className="text-[#71717a]"> {'{'} query: &quot;dark infrastructure&quot;, limit: 3 {'}'}</span>
          </p>
          <ul className="mt-3 space-y-2">
            {picks.map((t) => (
              <li key={t.id} className="grid grid-cols-[12px_minmax(0,1fr)_auto] items-center gap-3">
                <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: t.palette.accent }} />
                <span className="truncate text-[#d4d4d8]">{t.id}</span>
                <span className="hidden text-[#71717a] sm:inline">{t.role}</span>
              </li>
            ))}
          </ul>
        </div>

        {picks[0] && (
          <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
            <p>
              <span className="text-[#e7b86b]">get_template_code</span>
              <span className="text-[#71717a]"> {'{'} templateId: &quot;{picks[0].id}&quot; {'}'}</span>
            </p>
            <p className="mt-3 text-[#a1a1aa]">template.json · index.html · styles.css · main.js</p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] px-4 py-3 text-xs text-[#71717a]">
        <span className="text-[#a1a1aa]">Works with</span>
        {clients.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- Visual 4: hosting shards (from load-balancer snapshot) ---------- */

const PROVIDER_LABEL: Record<string, string> = {
  'github-pages': 'GitHub Pages',
  'cloudflare-pages': 'Cloudflare Pages',
  netlify: 'Netlify',
  vercel: 'Vercel',
  firebase: 'Firebase Hosting',
  'cloudflare-workers': 'Cloudflare Workers',
};

function HostingVisual() {
  const shards = [...(lbStatus.shards || [])].sort((a: any, b: any) => {
    if (a.activationState !== b.activationState) return a.activationState === 'live' ? -1 : 1;
    return (b.current?.templates || 0) - (a.current?.templates || 0);
  });
  return (
    <Panel>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-4 border-b border-white/[0.07] px-4 py-3 text-xs text-[#71717a] sm:px-6">
        <span>Host</span>
        <span className="text-right">Templates</span>
        <span className="w-14 text-right">Status</span>
      </div>
      <ul>
        {shards.map((s: any) => {
          const live = s.activationState === 'live';
          return (
            <li
              key={s.id}
              className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 border-b border-white/[0.05] px-4 py-3 last:border-b-0 sm:px-6"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#f4f4f5]">{PROVIDER_LABEL[s.provider] || s.provider}</p>
                <p className="truncate font-mono text-xs text-[#71717a]">{(s.supportedStacks || []).join(' · ')}</p>
              </div>
              <span className="text-right font-mono text-sm tabular-nums text-[#d4d4d8]">
                {fmt(s.current?.templates || 0)}
              </span>
              <span className={`w-14 text-right text-xs ${live ? 'text-[#a3c9a8]' : 'text-[#71717a]'}`}>
                {live ? 'Live' : 'Ready'}
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

/* ---------- Section ---------- */

export default function FeatureRows({ templates }: { templates: any[] }) {
  return (
    <section aria-labelledby="features-heading" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
      <Reveal className="max-w-[680px]">
        <h2 id="features-heading" className="text-4xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
          Everything around the template, too
        </h2>
        <p className="mt-4 text-lg text-[#a1a1aa]">
          Search that understands design words, a component lab for the sections you still need, and a server that
          hands all of it to your coding agent.
        </p>
      </Reveal>

      <div className="mt-20 space-y-24 lg:space-y-32">
        <FeatureRow
          path="/templates/"
          title="Search the way you would describe a site"
          body={`Type a color, a mood, or a job title. Search reads the colors, layouts, and styles pulled from the code of all ${catalogStats.templateCount} templates, and it forgives typos.`}
          points={[
            'Preview any template on desktop, tablet, or phone before you open it',
            `Filter by ${catalogStats.industryCount} industries and hundreds of specific roles`,
            'Open the live site or jump straight to its source on GitHub',
          ]}
          cta={{ href: '/templates/', label: 'Search templates' }}
          visual={<SearchVisual />}
        />

        <FeatureRow
          flip
          path="/labs/"
          title={`Build missing sections from ${fmt(componentsMeta.totalPieces)} components`}
          body="Browse text effects, backgrounds, galleries, cards, and 3D pieces in six groups. Drop them into the Sandbox Builder, edit HTML, CSS, and JS live, and watch the console as you go."
          points={[
            'Switch between desktop, tablet, and mobile viewports while you edit',
            `Export a standalone HTML file or a React component`,
            `${componentsMeta.categoryCount} categories and ${catalogStats.packCount} standalone component packs`,
          ]}
          cta={{ href: '/labs/', label: 'Open Component Labs' }}
          visual={<LabsVisual />}
        />

        <FeatureRow
          path="/agent-kit/"
          title="Let your coding agent read the catalog"
          body="A small MCP server ships with the repo. Point your editor at it and your agent can search templates, read their source, look up components, and follow written design skills."
          points={[
            'Six tools, no dependencies, runs locally over stdio',
            'Eight design skills, six page prompts, and four page recipes',
            'Config snippets for five editors and agent tools',
          ]}
          cta={{ href: '/agent-kit/', label: 'Connect the MCP server' }}
          visual={<AgentVisual templates={templates} />}
        />

        <FeatureRow
          flip
          path="/info/"
          title="Every template runs on a free host"
          body="Each template deploys to a host that suits its stack. Static HTML sits on GitHub Pages, Next.js on Vercel, and Vue or React builds on Netlify. A deploy only touches the hosts whose templates changed."
          points={[
            'Live preview links for every template',
            'New hosts can be added without moving existing sites',
            'Your copy deploys anywhere that serves static files',
          ]}
          cta={{ href: '/info/', label: 'See how hosting works' }}
          secondaryCta={{ href: '/tools/', label: `Open ${catalogStats.toolCount} browser tools` }}
          visual={<HostingVisual />}
        />
      </div>
    </section>
  );
}
