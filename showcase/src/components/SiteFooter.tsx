import Link from 'next/link';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

const REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';

const FOOTER_COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Templates', href: '/templates/' },
      { label: 'Component Labs', href: '/labs/' },
      { label: 'Agent Kit', href: '/agent-kit/' },
      { label: 'Dev tools', href: '/tools/' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Overview', href: '/info/' },
      { label: 'Admin', href: '/admin/' },
      { label: 'GitHub', href: REPO, external: true },
      { label: 'Contribute', href: `${REPO}/blob/main/CONTRIBUTING.md`, external: true },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Code of conduct', href: `${REPO}/blob/main/CODE_OF_CONDUCT.md`, external: true },
      { label: 'Report an issue', href: `${REPO}/issues`, external: true },
      { label: 'MIT license', href: `${REPO}/blob/main/LICENSE`, external: true },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-5 py-16 sm:px-6 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <p className="text-base font-semibold text-[#f4f4f5]">Portfolio Builder</p>
          <p className="mt-3 max-w-[360px] text-sm text-[#a1a1aa]">
            {catalogStats.templateCount} open source portfolio templates and{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} UI components, free to fork and publish.
          </p>
        </div>
        {FOOTER_COLS.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="text-sm font-medium text-[#f4f4f5]">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  {'external' in l && l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#a1a1aa] transition-colors duration-300 hover:text-[#f4f4f5]"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="text-sm text-[#a1a1aa] transition-colors duration-300 hover:text-[#f4f4f5]"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] px-5 py-6 text-xs text-[#71717a] sm:px-6">
        <span>MIT licensed. Built in the open on GitHub.</span>
        <span className="font-mono">catalog {catalogStats.checksum}</span>
      </div>
    </footer>
  );
}
