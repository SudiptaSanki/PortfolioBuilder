'use client';
import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { RECIPES } from '../data/content.js';

const DEEP = {
  '#4E8C57': '#2D5A38',
  '#E8A838': '#8A5C12',
  '#C8754A': '#8E4A2A',
  '#6E4B33': '#5A3B27',
};

// The recipe / commission sheet opened from the active card in the tin.
export default function RecipeDialog({ index, onClose, onChange }) {
  const dlg = useRef(null);
  const open = index != null;
  const r = open ? RECIPES[index] : null;

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const step = (dir) => {
    if (!open) return;
    const n = (index + dir + RECIPES.length) % RECIPES.length;
    onChange(n);
  };

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog recipe-dialog"
      aria-labelledby="rd-title"
      data-dialog="recipe"
      onClose={() => {
        if (open) onClose();
      }}
      onClick={backdrop}
      onKeyDown={onKeyDown}
    >
      {r && (
        <>
          <div className="rc-topline" aria-hidden="true" style={{ '--rc-accent': r.accent }} />
          <div
            className="dlg-scroll"
            style={{ '--rc-accent': r.accent, '--rc-accent-deep': DEEP[r.accent] || '#2D5A38', '--rc-title-accent': r.accent }}
          >
            <button type="button" className="dlg-close" aria-label="Close recipe" onClick={() => dlg.current.close()}>
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <header className="rc-head">
              <p className="rc-kicker">
                <span className="rc-kind">{r.kind}</span>
                <span>Card {r.no} of 06</span>
                <span>{r.seasonShort !== r.season ? `${r.season} · ${r.seasonShort}` : r.season}</span>
              </p>
              <h2 id="rd-title" className="rc-title">{r.name}</h2>
              <p className="rc-note">“{r.note}”</p>
            </header>

            <p className="rc-story">{r.story}</p>

            <div className="rc-cols">
              <section className="rc-sec" aria-label="Ingredients">
                <h3>Ingredients · {r.serves}</h3>
                <ul className="rc-ing">
                  {r.ingredients.map((it) => (
                    <li key={it.t}>
                      <span className="q">{it.q}</span>
                      <span>{it.t}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="rc-sec" aria-label="Method">
                <h3>Method</h3>
                <ol className="rc-method">
                  {r.method.map((m) => (
                    <li key={m.slice(0, 30)}>{m}</li>
                  ))}
                </ol>
              </section>

              <dl className="rc-facts">
                <div>
                  <dt>Pairs with</dt>
                  <dd>{r.pairing}</dd>
                </div>
                <div>
                  <dt>On the pass</dt>
                  <dd>{r.prep}</dd>
                </div>
                <div>
                  <dt>Season</dt>
                  <dd>{r.seasonShort !== r.season ? `${r.season} · ${r.seasonShort}` : r.season}</dd>
                </div>
                <div>
                  <dt>Menu placement</dt>
                  <dd>{r.course}</dd>
                </div>
              </dl>

              <div className="rc-ferment">
                <h3>Ferment note</h3>
                <p>{r.ferment}</p>
              </div>
            </div>

            <footer className="rc-foot">
              <button type="button" className="ghost-btn" data-recipe-prev onClick={() => step(-1)}>
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                Previous card
              </button>
              <span className="rc-count" aria-live="polite">
                {index + 1} / {RECIPES.length}
              </span>
              <button type="button" className="ghost-btn ghost-btn--solid" data-recipe-next onClick={() => step(1)}>
                Next card
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </footer>
          </div>
        </>
      )}
    </dialog>
  );
}
