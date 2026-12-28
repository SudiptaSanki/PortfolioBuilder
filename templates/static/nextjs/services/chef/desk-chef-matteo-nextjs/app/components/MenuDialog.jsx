'use client';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SAMPLE_MENU, PERSON } from '../data/content.js';

// Printable sample tasting menu, opened from the reserve sheet.
export default function MenuDialog({ open, onClose }) {
  const dlg = useRef(null);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog menu-dialog"
      aria-labelledby="menu-title"
      data-dialog="menu"
      onClose={() => {
        if (open) onClose();
      }}
      onClick={backdrop}
    >
      <div className="menu-wrap">
        <button type="button" className="dlg-close menu-close-btn menu-noprint" aria-label="Close sample menu" data-menu-close onClick={() => dlg.current.close()}>
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        <div className="menu-paper">
          <div className="menu-sheet">
            <p className="menu-venue">{SAMPLE_MENU.venue}</p>
            <h2 id="menu-title" className="menu-title">{SAMPLE_MENU.title}</h2>
            <p className="menu-sub">{SAMPLE_MENU.subtitle}</p>
            <ol className="menu-courses">
              {SAMPLE_MENU.courses.map((c) => (
                <li key={c.n}>
                  <span className="menu-n">{c.n}</span>
                  <span className="menu-d">{c.name}</span>
                </li>
              ))}
            </ol>
            <p className="menu-price">{SAMPLE_MENU.price}</p>
            <p className="menu-note">{SAMPLE_MENU.note}</p>
            <p className="menu-note">Private dining and large tables: {PERSON.email}</p>
          </div>
        </div>
        <div className="menu-actions menu-noprint">
          <button type="button" className="solid-btn" data-menu-print onClick={() => window.print()}>
            Print menu
          </button>
          <button type="button" className="soft-btn" data-menu-dismiss onClick={() => dlg.current.close()}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
