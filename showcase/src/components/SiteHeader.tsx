/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Accessibility,
  ArrowUpRight,
  BookOpen,
  Bot,
  ChevronDown,
  Grid,
  Hammer,
  HeartHandshake,
  Layers,
  LayoutTemplate,
  Menu,
  Package,
  Search,
  Shapes,
  Timer,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import componentsRegistry from '@/data/components-registry.json';
import toolsRegistry from '@/data/tools-registry.json';
import SearchCommandModal from '@/components/SearchCommandModal';
import NewReleaseBadge from '@/components/NewReleaseBadge';
import { computeNewBadgeSelection } from '@/lib/newBadgePolicy';

type MegaKey = 'templates' | 'labs' | 'tools' | 'resources' | null;

const QUICK_TEMPLATE_VIEWS = [
  {
    label: `All ${catalogStats.templateCount.toLocaleString('en-US')} live templates`,
    desc: 'Full directory with instant previews and filter drawer',
    href: '/templates/',
  },
  {
    label: '3D & WebGL scenes',
    desc: 'Interactive Three.js and shader-driven portfolios',
    href: '/templates/?q=3d%20webgl',
  },
  {
    label: 'Dark Gold & Luxury',
    desc: 'High-contrast architectural and executive layouts',
    href: '/templates/?q=dark%20gold',
  },
  {
    label: 'Y2K & Cyber Neon',
    desc: 'Retro-futuristic gaming, audio, and creator sites',
    href: '/templates/?q=y2k',
  },
  {
    label: 'Light Minimal Editorial',
    desc: 'Clean cream and paper portfolios for studios and doctors',
    href: '/templates/?q=cream%20minimal',
  },
];

const POPULAR_INDUSTRY_JUMPS = [
  { label: 'Technical & Dev', query: 'developer' },
  { label: 'Creative & Design', query: 'designer' },
  { label: 'Gaming & Esports', query: 'gaming' },
  { label: 'Medical & Health', query: 'healthcare' },
  { label: 'Architecture', query: 'architect' },
  { label: 'Photography', query: 'photographer' },
  { label: 'Startup & SaaS', query: 'startup' },
  { label: 'Research & Science', query: 'researcher' },
];

const COMPONENT_MACRO_LINKS = [
  { label: 'Text & Typography', cat: 'Text Effects & Animations', count: '756+' },
  { label: 'Cards & Hover Effects', cat: 'Card effects', count: '1,005+' },
  { label: 'Buttons & Controls', cat: 'Buttons', count: '921+' },
  { label: 'Bento & Pricing Grids', cat: 'Bento & Pricing', count: '450+' },
  { label: 'Canvas & GLSL Shaders', cat: 'Canvas & Shaders', count: '403+' },
  { label: 'Testimonials & Proof', cat: 'Customer Designs', count: '378+' },
];

