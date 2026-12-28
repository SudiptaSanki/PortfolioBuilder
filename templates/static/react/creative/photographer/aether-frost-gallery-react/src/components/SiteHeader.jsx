import { BRAND } from '../data/site.js';

export default function SiteHeader({ stuck, onOpenIndex, indexOpen }) {
  return (
    <header className="site-head" data-stuck={stuck ? '1' : '0'}>
      <a className="brand" href="#winter-light" aria-label={`${BRAND.name}, back to top`}>
        {BRAND.name}
      </a>
      <button
        type="button"
        className="index-btn"
        data-index-btn
        aria-haspopup="dialog"
        aria-expanded={indexOpen ? 'true' : 'false'}
        aria-controls="index-sheet"
        onClick={onOpenIndex}
      >
        Index
      </button>
    </header>
  );
}
