import { Fragment, useEffect, useState } from 'react';

const NAV_LINKS = ['Labs', 'Studio', 'Openings', 'Shop'] as const;

const LINK_HREFS: Record<(typeof NAV_LINKS)[number], string> = {
  Labs: '#labs',
  Studio: '#studio',
  Openings: '#openings',
  Shop: '#shop'
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <>
      <header className="fixed left-0 top-0 z-10 flex w-full items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3 text-white" aria-label="Mainframe — home">
          <span
            className="text-[21px] tracking-tight sm:text-[26px]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Mainframe®
          </span>
          <span
            className="select-none text-[25px] sm:text-[30px]"
            style={{ letterSpacing: '-0.02em' }}
            aria-hidden="true"
          >
            ✳︎
          </span>
        </a>

        {/* Desktop nav links (center) */}
        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center text-[23px] text-white md:flex"
        >
          {NAV_LINKS.map((label, index) => (
            <Fragment key={label}>
              <a href={LINK_HREFS[label]} className="transition-opacity hover:opacity-60">
                {label}
              </a>
              {index < NAV_LINKS.length - 1 && <span className="whitespace-pre">{', '}</span>}
            </Fragment>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="mailto:hello@mainframe.co"
          className="hidden text-[23px] text-white underline underline-offset-2 transition-opacity hover:opacity-60 md:inline-block"
        >
          Get in touch
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative flex flex-col gap-[5px] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span
            className={`h-[2px] w-6 bg-white transition-all duration-300 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition-all duration-300 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className="fixed inset-0 z-[9] flex flex-col items-start justify-center gap-8 bg-black/90 px-8 backdrop-blur-md transition-opacity duration-300 md:hidden"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}
        aria-hidden={!open}
      >
        {NAV_LINKS.map((label) => (
          <a
            key={label}
            href={LINK_HREFS[label]}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="text-[32px] font-medium text-white transition-opacity hover:opacity-60"
          >
            {label}
          </a>
        ))}
        <a
          href="mailto:hello@mainframe.co"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="text-[32px] font-medium text-white underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
