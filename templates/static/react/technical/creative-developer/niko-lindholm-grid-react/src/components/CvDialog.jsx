import { useEffect, useRef, useState } from 'react';
import { CV, PROFILE } from '../data/content.js';

/* CV summary dialog: a clean one-page sheet that prints or saves to PDF via the
   browser, downloads as a plain .txt, and copies to the clipboard. */

function cvText() {
  return [
    `${PROFILE.name.toUpperCase()} — ${PROFILE.role}`,
    `${PROFILE.location} · ${PROFILE.coords} · ${PROFILE.email}`,
    '',
    'PROFILE',
    CV.profile,
    '',
    'EXPERIENCE',
    ...CV.experience.map(([period, role, org]) => `${period} · ${role} · ${org}`),
    '',
    'SELECTED WORK',
    ...CV.selected.map(([year, name, line]) => `${year} · ${name} — ${line}`),
    '',
    'CAPABILITIES',
    ...CV.capabilities,
    '',
    'EDUCATION',
    CV.education,
    '',
    'LANGUAGES',
    CV.languages
  ].join('\n');
}

export default function CvDialog({ open, onClose }) {
  const dlgRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    if (open) {
      setCopied(false);
      if (!dlg.open) {
        dlg.showModal();
        document.body.classList.add('modal-open');
      }
      dlg.scrollTop = 0;
      const t = window.setTimeout(() => {
        const c = dlg.querySelector('.dlg__close');
        if (c) c.focus();
      }, 60);
      return () => window.clearTimeout(t);
    }
    if (dlg.open) dlg.close();
    document.body.classList.remove('modal-open');
    return undefined;
  }, [open]);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    const onNative = () => {
      document.body.classList.remove('modal-open');
      if (open) onClose();
    };
    dlg.addEventListener('close', onNative);
    dlg.addEventListener('cancel', onNative);
    return () => {
      dlg.removeEventListener('close', onNative);
      dlg.removeEventListener('cancel', onNative);
    };
  }, [open, onClose]);

  const download = () => {
    const blob = new Blob([cvText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'niko-lindholm-cv.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const copy = async () => {
    const text = cvText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch (e2) {
        setCopied(false);
      }
      ta.remove();
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <dialog
      ref={dlgRef}
      className="dlg cv-dialog"
      aria-labelledby="cv-title"
      data-dialog="cv"
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
    >
      <article className="dlg__card cv">
        <header className="dlg__top">
          <p className="dlg__kicker">
            <span>CV SUMMARY</span>
            <span>UPDATED 12·2026</span>
          </p>
          <button
            type="button"
            className="dlg__close pill pill--ghost"
            onClick={onClose}
            aria-label="Close CV summary"
            data-cursor="pill"
            data-magnetic
          >
            CLOSE ✕
          </button>
        </header>

        <div className="cv__head">
          <h3 id="cv-title" className="dlg__title">
            {PROFILE.name}
          </h3>
          <p className="cv__role">{PROFILE.role}</p>
          <p className="cv__contact">
            {PROFILE.location} · {PROFILE.coords} · {PROFILE.email}
          </p>
        </div>

        <section className="cv__block">
          <h4>Profile</h4>
          <p>{CV.profile}</p>
        </section>

        <section className="cv__block">
          <h4>Experience</h4>
          <ul className="cv__rows">
            {CV.experience.map(([period, role, org]) => (
              <li key={period}>
                <span className="cv__period">{period}</span>
                <strong>{role}</strong>
                <span className="cv__org">{org}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cv__block">
          <h4>Selected work</h4>
          <ul className="cv__rows">
            {CV.selected.map(([year, name, line]) => (
              <li key={name}>
                <span className="cv__period">{year}</span>
                <strong>{name}</strong>
                <span className="cv__org">{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="cv__two">
          <section className="cv__block">
            <h4>Capabilities</h4>
            <ul className="cv__caps">
              {CV.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
          <section className="cv__block">
            <h4>Education & languages</h4>
            <p>{CV.education}</p>
            <p>{CV.languages}</p>
          </section>
        </div>

        <footer className="dlg__foot cv__foot">
          <div className="dlg__nav">
            <button type="button" className="pill pill--red" onClick={() => window.print()} data-cursor="pill" data-magnetic data-cv-print>
              PRINT / SAVE PDF
            </button>
            <button type="button" className="pill pill--ghost" onClick={download} data-cursor="pill" data-magnetic data-cv-download>
              DOWNLOAD .TXT
            </button>
            <button type="button" className="pill pill--ghost" onClick={copy} data-cursor="pill" data-magnetic data-cv-copy>
              {copied ? 'COPIED ✓' : 'COPY'}
            </button>
          </div>
        </footer>
      </article>
    </dialog>
  );
}
