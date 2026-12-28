import { useEffect, useRef, useState } from 'react';
import { FORM_COPY, INQUIRY_SIZES, PLATES } from '../data/site.js';
import useFocusTrap from '../hooks/useFocusTrap.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: '', email: '', print: '', size: '60 × 90 cm', note: '' };

function fieldError(field, values) {
  if (field === 'name' && values.name.trim().length < 2) return FORM_COPY.errors.name;
  if (field === 'email') {
    const value = values.email.trim();
    if (!value) return FORM_COPY.errors.emailRequired;
    if (!EMAIL_RE.test(value)) return FORM_COPY.errors.emailInvalid;
  }
  if (field === 'print' && !values.print) return FORM_COPY.errors.print;
  return '';
}

export default function InquiryDialog({ open, presetPlate, onClose }) {
  const ref = useRef(null);
  useFocusTrap(ref);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const printRef = useRef(null);
  const confirmRef = useRef(null);
  const cbRef = useRef(onClose);
  cbRef.current = onClose;

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open) {
      setValues({ ...EMPTY, print: presetPlate || '' });
      setErrors({});
      setConfirmed(null);
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [open, presetPlate]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const handleClose = () => {
      if (cbRef.current) cbRef.current();
    };
    d.addEventListener('close', handleClose);
    return () => d.removeEventListener('close', handleClose);
  }, []);

  useEffect(() => {
    if (confirmed && confirmRef.current) confirmRef.current.focus();
  }, [confirmed]);

  const close = () => {
    if (cbRef.current) cbRef.current();
  };

  const setField = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field] !== undefined) {
      const msg = fieldError(field, next);
      setErrors((prev) => {
        const copy = { ...prev };
        if (msg) copy[field] = msg;
        else delete copy[field];
        return copy;
      });
    }
  };

  const blurField = (field) => {
    if (field === 'note' || field === 'size') return;
    const msg = fieldError(field, values);
    if (msg) setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    ['name', 'email', 'print'].forEach((field) => {
      const msg = fieldError(field, values);
      if (msg) found[field] = msg;
    });
    setErrors(found);
    const first = ['name', 'email', 'print'].find((field) => found[field]);
    if (first) {
      const nodes = { name: nameRef.current, email: emailRef.current, print: printRef.current };
      if (nodes[first]) nodes[first].focus();
      return;
    }

    const refCode = `AF-26-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const plate = PLATES.find((p) => p.id === values.print);
    const entry = {
      ref: refCode,
      print: plate ? plate.title : 'Not sure yet',
      size: values.size,
      name: values.name.trim(),
      email: values.email.trim(),
      note: values.note.trim(),
      at: new Date().toISOString()
    };

    try {
      const key = 'aether.inquiries';
      const prev = JSON.parse(window.localStorage.getItem(key) || '[]');
      const list = Array.isArray(prev) ? prev.slice(-19) : [];
      list.push(entry);
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch (err) {
      // storage blocked or full; the confirmation still shows
    }

    setConfirmed(entry);
  };

  const editRequest = () => {
    setConfirmed(null);
    window.setTimeout(() => {
      if (nameRef.current) nameRef.current.focus();
    }, 30);
  };

  return (
    <dialog
      id="inquiry-dialog"
      ref={ref}
      className="inquiry"
      aria-labelledby="inquiry-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="inquiry__inner">
        <header className="monograph__bar">
          <span className="eyebrow">Print Inquiry</span>
          <button type="button" className="sheet-close" data-sheet-close onClick={close}>
            Close
          </button>
        </header>

        {!confirmed && (
          <form className="inquiry__form" noValidate onSubmit={handleSubmit} data-inquiry-form>
            <h2 id="inquiry-title" className="dialog-title">
              {FORM_COPY.title}
            </h2>
            <p className="dialog-lede">{FORM_COPY.lede}</p>

            <div className="field-row">
              <div className={`field${errors.name ? ' has-error' : ''}`}>
                <label className="field__label" htmlFor="inquiry-name">
                  Name
                </label>
                <input
                  ref={nameRef}
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                  onChange={(e) => setField('name', e.target.value)}
                  onBlur={() => blurField('name')}
                />
                {errors.name && (
                  <p className="field__error" id="inquiry-name-error" data-error="name" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`field${errors.email ? ' has-error' : ''}`}>
                <label className="field__label" htmlFor="inquiry-email">
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="inquiry-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={values.email}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                  onChange={(e) => setField('email', e.target.value)}
                  onBlur={() => blurField('email')}
                />
                {errors.email && (
                  <p className="field__error" id="inquiry-email-error" data-error="email" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="field-row">
              <div className={`field${errors.print ? ' has-error' : ''}`}>
                <label className="field__label" htmlFor="inquiry-print">
                  Photograph
                </label>
                <select
                  ref={printRef}
                  id="inquiry-print"
                  name="print"
                  value={values.print}
                  aria-invalid={errors.print ? 'true' : undefined}
                  aria-describedby={errors.print ? 'inquiry-print-error' : undefined}
                  onChange={(e) => setField('print', e.target.value)}
                  onBlur={() => blurField('print')}
                >
                  <option value="">Select a photograph</option>
                  {PLATES.map((plate) => (
                    <option key={plate.id} value={plate.id}>
                      {plate.no} · {plate.title}
                    </option>
                  ))}
                  <option value="unsure">Not sure yet</option>
                </select>
                {errors.print && (
                  <p className="field__error" id="inquiry-print-error" data-error="print" role="alert">
                    {errors.print}
                  </p>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="inquiry-size">
                  Print size
                </label>
                <select
                  id="inquiry-size"
                  name="size"
                  value={values.size}
                  onChange={(e) => setField('size', e.target.value)}
                >
                  {INQUIRY_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="inquiry-note">
                Note <span className="field__optional">optional</span>
              </label>
              <textarea
                id="inquiry-note"
                name="note"
                rows={3}
                maxLength={600}
                value={values.note}
                onChange={(e) => setField('note', e.target.value)}
                placeholder="Where the print is going, framing questions, a delivery deadline."
              />
            </div>

            <div className="inquiry__actions">
              <button type="submit" className="btn-solid" data-inquiry-submit>
                Send inquiry
              </button>
              <p className="form-note">This demo form checks your answers and keeps the draft in this browser. Nothing is sent.</p>
            </div>
          </form>
        )}

        {confirmed && (
          <div className="inquiry__confirm" role="status" aria-live="polite" data-confirm ref={confirmRef} tabIndex={-1}>
            <p className="eyebrow">Inquiry received</p>
            <h2 className="confirm__ref" data-confirm-ref>
              {confirmed.ref}
            </h2>
            <p className="confirm__line">Thank you, {confirmed.name}.</p>
            <p className="confirm__copy">I will reply to {confirmed.email} within two working days.</p>

            <dl className="confirm__meta">
              <div>
                <dt>Print</dt>
                <dd data-confirm-print>{confirmed.print}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{confirmed.size}</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{confirmed.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{confirmed.email}</dd>
              </div>
            </dl>

            <p className="form-note">Demo form: your inquiry was saved in this browser only. Nothing was sent.</p>

            <div className="confirm__actions">
              <button type="button" className="btn-ghost" data-confirm-edit onClick={editRequest}>
                Edit request
              </button>
              <button type="button" className="btn-solid" data-confirm-close onClick={close}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
