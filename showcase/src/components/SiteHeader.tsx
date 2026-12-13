/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const { user, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTemplates = pathname === '/' || pathname === '';
  const isComponents = pathname.startsWith('/components');
  const isTools = pathname.startsWith('/tools');
  const isInfo = pathname.startsWith('/info');

  const navItems = [
    {
      href: '/',
      label: 'Templates',
      count: catalogStats.templateCount.toLocaleString('en-US'),
      active: isTemplates,
    },
    {
      href: '/components/',
      label: 'Components',
      count: componentsMeta.totalPieces.toLocaleString('en-US'),
      active: isComponents,
    },
    {
      href: '/tools/',
      label: 'Tools',
      count: String(catalogStats.toolCount),
      active: isTools,
    },
    {
      href: '/info/',
      label: 'Overview',
      count: null,
      active: isInfo,
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#1f1f24] bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between px-5 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-4 lg:gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#f4f4f5]">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#2c2c34] bg-[#141418]"
              aria-hidden="true"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f4f4f5" strokeWidth="2.2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">Portfolio Builder</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors lg:px-3 ${
                  item.active
                    ? 'bg-[#17171c] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#111114] hover:text-[#f4f4f5]'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="hidden font-mono text-xs text-[#71717a] tabular-nums lg:inline">
                    {item.count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-3 md:flex lg:gap-4">
          <a
            href="https://github.com/SudiptaSanki/PortfolioBuilder"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <a
            href="https://github.com/SudiptaSanki/PortfolioBuilder/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-lg bg-[#f4f4f5] px-3.5 py-1.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
          >
            Contribute
          </a>

          {user ? (
            <div className="flex items-center gap-2.5 border-l border-[#1f1f24] pl-3">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Account'}
                  className="h-7 w-7 rounded-full border border-[#2c2c34]"
                />
              )}
              <button
                type="button"
                onClick={logout}
                className="cursor-pointer whitespace-nowrap text-sm text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={login}
              className="cursor-pointer whitespace-nowrap rounded-lg border border-[#27272f] bg-[#111114] px-3.5 py-1.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
            >
              Sign in
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#1f1f24] bg-[#111114] text-[#e4e4e7] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1f1f24] bg-[#09090b] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-sm ${
                  item.active
                    ? 'bg-[#17171c] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#111114] hover:text-[#f4f4f5]'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="font-mono text-xs text-[#71717a] tabular-nums">
                    {item.count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-[#1f1f24] pt-4">
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-lg bg-[#f4f4f5] py-2 text-center text-sm font-medium text-[#09090b]"
            >
              Contribute
            </a>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="flex-1 cursor-pointer rounded-lg border border-[#27272f] bg-[#111114] py-2 text-sm text-[#e4e4e7]"
              >
                Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  login();
                  setMobileOpen(false);
                }}
                className="flex-1 cursor-pointer rounded-lg border border-[#27272f] bg-[#111114] py-2 text-sm text-[#e4e4e7]"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
