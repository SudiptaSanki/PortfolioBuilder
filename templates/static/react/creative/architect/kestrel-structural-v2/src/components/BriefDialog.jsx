import { useEffect, useRef, useState } from 'react';
import { Close } from './Icons.jsx';

const SCOPES = ['Bridges', 'Towers', 'Public halls', 'Industry', 'Not sure yet'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function BriefDialog({ open, onClose }) {
  const ref = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', scope: 'Bridges', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      setErrors({});
      // keep the entered values only while the dialog stays open; reset when reopened fresh
    }
  }, [open]);

  const setField = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please add a valid email address.';
    setErrors(next);
    if (next.name) {
      nameRef.current?.focus();
      return;
    }
    if (next.email) {
      emailRef.current?.focus();
      return;
    }
    setSent(true);
  };

  const reset = () => {
    setForm({ name: '', email: '', scope: 'Bridges', message: '' });
    setErrors({});
    setSent(false);
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  const handleClose = () => {
    setSent(false);
    setErrors({});
    onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === ref.current) handleClose();
  };

  return (
    <dialog
      ref={ref}
      className="bdlg"
      data-testid="brief-dialog"
      aria-label="Start a project"
      onClick={onBackdrop}
      onClose={handleClose}
    >
      <div className="bdlg__in" data-testid="brief-inner" onClick={(e) => e.stopPropagation()}>
        <div className="bdlg__top">
          <div>
            <p className="kicker">START A PROJECT</p>
            <h2 className="bdlg__title">Tell us the span, the site and the date.</h2>
          </div>
          <button
            type="button"
            className="pdlg__close"
            onClick={handleClose}
            aria-label="Close project brief"
            data-testid="brief-close"
          >
            <Close />
          </button>
        </div>

        {sent ? (
          <div className="bdlg__done" data-testid="brief-done">
            <span className="bdlg__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 12.5 10 18 19.5 6.5" />
              </svg>
            </span>
            <h3>Brief received{form.name.trim() ? `, ${form.name.trim().split(' ')[0]}` : ''}.</h3>
            <p>We reply within two working days with one named engineer and a first read of the load path.</p>
            <p className="bdlg__demo" data-testid="brief-demo">
              Demo form — nothing was sent. Email{' '}
              <a href="mailto:hello@kestrelstructural.studio">hello@kestrelstructural.studio</a>.
            </p>
            <div className="bdlg__done-actions">
              <button type="button" className="btn btn--primary btn--sm" onClick={handleClose} data-testid="brief-done-close">
                Close
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset} data-testid="brief-another">
                Write another
              </button>
            </div>
          </div>
        ) : (
          <form className="bdlg__form" onSubmit={onSubmit} noValidate data-testid="brief-form">
            <div className="bdlg__row">
              <div className="field">
                <label htmlFor="brief-name">Your name</label>
                <input
                  ref={nameRef}
                  id="brief-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={setField('name')}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'brief-name-err' : undefined}
                  data-testid="brief-name"
                />
                {errors.name && (
                  <p className="field__err" id="brief-name-err" role="alert" data-testid="brief-name-err">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="brief-email">Email</label>
                <input
                  ref={emailRef}
                  id="brief-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={setField('email')}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'brief-email-err' : undefined}
                  data-testid="brief-email"
                />
                {errors.email && (
                  <p className="field__err" id="brief-email-err" role="alert" data-testid="brief-email-err">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="brief-scope">Scope</label>
              <select id="brief-scope" name="scope" value={form.scope} onChange={setField('scope')} data-testid="brief-scope">
                {SCOPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="brief-message">The brief in a line or two</label>
              <textarea
                id="brief-message"
                name="message"
                rows={3}
                value={form.message}
                onChange={setField('message')}
                placeholder="e.g. A 60 m footbridge over the river, planning in March."
                data-testid="brief-message"
              />
            </div>

            <div className="bdlg__actions">
              <button type="submit" className="btn btn--primary" data-testid="brief-submit">
                Send the brief
              </button>
              <p className="bdlg__note">We reply within two working days.</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
