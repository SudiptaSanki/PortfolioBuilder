import { useEffect, useRef, useState } from 'react';
import { NEEDS } from '../data/content.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function KickoffDialog({ open, initialNeed, onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const doneRef = useRef(null);
  const [state, setState] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState(initialNeed || 'Brand');
  const [errors, setErrors] = useState({});
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setState('form');
      setName('');
      setEmail('');
      setNeed(NEEDS.includes(initialNeed) ? initialNeed : 'Brand');
      setErrors({});
      setRefCode('');
      if (typeof d.showModal === 'function') d.showModal();
      requestAnimationFrame(() => {
        if (nameRef.current) nameRef.current.focus({ preventScroll: true });
      });
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, initialNeed]);

  useEffect(() => {
    if (state === 'done' && doneRef.current) doneRef.current.focus({ preventScroll: true });
  }, [state]);

  const close = () => {
    if (onClose) onClose();
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) close();
  };

  const validate = () => {
    const er = {};
    if (name.trim().length < 2) er.name = 'Add your name (2+ characters).';
    const em = email.trim();
    if (!em) er.email = 'Add your email so we can reply.';
    else if (!EMAIL_RE.test(em)) er.email = 'That email looks off — check it.';
    if (!NEEDS.includes(need)) er.need = 'Pick what you need.';
    setErrors(er);
    return er;
  };

  const submit = (e) => {
    e.preventDefault();
    const er = validate();
    if (Object.keys(er).length) {
      if (er.name && nameRef.current) nameRef.current.focus();
      else if (er.email && emailRef.current) emailRef.current.focus();
      return;
    }
    const code = `KL-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setRefCode(code);
    setState('done');
  };

  const firstName = name.trim().split(/\s+/)[0] || 'friend';

  return (
    <dialog
      ref={dialogRef}
      className="kickoff"
      aria-labelledby="kickoff-title"
      data-state={state}
      onClose={close}
      onClick={onBackdrop}
    >
      <div className="kickoff-card">
        <button type="button" className="kickoff-close" aria-label="Close project form" onClick={close}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>

        {state === 'form' ? (
          <>
            <span className="eyebrow">New project</span>
            <h2 id="kickoff-title">Start something<span className="lime">.</span></h2>
            <form className="kickoff-form" noValidate onSubmit={submit}>
              <div className={`field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="ko-name">Name</label>
                <input
                  id="ko-name"
                  ref={nameRef}
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'ko-name-err' : undefined}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
                />
                {errors.name ? <p className="field-error" id="ko-name-err">{errors.name}</p> : null}
              </div>

              <div className={`field${errors.email ? ' has-error' : ''}`}>
                <label htmlFor="ko-email">Email</label>
                <input
                  id="ko-email"
                  ref={emailRef}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@studio.co"
                  value={email}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'ko-email-err' : undefined}
                  onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
                />
                {errors.email ? <p className="field-error" id="ko-email-err">{errors.email}</p> : null}
              </div>

              <fieldset className="need-set">
                <legend>What do you need?</legend>
                <div className="need-row">
                  {NEEDS.map((n) => (
                    <label key={n} className={`need-pill${need === n ? ' is-on' : ''}`}>
                      <input
                        type="radio"
                        name="need"
                        value={n}
                        checked={need === n}
                        onChange={() => setNeed(n)}
                      />
                      <span>{n}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn-primary">
                Send brief <span aria-hidden="true">→</span>
              </button>
              <p className="kickoff-note">We reply within 24h. No decks, promise.</p>
            </form>
          </>
        ) : (
          <div className="kickoff-done" role="status">
            <span className="kickoff-check" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12.5l5.2 5.2L20 6.8" />
              </svg>
            </span>
            <span className="eyebrow">Brief received</span>
            <h2 id="kickoff-title">Got it, {firstName}<span className="lime">.</span></h2>
            <p className="kickoff-done-copy">
              We&rsquo;ll reply to <strong>{email.trim()}</strong> within 24h.
            </p>
            <p className="kickoff-ref">Ref {refCode} · {need}</p>
            <button type="button" className="btn-primary" ref={doneRef} onClick={close}>
              Done
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
