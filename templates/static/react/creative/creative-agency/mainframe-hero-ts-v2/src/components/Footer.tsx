import { ArrowUp } from 'lucide-react';
import Asterisk from './Asterisk';
import { CONTACT_EMAIL, NAV_LINKS } from '../data/site';
import { scrollToSection } from '../lib/nav';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-ink">
      <div className="container-mf py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#top" className="inline-flex min-h-[44px] items-center gap-2.5 text-chalk" aria-label="Mainframe — back to top">
              <span className="text-[22px] font-medium tracking-[-0.03em]">Mainframe<sup className="ml-[1px] align-super text-[0.5em]">®</sup></span>
              <Asterisk className="h-[18px] w-[18px] text-tangerine" />
            </a>
            <p className="mt-1 max-w-[34ch] text-[14px] leading-relaxed text-muted">
              A small independent studio for identity, digital product and film.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-chalk/85">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={link.href} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-tangerine">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-tangerine">
              Get in touch
            </a>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/20 px-4 text-[13.5px] text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
          >
            <ArrowUp size={15} strokeWidth={1.6} aria-hidden="true" />
            Back to top
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mainframe Studio. Lisbon and Bengaluru.</p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-chalk">
              {CONTACT_EMAIL}
            </a>
            <span className="mx-2 text-white/25">/</span>
            React, Vite and a WebGL cyclorama
          </p>
        </div>
      </div>
    </footer>
  );
}
