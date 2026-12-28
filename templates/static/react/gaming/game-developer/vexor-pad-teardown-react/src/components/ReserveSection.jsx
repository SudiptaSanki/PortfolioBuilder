import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { BRAND, EDITIONS, RESERVE } from '../data/site.js';

const INITIAL = { finish: 'graphite', name: '', email: '', type: 'single', notes: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateReserve(v) {
  const e = {};
  if (!v.name || v.name.trim().length < 2) e.name = 'Tell us who to put on the reservation.';
  if (!v.email || !v.email.trim()) e.email = 'We need an email to send your code.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address looks incomplete.';
  if (!EDITIONS.some((ed) => ed.id === v.finish)) e.finish = 'Pick one of the three finishes.';
  if (!RESERVE.orderTypes.some((t) => t.id === v.type)) e.type = 'Pick an order type.';
  if (v.notes && v.notes.length > 600) e.notes = 'Keep notes under 600 characters.';
  return e;
}

function makeCode() {
  return `VX-26-${1000 + Math.floor(Math.random() * 9000)}`;
}

function buildMessage(booking) {
  const subject = `Vexor R1 reservation ${booking.code} — ${booking.finishName}`;
  const lines = [
    `Hello Vexor Instruments,`,
    '',
    `I have just reserved a Vexor R1 in ${booking.finishName} on your site.`,
    `Reservation code: ${booking.code}`,
    `Name: ${booking.name}`,
    `Email: ${booking.email}`,
    `Order type: ${booking.typeLabel}`
  ];
  if (booking.notes) lines.push(`Notes: ${booking.notes}`);
  lines.push('', 'Please confirm my place in the first run and let me know when my unit is allocated.', '', booking.name);
  const body = lines.join('\n');
  return {
    subject,
    body,
    draft: `To: ${BRAND.email}\nSubject: ${subject}\n\n${body}`,
    href: `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  };
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      /* fall through to execCommand */
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

export default function ReserveSection({ presetFinish, reduced }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);
  const [copied, setCopied] = useState('');
  const confirmRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (!presetFinish || !presetFinish.id) return;
    setBooking(null);
    setCopied('');
    setValues((v) => ({ ...v, finish: presetFinish.id }));
    setErrors((e) => ({ ...e, finish: undefined }));
    const el = nameRef.current;
    if (el) {
      try {
        el.focus({ preventScroll: true });
      } catch (err) {
        el.focus();
      }
    }
  }, [presetFinish]);

  useEffect(() => {
    if (booking && confirmRef.current) {
      try {
        confirmRef.current.focus({ preventScroll: true });
      } catch (err) {
        confirmRef.current.focus();
      }
      const sec = document.getElementById('reserve');
      if (sec) {
        try {
          sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        } catch (err) {
          /* noop */
        }
      }
    }
  }, [booking, reduced]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(''), 2600);
    return () => clearTimeout(t);
  }, [copied]);

  const setField = useCallback((key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }, []);

  const onSubmit = (ev) => {
    ev.preventDefault();
    const found = validateReserve(values);
    const keys = Object.keys(found).filter((k) => found[k]);
    setErrors(found);
    if (keys.length) {
      const first = keys[0];
      const map = { name: 'reserve-name', email: 'reserve-email', finish: 'reserve-finish-graphite', type: 'reserve-type', notes: 'reserve-notes' };
      const el = document.getElementById(map[first] || 'reserve-name');
      if (el) el.focus();
      return;
    }
    const finish = EDITIONS.find((ed) => ed.id === values.finish);
    const type = RESERVE.orderTypes.find((t) => t.id === values.type);
    const code = makeCode();
    const base = {
      code,
      finishId: finish.id,
      finishName: finish.name,
      priceText: finish.priceText,
      name: values.name.trim(),
      email: values.email.trim(),
      typeId: type.id,
      typeLabel: type.label,
      notes: values.notes.trim()
    };
    const msg = buildMessage(base);
    setBooking({ ...base, ...msg });
    setCopied('');
    setErrors({});
  };

  const onCopy = async () => {
    if (!booking) return;
    const ok = await copyText(booking.draft);
    setCopied(ok ? 'ok' : 'fail');
  };

  const reset = () => {
    setBooking(null);
    setCopied('');
    setValues((v) => ({ ...INITIAL, finish: v.finish }));
  };

  return (
    <section id="reserve" className="section section--reserve" aria-labelledby="reserve-title">
      <div className="section__inner reserve-grid">
        <div className="reserve-copy">
          <h2 id="reserve-title" className="section-title">
            Reserve from the first run.
          </h2>
          <p className="section-lede">{RESERVE.intro}</p>
          <dl className="reserve-facts">
            {RESERVE.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="reserve-direct">
            Prefer plain email? Write to{' '}
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> and we will add you by hand.
          </p>
        </div>

        <div className="reserve-panel">
          {!booking ? (
            <form className="reserve-form" noValidate onSubmit={onSubmit} aria-label="Reserve a Vexor R1">
              <fieldset className="field finish-field" aria-describedby={errors.finish ? 'err-finish' : undefined}>
                <legend className="field__label">Finish</legend>
                <div className="finish-options" role="radiogroup" aria-label="Finish">
                  {EDITIONS.map((ed, i) => (
                    <label key={ed.id} className={`finish-option${values.finish === ed.id ? ' is-checked' : ''}`}>
                      <input
                        id={`reserve-finish-${ed.id}`}
                        type="radio"
                        name="finish"
                        value={ed.id}
                        checked={values.finish === ed.id}
                        onChange={() => setField('finish', ed.id)}
                        aria-invalid={errors.finish ? 'true' : undefined}
                      />
                      <span className="finish-option__dot" style={{ background: ed.swatches[0], boxShadow: `0 0 0 2px ${ed.accent}` }} aria-hidden="true" />
                      <span className="finish-option__text">
                        <span className="finish-option__name">{ed.name}</span>
                        <span className="finish-option__price">{ed.priceText}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {errors.finish && (
                  <p id="err-finish" className="field__error">
                    {errors.finish}
                  </p>
                )}
              </fieldset>

              <div className="field-row">
                <div className="field">
                  <label className="field__label" htmlFor="reserve-name">
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="reserve-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Rowan Mercer"
                    value={values.name}
                    onChange={(ev) => setField('name', ev.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && (
                    <p id="err-name" className="field__error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="reserve-email">
                    Email
                  </label>
                  <input
                    id="reserve-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="rowan@example.com"
                    value={values.email}
                    onChange={(ev) => setField('email', ev.target.value)}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <p id="err-email" className="field__error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="reserve-type">
                  Order type
                </label>
                <select
                  id="reserve-type"
                  name="type"
                  value={values.type}
                  onChange={(ev) => setField('type', ev.target.value)}
                  aria-invalid={errors.type ? 'true' : undefined}
                >
                  {RESERVE.orderTypes.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="reserve-notes">
                  Notes <span className="field__optional">optional</span>
                </label>
                <textarea
                  id="reserve-notes"
                  name="notes"
                  rows={3}
                  placeholder="Shipping region, paddle layout questions, anything else."
                  value={values.notes}
                  onChange={(ev) => setField('notes', ev.target.value)}
                  aria-invalid={errors.notes ? 'true' : undefined}
                />
                {errors.notes && <p className="field__error">{errors.notes}</p>}
              </div>

              <button type="submit" className="btn btn--primary btn--wide">
                Request reservation
              </button>
              <p className="reserve-micro">
                No payment is collected here. We send a reservation code now and a payment link when your unit is
                allocated.
              </p>
            </form>
          ) : (
            <div className="reserve-receipt" role="status">
              <div className="reserve-receipt__head" tabIndex={-1} ref={confirmRef}>
                <CheckCircle2 size={26} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3>Reservation received</h3>
                  <p className="reserve-receipt__code">{booking.code}</p>
                </div>
              </div>
              <p className="reserve-receipt__summary">
                We have logged a <strong>{booking.finishName}</strong> Vexor R1 ({booking.priceText}) for{' '}
                <strong>{booking.name}</strong> as a <strong>{booking.typeLabel}</strong> request. Quote{' '}
                <strong>{booking.code}</strong> in any reply and we will find your place in the run.
              </p>
              <pre className="reserve-receipt__draft" aria-label="Email draft">
                {booking.draft}
              </pre>
              <div className="reserve-receipt__actions">
                <a className="btn btn--primary" href={booking.href}>
                  Open email draft
                </a>
                <button type="button" className="btn btn--outline" onClick={onCopy}>
                  {copied === 'ok' ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.7} aria-hidden="true" />}
                  <span>{copied === 'ok' ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
              <p className="reserve-receipt__copied" aria-live="polite">
                {copied === 'ok' ? 'Email draft copied to your clipboard.' : copied === 'fail' ? 'Clipboard was blocked. Select the draft text above and copy it.' : ''}
              </p>
              <button type="button" className="btn btn--ghost btn--wide" onClick={reset}>
                Make another reservation
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
