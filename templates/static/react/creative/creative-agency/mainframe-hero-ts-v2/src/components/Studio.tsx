import deskPhoto from '../assets/photos/desk.jpg';
import { DISCIPLINES, STUDIO_FACTS, STUDIO_STEPS } from '../data/site';

export default function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="relative border-t border-white/[0.07] py-24 sm:py-32">
      <div className="container-mf">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Narrative column */}
          <div className="lg:col-span-5">
            <h2
              id="studio-title"
              className="text-balance text-[clamp(34px,5.4vw,68px)] font-medium leading-[0.98] tracking-[-0.035em] text-chalk"
            >
              How we operate
            </h2>
            <p className="mt-6 max-w-[46ch] text-pretty text-[17px] leading-[1.65] text-chalk/85">
              Mainframe is a small independent studio working where identity, digital product and
              film meet. Three of us started it in 2019 after meeting at the same print shop one
              too many times.
            </p>
            <p className="mt-4 max-w-[46ch] text-pretty text-[15.5px] leading-[1.7] text-muted">
              We like briefs with a real problem inside them, and we stay on a project from the
              first pencil sketch to the day it ships. Most of our work runs six to twelve weeks,
              one project per team at a time.
            </p>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7">
              {STUDIO_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[12.5px] text-muted">{fact.label}</dt>
                  <dd className="tabular mt-1 text-[17px] leading-snug text-chalk">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <ol className="hairline-list mt-10">
              {STUDIO_STEPS.map((step) => (
                <li key={step.name} className="grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-4">
                  <h3 className="text-[15px] font-medium text-chalk">{step.name}</h3>
                  <p className="text-pretty text-[14.5px] leading-relaxed text-muted">{step.line}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Image + disciplines column */}
          <div className="lg:col-span-6 lg:col-start-7">
            <figure className="overflow-hidden rounded-[20px] border border-white/10">
              <div className="relative" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src={deskPhoto}
                  alt="A designer working at a monitor in the warm light of the studio at night"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 bg-surface/70 px-4 py-3 text-[13px] text-muted">
                <span>Late shift at the Lisbon studio</span>
                <span className="tabular font-mono text-[12px]">2026</span>
              </figcaption>
            </figure>

            <ul className="hairline-list mt-10">
              {DISCIPLINES.map((item) => (
                <li key={item.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <h3 className="shrink-0 text-[16px] font-medium tracking-[-0.01em] text-chalk">{item.name}</h3>
                  <p className="max-w-[46ch] text-pretty text-[14.5px] leading-relaxed text-muted sm:text-right">
                    {item.line}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
