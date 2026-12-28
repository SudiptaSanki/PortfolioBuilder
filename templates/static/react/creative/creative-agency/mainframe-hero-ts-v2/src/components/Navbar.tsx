import { Fragment, useEffect, useRef, useState } from 'react';
import Asterisk from './Asterisk';
import { NAV_LINKS, SECTION_IDS } from '../data/site';
import { useScrollSpy } from '../hooks/useScrollSpy';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Subtle bar treatment once the page has moved off the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: Escape closes, background scroll is locked while it is open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    // Move focus to the first link so keyboard and screen-reader users land inside.
    const first = menuRef.current?.querySelector<HTMLAnchorElement>('a[href]');
    first?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <a
        href="#labs"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-chalk focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to work
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-ink/72 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="flex w-full items-center justify-between px-5 py-3.5 sm:px-8 sm:py-4 md:px-12 lg:px-16">
          {/* Wordmark */}
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2.5 text-chalk"
            aria-label="Mainframe — back to top"
          >
            <span className="text-[21px] font-medium tracking-[-0.03em] sm:text-[25px]">
              Mainframe<sup className="ml-[1px] align-super text-[0.5em]">®</sup>
            </span>
            <Asterisk className="h-[18px] w-[18px] text-tangerine sm:h-[20px] sm:w-[20px]" />
          </a>

          {/* Desktop links, comma separated like the original wordmark row */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center text-[17px] lg:text-[18px] md:flex"
          >
            {NAV_LINKS.map((link, index) => {
              const isActive = active === link.id;
              return (
                <Fragment key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    data-active={isActive}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors duration-200 hover:text-chalk"
                  >
                    <span
                      className={`border-b-2 pb-0.5 transition-colors duration-200 hover:border-white/40 ${
                        isActive ? 'border-tangerine text-chalk' : 'border-transparent text-chalk/80'
                      }`}
                    >
                      {link.label}
                    </span>
                  </a>
                  {index < NAV_LINKS.length - 1 && (
                    <span className="whitespace-pre text-chalk/50">, </span>
                  )}
                </Fragment>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            aria-current={active === 'contact' ? 'location' : undefined}
            className={`hidden min-h-[44px] items-center text-[17px] underline underline-offset-4 transition-colors duration-200 hover:text-tangerine md:inline-flex lg:text-[18px] ${
              active === 'contact' ? 'text-tangerine decoration-tangerine' : 'text-chalk decoration-chalk/60'
            }`}
          >
            Get in touch
          </a>

          {/* Mobile hamburger — morphs into an X */}
          <button
            ref={toggleRef}
            type="button"
            className="relative -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`block h-[2px] w-6 bg-chalk transition-transform duration-300 ${
                open ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-chalk transition-opacity duration-200 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-chalk transition-transform duration-300 ${
                open ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`fixed inset-0 z-30 flex flex-col items-start justify-center gap-1 bg-ink/95 px-7 pb-10 pt-20 backdrop-blur-xl transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ overscrollBehavior: 'contain' }}
        aria-hidden={!open}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={closeMenu}
            aria-current={active === link.id ? 'location' : undefined}
            className={`flex min-h-[56px] items-center text-[32px] font-medium tracking-[-0.02em] transition-colors hover:text-tangerine ${
              active === link.id ? 'text-tangerine' : 'text-chalk'
            }`}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={open ? 0 : -1}
          onClick={closeMenu}
          className="mt-3 flex min-h-[56px] items-center text-[32px] font-medium tracking-[-0.02em] text-chalk underline decoration-tangerine underline-offset-[6px] transition-colors hover:text-tangerine"
        >
          Get in touch
        </a>
        <p className="mt-8 font-mono text-[13px] text-muted">hello@mainframe.example</p>
      </div>
    </>
  );
}
