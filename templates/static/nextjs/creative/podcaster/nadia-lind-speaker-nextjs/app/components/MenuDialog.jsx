'use client';

import { NAV, SITE } from '../lib/data';
import { useModalDialog } from './useModalDialog';
import MailLink from './MailLink';

export default function MenuDialog({ open, onClose, onNavigate, onInquire }) {
  const ref = useModalDialog(open, onClose);

  return (
    <dialog ref={ref} className="menu-dialog" data-testid="menu-dialog" aria-label="Site menu">
      <div className="menu-dialog__scroll">
        <div className="menu-top">
          <span className="wordmark" aria-hidden="true">
            Nadia Lind<span className="wordmark__dot">.</span>
          </span>
          <button
            type="button"
            className="dialog-close"
            data-testid="menu-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            Close <span className="dialog-close__x" aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="menu-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.id}
              className="menu-link"
              data-testid={`menu-link-${n.id}`}
              href={`#${n.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(n.id);
              }}
            >
              <span className="menu-link__idx">{n.index}</span>
              <span className="menu-link__label">{n.label}</span>
            </a>
          ))}
          <a
            className="menu-link"
            data-testid="menu-link-inquiry"
            href="#inquire"
            onClick={(e) => {
              e.preventDefault();
              onInquire();
            }}
          >
            <span className="menu-link__idx">06</span>
            <span className="menu-link__label">Speaking inquiry</span>
          </a>
        </nav>

        <div className="menu-foot">
          <span>Keynote speaker & brand strategist, Stockholm</span>
          <MailLink email={SITE.email} />
        </div>
      </div>
    </dialog>
  );
}
