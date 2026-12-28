'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function freshDefaults() {
  const now = new Date();
  const todayIso = iso(now);
  const maxIso = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60));
  const first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  while (first.getDay() === 0) first.setDate(first.getDate() + 1);
  return {
    today: todayIso,
    maxDate: maxIso,
    form: { name: '', email: '', date: iso(first), slot: 'Morning' },
  };
}

function validate(form) {
  const errs = {};
  if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errs.email = 'Enter a valid email.';
  if (!form.date) {
    errs.date = 'Pick a start date.';
  } else {
    const now = new Date();
    const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tmax = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60);
    const [y, m, d] = form.date.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (Number.isNaN(dt.getTime())) errs.date = 'Pick a valid date.';
    else if (dt < t0) errs.date = 'Pick today or later.';
    else if (dt > tmax) errs.date = 'Pick a date within 60 days.';
    else if (dt.getDay() === 0) errs.date = 'Closed Sundays — pick Mon–Sat.';
  }
  return errs;
}

function prettyDate(value) {
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

const TrialDialog = forwardRef(function TrialDialog(props, ref) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const doneRef = useRef(null);
  const [today, setToday] = useState('');
  const [maxDate, setMaxDate] = useState('');
  const [form, setForm] = useState({ name: '', email: '', date: '', slot: 'Morning' });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  useImperativeHandle(ref, () => ({
    open() {
      const def = freshDefaults();
      setToday(def.today);
      setMaxDate(def.maxDate);
      setForm(def.form);
      setErrors({});
      setResult(null);
      const d = dialogRef.current;
      if (!d) return;
      if (typeof d.showModal === 'function') {
        if (!d.open) d.showModal();
      } else {
        d.setAttribute('open', '');
      }
      document.documentElement.classList.add('is-locked');
      window.setTimeout(() => nameRef.current?.focus(), 70);
    },
    close() {
      dialogRef.current?.close();
    },
  }), []);

  const handleClose = () => {
    document.documentElement.classList.remove('is-locked');
  };

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const first = dialogRef.current?.querySelector(`[data-field="${keys[0]}"]`);
      if (first) first.focus();
      return;
    }
    let code = '';
    for (let i = 0; i < 4; i += 1) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    setResult({
      ref: `IP-${code}`,
      date: form.date,
      slot: form.slot,
      name: form.name.trim(),
      email: form.email.trim(),
    });
    window.setTimeout(() => doneRef.current?.focus(), 60);
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="trial-dialog-title"
      onClose={handleClose}
      onClick={onBackdrop}
      data-testid="trial-dialog"
    >
      <div className="modal__panel">
        <button
          type="button"
          className="modal__close"
          aria-label="Close booking"
          onClick={() => dialogRef.current?.close()}
          data-testid="trial-close"
        >
          <span aria-hidden="true">×</span>
        </button>

        {!result ? (
          <>
            <p className="kicker">FREE WEEK</p>
            <h2 id="trial-dialog-title" className="modal__title">Claim your free week.</h2>
            <p className="modal__sub">Seven days. All six programs. No card.</p>

            <form className="modal__form" onSubmit={onSubmit} noValidate data-testid="trial-form">
              <div className="field">
                <label htmlFor="trial-name">Name</label>
                <input
                  id="trial-name"
                  ref={nameRef}
                  type="text"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  placeholder="Alex"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  data-field="name"
                  data-testid="trial-name"
                />
                {errors.name && <p className="field__err" id="err-name" role="alert">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="trial-email">Email</label>
                <input
                  id="trial-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder="alex@email.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  data-field="email"
                  data-testid="trial-email"
                />
                {errors.email && <p className="field__err" id="err-email" role="alert">{errors.email}</p>}
              </div>

              <div className="field">
                <label htmlFor="trial-date">Start date</label>
                <input
                  id="trial-date"
                  type="date"
                  value={form.date}
                  min={today}
                  max={maxDate}
                  onChange={(e) => setField('date', e.target.value)}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? 'err-date' : undefined}
                  data-field="date"
                  data-testid="trial-date"
                />
                {errors.date && <p className="field__err" id="err-date" role="alert">{errors.date}</p>}
              </div>

              <div className="field">
                <span className="field__label" id="slot-label">Slot</span>
                <div className="seg seg--full" role="group" aria-labelledby="slot-label">
                  {['Morning', 'Evening'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`seg__btn${form.slot === s ? ' is-on' : ''}`}
                      aria-pressed={form.slot === s}
                      onClick={() => setField('slot', s)}
                      data-testid={`trial-slot-${s.toLowerCase()}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn--solid modal__submit" data-testid="trial-submit">
                Lock it in
              </button>
            </form>
          </>
        ) : (
          <div className="modal__done" data-testid="trial-success">
            <p className="kicker">YOU’RE IN</p>
            <h2 id="trial-dialog-title" className="modal__title">See you on the floor.</h2>
            <p className="modal__ref" data-testid="trial-ref">{result.ref}</p>
            <dl className="modal__summary">
              <div>
                <dt>Start</dt>
                <dd>{prettyDate(result.date)} · {result.slot}</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{result.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{result.email}</dd>
              </div>
            </dl>
            <p className="modal__note">Demo build — nothing was sent.</p>
            <button
              type="button"
              ref={doneRef}
              className="btn btn--solid modal__submit"
              onClick={() => dialogRef.current?.close()}
              data-testid="trial-done"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
});

export default TrialDialog;
