'use client';

import { useEffect, useRef, useState } from 'react';
import { toBibtex } from '../lib/data.js';

export default function PublicationDialog({ pub, onClose }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (pub && !d.open) {
      setCopied(false);
      try {
        d.showModal();
      } catch (e) {
        d.setAttribute('open', '');
      }
    } else if (!pub && d.open) {
      d.close();
    }
  }, [pub]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyBibtex = async () => {
    if (!pub) return;
    const text = toBibtex(pub);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        ok = true;
      } catch (e) {
        ok = false;
      }
    }
    if (ok) setCopied(true);
  };

  return (
    <dialog
      ref={ref}
      className="modal pub-dialog"
      data-testid="pub-dialog"
      aria-labelledby="pub-dialog-title"
      onClose={() => onClose && onClose()}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {pub && (
        <div className="modal__inner">
          <div className="modal__bar">
            <div className="pub-dialog__tags">
              <span className="pub-dialog__year">{pub.year}</span>
              <span className="pub-dialog__topic">{pub.topic}</span>
            </div>
            <button type="button" className="modal__close" onClick={() => ref.current && ref.current.close()} aria-label="Close abstract" data-testid="pub-close">
              ×
            </button>
          </div>

          <h3 className="pub-dialog__title" id="pub-dialog-title" data-testid="pub-title">
            {pub.title}
          </h3>
          <p className="pub-dialog__authors">{pub.authors}</p>
          <p className="pub-dialog__cite">
            <i>{pub.venue}</i> <b>{pub.vol}</b>, {pub.pages} ({pub.year}) · DOI{' '}
            <code data-testid="pub-doi">{pub.doi}</code>
          </p>

          <div className="pub-dialog__actions">
            <a className="btn btn--small btn--ghost" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
              View DOI record ↗
            </a>
            <button type="button" className={`btn btn--small ${copied ? 'btn--done' : 'btn--primary'}`} onClick={copyBibtex} data-testid="copy-bibtex">
              {copied ? 'Copied ✓' : 'Copy BibTeX'}
            </button>
          </div>

          <div className="pub-dialog__grid">
            <div>
              <h4 className="pub-dialog__h">Abstract</h4>
              <p className="pub-dialog__abstract" data-testid="pub-abstract">{pub.abstract}</p>
            </div>
            <div>
              <h4 className="pub-dialog__h">BibTeX</h4>
              <pre className="bibtex" data-testid="bibtex-text">{toBibtex(pub)}</pre>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
