import React from 'react';

/* Handwritten annotation layer — SVG ink strokes + Caveat margin notes.
   Decorative only (aria-hidden); toggled cleanly by the NOTES rail button. */
export default function Annotations({ visible }) {
  return (
    <div
      className={`annotations ${visible ? '' : 'is-off'}`}
      data-testid="annotations"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden="true"
    >
      <div className="ann ann--scroll">
        <svg viewBox="0 0 160 74" preserveAspectRatio="none">
          <path d="M22 40 C 12 20, 52 8, 98 9 C 138 10, 154 22, 146 40 C 136 58, 82 68, 44 60 C 24 56, 14 46, 24 34 C 38 18, 84 12, 122 18" />
        </svg>
        <span className="ann-text">Scroll</span>
      </div>

      <div className="ann ann--drag">
        <span className="ann-text">drag to scrub</span>
        <svg viewBox="0 0 76 34">
          <path d="M70 5 C 52 7, 30 11, 10 25" />
          <path d="M21 14 L9 26 L26 27" />
        </svg>
      </div>

      <div className="ann ann--hover">
        <svg viewBox="0 0 64 38">
          <path d="M6 32 C 20 30, 38 22, 52 7" />
          <path d="M39 7 L53 6 L50 20" />
        </svg>
        <span className="ann-text">hover a frame</span>
      </div>

      <div className="ann ann--open">
        <span className="ann-text">click to open</span>
        <svg viewBox="0 0 60 44">
          <path d="M6 8 C 32 4, 50 16, 46 38" />
          <path d="M36 29 L46 40 L55 28" />
        </svg>
      </div>
    </div>
  );
}
