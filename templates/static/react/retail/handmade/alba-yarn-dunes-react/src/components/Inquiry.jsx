import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRAND, GARMENTS, INQUIRY } from '../data/site.js';

const INITIAL = { name: '', email: '', piece: '', size: '', colourway: '', note: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(v) {
  const e = {};
  const err = INQUIRY.errors;
  if (!v.name.trim() || v.name.trim().length < 2) e.name = err.name;
  if (!v.email.trim()) e.email = err.emailRequired;
  else if (!EMAIL_RE.test(v.email.trim())) e.email = err.emailInvalid;
  const g = GARMENTS.find((x) => x.id === v.piece);
  if (!v.piece || (!g && v.piece !== 'unsure')) e.piece = err.piece;
  if (g) {
    if (!v.size || !g.sizes.includes(v.size)) e.size = err.size;
    if (!v.colourway || !g.colours.some((c) => c.name === v.colourway)) e.colourway = err.colourway;
  }
  if (v.note.length > 600) e.note = err.messageLong;
  return e;
}

function makeReference() {
  return `AY-26-${1000 + Math.floor(Math.random() * 9000)}`;
}

function buildMailto(lead) {
  const lines = [
    `Inquiry ${lead.ref}`,
    '',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Piece: ${lead.pieceName}`,
    `Size: ${lead.sizeLabel}`,
    `Colourway: ${lead.colourwayLabel}`
  ];
  if (lead.note) lines.push('', `Note: ${lead.note}`);
  const subject = `Inquiry ${lead.ref} — ${lead.pieceName}`;
  return `mailto:${INQUIRY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

// Order / Stockist inquiry — an inline validated form. Submitting swaps the form
// for a confirmation panel carrying the reference AY-26-####, a prefilled
// mailto: draft and a one-tap Copy email button.
export default function Inquiry({ preset }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [lead, setLead] = useState(null);
  const [copied, setCopied] = useState(false);
  const confirmRef = useRef(null);
  const copyTimer = useRef(0);

  const garment = useMemo(() => GARMENTS.find((x) => x.id === values.piece) || null, [values.piece]);

  // "Reserve this piece" in a garment sheet lands here with the piece and
  // colourway already chosen.
  useEffect(() => {
    if (!preset || !preset.id) return;
    const g = GARMENTS.find((x) => x.id === preset.id);
    if (!g) return;
    setLead(null);
    setCopied(false);
    setValues((v) => ({
      ...v,
      piece: g.id,
      size: g.sizes.length === 1 ? g.sizes[0] : g.sizes.includes(v.size) ? v.size : '',
      colourway: preset.colourway || g.colours[0].name
    }));
    setErrors({});
  }, [preset]);

  useEffect(() => {
    if (lead && confirmRef.current) confirmRef.current.focus({ preventScroll: true });
  }, [lead]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const setField = useCallback((key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }, []);

  const onPiece = useCallback((value) => {
    const g = GARMENTS.find((x) => x.id === value);
    setValues((v) => ({
      ...v,
      piece: value,
      size: g ? (g.sizes.length === 1 ? g.sizes[0] : '') : '',
      colourway: g ? g.colours[0].name : ''
    }));
    setErrors((e) => ({ ...e, piece: undefined, size: undefined, colourway: undefined }));
  }, []);

  const onSubmit = (ev) => {
    ev.preventDefault();
    const found = validateInquiry(values);
    const keys = Object.keys(found).filter((k) => found[k]);
    setErrors(found);
    if (keys.length) {
      const el = document.getElementById(`inq-${keys[0]}`);
      if (el) el.focus();
      return;
    }
    const g = GARMENTS.find((x) => x.id === values.piece) || null;
    const ref = makeReference();
    setLead({
      ref,
      name: values.name.trim(),
      email: values.email.trim(),
      note: values.note.trim(),
      pieceName: g ? g.name : 'Not sure yet',
      sizeLabel: g ? values.size : 'To be advised',
      colourwayLabel: g ? values.colourway : 'Undecided'
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(INQUIRY.email);
      setCopied(true);
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = INQUIRY.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch (e2) {
        /* leave the address visible to copy by hand */
      }
      document.body.removeChild(ta);
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const reset = () => {
    setLead(null);
    setValues(INITIAL);
    setErrors({});
    setCopied(false);
  };

  const sizeOptions = garment ? garment.sizes : [];
  const colourOptions = garment ? garment.colours : [];

  return (
    <section id="inquire" className="section inquire" aria-labelledby="inquire-title">
      <div className="container inquire__grid">
        <div className="inquire__intro" data-reveal>
          <h2 id="inquire-title" className="section__title">
            {INQUIRY.title}
          </h2>
          <p className="section__lede">{INQUIRY.lede}</p>

          <dl className="inquire__contact">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${INQUIRY.email}`}>{INQUIRY.email}</a>
              </dd>
            </div>
            <div>
              <dt>Mill</dt>
              <dd>Buccleuch Mill, Hawick, Scottish Borders</dd>
            </div>
            <div>
              <dt>Reply time</dt>
              <dd>Two working days</dd>
            </div>
          </dl>
        </div>

        <div className="inquire__panel" data-reveal>
          {lead ? (
            <div className="confirm" role="status" ref={confirmRef} tabIndex={-1}>
              <span className="confirm__check" aria-hidden="true">
                <Check size={22} strokeWidth={1.9} />
              </span>
              <h3 className="confirm__title">Inquiry noted, {lead.name.split(' ')[0]}.</h3>
              <p className="confirm__text">
                We have your details and will reply to {lead.email} within two working days. Your
                reference is <span className="confirm__ref">{lead.ref}</span>.
              </p>

              <dl className="confirm__summary">
                <div>
                  <dt>Piece</dt>
                  <dd>{lead.pieceName}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{lead.sizeLabel}</dd>
                </div>
                <div>
                  <dt>Colourway</dt>
                  <dd>{lead.colourwayLabel}</dd>
                </div>
              </dl>

              <div className="confirm__actions">
                <a className="btn btn--accent" href={buildMailto(lead)}>
                  Open email draft
                </a>
                <button
                  type="button"
                  className={`btn btn--ghost${copied ? ' is-copied' : ''}`}
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={17} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={17} strokeWidth={1.6} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>

              <p className="confirm__hint">
                Prefer your own inbox? Write to{' '}
                <a href={`mailto:${INQUIRY.email}`}>{INQUIRY.email}</a> and quote the reference.
              </p>

              <button type="button" className="link-btn" onClick={reset}>
                Start another inquiry
              </button>
            </div>
          ) : (
            <form className="form" noValidate onSubmit={onSubmit}>
              <div className="form__row">
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="inq-name">Your name</label>
                  <input
                    id="inq-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    placeholder="Mairi Sinclair"
                  />
                  {errors.name && (
                    <p className="field__error" id="err-name" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="inq-email">Email</label>
                  <input
                    id="inq-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="field__error" id="err-email" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className={`field${errors.piece ? ' has-error' : ''}`}>
                <label htmlFor="inq-piece">Piece</label>
                <select
                  id="inq-piece"
                  name="piece"
                  value={values.piece}
                  onChange={(e) => onPiece(e.target.value)}
                  aria-invalid={errors.piece ? 'true' : undefined}
                  aria-describedby={errors.piece ? 'err-piece' : undefined}
                >
                  <option value="">Choose a piece</option>
                  {GARMENTS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name} — {g.priceText}
                    </option>
                  ))}
                  <option value="unsure">Not sure yet</option>
                </select>
                {errors.piece && (
                  <p className="field__error" id="err-piece" role="alert">
                    {errors.piece}
                  </p>
                )}
              </div>

              <div className="form__row">
                <div className={`field${errors.size ? ' has-error' : ''}`}>
                  <label htmlFor="inq-size">Size</label>
                  <select
                    id="inq-size"
                    name="size"
                    value={values.size}
                    onChange={(e) => setField('size', e.target.value)}
                    disabled={!garment}
                    aria-invalid={errors.size ? 'true' : undefined}
                    aria-describedby={errors.size ? 'err-size' : undefined}
                  >
                    <option value="">
                      {garment ? (garment.sizes.length > 1 ? 'Choose a size' : 'One size') : 'Choose a piece first'}
                    </option>
                    {sizeOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.size && (
                    <p className="field__error" id="err-size" role="alert">
                      {errors.size}
                    </p>
                  )}
                </div>

                <div className={`field${errors.colourway ? ' has-error' : ''}`}>
                  <label htmlFor="inq-colourway">Colourway</label>
                  <select
                    id="inq-colourway"
                    name="colourway"
                    value={values.colourway}
                    onChange={(e) => setField('colourway', e.target.value)}
                    disabled={!garment}
                    aria-invalid={errors.colourway ? 'true' : undefined}
                    aria-describedby={errors.colourway ? 'err-colourway' : undefined}
                  >
                    <option value="">{garment ? 'Choose a colourway' : 'Choose a piece first'}</option>
                    {colourOptions.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {errors.colourway && (
                    <p className="field__error" id="err-colourway" role="alert">
                      {errors.colourway}
                    </p>
                  )}
                </div>
              </div>

              <div className={`field${errors.note ? ' has-error' : ''}`}>
                <label htmlFor="inq-note">
                  Note <span className="field__optional">optional</span>
                </label>
                <textarea
                  id="inq-note"
                  name="note"
                  rows={4}
                  value={values.note}
                  onChange={(e) => setField('note', e.target.value)}
                  aria-invalid={errors.note ? 'true' : undefined}
                  aria-describedby={errors.note ? 'err-note' : undefined}
                  placeholder="Sizing question, delivery country, or a repair you would like to ask about."
                />
                {errors.note && (
                  <p className="field__error" id="err-note" role="alert">
                    {errors.note}
                  </p>
                )}
              </div>

              <div className="form__submit">
                <button type="submit" className="btn btn--accent">
                  Send inquiry
                </button>
                <p className="form__note">{INQUIRY.replyNote}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export const INQUIRY_EMAIL = BRAND.email;
