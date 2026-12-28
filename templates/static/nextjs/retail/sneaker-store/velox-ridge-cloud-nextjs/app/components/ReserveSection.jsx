'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COLORWAYS, PRODUCT } from '../lib/content';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function makeCode() {
  let n = 0;
  try {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    n = buf[0] % 9000;
  } catch (e) {
    n = Math.floor(Math.random() * 9000);
  }
  return `VR-26-${String(1000 + n).slice(0, 4)}`;
}

function buildDraft(res) {
  const subject = `Reservation ${res.code} — VR-01 Summit, ${res.colorway}, EU ${res.size}`;
  const body = [
    'Hi Velox Ridge,',
    '',
    'Please hold my reservation for the VR-01 Summit.',
    '',
    `Reservation code: ${res.code}`,
    `Colorway: ${res.colorway}`,
    `Size: EU ${res.size} (US ${res.us})`,
    `Fit: ${res.fitLabel}`,
    `Name: ${res.name}`,
    `Email: ${res.email}`,
    '',
    'Thanks,',
    res.name,
  ].join('\n');
  return { subject, body };
}

export default function ReserveSection({ colorway }) {
  const cw = COLORWAYS[colorway] || COLORWAYS[0];
  const [size, setSize] = useState(null);
  const [fit, setFit] = useState('standard');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(''); // '', 'ok', 'fail'

  const sizeRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const copyTimer = useRef(0);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const pickSize = (eu) => {
    setSize(eu);
    setErrors((e) => (e.size ? { ...e, size: undefined } : e));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!size) errs.size = 'Pick a size before reserving.';
    if (name.trim().length < 2) errs.name = 'Add a name for the hold.';
    if (!EMAIL_RE.test(email.trim())) errs.email = 'That email does not look right. Check it and try again.';
    setErrors(errs);
    if (errs.size) {
      sizeRef.current?.querySelector('button:not([disabled])')?.focus();
      return;
    }
    if (errs.name) {
      nameRef.current?.focus();
      return;
    }
    if (errs.email) {
      emailRef.current?.focus();
      return;
    }
    const sz = PRODUCT.sizes.find((s) => s.eu === size);
    const fitLabel = fit === 'wide' ? 'Wide fit' : 'Standard fit';
    const res = {
      code: makeCode(),
      name: name.trim(),
      email: email.trim(),
      size,
      us: sz?.us || '',
      fit: fitLabel,
      colorway: cw.name,
      price: cw.price,
      draft: null,
    };
    const draft = buildDraft(res);
    res.draft = draft;
    setResult(res);
    setCopied('');
  };

  const reset = () => {
    setResult(null);
    setSize(null);
    setFit('standard');
    setName('');
    setEmail('');
    setErrors({});
    setCopied('');
  };

  const copyDraft = async () => {
    if (!result) return;
    const text = `To: ${PRODUCT.reserveEmail}\nSubject: ${result.draft.subject}\n\n${result.draft.body}`;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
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
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (err) {
        ok = false;
      }
    }
    setCopied(ok ? 'ok' : 'fail');
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(''), 2400);
  };

  const mailto = result
    ? `mailto:${PRODUCT.reserveEmail}?subject=${encodeURIComponent(result.draft.subject)}&body=${encodeURIComponent(result.draft.body)}`
    : '#';

  return (
    <section id="reserve" className="section reserve">
      <div className="section-inner reserve-grid">
        <div className="reserve-copy">
          <h2>Reserve your pair.</h2>
          <p>
            The first run is 600 pairs. Reserving costs nothing, holds your size for 48 hours, and you pay when the
            pair ships in mid-January.
          </p>
          <ul className="reserve-points">
            <li>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              <span>No payment today</span>
            </li>
            <li>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              <span>Free returns for 30 days</span>
            </li>
            <li>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              <span>EU 40 to 47, standard and wide fit</span>
            </li>
          </ul>
          <p className="reserve-demo">
            Velox Ridge is a fictional demo storefront. Your reservation stays in this browser and nothing is sent or
            charged.
          </p>
        </div>

        <div className="reserve-card">
          {!result ? (
            <form className="reserve-form" onSubmit={submit} noValidate>
              <div className="form-row">
                <span className="form-label" id="size-label">
                  Size <span className="form-label-sub">EU</span>
                </span>
                <div
                  className={`size-grid${errors.size ? ' has-error' : ''}`}
                  role="group"
                  aria-labelledby="size-label"
                  aria-describedby={errors.size ? 'size-error' : undefined}
                  ref={sizeRef}
                >
                  {PRODUCT.sizes.map((s) => (
                    <button
                      key={s.eu}
                      type="button"
                      className={`size-btn${size === s.eu ? ' is-on' : ''}`}
                      aria-pressed={size === s.eu}
                      disabled={!s.stock}
                      onClick={() => pickSize(s.eu)}
                    >
                      <span className="size-eu">{s.eu}</span>
                      <span className="size-us">{s.stock ? `US ${s.us}` : 'Sold out'}</span>
                    </button>
                  ))}
                </div>
                {errors.size && (
                  <p className="field-error" id="size-error" role="alert">
                    {errors.size}
                  </p>
                )}
              </div>

              <fieldset className="form-row fit-row">
                <legend className="form-label">Fit</legend>
                <div className="fit-opts">
                  {PRODUCT.fit.map((f) => (
                    <label key={f.id} className={`fit-opt${fit === f.id ? ' is-on' : ''}`}>
                      <input
                        type="radio"
                        name="fit"
                        value={f.id}
                        checked={fit === f.id}
                        onChange={() => setFit(f.id)}
                      />
                      <span className="fit-main">{f.label}</span>
                      <span className="fit-note">{f.note}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="form-row">
                <label className="form-label" htmlFor="rs-name">
                  Name
                </label>
                <input
                  id="rs-name"
                  ref={nameRef}
                  className={`text-input${errors.name ? ' has-error' : ''}`}
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  placeholder="First and last name"
                />
                {errors.name && (
                  <p className="field-error" id="name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-row">
                <label className="form-label" htmlFor="rs-email">
                  Email
                </label>
                <input
                  id="rs-email"
                  ref={emailRef}
                  className={`text-input${errors.email ? ' has-error' : ''}`}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="field-error" id="email-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-submit">
                <button type="submit" className="pill pill-wide">
                  Reserve my pair
                </button>
                <p className="form-summary">
                  {cw.name} finish, ${cw.price} USD, pay on shipping
                </p>
              </div>
            </form>
          ) : (
            <div className="confirm" role="status" aria-live="polite">
              <div className="confirm-head">
                <span className="confirm-mark" aria-hidden="true">
                  <Check size={20} strokeWidth={2.25} />
                </span>
                <div>
                  <p className="confirm-kicker">Pair held</p>
                  <p className="confirm-code">{result.code}</p>
                </div>
              </div>
              <p className="confirm-lede">
                Thanks, {result.name.split(' ')[0]}. Your {result.colorway} VR-01 in EU {result.size} is on hold under the
                code above. Keep it for the fitting.
              </p>
              <dl className="confirm-list">
                <div>
                  <dt>Colorway</dt>
                  <dd>{result.colorway}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>
                    EU {result.size} (US {result.us})
                  </dd>
                </div>
                <div>
                  <dt>Fit</dt>
                  <dd>{result.fit}</dd>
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
              <div className="confirm-actions">
                <a className="pill" href={mailto}>
                  Open email draft
                </a>
                <button type="button" className="ghost-btn" onClick={copyDraft}>
                  {copied === 'ok' ? (
                    <Check size={16} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy email'}</span>
                </button>
              </div>
              <p className="confirm-note">
                The email draft already includes your code, finish and size, addressed to {PRODUCT.reserveEmail}.
              </p>
              <button type="button" className="text-link confirm-reset" onClick={reset}>
                Reserve another pair
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
