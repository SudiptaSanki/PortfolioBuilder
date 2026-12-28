import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { BRAND, CONTACT } from '../data/content.js';

const FIELD_ORDER = ['name', 'email', 'date', 'scale', 'note'];
const FIELD_IDS = {
  name: 'contact-name',
  email: 'contact-email',
  date: 'contact-date',
  scale: 'contact-scale',
  note: 'contact-note'
};

function isoToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function ContactSection({ reduced, onReceiptChange }) {
  const today = useMemo(() => isoToday(), []);
  const [values, setValues] = useState({ name: '', email: '', date: '', scale: '', note: '' });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => {
    return () => window.clearTimeout(copyTimer.current);
  }, []);

  const validate = (v) => {
    const e = {};
    if (!v.name.trim()) e.name = CONTACT.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = CONTACT.errors.email;
    if (!v.date || !/^\d{4}-\d{2}-\d{2}$/.test(v.date) || v.date < today) e.date = CONTACT.errors.date;
    if (!v.scale) e.scale = CONTACT.errors.scale;
    if (v.note.trim().length < 10) e.note = CONTACT.errors.note;
    return e;
  };

  const update = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstBad = FIELD_ORDER.find((f) => nextErrors[f]);
    if (firstBad) {
      const el = document.getElementById(FIELD_IDS[firstBad]);
      if (el) el.focus();
      return;
    }
    const code = `VS-26-${Math.floor(1000 + Math.random() * 9000)}`;
    const clean = {
      name: values.name.trim(),
      email: values.email.trim(),
      date: values.date,
      scale: values.scale,
      note: values.note.trim()
    };
    const nextReceipt = { code, values: clean };
    setReceipt(nextReceipt);
    if (onReceiptChange) onReceiptChange(code);
    window.setTimeout(() => {
      const el = document.getElementById('receipt-heading');
      if (el && el.scrollIntoView) {
        const reducedNow = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reducedNow ? 'auto' : 'smooth', block: 'center' });
      }
    }, 40);
  };

  const resetForm = () => {
    setReceipt(null);
    setValues({ name: '', email: '', date: '', scale: '', note: '' });
    setErrors({});
    if (onReceiptChange) onReceiptChange(null);
    window.setTimeout(() => {
      const el = document.getElementById('contact-name');
      if (el) el.focus();
    }, 30);
  };

  const copyEmail = async () => {
    const text = BRAND.email;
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
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (err) {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const mailtoHref = useMemo(() => {
    if (!receipt) return '';
    const v = receipt.values;
    const subject = `Booking inquiry ${receipt.code}`;
    const body = [
      'Hi Voltaic Sound Lab,',
      '',
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Event date: ${v.date}`,
      `Stage scale: ${v.scale}`,
      `Note: ${v.note}`,
      '',
      `Receipt: ${receipt.code}`
    ].join('\n');
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [receipt]);

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="wrap">
        <Reveal className="section-head" reduced={reduced}>
          <div className="section-head-text">
            <h2 id="contact-heading">{CONTACT.heading}</h2>
            <p className="section-lede">{CONTACT.lede}</p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info" reduced={reduced}>
            <p className="contact-inbox-label">{CONTACT.inboxLabel}</p>
            <a className="contact-email" href={`mailto:${BRAND.email}`}>
              {BRAND.email}
            </a>
            <button
              type="button"
              className={`btn btn-ghost copy-email ${copied ? 'is-copied' : ''}`}
              onClick={copyEmail}
              data-copy-email
              aria-live="polite"
            >
              {copied ? (
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copied ? CONTACT.copiedLabel : CONTACT.copyLabel}</span>
            </button>
            <p className="contact-note">
              We answer every advance note within {BRAND.replyWindow}. Based in {BRAND.base}, on site across Europe
              and Asia.
            </p>
            <div className="contact-tip">
              <p className="contact-tip-title">Useful to include</p>
              <p>
                The venue or site, crowd size, event dates, curfew and the power available on site. Early drawings
                help too, even rough ones.
              </p>
            </div>
          </Reveal>

          <Reveal className="contact-card-wrap" delay={70} reduced={reduced}>
            <div className="contact-card">
              {!receipt ? (
                <form className="contact-form" id="booking-form" noValidate onSubmit={handleSubmit} aria-label="Booking and advance inquiry">
                  <div className="field-row">
                    <div className={`field ${errors.name ? 'has-error' : ''}`}>
                      <label htmlFor="contact-name">{CONTACT.fields.name}</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder={CONTACT.placeholders.name}
                        value={values.name}
                        onChange={(e) => update('name', e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                        required
                      />
                      {errors.name ? (
                        <p className="field-error" id="err-name" role="alert">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field ${errors.email ? 'has-error' : ''}`}>
                      <label htmlFor="contact-email">{CONTACT.fields.email}</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder={CONTACT.placeholders.email}
                        value={values.email}
                        onChange={(e) => update('email', e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        required
                      />
                      {errors.email ? (
                        <p className="field-error" id="err-email" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="field-row">
                    <div className={`field ${errors.date ? 'has-error' : ''}`}>
                      <label htmlFor="contact-date">{CONTACT.fields.date}</label>
                      <input
                        id="contact-date"
                        name="date"
                        type="date"
                        min={today}
                        value={values.date}
                        onChange={(e) => update('date', e.target.value)}
                        aria-invalid={!!errors.date}
                        aria-describedby={errors.date ? 'err-date' : undefined}
                        required
                      />
                      {errors.date ? (
                        <p className="field-error" id="err-date" role="alert">
                          {errors.date}
                        </p>
                      ) : null}
                    </div>

                    <div className={`field ${errors.scale ? 'has-error' : ''}`}>
                      <label htmlFor="contact-scale">{CONTACT.fields.scale}</label>
                      <div className="select-wrap">
                        <select
                          id="contact-scale"
                          name="scale"
                          value={values.scale}
                          onChange={(e) => update('scale', e.target.value)}
                          aria-invalid={!!errors.scale}
                          aria-describedby={errors.scale ? 'err-scale' : undefined}
                          required
                        >
                          <option value="" disabled>
                            {CONTACT.placeholders.scale}
                          </option>
                          {CONTACT.scales.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.scale ? (
                        <p className="field-error" id="err-scale" role="alert">
                          {errors.scale}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className={`field ${errors.note ? 'has-error' : ''}`}>
                    <label htmlFor="contact-note">{CONTACT.fields.note}</label>
                    <textarea
                      id="contact-note"
                      name="note"
                      rows={4}
                      placeholder={CONTACT.placeholders.note}
                      value={values.note}
                      onChange={(e) => update('note', e.target.value)}
                      aria-invalid={!!errors.note}
                      aria-describedby={errors.note ? 'err-note' : undefined}
                      required
                    />
                    {errors.note ? (
                      <p className="field-error" id="err-note" role="alert">
                        {errors.note}
                      </p>
                    ) : null}
                  </div>

                  <button type="submit" className="btn btn-primary contact-submit" data-submit>
                    {CONTACT.submit}
                  </button>
                </form>
              ) : (
                <div className="receipt" role="status" aria-live="polite" data-receipt={receipt.code}>
                  <h3 className="receipt-heading" id="receipt-heading">
                    {CONTACT.receiptHeading}
                  </h3>
                  <p className="receipt-code tnum" data-receipt-code>
                    {receipt.code}
                  </p>
                  <p className="receipt-hint">{CONTACT.receiptHint}</p>

                  <dl className="receipt-summary">
                    <div>
                      <dt>Name</dt>
                      <dd>{receipt.values.name}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd>{receipt.values.email}</dd>
                    </div>
                    <div>
                      <dt>Event date</dt>
                      <dd className="tnum">{receipt.values.date}</dd>
                    </div>
                    <div>
                      <dt>Stage scale</dt>
                      <dd>{receipt.values.scale}</dd>
                    </div>
                    <div className="receipt-summary-note">
                      <dt>Note</dt>
                      <dd>{receipt.values.note}</dd>
                    </div>
                  </dl>

                  <div className="receipt-actions">
                    <a className="btn btn-primary" href={mailtoHref} data-mailto>
                      {CONTACT.mailtoLabel}
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={resetForm}>
                      {CONTACT.resetLabel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
