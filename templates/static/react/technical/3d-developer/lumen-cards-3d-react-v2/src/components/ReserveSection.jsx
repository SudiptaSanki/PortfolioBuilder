import { useCallback, useMemo, useRef, useState } from 'react';
import { Mail, X } from 'lucide-react';
import { STUDIO, editionById, finishById, money, priceOf, typeById } from '../data/content.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function newRef() {
  let n = 0;
  try {
    const buf = new Uint16Array(1);
    crypto.getRandomValues(buf);
    n = buf[0] % 9000;
  } catch (err) {
    n = Math.floor(Math.random() * 9000);
  }
  return `LA2-26-${String(1000 + n)}`;
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

export default function ReserveSection({ reservation, current, onRemove }) {
  const [form, setForm] = useState({ name: '', email: '', region: '', note: '' });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  const items = useMemo(() => {
    if (reservation.length) {
      return reservation.map((r) => ({
        key: r.editionId,
        edition: editionById(r.editionId),
        type: r.type,
        finish: r.finish,
        price: priceOf(r.editionId, r.type, r.finish),
        removable: true,
      }));
    }
    return [
      {
        key: 'current',
        edition: editionById(current.editionId),
        type: current.type,
        finish: current.finish,
        price: priceOf(current.editionId, current.type, current.finish),
        removable: false,
      },
    ];
  }, [reservation, current]);

  const total = items.reduce((sum, it) => sum + it.price, 0);
  const isEmptyDraft = reservation.length === 0;

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Add your full name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Use a valid email address, for example ana@example.com.';
    if (form.region.trim().length < 2) next.region = 'Add the country or region we would ship to.';
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = ['name', 'email', 'region'].find((k) => next[k]);
      const el = document.getElementById(`reserve-${first}`);
      if (el) el.focus();
      return;
    }

    const ref = newRef();
    const lines = [];
    lines.push('Lumen Atelier reservation request');
    lines.push(`Reference: ${ref}`);
    lines.push('');
    lines.push(`Name: ${form.name.trim()}`);
    lines.push(`Email: ${form.email.trim()}`);
    lines.push(`Country or region: ${form.region.trim()}`);
    lines.push('');
    lines.push('Editions');
    items.forEach((it, i) => {
      lines.push(
        `${i + 1}. ${it.edition.serial} ${it.edition.name}. ${typeById(it.type).name}, ${finishById(it.finish).name} finish. ${money(it.price)}`
      );
    });
    lines.push(`Estimated total: ${money(total)}`);
    if (form.note.trim()) {
      lines.push('');
      lines.push(`Note: ${form.note.trim()}`);
    }
    lines.push('');
    lines.push('Requested through the Lumen Atelier studio profile. The studio replies within two working days.');

    const text = lines.join('\n');
    const subject = `Reservation request ${ref}, Lumen Atelier`;
    const mailto = `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setResult({ ref, text, mailto, total, count: items.length, name: form.name.trim() });
    setCopied(false);
  };

  const copySummary = useCallback(async () => {
    if (!result) return;
    const ok = await writeClipboard(result.text);
    setCopied(ok);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2400);
  }, [result]);

  const reset = () => {
    setResult(null);
    setCopied(false);
  };

  return (
    <section id="reserve" className="section section--alt" data-section="reserve">
      <div className="wrap">
        <div className="sec-head">
          <h2>Reserve an edition</h2>
          <p className="lede">
            Reservations are requests, not payments. The studio confirms availability, shipping and a payment link by
            email within two working days.
          </p>
        </div>

        <div className="reserve-grid">
          <aside className="panel reserve-summary" aria-label="Reservation summary">
            <h3>{isEmptyDraft ? 'Your selection' : 'Your reservation'}</h3>
            {isEmptyDraft && (
              <p className="reserve-hint">
                Nothing is reserved yet. This request carries the edition you are configuring now; add more from the
                studio above.
              </p>
            )}
            <ul className="reserve-items">
              {items.map((it) => (
                <li key={it.key} className="reserve-item" data-reserve-item={it.edition.id}>
                  <div className="reserve-item-main">
                    <span className="mono reserve-item-serial">{it.edition.serial}</span>
                    <span className="reserve-item-name">{it.edition.name}</span>
                    <span className="reserve-item-opts">
                      {typeById(it.type).short}, {finishById(it.finish).name.toLowerCase()}
                    </span>
                  </div>
                  <span className="mono reserve-item-price">{money(it.price)}</span>
                  {it.removable ? (
                    <button
                      type="button"
                      className="icon-btn icon-btn--sm"
                      data-remove-item={it.edition.id}
                      aria-label={`Remove ${it.edition.serial} ${it.edition.name} from the reservation`}
                      onClick={() => onRemove(it.edition.id)}
                    >
                      <X size={15} strokeWidth={2} aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="reserve-draft-tag mono">Draft</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="reserve-total">
              <span>Estimated total</span>
              <span className="mono" data-reserve-total={total}>
                {money(total)}
              </span>
            </div>
            <p className="reserve-fine">No payment is taken here. Shipping is quoted when the studio confirms your request.</p>
          </aside>

          <div className="panel reserve-panel">
            {!result ? (
              <form className="reserve-form" noValidate onSubmit={submit} data-reserve-form>
                <h3>Your details</h3>
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="reserve-name">Full name</label>
                  <input
                    id="reserve-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ana Ramos"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'reserve-name-err' : undefined}
                  />
                  {errors.name && (
                    <p className="field-err" id="reserve-name-err" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="reserve-email">Email</label>
                  <input
                    id="reserve-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="ana@example.com"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'reserve-email-err' : undefined}
                  />
                  {errors.email && (
                    <p className="field-err" id="reserve-email-err" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className={`field${errors.region ? ' has-error' : ''}`}>
                  <label htmlFor="reserve-region">Country or region</label>
                  <input
                    id="reserve-region"
                    name="region"
                    type="text"
                    autoComplete="country-name"
                    placeholder="Portugal"
                    value={form.region}
                    onChange={update('region')}
                    aria-invalid={errors.region ? 'true' : undefined}
                    aria-describedby={errors.region ? 'reserve-region-err' : undefined}
                  />
                  {errors.region && (
                    <p className="field-err" id="reserve-region-err" role="alert">
                      {errors.region}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="reserve-note">
                    Note <span className="field-optional">optional</span>
                  </label>
                  <textarea
                    id="reserve-note"
                    name="note"
                    rows={3}
                    maxLength={400}
                    placeholder="A viewing request, a delivery question, or anything else the studio should know."
                    value={form.note}
                    onChange={update('note')}
                  />
                </div>
                <div className="reserve-actions">
                  <button type="submit" className="btn btn-primary" data-submit-reservation>
                    <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>Request reservation</span>
                  </button>
                  <span className="reserve-actions-note">Replies within two working days</span>
                </div>
              </form>
            ) : (
              <div className="reserve-done" data-reserve-result data-ref={result.ref}>
                <span className="reserve-ref-label">Reservation reference</span>
                <p className="mono reserve-ref" data-ref-value>
                  {result.ref}
                </p>
                <p className="reserve-done-lede">
                  Thank you, {result.name.split(' ')[0]}. Your request is ready to send. Open the email draft and send it
                  from your own inbox, or copy the summary into any mail client.
                </p>
                <pre className="mono reserve-draft" data-summary>
                  {result.text}
                </pre>
                <div className="reserve-done-actions">
                  <a className="btn btn-primary" data-mailto href={result.mailto}>
                    <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>Open email draft</span>
                  </a>
                  <button type="button" className="btn btn-ghost" data-copy-summary onClick={copySummary}>
                    {copied ? 'Summary copied' : 'Copy summary'}
                  </button>
                  <button type="button" className="btn btn-text" data-reserve-reset onClick={reset}>
                    Edit request
                  </button>
                </div>
                <p className="reserve-done-foot" role="status" aria-live="polite">
                  {copied ? 'Copied to the clipboard. ' : ''}Drafts go to <span className="mono">{STUDIO.email}</span>. The
                  studio replies within two working days.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
