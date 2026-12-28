import { BRAND } from '../data/albums.js';

export default function Preloader({ done }) {
  return (
    <div className={`preloader${done ? ' is-done' : ''}`} data-preloader aria-hidden={done ? 'true' : 'false'}>
      <div className="preloader__inner">
        <svg className="preloader__disc" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="28" cy="28" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="28" cy="28" r="2.6" fill="currentColor" />
          <path d="M28 4 A24 24 0 0 1 48.8 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <p className="preloader__name">{BRAND.name}</p>
        <p className="preloader__meta">Archive, 1996 to 2026</p>
      </div>
    </div>
  );
}
