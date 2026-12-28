import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { OPENINGS } from '../data/site';
import type { Opening } from '../data/site';
import { goToContact } from '../lib/nav';

export default function Openings() {
  const [active, setActive] = useState<Opening | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !active) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    document.documentElement.style.overflow = 'hidden';
  }, [active]);

  const closeDialog = () => dialogRef.current?.close();

  const handleClose = () => {
    document.documentElement.style.overflow = '';
    setActive(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  const applyFor = (role: Opening) => {
    closeDialog();
    window.setTimeout(() => {
      goToContact({
        topic: 'Careers',
        message: `I would like to apply for the ${role.title} role (${role.place}, ${role.type}).`
      });
    }, 80);
  };

  return (
    <section id="openings" aria-labelledby="openings-title" className="relative border-t border-white/[0.07] py-24 sm:py-32">
      <div className="container-mf">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="openings-title"
            className="text-balance text-[clamp(34px,5.4vw,68px)] font-medium leading-[0.98] tracking-[-0.035em] text-chalk"
          >
            Openings
          </h2>
          <p className="max-w-[360px] text-pretty text-[15px] leading-relaxed text-muted">
            Three roles are open this quarter. We read every note ourselves and reply within a
            week.
          </p>
        </div>

        <ul className="mt-10 border-t border-white/10 sm:mt-14">
          {OPENINGS.map((role) => (
            <li key={role.id} className="border-b border-white/10">
              <button
                type="button"
                className="row-action flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-2 py-5 text-left transition-colors sm:px-4"
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActive(role);
                }}
              >
                <span className="flex min-w-0 items-start gap-4">
                  <span aria-hidden="true" className="row-dot mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-white/30 transition-transform duration-200" />
                  <span className="min-w-0">
                    <span className="row-underline block text-[19px] font-medium leading-snug tracking-[-0.015em] text-chalk underline decoration-transparent underline-offset-4 transition-colors sm:text-[22px]">
                      {role.title}
                    </span>
                    <span className="mt-1 block text-[14.5px] leading-snug text-muted">{role.summary}</span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-4 sm:gap-8">
                  <span className="hidden text-right text-[13.5px] leading-snug text-muted sm:block">
                    <span className="block text-chalk/85">{role.place}</span>
                    <span className="block">{role.type}</span>
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-chalk">
                    <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[14px] text-muted">
          Nothing fits today? Send a note anyway through{' '}
          <a href="#contact" className="text-chalk underline decoration-tangerine underline-offset-4 hover:text-tangerine">
            Get in touch
          </a>
          .
        </p>
      </div>

      {/* Role sheet */}
      <dialog
        ref={dialogRef}
        className="mf-dialog mf-dialog--narrow"
        aria-labelledby="role-dialog-title"
        onClose={handleClose}
        onClick={handleBackdrop}
      >
        {active && (
          <div className="mf-dialog-panel">
            <div className="px-5 pb-8 pt-6 sm:px-8 sm:pb-9 sm:pt-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[12.5px] text-tangerine">
                    {active.place}, {active.type}
                  </p>
                  <h2
                    id="role-dialog-title"
                    className="mt-2 text-balance text-[clamp(26px,4vw,36px)] font-medium leading-[1.04] tracking-[-0.03em] text-chalk"
                  >
                    {active.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close role details"
                  className="-mr-1 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
                >
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-pretty text-[15.5px] leading-[1.7] text-chalk/85">{active.about}</p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-[13px] font-medium text-muted">The work</h3>
                  <ul className="mt-2.5 space-y-2 text-[14.5px] leading-snug text-chalk/90">
                    {active.duties.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-tangerine" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[13px] font-medium text-muted">What we look for</h3>
                  <ul className="mt-2.5 space-y-2 text-[14.5px] leading-snug text-chalk/90">
                    {active.looking.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-cobalt" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-[13px] font-medium text-muted">What we offer</h3>
                <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-chalk/90">
                  {active.offer.join('. ')}.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => applyFor(active)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-chalk px-5 text-[14.5px] font-medium text-ink transition-colors hover:bg-tangerine"
                >
                  Apply for this role
                </button>
                <button
                  type="button"
                  onClick={closeDialog}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 text-[14.5px] text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
                >
                  Keep looking
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
