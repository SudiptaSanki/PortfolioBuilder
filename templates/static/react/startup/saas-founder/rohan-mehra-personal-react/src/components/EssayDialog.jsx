import { useEffect, useRef } from 'react';
import { ESSAYS } from '../data/content.js';
import { ArrowRight, CloseIcon } from './Icons.jsx';

export default function EssayDialog({ essay, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (essay) {
      if (!dlg.open) dlg.showModal();
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    } else if (dlg.open) {
      dlg.close();
    }
  }, [essay]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || !essay) return undefined;
    const onCancel = (e) => {
      e.preventDefault();
      onClose();
    };
    dlg.addEventListener('cancel', onCancel);
    return () => dlg.removeEventListener('cancel', onCancel);
  }, [essay, onClose]);

  if (!essay) {
    return <dialog ref={dialogRef} className="dialog essay-dialog" aria-label="Essay" />;
  }

  const pos = ESSAYS.findIndex((e) => e.id === essay.id);
  const next = ESSAYS[(pos + 1) % ESSAYS.length];
  const lead = essay.paragraphs[0];
  const middle = essay.paragraphs[1];
  const tail = essay.paragraphs.slice(2);

  return (
    <dialog
      ref={dialogRef}
      className="dialog essay-dialog"
      aria-labelledby="essay-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="essay-sheet">
        <header className="essay-sheet__top">
          <span className="eyebrow">
            {essay.issue} <span aria-hidden="true">·</span> {essay.category}
          </span>
          <button type="button" className="dialog-close" onClick={onClose} aria-label="Close essay">
            <CloseIcon size={20} />
          </button>
        </header>

        <div className="essay-scroll" ref={scrollRef}>
          <p className="essay-sheet__meta">
            {essay.date} · {essay.readTime}
          </p>
          <h2 id="essay-title" className="essay-sheet__title">
            {essay.title}
          </h2>
          <p className="essay-sheet__dek">{essay.excerpt}</p>

          <div className="essay-body">
            <p className="essay-body__lead">{lead}</p>
            <p>{middle}</p>
            {essay.quote && (
              <blockquote className="essay-quote">
                <p>{essay.quote}</p>
              </blockquote>
            )}
            {tail.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="essay-sheet__sign">
            <span className="essay-sign-mark" aria-hidden="true">
              RM
            </span>
            <div>
              <strong>Rohan Mehra</strong>
              <span>Product builder · Bengaluru</span>
            </div>
          </div>
        </div>

        <footer className="essay-sheet__foot">
          <span className="case-foot__count">
            {essay.issue} <span aria-hidden="true">·</span> {essay.category}
          </span>
          <button
            type="button"
            className="case-next"
            onClick={() => onNavigate(next)}
            aria-label={`Next essay: ${next.title}`}
          >
            <span className="case-next__label">Next note</span>
            <span className="case-next__name">{next.title}</span>
            <ArrowRight size={16} />
          </button>
        </footer>
      </div>
    </dialog>
  );
}
