import { useEffect, useRef, useState } from 'react';
import { BUDGETS, WINDOWS } from '../data/site.js';
import { Close } from './Icons.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ScopeDialog({ open, preset, onClose }) {
  const ref = useRef(null);
  const companyRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const briefRef = useRef(null);

  const [form, setForm] = useState({
    company: '',
    name: '',
    email: '',
    budget: '15k–40k',
    window: 'Next 30 days',
    brief: ''
  });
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
      setSent(false);
      setForm((f) => ({
        ...f,
        company: '',
        name: '',
        email: '',
        brief: '',
        budget: preset && preset.budget ? preset.budget : '15k–40k',
        window: preset && preset.window ? preset.window : 'Next 30 days'
      }));
    }
  }, [open, preset]);

  const setField = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.company.trim()) next.company = 'Please add your company name.';
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please add a valid work email address.';
    if (!form.brief.trim()) next.brief = 'Tell us a line about what you want to ship.';
    setErrors(next);
    if (next.company) {
      companyRef.current?.focus();
      return;
    }
    if (next.name) {
      nameRef.current?.focus();
      return;
    }
    if (next.email) {
      emailRef.current?.focus();
      return;
    }
    if (next.brief) {
      briefRef.current?.focus();
      return;
    }
    setSent(true);
  };

  const reset = () => {
    setForm((f) => ({ ...f, company: '', name: '', email: '', brief: '' }));
    setErrors({});
    setSent(false);
    requestAnimationFrame(() => companyRef.current?.focus());
  };

  const handleClose = () => {
    setSent(false);
    setErrors({});
    onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === ref.current) handleClose();
  };

  const first = form.name.trim().split(' ')[0];

  return (
    <dialog
      ref={ref}
      className="sdlg"
      data-testid="scope-dialog"
      aria-label="Scope a project"
      onClick={onBackdrop}
      onClose={handleClose}
    >
      <div className="sdlg__in" data-testid="scope-inner" onClick={(e) => e.stopPropagation()}>
        <div className="sdlg__top">
          <div>
            <p className="kicker">SCOPE A PROJECT</p>
            <h2 className="sdlg__title">Tell us what you need to ship.</h2>
            {preset && preset.tier && (
              <p className="sdlg__preset" data-testid="scope-preset">
                Engagement · {preset.tier}
              </p>
            )}
          </div>
          <button
            type="button"
            className="pdlg__close"
            onClick={handleClose}
            aria-label="Close project scoping form"
            data-testid="scope-close"
          >
            <Close />
          </button>
        </div>

        {sent ? (
          <div className="sdlg__done" data-testid="scope-done">
            <span className="sdlg__check" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 12.5 10 18 19.5 6.5" />
              </svg>
            </span>
            <h3>Brief received{first ? `, ${first}` : ''}.</h3>
            <p>
              A senior lead will reply within two working days with first thoughts and a suggested
              scope for {form.company.trim() || 'your team'}.
            </p>
            <p className="sdlg__demo" data-testid="scope-demo">
              Demo form — nothing was sent. Email{' '}
              <a href="mailto:hello@northwind.digital">hello@northwind.digital</a>.
            </p>
            <div className="sdlg__done-actions">
              <button type="button" className="btn btn--primary btn--sm" onClick={handleClose} data-testid="scope-done-close">
                Close
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset} data-testid="scope-again">
                Write another
              </button>
            </div>
          </div>
        ) : (
          <form className="sdlg__form" onSubmit={onSubmit} noValidate data-testid="scope-form">
            <div className="sdlg__row">
              <div className="field">
                <label htmlFor="scope-company">Company</label>
                <input
                  ref={companyRef}
                  id="scope-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={setField('company')}
                  aria-invalid={errors.company ? 'true' : undefined}
                  aria-describedby={errors.company ? 'scope-company-err' : undefined}
                  data-testid="scope-company"
                />
                {errors.company && (
                  <p className="field__err" id="scope-company-err" role="alert" data-testid="scope-company-err">
                    {errors.company}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="scope-name">Your name</label>
                <input
                  ref={nameRef}
                  id="scope-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={setField('name')}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'scope-name-err' : undefined}
                  data-testid="scope-name"
                />
                {errors.name && (
                  <p className="field__err" id="scope-name-err" role="alert" data-testid="scope-name-err">
                    {errors.name}
                  </p>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="scope-email">Work email</label>
              <input
                ref={emailRef}
                id="scope-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={setField('email')}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'scope-email-err' : undefined}
                data-testid="scope-email"
              />
              {errors.email && (
                <p className="field__err" id="scope-email-err" role="alert" data-testid="scope-email-err">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="sdlg__row">
              <div className="field">
                <label htmlFor="scope-budget">Budget band</label>
                <select id="scope-budget" name="budget" value={form.budget} onChange={setField('budget')} data-testid="scope-budget">
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b === 'Not sure yet' ? b : `$${b}`}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="scope-window">Timeline</label>
                <select id="scope-window" name="window" value={form.window} onChange={setField('window')} data-testid="scope-window">
                  {WINDOWS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="scope-brief">What are you trying to ship?</label>
              <textarea
                ref={briefRef}
                id="scope-brief"
                name="brief"
                rows={3}
                value={form.brief}
                onChange={setField('brief')}
                placeholder="e.g. A self-serve onboarding and pricing page for our B2B analytics product, live before our Q2 launch."
                aria-invalid={errors.brief ? 'true' : undefined}
                aria-describedby={errors.brief ? 'scope-brief-err' : undefined}
                data-testid="scope-brief"
              />
              {errors.brief && (
                <p className="field__err" id="scope-brief-err" role="alert" data-testid="scope-brief-err">
                  {errors.brief}
                </p>
              )}
            </div>

            <div className="sdlg__actions">
              <button type="submit" className="btn btn--primary" data-testid="scope-submit">
                Send project brief
              </button>
              <p className="sdlg__note">We reply within two working days with a named lead.</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
