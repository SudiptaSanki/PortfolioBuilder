import { useEffect, useRef, useState } from 'react';
import { FORM, PROFILE } from '../data/content.js';

/* Working Project Commission <dialog>.
   Custom validation (noValidate) so errors read plainly; a valid submit builds
   a brief reference (NL-2026-###), a plain-text summary, and a prefilled
   mailto link. Copy puts the summary on the clipboard. No backend needed. */

const EMPTY = { name: '', email: '', company: '', discipline: '', budget: '', timeline: '', brief: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Tell me who I am writing back to.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'That email address looks incomplete.';
  if (!f.discipline) e.discipline = 'Pick the closest discipline.';
  if (!f.budget) e.budget = 'Pick a range — a rough one is fine.';
  if (!f.timeline) e.timeline = 'When would you like this live?';
  if (f.brief.trim().length < 20) e.brief = 'Give me a little more: what is it, and who is it for? (20 characters minimum)';
  return e;
}

export default function CommissionDialog({ open, preset, onClose }) {
  const dlgRef = useRef(null);
  const formRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    if (open) {
      setForm({ ...EMPTY, discipline: preset && preset.discipline ? preset.discipline : '' });
      setErrors({});
      setSent(null);
      setCopied(false);
      if (!dlg.open) {
        dlg.showModal();
        document.body.classList.add('modal-open');
      }
      dlg.scrollTop = 0;
      const t = window.setTimeout(() => {
        const first = dlg.querySelector('#c-name');
        if (first) first.focus();
      }, 60);
      return () => window.clearTimeout(t);
    }
    if (dlg.open) dlg.close();
    document.body.classList.remove('modal-open');
    return undefined;
  }, [open, preset]);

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

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    const keys = Object.keys(e);
    if (keys.length) {
      const first = formRef.current ? formRef.current.querySelector(`[name="${keys[0]}"]`) : null;
      if (first) first.focus();
      return;
    }
    const now = new Date();
    const code = `NL-${now.getFullYear()}-${String(100 + (now.getSeconds() * 7 + now.getMilliseconds()) % 900)}`;
    const lines = [
      `Project brief · ${code}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Discipline: ${form.discipline}`,
      `Budget: ${form.budget}`,
      `Timeline: ${form.timeline}`,
      preset && preset.note ? `Reference: ${preset.note}` : null,
      '',
      'Brief:',
      form.brief.trim()
    ].filter(Boolean);
    const summary = lines.join('\n');
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Project brief ${code} — ${form.name.trim()}`
    )}&body=${encodeURIComponent(summary)}`;
    setSent({ code, summary, mailto });
    const card = dlgRef.current;
    if (card) card.scrollTop = 0;
  };

  const copy = async () => {
    if (!sent) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(sent.summary);
      ok = true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = sent.summary;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch (e2) {
        ok = false;
      }
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <dialog
      ref={dlgRef}
      className="dlg commission-dlg"
      aria-labelledby="commission-title"
      data-dialog="commission"
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
    >
      <div className="dlg__card">
        <header className="dlg__top">
          <p className="dlg__kicker">
            <span>COMMISSION</span>
            <span>{PROFILE.availability.toUpperCase()}</span>
          </p>
          <button
            type="button"
            className="dlg__close pill pill--ghost"
            onClick={onClose}
            aria-label="Close commission form"
            data-cursor="pill"
            data-magnetic
          >
            CLOSE ✕
          </button>
        </header>

        {sent ? (
          <div className="sent" data-sent>
            <p className="sent__tag">BRIEF PACKAGED · {sent.code}</p>
            <h3 id="commission-title" className="dlg__title">
              Brief received.
            </h3>
            <p className="dlg__desc">
              Your brief is ready to send. Open it in your mail app to lock the slot, or copy it and paste it wherever
              you like. I reply to every brief within one working day.
            </p>
            <pre className="sent__summary">{sent.summary}</pre>
            <div className="sent__actions">
              <a href={sent.mailto} className="pill pill--red" data-cursor="pill" data-sent-mail>
                OPEN IN EMAIL CLIENT →
              </a>
              <button type="button" className="pill pill--ghost" onClick={copy} data-cursor="pill" data-sent-copy>
                {copied ? 'COPIED ✓' : 'COPY BRIEF'}
              </button>
              <button
                type="button"
                className="pill pill--ghost"
                onClick={() => {
                  setSent(null);
                  setForm(EMPTY);
                  setErrors({});
                  const first = dlgRef.current ? dlgRef.current.querySelector('#c-name') : null;
                  if (first) first.focus();
                }}
                data-cursor="pill"
              >
                SEND ANOTHER
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} className="cform" noValidate onSubmit={submit} aria-describedby="cform-help">
            <h3 id="commission-title" className="dlg__title">
              Describe the build
            </h3>
            <p className="dlg__desc" id="cform-help">
              Six fields, two minutes. {preset && preset.note ? `Starting point noted: ${preset.note}.` : 'I read every brief myself.'}
            </p>

            <div className="cform__grid">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="c-name">Name</label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'c-name-err' : undefined}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="field__err" id="c-name-err" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'c-email-err' : undefined}
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p className="field__err" id="c-email-err" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="c-company">
                  Company <em>optional</em>
                </label>
                <input
                  id="c-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                  placeholder="Studio or brand"
                />
              </div>

              <div className={`field ${errors.discipline ? 'has-error' : ''}`}>
                <label htmlFor="c-discipline">What do you need?</label>
                <select
                  id="c-discipline"
                  name="discipline"
                  value={form.discipline}
                  onChange={(e) => set('discipline', e.target.value)}
                  aria-invalid={!!errors.discipline}
                  aria-describedby={errors.discipline ? 'c-discipline-err' : undefined}
                >
                  <option value="">Choose one…</option>
                  {FORM.disciplines.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.discipline && (
                  <p className="field__err" id="c-discipline-err" role="alert">
                    {errors.discipline}
                  </p>
                )}
              </div>

              <div className={`field ${errors.budget ? 'has-error' : ''}`}>
                <label htmlFor="c-budget">Budget range</label>
                <select
                  id="c-budget"
                  name="budget"
                  value={form.budget}
                  onChange={(e) => set('budget', e.target.value)}
                  aria-invalid={!!errors.budget}
                  aria-describedby={errors.budget ? 'c-budget-err' : undefined}
                >
                  <option value="">Choose one…</option>
                  {FORM.budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p className="field__err" id="c-budget-err" role="alert">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div className={`field ${errors.timeline ? 'has-error' : ''}`}>
                <label htmlFor="c-timeline">Timeline</label>
                <select
                  id="c-timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={(e) => set('timeline', e.target.value)}
                  aria-invalid={!!errors.timeline}
                  aria-describedby={errors.timeline ? 'c-timeline-err' : undefined}
                >
                  <option value="">Choose one…</option>
                  {FORM.timelines.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <p className="field__err" id="c-timeline-err" role="alert">
                    {errors.timeline}
                  </p>
                )}
              </div>

              <div className={`field field--wide ${errors.brief ? 'has-error' : ''}`}>
                <label htmlFor="c-brief">The brief</label>
                <textarea
                  id="c-brief"
                  name="brief"
                  rows="5"
                  value={form.brief}
                  onChange={(e) => set('brief', e.target.value)}
                  aria-invalid={!!errors.brief}
                  aria-describedby={errors.brief ? 'c-brief-err' : undefined}
                  placeholder="What are you building, who is it for, and what does success look like?"
                />
                {errors.brief && (
                  <p className="field__err" id="c-brief-err" role="alert">
                    {errors.brief}
                  </p>
                )}
              </div>
            </div>

            <footer className="cform__foot">
              <p className="cform__note">
                <i className="dot" aria-hidden="true" />
                {PROFILE.availability} · {PROFILE.responseTime}
              </p>
              <button type="submit" className="pill pill--red" data-cursor="pill" data-magnetic data-submit-brief>
                SEND BRIEF →
              </button>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}
