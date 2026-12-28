'use client';

import { SHOW } from '../lib/data';
import { useModalDialog } from './useModalDialog';
import MailLink from './MailLink';

export default function IndexDialog({ open, onClose, onNavigate, onInquire }) {
  const ref = useModalDialog(open, onClose);

  const links = [
    { id: 'episodes', no: '01', label: 'Episodes', note: 'Six conversations from Season 3' },
    { id: 'guests', no: '02', label: 'Guests', note: 'The guest book' },
    { id: 'format', no: '03', label: 'Format', note: 'How the show is made' },
    { id: 'inquiry', no: '04', label: 'Inquiry', note: 'Pitch a guest or sponsor an episode' },
  ];

  return (
    <dialog ref={ref} className="index-dialog" data-testid="index-dialog" aria-labelledby="index-dialog-title">
      <div className="index-dialog__scroll">
        <div className="index-top">
          <span className="wordmark" aria-hidden="true">
            Loom <span className="wordmark__amp">&amp;</span> Meridian
          </span>
          <button
            type="button"
            className="dialog-close"
            data-testid="index-close"
            onClick={onClose}
            aria-label="Close index"
          >
            Close <span className="dialog-close__x" aria-hidden="true">×</span>
          </button>
        </div>

        <h2 className="index-title" id="index-dialog-title">
          Index
        </h2>

        <nav className="index-nav" aria-label="Site index">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              className="index-link"
              data-testid={`index-link-${l.id}`}
              onClick={() => (l.id === 'inquiry' ? onInquire() : onNavigate(l.id))}
            >
              <span className="index-link__no">{l.no}</span>
              <span className="index-link__label">{l.label}</span>
              <span className="index-link__note">{l.note}</span>
            </button>
          ))}
        </nav>

        <div className="index-foot">
          <MailLink email={SHOW.email} />
          <span>
            {SHOW.city} · Every other Thursday
          </span>
        </div>
      </div>
    </dialog>
  );
}
