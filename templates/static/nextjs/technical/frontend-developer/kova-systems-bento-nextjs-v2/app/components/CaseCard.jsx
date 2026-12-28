'use client';

import CaseArt from './CaseArt';

export default function CaseCard({ data, onOpen }) {
  const wide = data.id === 'rivet';
  return (
    <button
      type="button"
      className={`bento-card case-card case-card--${data.id}${wide ? ' case-card--wide' : ''}`}
      onClick={onOpen}
      aria-haspopup="dialog"
      data-testid={`case-${data.id}`}
      data-reveal
    >
      <span className="case-card__art" aria-hidden="true">
        <CaseArt kind={data.art} />
      </span>
      <span className="case-card__body">
        <span className="case-card__title">{data.cardTitle}</span>
        <span className="case-card__summary">{data.cardSummary}</span>
      </span>
      <span className="case-card__foot">
        <span className="case-card__meta">
          <span>{data.meta[0].v}</span>
          <span className="case-card__year">{data.meta[1].v}</span>
        </span>
        <span className="case-card__more" aria-hidden="true">
          Read the case
        </span>
      </span>
    </button>
  );
}
