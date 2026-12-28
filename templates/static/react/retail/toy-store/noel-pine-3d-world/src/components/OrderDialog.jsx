import { useEffect, useMemo, useRef, useState } from 'react';
import { summarizeConfig, euro, BRAND } from '../data/content.js';
import { CloseIcon, CheckIcon, Snowflake } from './Icons.jsx';

const OCCASIONS = ['A Christmas gift', 'A birthday', 'An anniversary', 'A keepsake for myself', 'A shop or hotel order'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

const EMPTY_FORM = {
  name: '',
  email: '',
  occasion: OCCASIONS[0],
  date: '',
  qty: '1',
  note: '',
  updates: true
};

export default function OrderDialog({ open, onClose, cfg, onSuccess }) {
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const summary = useMemo(() => summarizeConfig(cfg), [cfg]);
  const today = todayISO();

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) {
        setForm(EMPTY_FORM);
        setErrors({});
        setDone(null);
        try {
          dlg.showModal();
        } catch (e) {
          dlg.setAttribute('open', '');
        }
        setTimeout(() => {
          if (firstFieldRef.current) firstFieldRef.current.focus();
        }, 40);
      }
    } else if (dlg.open) {
      try {
        dlg.close();
      } catch (e) {
        dlg.removeAttribute('open');
      }
    }
  }, [open]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const handleClose = () => onClose();
    dlg.addEventListener('close', handleClose);
    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    if (document.documentElement.dataset.reduced === '1') return undefined;
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const update = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Tell us who the piece is for.';
    if (!EMAIL_RE.test(form.email.trim())) e.email = 'We need a valid email to reply to.';
    if (form.date) {
      if (form.date < today) e.date = 'Pick a date from today onward.';
    }
    const q = Number(form.qty);
    if (!Number.isInteger(q) || q < 1 || q > 20) e.qty = 'Choose between 1 and 20 pieces.';
    if (form.note.length > 400) e.note = 'Keep the note under 400 characters.';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      const el = dialogRef.current && dialogRef.current.querySelector(`[name="${first}"]`);
      if (el) el.focus();
      return;
    }
    const year = new Date().getFullYear();
    const ref = `NP-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
    const first = form.name.trim().split(/\s+/)[0];
    setDone({ ref, first, email: form.email.trim(), qty: Number(form.qty), occasion: form.occasion });
    if (onSuccess) onSuccess();
  };

  const onDialogClick = (ev) => {
    if (ev.target === dialogRef.current) onClose();
  };

  const startAnother = () => {
    setDone(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setTimeout(() => {
      if (firstFieldRef.current) firstFieldRef.current.focus();
    }, 30);
  };

  return (
    <dialog ref={dialogRef} className="order-dialog" aria-labelledby="order-title" onClick={onDialogClick}>
      <div className="order-shell">
        <div className="order-top">
          <div>
            <p className="order-kicker">
              <Snowflake /> The order book
            </p>
            <h2 id="order-title">Commission a piece</h2>
          </div>
          <button type="button" className="icon-btn order-close" aria-label="Close the order form" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        {done ? (
          <div className="order-done" role="status">
            <span className="order-done-mark" aria-hidden="true">
              <CheckIcon />
            </span>
            <h3>Noted in the order book, {done.first}.</h3>
            <p>
              Your reference is <strong>{done.ref}</strong>. Mireille or Anders would write back to{' '}
              <strong>{done.email}</strong> within two working days to confirm the scene, the date and shipping for{' '}
              {done.qty === 1 ? 'one piece' : `${done.qty} pieces`}.
            </p>
            <div className="order-done-sum">
              <span className="order-sum-title">Your build · {summary.code}</span>
              <ul>
                {summary.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="order-sum-total">
                <span>Estimate, gift box included</span>
                <strong>{euro(summary.total)}</strong>
              </p>
            </div>
            <p className="order-fine">
              Preview build: this request was staged on the page only — no email was sent and nothing has been charged.
            </p>
            <div className="order-done-actions">
              <button type="button" className="btn btn-cranberry" onClick={onClose}>
                Back to the atelier
              </button>
              <button type="button" className="btn btn-ghost" onClick={startAnother}>
                Start another request
              </button>
            </div>
          </div>
        ) : (
          <form className="order-form" onSubmit={submit} noValidate>
            <div className="order-grid">
              <div className="order-fields">
                <div className="field">
                  <label htmlFor="of-name">Your name</label>
                  <input
                    id="of-name"
                    name="name"
                    ref={firstFieldRef}
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    onChange={(e) => update('name', e.target.value)}
                  />
                  {errors.name && (
                    <p className="field-error" id="err-name">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="of-email">Email</label>
                  <input
                    id="of-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    onChange={(e) => update('email', e.target.value)}
                  />
                  {errors.email && (
                    <p className="field-error" id="err-email">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="of-occasion">Occasion</label>
                    <select
                      id="of-occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={(e) => update('occasion', e.target.value)}
                    >
                      {OCCASIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="of-qty">Pieces</label>
                    <input
                      id="of-qty"
                      name="qty"
                      type="number"
                      min="1"
                      max="20"
                      step="1"
                      value={form.qty}
                      aria-invalid={!!errors.qty}
                      aria-describedby={errors.qty ? 'err-qty' : undefined}
                      onChange={(e) => update('qty', e.target.value)}
                    />
                    {errors.qty && (
                      <p className="field-error" id="err-qty">
                        {errors.qty}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="of-date">
                    Needed by <span className="field-opt">optional</span>
                  </label>
                  <input
                    id="of-date"
                    name="date"
                    type="date"
                    min={today}
                    value={form.date}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? 'err-date' : undefined}
                    onChange={(e) => update('date', e.target.value)}
                  />
                  {errors.date && (
                    <p className="field-error" id="err-date">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="of-note">
                    A note for the bench <span className="field-opt">optional</span>
                  </label>
                  <textarea
                    id="of-note"
                    name="note"
                    rows="3"
                    maxLength="400"
                    placeholder="Names for the plaque, a scene from a hometown, a colour you love…"
                    value={form.note}
                    aria-invalid={!!errors.note}
                    aria-describedby={errors.note ? 'err-note' : undefined}
                    onChange={(e) => update('note', e.target.value)}
                  />
                  {errors.note && (
                    <p className="field-error" id="err-note">
                      {errors.note}
                    </p>
                  )}
                </div>

                <label className="field-check">
                  <input
                    type="checkbox"
                    checked={form.updates}
                    onChange={(e) => update('updates', e.target.checked)}
                  />
                  <span>Write to me when the winter edition opens next November</span>
                </label>
              </div>

              <aside className="order-summary" aria-label="Your build">
                <span className="order-sum-title">Your build · {summary.code}</span>
                <ul>
                  {summary.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p className="order-sum-total">
                  <span>Estimate, gift box included</span>
                  <strong>{euro(summary.total)}</strong>
                </p>
                <p className="order-sum-note">
                  Nothing is charged now. We confirm materials, timing and shipping before a single franc changes hands.
                </p>
                <p className="order-atelier">
                  {BRAND.address}
                  <br />
                  {BRAND.email} · {BRAND.phone}
                </p>
              </aside>
            </div>

            <div className="order-actions">
              <button type="submit" className="btn btn-cranberry">
                Send the request to the bench
              </button>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Cancel
              </button>
              <p className="order-fine">
                Preview build: the form validates and confirms on this page; it does not send email or take payment.
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
