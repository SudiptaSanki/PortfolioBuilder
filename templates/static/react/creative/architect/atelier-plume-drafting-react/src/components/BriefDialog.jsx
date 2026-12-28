import { useEffect, useRef, useState } from 'react';
import { setLock } from '../lib/scrollLock';
import { STUDIO } from '../data/studio';

const TYPES = [
  'Exhibition pavilion',
  'Museum or gallery fit-out',
  'Touring exhibition',
  'Public installation',
  'Showroom or brand space',
  'Something else'
];

const BUDGETS = ['Under €250k', '€250k–€750k', '€750k–€1.5M', '€1.5M–€3M', 'Over €3M', 'Still open'];

const EMPTY = {
  name: '',
  org: '',
  email: '',
  type: '',
  city: '',
  area: '',
  budget: '',
  opening: '',
  notes: ''
};

function validate(v) {
  const e = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = 'Please tell us who to reply to.';
  if (!v.email.trim()) e.email = 'We need an email to send the reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email looks incomplete. Check the @ and the domain.';
  if (!v.type) e.type = 'Pick the closest project type.';
  if (!v.city.trim()) e.city = 'Which city or site is the room in?';
  const areaStr = String(v.area).replace(',', '.').trim();
  const area = Number(areaStr);
  if (!areaStr) e.area = 'An indicative floor area helps us scale the first sketch.';
  else if (!isFinite(area) || area < 20 || area > 50000) e.area = 'Enter an area between 20 and 50,000 m².';
  if (!v.budget) e.budget = 'Choose a budget band, even a rough one.';
  if (!v.notes.trim()) e.notes = 'A sentence or two about the room and the story.';
  else if (v.notes.trim().length < 20) e.notes = 'Add a little more detail (20 characters minimum).';
  return e;
}

function briefToText(s) {
  return [
    `Atelier Plume — project brief ${s.ref}`,
    `Name: ${s.name}${s.org ? ` (${s.org})` : ''}`,
    `Email: ${s.email}`,
    `Project type: ${s.type}`,
    `Site city: ${s.city}`,
    `Floor area: ${s.area} m²`,
    `Budget band: ${s.budget}`,
    `Target opening: ${s.opening || 'Open'}`,
    s.refNote ? `Regarding: ${s.refNote}` : null,
    `Notes: ${s.notes}`
  ]
    .filter(Boolean)
    .join('\n');
}

