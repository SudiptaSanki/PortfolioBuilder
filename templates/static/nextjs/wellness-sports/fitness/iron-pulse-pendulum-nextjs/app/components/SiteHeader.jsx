'use client';

import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/programs/', label: 'Programs', short: 'Programs' },
  { href: '/training-lab/', label: 'Training Lab', short: 'Lab' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const clean = (s) => String(s).replace(/\.html$/, '/').replace(/\/+$/, '') || '/';
  const norm = clean(pathname);
  const isActive = (href) => norm === clean(href);

  return (
    <header className="site-header">
      <a href="/" className="brand" aria-label="Iron & Pulse — home">
        <span className="brand__mark" aria-hidden="true">IP</span>
        <span className="brand__name">Iron &amp; Pulse</span>
      </a>
      <nav className="nav" aria-label="Primary">
        {NAV.map((item) => (
          <a key={item.href}
            href={item.href}
            className={`nav__link${isActive(item.href) ? ' is-active' : ''}`}
            aria-current={isActive(item.href) ? 'page' : undefined}
          >
            <span className="nav__long">{item.label}</span>
            <span className="nav__short" aria-hidden="true">{item.short}</span>
          </a>
        ))}
        <a href="/trial/"
          className={`nav__cta${isActive('/trial') ? ' is-active' : ''}`}
          aria-current={isActive('/trial') ? 'page' : undefined}
        >
          Free week
        </a>
      </nav>
    </header>
  );
}
