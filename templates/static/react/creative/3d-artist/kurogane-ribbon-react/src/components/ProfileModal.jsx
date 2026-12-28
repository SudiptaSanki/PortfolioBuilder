import ApertureModal from './ApertureModal.jsx';
import { STUDIO } from '../data/projects.js';

export default function ProfileModal({ onClose, onShowIndex, onContact }) {
  return (
    <ApertureModal
      kicker="PROFILE — APERTURE 01"
      titleId="profile-title"
      testid="profile-modal"
      closeTestid="profile-close"
      onClose={onClose}
    >
      <h2 className="ap-title" id="profile-title">
        Kurogane <em>Studio</em>
      </h2>
      <p className="ap-lede">{STUDIO.bio}</p>

      <div className="ap-stats" data-testid="profile-stats">
        <div>
          <strong>{STUDIO.awards}</strong>
          <span>International awards</span>
        </div>
        <div>
          <strong>{STUDIO.countries}</strong>
          <span>Countries exhibited</span>
        </div>
        <div>
          <strong>{STUDIO.founded}</strong>
          <span>Founded in Kyoto</span>
        </div>
      </div>

      <div className="ap-links" aria-label="Studio links">
        {STUDIO.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            data-testid={`profile-link-${l.label.toLowerCase()}`}
          >
            <span>{l.label}</span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" aria-hidden="true">
              <path
                d="M7 17 17 7M8.5 7H17v8.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </div>

      <div className="ap-actions">
        <button type="button" className="ap-btn" data-testid="profile-index-btn" onClick={onShowIndex}>
          VIEW FULL INDEX
        </button>
        <button type="button" className="ap-btn ap-btn--ghost" data-testid="profile-contact-btn" onClick={onContact}>
          START A PROJECT
        </button>
      </div>
    </ApertureModal>
  );
}
