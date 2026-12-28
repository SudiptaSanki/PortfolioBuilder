import { X } from 'lucide-react';
import Modal from './Modal.jsx';
import { NOTES, PROFILE, STUDIO } from '../data/content.js';

/* Studio — information sheet opened from the index card nav. */
export function StudioDialog({ open, onClose, onContact }) {
  return (
    <Modal open={open} onClose={onClose} variant="sheet" labelledBy="studio-dialog-title" className="sheet-modal">
      <div className="sheet-top">
        <span className="eyebrow">{STUDIO.eyebrow}</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close studio information" data-autofocus>
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <div className="sheet-scroll" data-dialog-scroll>
        <h2 id="studio-dialog-title" className="sheet-title">
          {STUDIO.heading}
        </h2>
        <p className="sheet-lede">{STUDIO.lede}</p>

        <div className="studio-grid">
          <div className="studio-body">
            {STUDIO.body.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
            <p className="studio-clients">{STUDIO.clients}</p>
          </div>
          <ul className="studio-caps">
            {STUDIO.capabilities.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="sheet-foot">
          <p className="sheet-avail">
            <span className="avail-dot" aria-hidden="true" />
            <span>{STUDIO.availability}</span>
          </p>
          <button type="button" className="btn btn--solid" onClick={onContact}>
            START A COMMISSION
          </button>
        </div>
      </div>
    </Modal>
  );
}

/* Notes — three short field notes on light, screens and attention. */
export function NotesDialog({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} variant="sheet" labelledBy="notes-dialog-title" className="sheet-modal">
      <div className="sheet-top">
        <span className="eyebrow">FIELD NOTES — {String(NOTES.length).padStart(2, '0')} ENTRIES</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close field notes" data-autofocus>
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <div className="sheet-scroll" data-dialog-scroll>
        <h2 id="notes-dialog-title" className="sheet-title">
          Notes from the bench.
        </h2>
        <p className="sheet-lede">Short entries on tubes, paper and keeping still. Written between projects.</p>
        <div className="notes-list">
          {NOTES.map((n) => (
            <article key={n.id} className="note" data-note={n.id}>
              <p className="note-date tnum">{n.date}</p>
              <h3 className="note-title">{n.title}</h3>
              {n.body.map((para) => (
                <p key={para.slice(0, 20)} className="note-body">
                  {para}
                </p>
              ))}
            </article>
          ))}
        </div>
        <p className="sheet-avail sheet-avail--foot">
          <span className="avail-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </p>
      </div>
    </Modal>
  );
}
