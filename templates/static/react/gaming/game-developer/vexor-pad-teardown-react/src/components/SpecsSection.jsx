import { SPEC_GROUPS } from '../data/site.js';

export default function SpecsSection() {
  return (
    <section id="specs" className="section section--specs" aria-labelledby="specs-title">
      <div className="section__inner">
        <div className="section-head">
          <h2 id="specs-title" className="section-title">
            Measured, not marketed.
          </h2>
          <div className="section-head__side">
            <p className="section-lede">
              Every number on this page comes from a production R1 and the bench it was calibrated on. Where a figure
              depends on how you use the pad, we say so underneath.
            </p>
          </div>
        </div>

        <div className="spec-grid">
          {SPEC_GROUPS.map((group) => (
            <div key={group.title} className="spec-group">
              <h3 className="spec-group__title">{group.title}</h3>
              <dl className="spec-rows">
                {group.rows.map(([label, value, note]) => (
                  <div key={label} className="spec-row">
                    <dt className="spec-row__label">{label}</dt>
                    <dd className="spec-row__value">
                      <span className="spec-row__main">{value}</span>
                      <span className="spec-row__note">{note}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
