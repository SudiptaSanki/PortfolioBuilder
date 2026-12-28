export default function Closing({ onOpenFitting }) {
  return (
    <section className="closing" data-closing>
      <div className="closing-glow" aria-hidden="true" />
      <div className="closing-inner">
        <span className="mono-label">06 — PRIVATE FITTING</span>
        <h2 className="closing-title">
          Let’s draft something <em>that moves with you.</em>
        </h2>
        <p className="closing-lede">
          Share the occasion, the date and the light. Soraia replies personally within two atelier days with
          cloth options and a fitting time — Lisbon, Paris, Milan or private video.
        </p>
        <div className="closing-actions">
          <button
            type="button"
            className="btn btn-copper closing-cta"
            onClick={() => onOpenFitting({ interest: 'Private Fitting' })}
            data-open-fitting
            data-magnetic
            data-cursor-label="BOOK"
          >
            Book a private fitting <span aria-hidden="true">↗</span>
          </button>
          <a
            className="closing-mail"
            href="mailto:atelier@soraia.studio"
            data-cursor-label="MAIL"
          >
            atelier@soraia.studio
          </a>
        </div>
        <div className="closing-meta">
          <span>
            <i /> Booking SS26 · limited to 12 commissions per season
          </span>
          <span>Rua das Flores 118, Príncipe Real — Lisbon</span>
        </div>
      </div>
    </section>
  );
}