function ToolSmallIcon({ icon }: { icon: string }) {
  const cls = 'h-4 w-4 text-[#e7b86b]';
  switch (icon) {
    case 'shapes':
      return <Shapes className={cls} />;
    case 'sparkles':
      return <Layers className={cls} />;
    case 'type':
      return <Type className={cls} />;
    case 'timer':
      return <Timer className={cls} />;
    case 'grid':
      return <Grid className={cls} />;
    case 'volume':
      return <Volume2 className={cls} />;
    default:
      return <Accessibility className={cls} />;
  }
}

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const { user, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaKey>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverGuardRef = useRef<MegaKey>(null);
  const hoverGuardTimerRef = useRef<number | null>(null);

  const hoverOpenMenu = (menu: Exclude<MegaKey, null>) => {
    cancelCloseTimer();
    if (openMenu !== menu) {
      hoverGuardRef.current = menu;
      if (hoverGuardTimerRef.current !== null) {
        window.clearTimeout(hoverGuardTimerRef.current);
      }
      hoverGuardTimerRef.current = window.setTimeout(() => {
        hoverGuardRef.current = null;
        hoverGuardTimerRef.current = null;
      }, 350);
    }
    setOpenMenu(menu);
  };

  const toggleMenuOnClick = (menu: Exclude<MegaKey, null>) => {
    cancelCloseTimer();
    if (openMenu === menu && hoverGuardRef.current === menu) {
      hoverGuardRef.current = null;
      return;
    }
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const { badgedIds: newToolBadgeIds } = useMemo(
    () => computeNewBadgeSelection(toolsRegistry.tools, { entityType: 'tool' }),
    []
  );

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenMenu(null);
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
        return;
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        const isEditable = (e.target as HTMLElement | null)?.isContentEditable;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || isEditable) return;
        e.preventDefault();
        setOpenMenu(null);
        setSearchOpen(true);
      }
    };

    const onDocMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onDocMouseDown);
      cancelCloseTimer();
      if (hoverGuardTimerRef.current !== null) {
        window.clearTimeout(hoverGuardTimerRef.current);
      }
    };
  }, []);

  const isTemplates = pathname.startsWith('/templates');
  const isLabs = pathname.startsWith('/labs') || pathname.startsWith('/components');
  const isTools = pathname.startsWith('/tools');
  const isResources =
    pathname.startsWith('/guide') ||
    pathname.startsWith('/agent-kit') ||
    pathname.startsWith('/info');
  const isSponsors = pathname.startsWith('/sponsors');

  const tplCountStr = catalogStats.templateCount.toLocaleString('en-US');
  const compCountStr = componentsMeta.totalPieces.toLocaleString('en-US');

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseMenu}
      className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090b]/92 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between px-5 sm:px-6">
        {/* Left: Brand + Mega Navigation */}
        <div className="flex items-center gap-4 lg:gap-7">
          <Link
            href="/"
            onClick={() => setOpenMenu(null)}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#f4f4f5]"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#2c2c34] bg-[#141418]"
              aria-hidden="true"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f4f4f5"
                strokeWidth="2.2"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight">Portfolio Builder</span>
          </Link>

          {/* Desktop Navigation Triggers */}
          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex lg:gap-1">
            {/* 1. Templates Mega Trigger */}
            <div
              onMouseEnter={() => hoverOpenMenu('templates')}
              className="relative flex items-center"
            >
              <Link
                href="/templates/"
                onClick={() => setOpenMenu(null)}
                aria-current={isTemplates ? 'page' : undefined}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-l-md py-1.5 pl-2.5 pr-1 text-sm transition-colors ${
                  isTemplates || openMenu === 'templates'
                    ? 'bg-[#17171d] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#121216] hover:text-[#f4f4f5]'
                }`}
              >
                <span>Templates</span>
                <span className="hidden font-mono text-xs text-[#71717a] tabular-nums xl:inline">
                  {tplCountStr}
                </span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Templates menu"
                aria-expanded={openMenu === 'templates'}
                onClick={() => toggleMenuOnClick('templates')}
                className={`cursor-pointer rounded-r-md py-1.5 pr-2 pl-0.5 text-[#71717a] transition-colors hover:text-[#f4f4f5] ${
                  isTemplates || openMenu === 'templates' ? 'bg-[#17171d] text-[#f4f4f5]' : ''
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'templates' ? 'rotate-180 text-[#e7b86b]' : ''
                  }`}
                />
              </button>
            </div>

            {/* 2. Labs & Visual Studio Mega Trigger */}
            <div
              onMouseEnter={() => hoverOpenMenu('labs')}
              className="relative flex items-center"
            >
              <Link
                href="/labs/"
                onClick={() => setOpenMenu(null)}
                aria-current={isLabs ? 'page' : undefined}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-l-md py-1.5 pl-2.5 pr-1 text-sm transition-colors ${
                  isLabs || openMenu === 'labs'
                    ? 'bg-[#17171d] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#121216] hover:text-[#f4f4f5]'
                }`}
              >
                <span>Labs</span>
                <span className="hidden font-mono text-xs text-[#71717a] tabular-nums xl:inline">
                  {compCountStr}
                </span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Labs and Visual Studio menu"
                aria-expanded={openMenu === 'labs'}
                onClick={() => toggleMenuOnClick('labs')}
                className={`cursor-pointer rounded-r-md py-1.5 pr-2 pl-0.5 text-[#71717a] transition-colors hover:text-[#f4f4f5] ${
                  isLabs || openMenu === 'labs' ? 'bg-[#17171d] text-[#f4f4f5]' : ''
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'labs' ? 'rotate-180 text-[#e7b86b]' : ''
                  }`}
                />
              </button>
            </div>

            {/* 3. Studio Tools (7) Mega Trigger */}
            <div
              onMouseEnter={() => hoverOpenMenu('tools')}
              className="relative flex items-center"
            >
              <Link
                href="/tools/"
                onClick={() => setOpenMenu(null)}
                aria-current={isTools ? 'page' : undefined}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-l-md py-1.5 pl-2.5 pr-1 text-sm transition-colors ${
                  isTools || openMenu === 'tools'
                    ? 'bg-[#17171d] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#121216] hover:text-[#f4f4f5]'
                }`}
              >
                <span>Tools</span>
                <span className="hidden font-mono text-xs text-[#71717a] tabular-nums lg:inline">
                  {toolsRegistry.count}
                </span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Studio Tools menu"
                aria-expanded={openMenu === 'tools'}
                onClick={() => toggleMenuOnClick('tools')}
                className={`cursor-pointer rounded-r-md py-1.5 pr-2 pl-0.5 text-[#71717a] transition-colors hover:text-[#f4f4f5] ${
                  isTools || openMenu === 'tools' ? 'bg-[#17171d] text-[#f4f4f5]' : ''
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'tools' ? 'rotate-180 text-[#e7b86b]' : ''
                  }`}
                />
              </button>
            </div>

            {/* 4. Guide & AI Mega Trigger */}
            <div
              onMouseEnter={() => hoverOpenMenu('resources')}
              className="relative flex items-center"
            >
              <Link
                href="/guide/"
                onClick={() => setOpenMenu(null)}
                aria-current={isResources ? 'page' : undefined}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-l-md py-1.5 pl-2.5 pr-1 text-sm transition-colors ${
                  isResources || openMenu === 'resources'
                    ? 'bg-[#17171d] font-medium text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:bg-[#121216] hover:text-[#f4f4f5]'
                }`}
              >
                <span>Guide &amp; AI</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Guide and AI menu"
                aria-expanded={openMenu === 'resources'}
                onClick={() => toggleMenuOnClick('resources')}
                className={`cursor-pointer rounded-r-md py-1.5 pr-2 pl-0.5 text-[#71717a] transition-colors hover:text-[#f4f4f5] ${
                  isResources || openMenu === 'resources' ? 'bg-[#17171d] text-[#f4f4f5]' : ''
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'resources' ? 'rotate-180 text-[#e7b86b]' : ''
                  }`}
                />
              </button>
            </div>

            {/* 5. Direct Sponsors Link */}
            <Link
              href="/sponsors/"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={() => setOpenMenu(null)}
              aria-current={isSponsors ? 'page' : undefined}
              className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                isSponsors
                  ? 'bg-[#17171d] font-medium text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:bg-[#121216] hover:text-[#f4f4f5]'
              }`}
            >
              Sponsors
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex lg:gap-3">
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setSearchOpen(true);
            }}
            aria-label="Search templates (Ctrl+K)"
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#2c2c38] bg-[#131318] px-2.5 py-1.5 text-xs text-[#d4d4d8] transition-colors hover:border-[#e7b86b]/70 hover:text-[#f4f4f5] xl:px-3"
          >
            <Search className="h-3.5 w-3.5 text-[#e7b86b]" aria-hidden="true" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded border border-[#2a2a34] bg-[#1a1a22] px-1.5 py-0.5 font-mono text-[10px] text-[#71717a] lg:inline">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/labs/?mode=studio"
            onClick={() => setOpenMenu(null)}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#e7b86b]/35 bg-[#181510] px-3 py-1.5 text-xs font-semibold text-[#f3cb84] transition-colors hover:border-[#e7b86b]/70 hover:text-white lg:inline-flex"
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Visual Studio</span>
          </Link>

          <a
            href="https://github.com/SudiptaSanki/PortfolioBuilder"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="hidden xl:inline">GitHub</span>
          </a>

          <a
            href="https://github.com/SudiptaSanki/PortfolioBuilder/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-lg bg-[#f4f4f5] px-3 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white sm:text-sm"
          >
            Contribute
          </a>

          {user ? (
            <div className="flex items-center gap-2 border-l border-[#1f1f24] pl-2.5">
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
                className="cursor-pointer whitespace-nowrap text-xs text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={login}
              className="cursor-pointer whitespace-nowrap rounded-lg border border-[#27272f] bg-[#111114] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c] sm:text-sm"
            >
              Sign in
            </button>
          )}
        </div>

        {/* Mobile triggers */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search templates"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#2c2c38] bg-[#131318] text-[#e7b86b]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#1f1f24] bg-[#111114] text-[#e4e4e7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Panels */}
      {openMenu && (
        <div
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleCloseMenu}
          className="hidden border-t border-white/[0.08] bg-[#0c0c10]/98 shadow-2xl shadow-black/80 md:block"
        >
          <div className="mx-auto max-w-[1400px] px-6 py-6">
            {/* Mega Panel 1: Templates */}
            {openMenu === 'templates' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-5">
                  <div className="mb-3 flex items-center justify-between text-xs text-[#71717a]">
                    <span className="font-medium text-[#d4d4d8]">Curated Collections</span>
                    <span className="font-mono">{tplCountStr} deployed</span>
                  </div>
                  <div className="space-y-1.5">
                    {QUICK_TEMPLATE_VIEWS.map((view) => (
                      <Link
                        key={view.href}
                        href={view.href}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start justify-between rounded-lg border border-transparent px-3 py-2 transition-colors hover:border-white/[0.08] hover:bg-[#14141b]"
                      >
                        <div>
                          <div className="text-sm font-medium text-[#f4f4f5] group-hover:text-[#e7b86b]">
                            {view.label}
                          </div>
                          <div className="text-xs text-[#71717a]">{view.desc}</div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#52525b] group-hover:text-[#e7b86b]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 border-l border-white/[0.07] pl-8">
                  <div className="mb-3 text-xs font-medium text-[#d4d4d8]">
                    Popular Industry Filters
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {POPULAR_INDUSTRY_JUMPS.map((ind) => (
                      <Link
                        key={ind.query}
                        href={`/templates/?q=${encodeURIComponent(ind.query)}`}
                        onClick={() => setOpenMenu(null)}
                        className="rounded-lg border border-white/[0.06] bg-[#121217] px-3 py-2 text-xs font-medium text-[#d4d4d8] transition-colors hover:border-[#e7b86b]/50 hover:text-white"
                      >
                        {ind.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-3 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121218] p-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#e7b86b]">
                      <Hammer className="h-3.5 w-3.5" />
                      <span>Remix Any Template</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#a1a1aa]">
                      Extract real navigation bars, heroes, project grids, or footers from any of
                      our {tplCountStr} templates and edit them visually without writing code.
                    </p>
                  </div>
                  <Link
                    href="/labs/?mode=studio"
                    onClick={() => setOpenMenu(null)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3 py-2 text-xs font-semibold text-[#09090b] hover:bg-white"
                  >
                    <span>Open Visual Page Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* Mega Panel 2: Labs & Visual Page Studio */}
            {openMenu === 'labs' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-5 space-y-3">
                  <div className="text-xs font-medium text-[#d4d4d8]">
                    Two Focused Workspaces
                  </div>
                  <Link
                    href="/labs/?mode=studio"
                    onClick={() => setOpenMenu(null)}
                    className="group block rounded-xl border border-[#e7b86b]/35 bg-[#151310] p-4 transition-colors hover:border-[#e7b86b]/75"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
                        <Hammer className="h-4 w-4 text-[#e7b86b]" />
                        <span>Visual Page Studio (No-Code + Code)</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#e7b86b]" />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                      Pull sections from any of {tplCountStr} templates, drag-and-drop reorder,
                      click text and colors to edit, test in a live{' '}
                      <code className="font-mono text-[#e4e4e7]">blob:</code> tab, and export in 7
                      formats.
                    </p>
                  </Link>

                  <Link
                    href="/labs/"
                    onClick={() => setOpenMenu(null)}
                    className="group block rounded-xl border border-white/[0.08] bg-[#121217] p-4 transition-colors hover:border-white/25"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
                        <Layers className="h-4 w-4 text-[#e7b86b]" />
                        <span>Browse {compCountStr} UI Components</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#71717a]" />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                      Click any component across 26 categories to tune live motion sliders, copy
                      HTML/Tailwind/React, or send straight into Visual Studio.
                    </p>
                  </Link>
                </div>

                <div className="col-span-7 border-l border-white/[0.07] pl-8">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#d4d4d8]">Jump to Component Category</span>
                    <Link
                      href="/labs/?tab=packs"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 font-mono text-[#e7b86b] hover:underline"
                    >
                      <Package className="h-3.5 w-3.5" />
                      <span>
                        {componentsRegistry.packCount} Standalone Packs (
                        {componentsRegistry.packModuleCount} modules)
                      </span>
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {COMPONENT_MACRO_LINKS.map((item) => (
                      <Link
                        key={item.cat}
                        href={`/labs/?cat=${encodeURIComponent(item.cat)}`}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#121217] px-3.5 py-2.5 text-xs transition-colors hover:border-[#e7b86b]/50 hover:bg-[#16161d]"
                      >
                        <span className="font-medium text-[#f4f4f5]">{item.label}</span>
                        <span className="font-mono text-[11px] text-[#71717a]">{item.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Mega Panel 3: Studio Tools (All 7 Browser Generators) */}
            {openMenu === 'tools' && (
              <div>
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#d4d4d8]">
                    Browser Studio Generators ({toolsRegistry.count} Self-Contained Tools)
                  </span>
                  <Link
                    href="/tools/"
                    onClick={() => setOpenMenu(null)}
                    className="font-mono text-[#e7b86b] hover:underline"
                  >
                    Open full tools workbench
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                  {toolsRegistry.tools.map((tool) => (
                    <div
                      key={tool.id}
                      className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121217] p-3.5 transition-colors hover:border-[#e7b86b]/50"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={`/tools/?tool=${encodeURIComponent(tool.id)}#workbench`}
                            onClick={() => setOpenMenu(null)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4f4f5] hover:text-[#e7b86b]"
                          >
                            <ToolSmallIcon icon={tool.icon} />
                            <span>{tool.name}</span>
                          </Link>
                          <div className="flex items-center gap-1.5">
                            {newToolBadgeIds.has(tool.id) && <NewReleaseBadge />}
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Launch ${tool.name} in standalone tab`}
                              className="flex h-6 w-6 items-center justify-center rounded border border-white/[0.08] bg-[#181820] text-[#a1a1aa] hover:text-white"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                          {tool.subtitle}
                        </p>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1 pt-1">
                        {tool.specs.slice(0, 2).map((sp) => (
                          <span
                            key={sp}
                            className="rounded bg-[#191922] px-1.5 py-0.5 font-mono text-[10px] text-[#a1a1aa]"
                          >
                            {sp}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mega Panel 4: Guide, AI Discovery & Architecture */}
            {openMenu === 'resources' && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                <Link
                  href="/guide/"
                  onClick={() => setOpenMenu(null)}
                  className="rounded-xl border border-white/[0.08] bg-[#121217] p-4 transition-colors hover:border-[#e7b86b]/60"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
                    <BookOpen className="h-4 w-4 text-[#e7b86b]" />
                    <span>Platform &amp; Studio Guide</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                    Plain-language walkthrough of every page, non-coder editing, blob: previews, and
                    multi-framework export.
                  </p>
                </Link>

                <Link
                  href="/agent-kit/"
                  onClick={() => setOpenMenu(null)}
                  className="rounded-xl border border-white/[0.08] bg-[#121217] p-4 transition-colors hover:border-[#e7b86b]/60"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
                    <Bot className="h-4 w-4 text-[#e7b86b]" />
                    <span>Agent Kit &amp; MCP Server</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                    8 design skills, 6 prompts, 4 stack recipes, and local stdio MCP tools for
                    Claude Code, Gemini, and Cursor.
                  </p>
                </Link>

                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpenMenu(null)}
                  className="rounded-xl border border-white/[0.08] bg-[#121217] p-4 transition-colors hover:border-[#e7b86b]/60"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-[#f4f4f5]">
                    <span>AI Reference (/llms-full.txt)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                    Machine-readable platform manual for ChatGPT, Gemini, Claude, and Perplexity
                    web assistants.
                  </p>
                </a>

                <Link
                  href="/info/"
                  onClick={() => setOpenMenu(null)}
                  className="rounded-xl border border-white/[0.08] bg-[#121217] p-4 transition-colors hover:border-[#e7b86b]/60"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
                    <LayoutTemplate className="h-4 w-4 text-[#e7b86b]" />
                    <span>Architecture &amp; Shards</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                    Multi-provider load balancing across GitHub Pages, Cloudflare, Vercel, Netlify,
                    and Firebase.
                  </p>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-60px)] overflow-y-auto border-t border-[#1f1f24] bg-[#09090b] px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/labs/?mode=studio"
              onClick={() => setMobileOpen(false)}
              className="mb-1 flex items-center justify-between rounded-lg border border-[#e7b86b]/40 bg-[#17140f] px-3 py-2.5 text-sm font-semibold text-[#f3cb84]"
            >
              <span className="inline-flex items-center gap-2">
                <Hammer className="h-4 w-4" />
                <span>Visual Page Studio</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/templates/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span>Templates</span>
              <span className="font-mono text-xs text-[#71717a]">{tplCountStr}</span>
            </Link>

            <Link
              href="/labs/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span>Browse Components</span>
              <span className="font-mono text-xs text-[#71717a]">{compCountStr}</span>
            </Link>

            <Link
              href="/tools/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span>Studio Tools</span>
              <span className="font-mono text-xs text-[#71717a]">{toolsRegistry.count}</span>
            </Link>

            <div className="my-1 grid grid-cols-2 gap-1.5 pl-2">
              {toolsRegistry.tools.map((tool) => (
                <Link
                  key={tool.id}
                  href={`/tools/?tool=${encodeURIComponent(tool.id)}#workbench`}
                  onClick={() => setMobileOpen(false)}
                  className="truncate rounded border border-white/[0.07] bg-[#111116] px-2.5 py-1.5 text-xs text-[#a1a1aa] hover:text-white"
                >
                  {tool.name}
                </Link>
              ))}
            </div>

            <Link
              href="/guide/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span>How It Works (Guide)</span>
            </Link>

            <Link
              href="/agent-kit/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span>Agent Kit &amp; MCP</span>
              <span className="font-mono text-xs text-[#71717a]">MCP</span>
            </Link>

            <Link
              href="/sponsors/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#e4e4e7] hover:bg-[#141419]"
            >
              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-[#e7b86b]" />
                <span>Sponsors</span>
              </span>
              <span className="font-mono text-[11px] text-[#e7b86b]">Open slots</span>
            </Link>

            <Link
              href="/info/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-[#a1a1aa] hover:bg-[#141419]"
            >
              <span>Architecture &amp; Shards</span>
            </Link>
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

      <SearchCommandModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
