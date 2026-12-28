'use client';

import { TALKS } from '../lib/data';
import { useModalDialog } from './useModalDialog';

export default function TalkDialog({ talkId, onClose, onRequest }) {
  const talk = TALKS.find((t) => t.id === talkId) || null;
  const open = !!talk;
  const ref = useModalDialog(open, onClose);
  const total = String(TALKS.length).padStart(2, '0');

  return (
    <dialog ref={ref} className="sheet talk-dialog" data-testid="talk-dialog" aria-labelledby="talk-dialog-title">
      {talk ? (
        <div className="sheet__scroll">
          <div className="sheet__top">
            <p className="sheet__eyebrow">
              Talk {talk.index} / {total}
            </p>
            <button
              type="button"
              className="dialog-close"
              data-testid="talk-close"
              onClick={onClose}
              aria-label="Close talk details"
            >
              Close <span className="dialog-close__x" aria-hidden="true">×</span>
            </button>
          </div>

          <h2 className="sheet__title" id="talk-dialog-title">
            {talk.title}
          </h2>
          <p className="sheet__meta">
            <span>{talk.format}</span>
            <span>{talk.minutes} minutes</span>
            <span>{talk.category}</span>
          </p>

          <p className="sheet__lead">{talk.abstract}</p>

          <h3 className="sheet__h">Details</h3>
          <dl className="sheet__dl">
            <div>
              <dt>Format</dt>
              <dd>{talk.format}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{talk.minutes} minutes</dd>
            </div>
            <div>
              <dt>Audience</dt>
              <dd>{talk.audience}</dd>
            </div>
            <div>
              <dt>Travel</dt>
              <dd>{talk.travel}</dd>
            </div>
          </dl>

          <h3 className="sheet__h">What the room leaves with</h3>
          <ol className="sheet__list">
            {talk.takeaways.map((line, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <p>{line}</p>
              </li>
            ))}
          </ol>

          <h3 className="sheet__h">Stage rider</h3>
          <p className="sheet__rider">{talk.rider}</p>

          <div className="sheet__actions">
            <button
              type="button"
              className="btn btn--gold"
              data-testid="talk-request"
              onClick={() => onRequest(talk.id)}
            >
              Request this talk
            </button>
            <button type="button" className="btn btn--text" data-testid="talk-back" onClick={onClose}>
              Back to talks
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
