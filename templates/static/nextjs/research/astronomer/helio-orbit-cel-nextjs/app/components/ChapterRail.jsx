'use client';

import { CHAPTERS } from '../lib/data.js';

/* Five quiet dots on the right edge — the only persistent chapter chrome. */
export default function ChapterRail({ active, onJump }) {
  return (
    <nav className="rail" aria-label="Chapters" data-testid="chapter-rail">
      <ol>
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={`rail__dot${active === i ? ' is-active' : ''}`}
              data-testid={`rail-dot-${i}`}
              aria-label={`Chapter ${c.num} — ${c.label}`}
              aria-current={active === i ? 'step' : undefined}
              onClick={() => onJump(i)}
            >
              <span className="rail__pip" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
