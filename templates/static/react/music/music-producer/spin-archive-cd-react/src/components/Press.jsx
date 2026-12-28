import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { ALBUMS, BRAND, PRESS } from '../data/albums.js';
import { EMPTY_PRESS, buildMailto, makeReceipt, validatePress } from '../lib/forms.js';

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    // fall through to the legacy path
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
  } catch (e) {
    return false;
  }
}

export default function Press() {
  const [values, setValues] = useState(EMPTY_PRESS);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);
  const receiptRef = useRef(null);
  const copyTimer = useRef(null);
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    organisation: useRef(null),
    type: useRef(null),
    message: useRef(null),
  };

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const setField = (key) => (e) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (attempted) setErrors(validatePress(next, PRESS.types));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validatePress(values, PRESS.types);
    setErrors(nextErrors);
    setAttempted(true);
    const keys = Object.keys(nextErrors);
    if (keys.length) {
      const first = fieldRefs[keys[0]] && fieldRefs[keys[0]].current;
      if (first && first.focus) first.focus();
      return;
    }
    const code = makeReceipt(JSON.stringify([values.name.trim(), values.email.trim(), values.type, values.catalog, values.message.trim()]));
    setReceipt(code);
    setSubmitted({ ...values });
    setCopied(false);
    window.setTimeout(() => {
      if (receiptRef.current && receiptRef.current.focus) receiptRef.current.focus();
    }, 30);
  };

  const reset = () => {
    setValues(EMPTY_PRESS);
    setErrors({});
    setAttempted(false);
    setReceipt('');
    setSubmitted(null);
    setCopied(false);
    window.setTimeout(() => {
      if (fieldRefs.name.current) fieldRefs.name.current.focus();
    }, 30);
  };

  const onCopy = async () => {
    const ok = await copyText(BRAND.email);
    if (ok) {
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2400);
    }
  };

  const mailto = receipt && submitted ? buildMailto(submitted, receipt, BRAND.email) : '';
  const fieldError = (key) => (attempted ? errors[key] : '');
  const invalid = (key) => (fieldError(key) ? 'true' : undefined);

  return (
    <section id="press" className="section press" aria-labelledby="press-title" data-section="press">
      <div className="wrap press__grid">
        <div className="press__intro reveal">
          <p className="kicker">Licensing and press</p>
          <h2 id="press-title" className="section-title">{PRESS.heading}</h2>
          <p className="press__lede">{PRESS.lede}</p>
          {PRESS.details.map((d) => (
            <p key={d} className="press__detail">{d}</p>
          ))}
          <div className="press__contact">
            <a className="press__email mono" href={`mailto:${BRAND.email}`} data-press-email>{BRAND.email}</a>
            <button type="button" className="btn btn--ghost" onClick={onCopy} data-copy-email-intro>
              {copied ? <Check size={14} strokeWidth={1.6} aria-hidden="true" /> : <Copy size={14} strokeWidth={1.5} aria-hidden="true" />}
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </div>
          <p className="press__addr">{BRAND.room}, {BRAND.city}. Replies usually within two working days.</p>
        </div>

        <div className="press__card reveal" data-press-card>
          {!receipt && (
            <form className="press-form" noValidate onSubmit={onSubmit} data-press-form>
              <div className="field-row">
                <div className={`field${fieldError('name') ? ' has-error' : ''}`}>
                  <label htmlFor="press-name">Name</label>
                  <input
                    ref={fieldRefs.name}
                    id="press-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={setField('name')}
                    aria-invalid={invalid('name')}
                    aria-describedby={fieldError('name') ? 'press-name-err' : undefined}
                    placeholder="Who is asking"
                  />
                  {fieldError('name') && <p className="field__err" id="press-name-err" role="alert">{fieldError('name')}</p>}
                </div>
                <div className={`field${fieldError('email') ? ' has-error' : ''}`}>
                  <label htmlFor="press-email">Email</label>
                  <input
                    ref={fieldRefs.email}
                    id="press-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={setField('email')}
                    aria-invalid={invalid('email')}
                    aria-describedby={fieldError('email') ? 'press-email-err' : undefined}
                    placeholder="you@studio.example"
                  />
                  {fieldError('email') && <p className="field__err" id="press-email-err" role="alert">{fieldError('email')}</p>}
                </div>
              </div>

              <div className="field-row">
                <div className={`field${fieldError('type') ? ' has-error' : ''}`}>
                  <label htmlFor="press-type">Request type</label>
                  <select
                    ref={fieldRefs.type}
                    id="press-type"
                    name="type"
                    value={values.type}
                    onChange={setField('type')}
                    aria-invalid={invalid('type')}
                    aria-describedby={fieldError('type') ? 'press-type-err' : undefined}
                  >
                    <option value="">Choose a type</option>
                    {PRESS.types.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {fieldError('type') && <p className="field__err" id="press-type-err" role="alert">{fieldError('type')}</p>}
                </div>
                <div className="field">
                  <label htmlFor="press-catalog">Pressing</label>
                  <select id="press-catalog" name="catalog" value={values.catalog} onChange={setField('catalog')}>
                    <option value="Not specific">Not specific</option>
                    {ALBUMS.map((a) => (
                      <option key={a.id} value={a.catalog}>{a.catalog}, {a.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="press-org">Organisation <span className="field__opt">optional</span></label>
                <input
                  ref={fieldRefs.organisation}
                  id="press-org"
                  name="organisation"
                  type="text"
                  autoComplete="organization"
                  value={values.organisation}
                  onChange={setField('organisation')}
                  aria-invalid={invalid('organisation')}
                  placeholder="Studio, publication or brand"
                />
                {fieldError('organisation') && <p className="field__err" role="alert">{fieldError('organisation')}</p>}
              </div>

              <div className={`field${fieldError('message') ? ' has-error' : ''}`}>
                <label htmlFor="press-msg">What would you like to do?</label>
                <textarea
                  ref={fieldRefs.message}
                  id="press-msg"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={setField('message')}
                  aria-invalid={invalid('message')}
                  aria-describedby={fieldError('message') ? 'press-msg-err' : 'press-msg-hint'}
                  placeholder="The territory, the length of use and where the work will appear."
                />
                {fieldError('message') ? (
                  <p className="field__err" id="press-msg-err" role="alert">{fieldError('message')}</p>
                ) : (
                  <p className="field__hint" id="press-msg-hint">{values.message.trim().length < 20 ? `${values.message.trim().length} of 20 characters minimum` : 'At least 20 characters'}</p>
                )}
              </div>

              <div className="press-form__foot">
                <button type="submit" className="btn btn--primary" data-press-submit>
                  <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                  Prepare request
                </button>
                <p className="press-form__note">{PRESS.receiptNote}</p>
              </div>
            </form>
          )}

          {receipt && submitted && (
            <div className="receipt" data-receipt={receipt}>
              <p className="kicker">Request prepared</p>
              <h3 className="receipt__title" tabIndex={-1} ref={receiptRef}>
                Thanks, {submitted.name.trim().split(/\s+/)[0]}. Your draft is ready.
              </h3>
              <p className="receipt__ref">
                <span className="mono">Reference</span>
                <strong className="mono" data-receipt-code>{receipt}</strong>
              </p>
              <dl className="receipt__summary">
                <div><dt>Type</dt><dd>{submitted.type}</dd></div>
                <div><dt>Pressing</dt><dd>{submitted.catalog}</dd></div>
                <div><dt>Reply to</dt><dd>{submitted.email.trim()}</dd></div>
                <div><dt>Message</dt><dd>{submitted.message.trim()}</dd></div>
              </dl>
              <p className="receipt__note">{PRESS.receiptNote}</p>
              <div className="receipt__actions">
                <a className="btn btn--primary" href={mailto} data-mailto>
                  <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                  Open email draft
                </a>
                <button type="button" className="btn" onClick={onCopy} data-copy-email>
                  {copied ? <Check size={14} strokeWidth={1.6} aria-hidden="true" /> : <Copy size={14} strokeWidth={1.5} aria-hidden="true" />}
                  {copied ? 'Email copied' : 'Copy email address'}
                </button>
              </div>
              <p className="receipt__addr mono">{BRAND.email}</p>
              <button type="button" className="link-btn receipt__again" onClick={reset} data-press-reset>
                Start another request
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
