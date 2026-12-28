'use client';

import { useEffect, useRef, useState } from 'react';
import { sfx, isSoundOn } from '../lib/sound';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default function DemoDialog({ open, onClose }) {
  const ref = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Elevation + plan');
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      try { d.showModal(); } catch (e) { /* ignore */ }
      const t = setTimeout(() => { if (nameRef.current) nameRef.current.focus(); }, 60);
      return () => clearTimeout(t);
    }
    if (!open && d.open) {
      try { d.close(); } catch (e) { /* ignore */ }
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setErrors({});
        setDone(false);
        setName('');
        setEmail('');
        setFocus('Elevation + plan');
      }, 220);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const validate = () => {
    const e = {};
    if (name.trim().length < 2) e.name = 'Add a name (2+ letters).';
    if (!EMAIL_RE.test(email.trim())) e.email = 'Use a full work email, e.g. studio@firm.com';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (e.name) { if (nameRef.current) nameRef.current.focus(); return; }
    if (e.email) { if (emailRef.current) emailRef.current.focus(); return; }
    if (isSoundOn()) sfx.apply();
    setDone(true);
  };

  const onCancel = (ev) => {
    ev.preventDefault();
    onClose();
  };

  const onDialogClick = (ev) => {
    if (ev.target === ref.current) onClose();
  };

  return (
    <dialog
      ref={ref}
      className="demo"
      data-testid="demo-dialog"
      aria-labelledby="demo-title"
      onCancel={onCancel}
      onClick={onDialogClick}
    >
      <div className="demo__panel">
        <div className="demo__top">
          <span className="demo__tag">SHEET A-203 · 20 MIN · NO DECK</span>
          <button type="button" className="demo__x" data-testid="demo-close" aria-label="Close demo dialog" onClick={onClose}>×</button>
        </div>

        {!done ? (
          <form className="demo__form" noValidate onSubmit={submit}>
            <h2 id="demo-title">BOOK A DEMO</h2>
            <p className="demo__lede">Bring one sheet. We run the checker live on screen.</p>

            <label className="field">
              <span>NAME</span>
              <input
                ref={nameRef}
                data-testid="demo-name"
                type="text"
                autoComplete="name"
                placeholder="Mira Voss"
                value={name}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'err-name' : undefined}
                onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
              />
            </label>
            {errors.name && <p className="field__err" id="err-name" data-testid="demo-err-name" role="alert">{errors.name}</p>}

            <label className="field">
              <span>WORK EMAIL</span>
              <input
                ref={emailRef}
                data-testid="demo-email"
                type="email"
                autoComplete="email"
                placeholder="mira@studio.com"
                value={email}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'err-email' : undefined}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
              />
            </label>
            {errors.email && <p className="field__err" id="err-email" data-testid="demo-err-email" role="alert">{errors.email}</p>}

            <label className="field">
              <span>WHAT TO CHECK</span>
              <select data-testid="demo-focus" value={focus} onChange={(e) => setFocus(e.target.value)}>
                <option>Elevation + plan</option>
                <option>Plan lab only</option>
                <option>Full sheet set</option>
              </select>
            </label>

            <div className="demo__actions">
              <button type="submit" className="demo__submit" data-testid="demo-submit">Request slot <span aria-hidden="true">→</span></button>
              <span className="demo__note">Reply within one business day.</span>
            </div>
          </form>
        ) : (
          <div className="demo__done" data-testid="demo-success">
            <span className="demo__stamp" aria-hidden="true">✓</span>
            <h2 id="demo-title">SLOT HELD</h2>
            <p className="demo__lede">
              Thanks, {name.trim().split(' ')[0]}. {focus} is queued for <strong>{email.trim()}</strong>.
            </p>
            <p className="demo__ref">REF AC-203 · VEKTOR SPATIAL LAB</p>
            <button type="button" className="demo__submit" data-testid="demo-done-close" onClick={onClose}>Back to sheet</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
