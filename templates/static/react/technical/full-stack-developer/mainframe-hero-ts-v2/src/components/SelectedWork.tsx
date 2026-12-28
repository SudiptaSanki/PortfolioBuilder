import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/work';
import type { CaseStudy } from '../data/work';

const COLUMNS = [
  'md:col-span-7',
  'md:col-span-4 md:col-start-9 md:mt-28',
  'md:col-span-5',
  'md:col-span-6 md:col-start-7 md:mt-20',
  'md:col-span-7 md:mt-4',
  'md:col-span-4 md:col-start-9 md:mt-24'
];

export default function SelectedWork() {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openCase = (study: CaseStudy, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActive(study);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !active) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    document.documentElement.style.overflow = 'hidden';
  }, [active]);

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleClose = () => {
    document.documentElement.style.overflow = '';
    setActive(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  return (
    <section id="labs" aria-labelledby="labs-title" className="section-glow relative py-24 sm:py-32">
      <div className="container-mf">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="labs-title"
            className="text-balance text-[clamp(34px,5.4vw,68px)] font-medium leading-[0.98] tracking-[-0.035em] text-chalk"
          >
            Selected work
          </h2>
          <p className="max-w-[360px] text-pretty text-[15px] leading-relaxed text-muted">
            Six recent engagements across identity, packaging, print, spatial and film. Open any
            project for the short version of how it went.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-12 gap-x-5 gap-y-14 sm:mt-16 sm:gap-y-16 md:gap-x-8">
          {CASE_STUDIES.map((study, index) => (
            <article key={study.id} className={`col-span-12 ${COLUMNS[index] ?? 'md:col-span-6'}`}>
              <button
                type="button"
                className="case-card group block w-full cursor-pointer text-left"
                aria-haspopup="dialog"
                onClick={(event) => openCase(study, event.currentTarget)}
              >
                <div
                  className="relative overflow-hidden rounded-[20px] border border-white/10 bg-surface"
                  style={{ aspectRatio: study.ratio }}
                >
                  <img
                    src={study.cover}
                    alt={study.coverAlt}
                    loading="lazy"
                    decoding="async"
                    className="case-img absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7,9,18,0) 55%, rgba(7,9,18,0.55) 100%)'
                    }}
                  />
                  <span className="case-chip absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-chalk/95 px-3.5 py-1.5 text-[13px] font-medium text-ink">
                    <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                    View case
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-chalk sm:text-[24px]">
                    {study.name}
                  </h3>
                  <span className="tabular shrink-0 font-mono text-[13px] text-muted">{study.year}</span>
                </div>
                <p className="mt-1 max-w-[44ch] text-pretty text-[15px] leading-snug text-chalk/80">
                  {study.headline}
                </p>
                <div className="mt-3 h-px w-full overflow-hidden bg-white/10">
                  <span className="case-rule block h-px w-full bg-tangerine" />
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{study.tags.join(', ')}</p>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Case-study sheet */}
      <dialog
        ref={dialogRef}
        className="mf-dialog"
        aria-labelledby="case-dialog-title"
        onClose={handleClose}
        onClick={handleBackdrop}
      >
        {active && (
          <div className="mf-dialog-panel">
            <div className="relative overflow-hidden rounded-t-[23px]" style={{ aspectRatio: '16 / 9' }}>
              <img
                src={active.cover}
                alt={active.coverAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, rgba(7,9,18,0) 50%, rgba(14,18,32,0.92) 100%)'
                }}
              />
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-chalk backdrop-blur-md transition-colors hover:border-tangerine hover:text-tangerine"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 pb-8 pt-6 sm:px-9 sm:pb-10 sm:pt-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12.5px] text-muted">
                <span className="text-tangerine">{active.tags[0]}</span>
                <span className="tabular">{active.year}</span>
              </div>
              <h2
                id="case-dialog-title"
                className="mt-2 text-balance text-[clamp(28px,4vw,44px)] font-medium leading-[1.02] tracking-[-0.03em] text-chalk"
              >
                {active.name}
              </h2>
              <p className="mt-2 text-pretty text-[17px] leading-snug text-chalk/85">{active.headline}</p>

              <div className="mt-7 grid gap-8 md:grid-cols-[1fr_250px]">
                <div className="space-y-4 text-pretty text-[15.5px] leading-[1.7] text-chalk/85">
                  <p>{active.intro}</p>
                  <p>{active.body}</p>
                </div>
                <aside className="space-y-6">
                  <div>
                    <h3 className="text-[13px] font-medium text-muted">What we made</h3>
                    <ul className="mt-2.5 space-y-2 text-[14.5px] leading-snug text-chalk/90">
                      {active.deliverables.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-tangerine" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[13px] font-medium text-muted">Scope</h3>
                    <p className="mt-2 text-[14.5px] leading-snug text-chalk/90">{active.tags.join(', ')}</p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
