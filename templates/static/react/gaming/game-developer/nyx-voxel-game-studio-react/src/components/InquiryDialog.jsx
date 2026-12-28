import { useEffect, useRef, useState } from 'react';
import { BUDGET_BANDS, INQUIRY_TYPES, PLATFORM_OPTIONS, STUDIO, TIMELINES } from '../data/content.js';

const EMPTY = {
  name: '',
  email: '',
  company: '',
  type: '',
  budget: '',
  timeline: 'This quarter',
  platforms: [],
  brief: ''
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function makeRef() {
  const n = Math.floor(1000 + Math.random() * 8999);
  return `NX-${new Date().getFullYear()}-${n}`;
}

export default function InquiryDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const successRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    if (open) {
      // Fresh state on every open
      setForm(EMPTY);
      setErrors({});
      setSubmitted(null);
      setCopied(false);
      document.documentElement.classList.add('dialog-open');
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
    } else if (dlg.open) {
      dlg.close();
    }
    return () => {
      if (!open) document.documentElement.classList.remove('dialog-open');
    };
  }, [open]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const onBackdrop = (e) => {
      if (e.target === dlg) dlg.close();
    };
    const onNativeClose = () => {
      document.documentElement.classList.remove('dialog-open');
      if (onClose) onClose();
    };
    dlg.addEventListener('click', onBackdrop);
    dlg.addEventListener('close', onNativeClose);
    return () => {
      dlg.removeEventListener('click', onBackdrop);
      dlg.removeEventListener('close', onNativeClose);
    };
  }, [onClose]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  // Move focus to the confirmation heading when a brief is accepted
  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.focus({ preventScroll: true });
    }
  }, [submitted]);

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const togglePlatform = (p) => {
    setForm((f) => ({
      ...f,
      platforms: f.platforms.includes(p) ? f.platforms.filter((x) => x !== p) : [...f.platforms, p]
    }));
  };

  const validate = (f) => {
    const e = {};
    if (f.name.trim().length < 2) e.name = 'Please tell us who we are speaking with.';
    if (!EMAIL_RE.test(f.email.trim())) e.email = 'Enter a valid work email (name@studio.com).';
    if (f.company.trim().length < 2) e.company = 'Studio or company name is required.';
    if (!f.type) e.type = 'Choose the kind of inquiry.';
    if (!f.budget) e.budget = 'Pick a budget band so we can scope honestly.';
    if (f.brief.trim().length < 20) e.brief = 'Give us at least 20 characters about the world you have in mind.';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) {
      const firstKey = Object.keys(e)[0];
      const el = dialogRef.current && dialogRef.current.querySelector(`[data-field="${firstKey}"]`);
      if (el) el.focus({ preventScroll: true });
      return;
    }
    const ref = makeRef();
    setSubmitted({
      ref,
      snapshot: { ...form, platforms: [...form.platforms] },
      message: [
        `Reference: ${ref}`,
        `Name: ${form.name.trim()}`,
        `Work email: ${form.email.trim()}`,
        `Studio / company: ${form.company.trim()}`,
        `Inquiry type: ${form.type}`,
        `Budget band: ${form.budget}`,
        `Timeline: ${form.timeline}`,
        `Platforms: ${form.platforms.length ? form.platforms.join(', ') : 'To be discussed'}`,
        '',
        'Project brief:',
        form.brief.trim()
      ].join('\n')
    });
  };

  const copyBrief = async () => {
    if (!submitted) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(submitted.message);
      }
    } catch (err) {
      /* clipboard blocked — still confirm locally */
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const mailtoHref = () => {
    if (!submitted) return `mailto:${STUDIO.email}`;
    const s = submitted.snapshot;
    const subject = `Project inquiry ${submitted.ref} — ${s.company.trim()}`;
    return `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(submitted.message)}`;
  };

  return (
    <dialog
      ref={dialogRef}
      className="inquiry-dialog"
      data-inquiry-dialog
      aria-labelledby="inquiry-dialog-title"
    >
      <div className="dialog-shell inquiry-shell">
        <header className="world-dlg-head inquiry-head">
          <div className="world-dlg-title-wrap">
            <span className="dialog-kicker">PUBLISHER &amp; CLIENT INQUIRY · REPLY IN 2 WORKING DAYS</span>
            <h3 className="world-dlg-title inquiry-title" id="inquiry-dialog-title">
              {submitted ? 'BRIEF RECEIVED' : 'SCOPE A WORLD WITH US'}
            </h3>
          </div>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close inquiry dialog"
            onClick={() => dialogRef.current && dialogRef.current.close()}
            data-dialog-close
          >
            <span>CLOSE</span>
            <i aria-hidden="true">×</i>
          </button>
        </header>

        {submitted ? (
          <div className="inquiry-success" data-inquiry-success>
            <div className="success-mark" aria-hidden="true">
              <span>✓</span>
            </div>
            <h4 ref={successRef} tabIndex={-1} className="success-heading">
              Your brief is logged under <b data-inquiry-ref>{submitted.ref}</b>
            </h4>
            <p className="success-sub">
              We read every inquiry as a team on Tuesday and Thursday mornings. Expect a real reply — not a
              form letter — from Aiko or Rafael within two working days.
            </p>
            <dl className="success-summary">
              <div>
                <dt>Name</dt>
                <dd data-success-name>{submitted.snapshot.name}</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>{submitted.snapshot.company}</dd>
              </div>
              <div>
                <dt>Inquiry</dt>
                <dd>{submitted.snapshot.type}</dd>
              </div>
              <div>
                <dt>Budget</dt>
                <dd>{submitted.snapshot.budget}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{submitted.snapshot.timeline}</dd>
              </div>
              <div>
                <dt>Platforms</dt>
                <dd>{submitted.snapshot.platforms.length ? submitted.snapshot.platforms.join(' · ') : 'To be discussed'}</dd>
              </div>
            </dl>
            <div className="success-brief">
              <span className="mini-label">BRIEF</span>
              <p>{submitted.snapshot.brief}</p>
            </div>
            <div className="success-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={copyBrief} data-copy-brief>
                {copied ? 'BRIEF COPIED ✓' : 'Copy Brief'}
              </button>
              <a className="btn btn-ghost btn-sm" href={mailtoHref()} data-mail-brief>
                Open Email Draft <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSubmitted(null)}
                data-edit-brief
              >
                Edit Brief
              </button>
            </div>
          </div>
        ) : (
          <form className="inquiry-form" noValidate onSubmit={onSubmit} data-inquiry-form>
            <div className="inquiry-grid">
              <div className="field">
                <label htmlFor="inq-name">
                  Full name <i>*</i>
                </label>
                <input
                  id="inq-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  placeholder="e.g. Mara Lindholm"
                  aria-invalid={!!errors.name}
                  data-field="name"
                />
                <div className="field-msg">
                  {errors.name && (
                    <p className="field-error" role="alert" data-error="name">
                      {errors.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-email">
                  Work email <i>*</i>
                </label>
                <input
                  id="inq-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder="you@studio.com"
                  aria-invalid={!!errors.email}
                  data-field="email"
                />
                <div className="field-msg">
                  {errors.email && (
                    <p className="field-error" role="alert" data-error="email">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-company">
                  Studio / company <i>*</i>
                </label>
                <input
                  id="inq-company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => setField('company', e.target.value)}
                  placeholder="e.g. Northlight Games"
                  aria-invalid={!!errors.company}
                  data-field="company"
                />
                <div className="field-msg">
                  {errors.company && (
                    <p className="field-error" role="alert" data-error="company">
                      {errors.company}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-type">
                  Inquiry type <i>*</i>
                </label>
                <select
                  id="inq-type"
                  value={form.type}
                  onChange={(e) => setField('type', e.target.value)}
                  aria-invalid={!!errors.type}
                  data-field="type"
                >
                  <option value="">Select inquiry type…</option>
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <div className="field-msg">
                  {errors.type && (
                    <p className="field-error" role="alert" data-error="type">
                      {errors.type}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-budget">
                  Budget band <i>*</i>
                </label>
                <select
                  id="inq-budget"
                  value={form.budget}
                  onChange={(e) => setField('budget', e.target.value)}
                  aria-invalid={!!errors.budget}
                  data-field="budget"
                >
                  <option value="">Select budget band…</option>
                  {BUDGET_BANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <div className="field-msg">
                  {errors.budget && (
                    <p className="field-error" role="alert" data-error="budget">
                      {errors.budget}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="inq-timeline">Target timeline</label>
                <select
                  id="inq-timeline"
                  value={form.timeline}
                  onChange={(e) => setField('timeline', e.target.value)}
                  data-field="timeline"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="field platforms-field">
              <legend>Target platforms (optional)</legend>
              <div className="platforms-grid">
                {PLATFORM_OPTIONS.map((p) => (
                  <label key={p} className={`platform-check${form.platforms.includes(p) ? ' is-checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={form.platforms.includes(p)}
                      onChange={() => togglePlatform(p)}
                      data-platform={p}
                    />
                    <span className="check-box" aria-hidden="true" />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="inq-brief">
                Project brief <i>*</i>
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                value={form.brief}
                onChange={(e) => setField('brief', e.target.value)}
                placeholder="What world are you building, what stage are you at, and what would a great partnership look like 12 weeks from now?"
                aria-invalid={!!errors.brief}
                data-field="brief"
              />
              <div className="field-foot">
                {errors.brief ? (
                  <p className="field-error" role="alert" data-error="brief">
                    {errors.brief}
                  </p>
                ) : (
                  <span className="field-hint">Minimum 20 characters · share links in the email draft later.</span>
                )}
                <span className="field-count">{form.brief.trim().length} chars</span>
              </div>
            </div>

            <div className="inquiry-submit-row">
              <p className="inquiry-privacy">
                We only use these details to reply to this inquiry. No lists, no forwards.
              </p>
              <button type="submit" className="btn btn-primary inquiry-submit" data-inquiry-submit>
                Send Project Brief <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