export default function BriefDialog({ open, prefill, onClose }) {
  const dlgRef = useRef(null);
  const innerRef = useRef(null);
  const formRef = useRef(null);
  const copyRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [refNote, setRefNote] = useState('');
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  // open / close the native dialog and seed the form
  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (open) {
      const base = { ...EMPTY };
      if (prefill && prefill.type && TYPES.includes(prefill.type)) base.type = prefill.type;
      if (prefill && prefill.notes) base.notes = prefill.notes;
      setValues(base);
      setRefNote(prefill && prefill.ref ? prefill.ref : '');
      setErrors({});
      setAttempted(false);
      setSubmitted(null);
      setCopied(false);
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
      setLock('dialog-open', true);
      if (innerRef.current) innerRef.current.scrollTop = 0;
      requestAnimationFrame(() => {
        const el = dlg.querySelector('#brief-name');
        if (el) el.focus({ preventScroll: true });
      });
    } else {
      if (dlg.open) dlg.close();
      setLock('dialog-open', false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(
    () => () => {
      setLock('dialog-open', false);
    },
    []
  );

  const setField = (name) => (e) => {
    const value = e.target.value;
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      if (attempted) setErrors(validate(next));
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setAttempted(true);
    const keys = Object.keys(errs);
    if (keys.length) {
      const first = formRef.current ? formRef.current.querySelector(`[name="${keys[0]}"]`) : null;
      if (first) first.focus();
      return;
    }
    const ref = `AP-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmitted({ ...values, ref, refNote });
    if (innerRef.current) innerRef.current.scrollTop = 0;
    requestAnimationFrame(() => {
      if (copyRef.current) copyRef.current.focus({ preventScroll: true });
    });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    const text = briefToText(submitted);
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (err) {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        ok = true;
      } catch (err) {
        ok = false;
      }
    }
    setCopied(ok);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleEdit = () => {
    setSubmitted(null);
    setAttempted(false);
    setErrors({});
    requestAnimationFrame(() => {
      const el = dlgRef.current && dlgRef.current.querySelector('#brief-name');
      if (el) el.focus({ preventScroll: true });
    });
  };

  const fieldError = (name) =>
    errors[name] ? (
      <p className="field__err" id={`brief-err-${name}`} role="alert">
        {errors[name]}
      </p>
    ) : null;

  const aria = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `brief-err-${name}` : undefined
  });

  const firstName = values.name.trim().split(/\s+/)[0];

  return (
    <dialog
      ref={dlgRef}
      className="brief-dialog"
      aria-labelledby="brief-dialog-title"
      onClose={() => {
        if (dlgRef.current && dlgRef.current.open) return;
        if (onClose) onClose();
      }}
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
      data-dialog="brief"
    >
      <div className="brief-dialog__inner" ref={innerRef}>
        <div className="brief-dialog__bar">
          <span className="brief-dialog__stamp">
            SHEET A-04 <i>·</i> PROJECT BRIEF &amp; CONSULTATION
          </span>
          {submitted ? <span className="brief-dialog__ref">{submitted.ref}</span> : <span className="brief-dialog__meta">REPLY IN 5 WORKING DAYS</span>}
          <button type="button" className="sheet-dialog__close" onClick={onClose} aria-label="Close brief sheet">
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {!submitted ? (
          <>
            <header className="brief-dialog__head">
              <h3 id="brief-dialog-title" className="sheet-dialog__title">
                Start a brief.
              </h3>
              <p className="sheet-dialog__sub">
                Seven fields, two minutes. {STUDIO.reply} Nothing leaves this page until you press send.
              </p>
            </header>

            {refNote && (
              <p className="brief-dialog__re" data-brief-ref>
                <span>REGARDING</span>
                {refNote}
                <button
                  type="button"
                  onClick={() => setRefNote('')}
                  aria-label="Remove reference"
                  className="brief-dialog__re-x"
                >
                  ×
                </button>
              </p>
            )}

            <form className="brief-form" ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="brief-form__row">
                <div className={`field${errors.name ? ' has-err' : ''}`}>
                  <label htmlFor="brief-name">
                    Your name <b>*</b>
                  </label>
                  <input
                    id="brief-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={setField('name')}
                    placeholder="Camille Deschamps"
                    {...aria('name')}
                  />
                  {fieldError('name')}
                </div>
                <div className="field">
                  <label htmlFor="brief-org">
                    Organisation <span>(optional)</span>
                  </label>
                  <input
                    id="brief-org"
                    name="org"
                    type="text"
                    autoComplete="organization"
                    value={values.org}
                    onChange={setField('org')}
                    placeholder="Musée de la Mer"
                  />
                </div>
              </div>

              <div className="brief-form__row">
                <div className={`field${errors.email ? ' has-err' : ''}`}>
                  <label htmlFor="brief-email">
                    Email <b>*</b>
                  </label>
                  <input
                    id="brief-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={setField('email')}
                    placeholder="camille@organisation.fr"
                    {...aria('email')}
                  />
                  {fieldError('email')}
                </div>
                <div className={`field${errors.city ? ' has-err' : ''}`}>
                  <label htmlFor="brief-city">
                    Site city <b>*</b>
                  </label>
                  <input
                    id="brief-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={values.city}
                    onChange={setField('city')}
                    placeholder="Brest, FR"
                    {...aria('city')}
                  />
                  {fieldError('city')}
                </div>
              </div>

              <div className="brief-form__row">
                <div className={`field${errors.type ? ' has-err' : ''}`}>
                  <label htmlFor="brief-type">
                    Project type <b>*</b>
                  </label>
                  <div className="field__select">
                    <select id="brief-type" name="type" value={values.type} onChange={setField('type')} {...aria('type')}>
                      <option value="">Choose the closest…</option>
                      {TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldError('type')}
                </div>
                <div className={`field${errors.budget ? ' has-err' : ''}`}>
                  <label htmlFor="brief-budget">
                    Budget band <b>*</b>
                  </label>
                  <div className="field__select">
                    <select id="brief-budget" name="budget" value={values.budget} onChange={setField('budget')} {...aria('budget')}>
                      <option value="">Choose a band…</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldError('budget')}
                </div>
              </div>

              <div className="brief-form__row">
                <div className={`field${errors.area ? ' has-err' : ''}`}>
                  <label htmlFor="brief-area">
                    Indicative area (m²) <b>*</b>
                  </label>
                  <input
                    id="brief-area"
                    name="area"
                    type="text"
                    inputMode="decimal"
                    value={values.area}
                    onChange={setField('area')}
                    placeholder="300"
                    {...aria('area')}
                  />
                  {fieldError('area')}
                </div>
                <div className="field">
                  <label htmlFor="brief-opening">
                    Target opening <span>(optional)</span>
                  </label>
                  <input id="brief-opening" name="opening" type="date" value={values.opening} onChange={setField('opening')} min="2026-12-23" />
                </div>
              </div>

              <div className={`field field--full${errors.notes ? ' has-err' : ''}`}>
                <label htmlFor="brief-notes">
                  The room, the story and anything already fixed <b>*</b>
                </label>
                <textarea
                  id="brief-notes"
                  name="notes"
                  rows={4}
                  value={values.notes}
                  onChange={setField('notes')}
                  placeholder="An old ferry hall on the harbour, 24 m by 12 m, with a listed roof truss we cannot touch. We want a tasting route for about 200 visitors a day plus a small kitchen."
                  {...aria('notes')}
                />
                {fieldError('notes')}
              </div>

              <div className="brief-form__foot">
                <p className="brief-form__hint">
                  <span aria-hidden="true">*</span> Required. Your details are only used to answer this brief.
                </p>
                <button type="submit" className="btn btn--red btn--xl" data-brief-submit>
                  Send the brief <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="brief-done" data-state="done">
            <div className="brief-done__mark" aria-hidden="true">
              <svg viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 29l8 8 16-19" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
              </svg>
            </div>
            <p className="brief-done__stamp">BRIEF RECEIVED · {submitted.ref}</p>
            <h3 id="brief-dialog-title" className="sheet-dialog__title">
              Thank you{firstName ? `, ${firstName}` : ''}.
            </h3>
            <p className="brief-done__lead">
              Your brief is logged under reference <b>{submitted.ref}</b>. One of the two partners will reply from
              studio@atelierplume.fr within five working days, Monday to Friday. The first sketch and fee band follow the
              call.
            </p>

            <dl className="brief-summary">
              <div>
                <dt>Name</dt>
                <dd>
                  {submitted.name}
                  {submitted.org ? ` · ${submitted.org}` : ''}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{submitted.email}</dd>
              </div>
              <div>
                <dt>Project type</dt>
                <dd>{submitted.type}</dd>
              </div>
              <div>
                <dt>Site city</dt>
                <dd>{submitted.city}</dd>
              </div>
              <div>
                <dt>Floor area</dt>
                <dd>{submitted.area} m²</dd>
              </div>
              <div>
                <dt>Budget band</dt>
                <dd>{submitted.budget}</dd>
              </div>
              <div>
                <dt>Target opening</dt>
                <dd>{submitted.opening || 'Open'}</dd>
              </div>
              {submitted.refNote && (
                <div>
                  <dt>Regarding</dt>
                  <dd>{submitted.refNote}</dd>
                </div>
              )}
              <div className="brief-summary__notes">
                <dt>Brief</dt>
                <dd>{submitted.notes}</dd>
              </div>
            </dl>

            <div className="brief-done__actions">
              <button type="button" className="btn btn--ink" ref={copyRef} onClick={handleCopy} data-brief-copy>
                {copied ? 'Copied ✓' : 'Copy details'}
              </button>
              <button type="button" className="btn btn--ghost" onClick={handleEdit} data-brief-edit>
                Edit brief
              </button>
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Close
              </button>
            </div>
            <p className="brief-done__note">
              Need to add a file or a drawing? Email it to{' '}
              <a href={`mailto:${STUDIO.email}?subject=Brief%20${submitted.ref}`}>studio@atelierplume.fr</a> with{' '}
              {submitted.ref} in the subject line.
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
