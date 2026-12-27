/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { ReactNode } from 'react';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import lbStatus from '@/data/load-balancer-status.json';
import Reveal from '@/components/home/Reveal';
import LabsWalkthrough from '@/components/home/LabsWalkthrough';

const fmt = (n: number) => n.toLocaleString('en-US');

interface SpecPair {
  label: string;
  value: string;
}

interface RowProps {
  title: string;
  body: string;
  specs: [SpecPair, SpecPair];
  cta: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  visual: ReactNode;
  flip?: boolean;
}

function FeatureRow({ title, body, specs, cta, secondaryCta, visual, flip }: RowProps) {
  return (
    <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <h3 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">{body}</p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-xs text-[#71717a]">{spec.label}</dt>
              <dd className="mt-1 text-sm font-medium text-[#e4e4e7]">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href={cta.href}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5] transition-colors duration-200 hover:text-[#e7b86b]"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#a1a1aa] transition-colors duration-200 hover:text-[#f4f4f5]"
            >
              <span>{secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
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
    <div
      className={`overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] ${className}`}
    >
      {children}
    </div>
  );
}

/* Visual 1: Search & Industry Index */
function SearchVisual() {
  const cats = [...(catalogStats.categoriesMeta || [])]
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);
  const max = cats[0]?.count || 1;
  return (
    <Panel>
      <div className="border-b border-white/[0.07] p-4">
        <Link
          href="/templates/?q=dark%20gold%20architect"
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 transition-colors duration-200 hover:border-white/25"
        >
          <Search className="h-4 w-4 text-[#71717a]" />
          <span className="flex-1 truncate text-sm text-[#f4f4f5]">dark gold architect</span>
          <span className="hidden font-mono text-xs text-[#71717a] sm:inline">
            color · tone · role
          </span>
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
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-white/[0.04]"
              >
                <span className="truncate text-sm text-[#d4d4d8] group-hover:text-white">
                  {c.label}
                </span>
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

/* Visual 3: Agent Kit & MCP Server */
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
          <p className="text-[#71717a]">prompt</p>
          <p className="mt-1 text-sm text-[#f4f4f5]">
            Find a dark portfolio for an infrastructure engineer and start from its source.
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#111114] p-4">
          <p>
            <span className="text-[#e7b86b]">search_templates</span>
            <span className="text-[#71717a]">
              {' '}
              {'{'} query: &quot;dark infrastructure&quot;, limit: 3 {'}'}
            </span>
          </p>
          <ul className="mt-3 space-y-2">
            {picks.map((t) => (
              <li
                key={t.id}
                className="grid grid-cols-[12px_minmax(0,1fr)_auto] items-center gap-3"
              >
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
              <span className="text-[#71717a]">
                {' '}
                {'{'} templateId: &quot;{picks[0].id}&quot; {'}'}
              </span>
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

/* Visual 4: Multi-Host Shards */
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
                <p className="truncate text-sm font-medium text-[#f4f4f5]">
                  {PROVIDER_LABEL[s.provider] || s.provider}
                </p>
                <p className="truncate font-mono text-xs text-[#71717a]">
                  {(s.supportedStacks || []).join(' · ')}
                </p>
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

export default function FeatureRows({ templates }: { templates: any[] }) {
  return (
    <section aria-labelledby="features-heading" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-6">
      <Reveal className="max-w-[680px]">
        <h2 id="features-heading" className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-5xl">
          Built for browsing, customizing, and shipping
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
          Search across colors and layouts extracted from real source files, test components in a live
          sandbox, and expose the entire catalog to coding agents.
        </p>
      </Reveal>

      <div className="mt-20 space-y-24 lg:space-y-32">
        <FeatureRow
          title="Search by color, layout, or role"
          body={`Type a job title, palette, or design style. Search indexes colors, typography, and layout traits pulled directly from all ${catalogStats.templateCount} templates and corrects common typos automatically.`}
          specs={[
            { label: 'Coverage', value: `${catalogStats.industryCount} industries · 372 canonical roles` },
            { label: 'Preview modes', value: 'Adaptive grid + full modal' },
          ]}
          cta={{ href: '/templates/', label: 'Open template directory' }}
          visual={<SearchVisual />}
        />

        <div className="space-y-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                {`Assemble missing sections from ${fmt(componentsMeta.totalPieces)} components`}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">
                Watch the real Visual Page Studio pipeline swap templates, tune accent tokens, and
                insert sections inside a sandboxed live preview. Pause to click directly or open
                the active workspace in Labs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <dl className="flex gap-6 text-xs">
                <div>
                  <dt className="text-[#71717a]">Library depth</dt>
                  <dd className="mt-1 font-medium text-[#e4e4e7]">
                    {componentsMeta.categoryCount} categories · {catalogStats.packCount} packs
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717a]">Export formats</dt>
                  <dd className="mt-1 font-medium text-[#e4e4e7]">7 formats incl. React &amp; Next.js</dd>
                </div>
              </dl>
              <Link
                href="/labs/?mode=studio"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f4f5] transition-colors hover:text-[#e7b86b]"
              >
                <span>Open Visual Page Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <LabsWalkthrough />
        </div>

        <FeatureRow
          title="Connect your editor via local MCP"
          body="A zero-dependency stdio MCP server ships inside the repository. Wire it into Claude Code, Cursor, VS Code, Windsurf, or Antigravity so your agent inspects real templates and design rules instead of guessing."
          specs={[
            { label: 'Server tools', value: '6 read and recommendation tools' },
            { label: 'Agent Kit docs', value: '8 skills · 6 prompts · 4 recipes' },
          ]}
          cta={{ href: '/agent-kit/', label: 'View Agent Kit and MCP setup' }}
          visual={<AgentVisual templates={templates} />}
        />

        <FeatureRow
          flip
          title="Isolated free hosting shards and browser tools"
          body={`Static HTML sits on GitHub Pages, Next.js runs on Vercel, Vue and React deploy to Netlify, and Firebase Hosting serves interactive React and 3D demos. ${catalogStats.toolCount} offline-ready browser tools cover SVG generation, shaders, and type scales.`}
          specs={[
            { label: 'Deploy routing', value: 'Per-shard GitHub Actions CI' },
            { label: 'Browser utilities', value: `${catalogStats.toolCount} standalone dev tools` },
          ]}
          cta={{ href: '/info/', label: 'Inspect hosting architecture' }}
          secondaryCta={{ href: '/tools/', label: `Open ${catalogStats.toolCount} browser tools` }}
          visual={<HostingVisual />}
        />
      </div>
    </section>
  );
}
