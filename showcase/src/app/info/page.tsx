/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import templates from '@/data/templates.json';
import componentsMeta from '@/data/components-meta.json';

type Template = (typeof templates)[number];

const PLATFORM_LABELS: Record<string, string> = {
  'github-pages': 'GitHub Pages',
  vercel: 'Vercel',
  netlify: 'Netlify',
  cloudflare: 'Cloudflare Pages',
  'cloudflare-pages': 'Cloudflare Pages',
  firebase: 'Firebase',
};

const STACK_COLORS: Record<string, string> = {
  html: '#e44d26',
  react: '#61dafb',
  vue: '#42b883',
  nextjs: '#f4f4f5',
};

const STACK_LABELS: Record<string, string> = {
  html: 'HTML/CSS/JS',
  react: 'React',
  vue: 'Vue',
  nextjs: 'Next.js',
};

export default function InfoPage() {
  const [sortCol, setSortCol] = useState<string>('total');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const analysis = useMemo(() => {
    const genreMap: Record<string, Record<string, number>> = {};
    const stackMap: Record<string, number> = {};
    const platformMap: Record<string, number> = {};
    const stackPlatformMap: Record<string, number> = {};

    templates.forEach((t: Template) => {
      const parts = t.path.split('/');
      const stack = (t as any).framework || (parts[0] === 'templates' ? parts[2] : parts[1]) || 'unknown';
      const platform = (t as any).deployment?.provider || (t as any).platform || 'unknown';
      const genre = t.category || parts[3] || 'unknown';

      if (!genreMap[genre]) genreMap[genre] = {};
      genreMap[genre][stack] = (genreMap[genre][stack] || 0) + 1;

      stackMap[stack] = (stackMap[stack] || 0) + 1;
      platformMap[platform] = (platformMap[platform] || 0) + 1;

      const key = `${stack}/${platform}`;
      stackPlatformMap[key] = (stackPlatformMap[key] || 0) + 1;
    });

    const genreRows = Object.entries(genreMap)
      .map(([genre, stacks]) => ({
        genre,
        html: stacks.html || 0,
        react: stacks.react || 0,
        vue: stacks.vue || 0,
        nextjs: stacks.nextjs || 0,
        total: Object.values(stacks).reduce((a, b) => a + b, 0),
      }))
      .sort((a, b) => {
        const av = (a as any)[sortCol];
        const bv = (b as any)[sortCol];
        if (typeof av === 'string') {
          return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
        }
        return sortDir === 'asc' ? av - bv : bv - av;
      });

    return { genreRows, stackMap, platformMap, stackPlatformMap, total: templates.length };
  }, [sortCol, sortDir]);

  const handleSort = (col: string) => {
    if (sortCol === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortCol(col);
      setSortDir('desc');
    }
  };

  const sortIndicator = (col: string) =>
    sortCol === col ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <main className="mx-auto max-w-[1400px] px-5 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1f1f24] pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              Architecture and catalog overview
            </h1>
            <p className="mt-2 max-w-[64ch] text-sm text-[#a1a1aa]">
              Live inventory generated directly from <code className="font-mono text-[#e4e4e7]">templates.json</code> and{' '}
              <code className="font-mono text-[#e4e4e7]">components-meta.json</code> at build time.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-[#24242c] bg-[#111114] px-3.5 py-2 text-xs font-medium text-[#e4e4e7] hover:border-[#3f3f4a]"
            >
              Browse templates
            </Link>
            <Link
              href="/components/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3.5 py-2 text-xs font-medium text-[#09090b] hover:bg-white"
            >
              <span>Open components</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Summary Metrics */}
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <MetricCard label="Portfolio templates" value={analysis.total.toLocaleString('en-US')} />
          <MetricCard label="Industries" value={String(analysis.genreRows.length)} />
          <MetricCard label="Hosting providers" value={String(Object.keys(analysis.platformMap).length)} />
          <MetricCard
            label="UI component pieces"
            value={componentsMeta.totalPieces.toLocaleString('en-US')}
          />
          <MetricCard label="Component categories" value={String(componentsMeta.categoryCount)} />
          <MetricCard
            label="Palettes & symbols"
            value={String(componentsMeta.paletteCount + componentsMeta.symbolCount)}
          />
        </dl>

        {/* Genre x Stack Distribution */}
        <section className="mt-12">
          <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
            Industry by stack distribution
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#1f1f24] bg-[#111114]">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#1f1f24] text-left text-xs text-[#a1a1aa]">
                  <th
                    onClick={() => handleSort('genre')}
                    className="cursor-pointer px-4 py-3 font-medium hover:text-[#f4f4f5]"
                  >
                    Industry{sortIndicator('genre')}
                  </th>
                  <th
                    onClick={() => handleSort('html')}
                    className="cursor-pointer px-4 py-3 text-right font-medium hover:text-[#f4f4f5]"
                  >
                    HTML{sortIndicator('html')}
                  </th>
                  <th
                    onClick={() => handleSort('react')}
                    className="cursor-pointer px-4 py-3 text-right font-medium hover:text-[#f4f4f5]"
                  >
                    React{sortIndicator('react')}
                  </th>
                  <th
                    onClick={() => handleSort('vue')}
                    className="cursor-pointer px-4 py-3 text-right font-medium hover:text-[#f4f4f5]"
                  >
                    Vue{sortIndicator('vue')}
                  </th>
                  <th
                    onClick={() => handleSort('nextjs')}
                    className="cursor-pointer px-4 py-3 text-right font-medium hover:text-[#f4f4f5]"
                  >
                    Next.js{sortIndicator('nextjs')}
                  </th>
                  <th
                    onClick={() => handleSort('total')}
                    className="cursor-pointer px-4 py-3 text-right font-medium hover:text-[#f4f4f5]"
                  >
                    Total{sortIndicator('total')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a20] font-mono text-xs tabular-nums">
                {analysis.genreRows.map((row) => (
                  <tr key={row.genre} className="hover:bg-[#15151a]">
                    <td className="px-4 py-2.5 font-sans text-sm capitalize text-[#e4e4e7]">
                      {row.genre.replace(/-/g, ' ')}
                    </td>
                    <td className="px-4 py-2.5 text-right text-[#d4d4d8]">{row.html || '-'}</td>
                    <td className="px-4 py-2.5 text-right text-[#d4d4d8]">{row.react || '-'}</td>
                    <td className="px-4 py-2.5 text-right text-[#d4d4d8]">{row.vue || '-'}</td>
                    <td className="px-4 py-2.5 text-right text-[#d4d4d8]">{row.nextjs || '-'}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#f4f4f5]">
                      {row.total}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-[#2c2c35] bg-[#0e0e12] font-semibold text-[#f4f4f5]">
                  <td className="px-4 py-3 font-sans text-sm">Total</td>
                  <td className="px-4 py-3 text-right">
                    {analysis.genreRows.reduce((s, r) => s + r.html, 0)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {analysis.genreRows.reduce((s, r) => s + r.react, 0)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {analysis.genreRows.reduce((s, r) => s + r.vue, 0)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {analysis.genreRows.reduce((s, r) => s + r.nextjs, 0)}
                  </td>
                  <td className="px-4 py-3 text-right">{analysis.total}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Platform & Stack Routing */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
              Hosting platform distribution
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Object.entries(analysis.platformMap)
                .sort((a, b) => b[1] - a[1])
                .map(([platform, count]) => (
                  <div
                    key={platform}
                    className="flex items-center justify-between rounded-xl border border-[#1f1f24] bg-[#111114] px-5 py-4"
                  >
                    <div>
                      <div className="text-xs text-[#a1a1aa]">
                        {PLATFORM_LABELS[platform] || platform}
                      </div>
                      <div className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
                        {count}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#71717a] tabular-nums">
                      {((count / analysis.total) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
            </div>
          </div>

          <div>
            <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
              Stack by platform matrix
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#1f1f24] bg-[#111114]">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#1f1f24] text-left text-xs text-[#a1a1aa]">
                    <th className="px-4 py-3 font-medium">Target</th>
                    <th className="px-4 py-3 text-right font-medium">Count</th>
                    <th className="px-4 py-3 text-right font-medium">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a20] font-mono text-xs tabular-nums">
                  {Object.entries(analysis.stackPlatformMap)
                    .sort((a, b) => b[1] - a[1])
                    .map(([combo, count]) => {
                      const [stack, platform] = combo.split('/');
                      return (
                        <tr key={combo}>
                          <td className="px-4 py-3 font-sans text-sm text-[#e4e4e7]">
                            <span
                              className="mr-2 inline-block h-2 w-2 rounded-full"
                              style={{ backgroundColor: STACK_COLORS[stack] || '#a1a1aa' }}
                            />
                            {STACK_LABELS[stack] || stack} to {PLATFORM_LABELS[platform] || platform}
                          </td>
                          <td className="px-4 py-3 text-right text-[#f4f4f5]">{count}</td>
                          <td className="px-4 py-3 text-right text-[#a1a1aa]">
                            {((count / analysis.total) * 100).toFixed(1)}%
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Canonical 6-Level Taxonomy */}
        <section className="mt-12">
          <h2 className="border-b border-[#1f1f24] pb-3 text-lg font-semibold tracking-tight">
            Canonical 6-level repository layout
          </h2>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-[#1f1f24] bg-[#111114] p-5 font-mono text-xs leading-7 text-[#d4d4d8]">
{`templates/
  <rendering>/       static | ssr | edge
    <stack>/         html | react | vue | nextjs
      <category>/    18 registered industries
        <role>/      canonical role slug from registry/roles.json
          <slug>/    index.html, template.json, README.md, run.bat

showcase/public/effects-shelf/
  index.html         5,965 live CSS & JS components, Page Lab, 232 CC0 symbols`}
          </pre>
        </section>
      </main>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#1f1f24] bg-[#111114] p-4">
      <dt className="text-xs text-[#71717a]">{label}</dt>
      <dd className="mt-1.5 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
        {value}
      </dd>
    </div>
  );
}
