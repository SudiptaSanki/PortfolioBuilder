'use client';

/* A quiet scroll chapter: label, title, one or two sentences, one subtle link.
   The rest of the chapter's substance lives in the click-to-open sheet. */
export default function StoryChapter({
  active,
  index,
  id,
  testId,
  side,
  num,
  label,
  titleId,
  title,
  lede,
  hint,
  linkLabel,
  linkTestId,
  sheetKey,
  onOpenSheet,
}) {
  const on = active === index;
  return (
    <section
      id={id}
      className={`chapter chapter--${side}${on ? ' is-active' : ''}`}
      data-testid={testId}
      data-active={on ? 'true' : 'false'}
      aria-labelledby={titleId}
    >
      <div className="chapter__inner">
        <article className="story">
          <p className="story__kicker"><span>{num}</span>{label}</p>
          <h2 className="story__title" id={titleId}>{title}</h2>
          <p className="story__lede">{lede}</p>
          <div className="story__more">
            <button type="button" className="story__link" data-testid={linkTestId} onClick={() => onOpenSheet(sheetKey)}>
              {linkLabel} <span aria-hidden="true">→</span>
            </button>
            {hint && <span className="story__hint">{hint}</span>}
          </div>
        </article>
      </div>
    </section>
  );
}
