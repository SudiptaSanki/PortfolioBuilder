import { useRef, useState } from 'react';
import { Check, Copy, Mail, RotateCcw, ShieldCheck } from 'lucide-react';
import { BOOK, BRAND, mailtoHref, makeReference } from '../data/content.js';

const EMPTY = { name: '', email: '', type: BOOK.types[0], timeline: BOOK.timelines[1], brief: '' };

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    /* fall through to legacy path */
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-1000px';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function CopyEmail({ scope = 'aside' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const copy = async () => {
    await writeClipboard(BRAND.email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <div className="copy-email" data-copy-email={scope}>
      <a className="email-link" href={`mailto:${BRAND.email}`} data-email-link>
        {BRAND.email}
      </a>
      <button
        type="button"
        className={`copy-btn${copied ? ' is-copied' : ''}`}
        onClick={copy}
        data-copy-btn={scope}
        aria-live="polite"
      >
        {copied ? <Check size={15} strokeWidth={2.4} /> : <Copy size={15} strokeWidth={2} />}
        <span data-copy-label>{copied ? 'Copied' : 'Copy email'}</span>
      </button>
    </div>
  );
}

export default function BookSection() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const briefRef = useRef(null);
  const seq = useRef(0);

  const update = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => {
      if (!er[key]) return er;
      const next = { ...er };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please tell me your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errs.email = 'A valid email so I can reply — e.g. name@studio.com';
    }
    if (form.brief.trim().length < 12) errs.brief = 'A sentence or two about the piece (at least 12 characters).';
    setErrors(errs);
    const firstBad = ['name', 'email', 'brief'].find((k) => errs[k]);
    if (firstBad) {
      const map = { name: nameRef, email: emailRef, brief: briefRef };
      if (map[firstBad].current) map[firstBad].current.focus();
      return;
    }
    seq.current += 1;
    const seed = Date.now() + form.name.trim().length * 137 + form.brief.trim().length * 53 + seq.current * 311;
    setResult({
      ref: makeReference(seed),
      form: {
        name: form.name.trim(),
        email: form.email.trim(),
        type: form.type,
        timeline: form.timeline,
        brief: form.brief.trim(),
      },
    });
  };

  const reset = () => {
    setResult(null);
    setForm(EMPTY);
    setErrors({});
    window.setTimeout(() => {
      if (nameRef.current) nameRef.current.focus();
    }, 30);
  };

  return (
    <section id="book" className="section book" aria-labelledby="book-title">
      <div className="wrap book-grid">
        <div className="book-aside reveal">
          <p className="eyebrow">04 — Book</p>
          <h2 className="sec-title" id="book-title">
            {BOOK.heading}
          </h2>
          <p className="book-body">{BOOK.body}</p>
          <div className="book-contact">
            <span className="book-contact-label">Email directly</span>
            <CopyEmail scope="aside" />
          </div>
          <p className="book-note">
            <ShieldCheck size={15} strokeWidth={1.9} aria-hidden="true" />
            No newsletter, no CRM — your note stays between us.
          </p>
        </div>

        <div className="book-panel reveal">
          {!result ? (
            <form className="inquiry" onSubmit={onSubmit} noValidate data-inquiry-form>
              <div className="field-row">
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="bk-name">Name</label>
                  <input
                    id="bk-name"
                    ref={nameRef}
                    type="text"
                    autoComplete="name"
                    placeholder="Ada Mercer"
                    value={form.name}
                    onChange={update('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby="bk-name-err"
                    data-field="name"
                  />
                  <p className="field-msg" id="bk-name-err" role="alert" data-err="name">
                    {errors.name || ''}
                  </p>
                </div>
                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="bk-email">Email</label>
                  <input
                    id="bk-email"
                    ref={emailRef}
                    type="email"
                    autoComplete="email"
                    placeholder="ada@studio.com"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby="bk-email-err"
                    data-field="email"
                  />
                  <p className="field-msg" id="bk-email-err" role="alert" data-err="email">
                    {errors.email || ''}
                  </p>
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="bk-type">Project type</label>
                  <select id="bk-type" value={form.type} onChange={update('type')} data-field="type">
                    {BOOK.types.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="bk-timeline">Timeline</label>
                  <select id="bk-timeline" value={form.timeline} onChange={update('timeline')} data-field="timeline">
                    {BOOK.timelines.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={`field${errors.brief ? ' has-error' : ''}`}>
                <label htmlFor="bk-brief">The brief</label>
                <textarea
                  id="bk-brief"
                  ref={briefRef}
                  rows={4}
                  placeholder="A title sequence for a 12-minute short — two weeks of prep, delivery by late March…"
                  value={form.brief}
                  onChange={update('brief')}
                  aria-invalid={!!errors.brief}
                  aria-describedby="bk-brief-err"
                  data-field="brief"
                />
                <p className="field-msg" id="bk-brief-err" role="alert" data-err="brief">
                  {errors.brief || ''}
                </p>
              </div>

              <div className="form-foot">
                <button type="submit" className="btn-amber btn-submit" data-submit>
                  Send inquiry
                  <Mail size={16} strokeWidth={2.2} />
                </button>
                <span className="form-reassure">You will get a draft reference and a ready-to-send email — nothing leaves this page until you send it.</span>
              </div>
            </form>
          ) : (
            <div className="inquiry-result" role="status" aria-live="polite" data-result>
              <span className="result-badge">
                <Check size={15} strokeWidth={2.6} /> Inquiry drafted
              </span>
              <p className="result-ref" data-ref>
                {result.ref}
              </p>
              <p className="result-copy">
                Thank you, {result.form.name.split(' ')[0]}. Your reference is <strong>{result.ref}</strong>. Send the
                note by email and I will reply to {result.form.email} within two working days.
              </p>
              <dl className="result-meta">
                <div>
                  <dt>Project</dt>
                  <dd>{result.form.type}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{result.form.timeline}</dd>
                </div>
                <div className="result-wide">
                  <dt>Brief</dt>
                  <dd>{result.form.brief}</dd>
                </div>
              </dl>
              <div className="result-actions">
                <a className="btn-amber" href={mailtoHref(result.ref, result.form)} data-mailto>
                  Send by email
                  <Mail size={16} strokeWidth={2.2} />
                </a>
                <div className="copy-email copy-email-inline" data-copy-email="result">
                  <span className="email-inline">{BRAND.email}</span>
                  <CopyEmailButton />
                </div>
              </div>
              <button type="button" className="reset-btn" onClick={reset} data-reset>
                <RotateCcw size={14} strokeWidth={2} /> Write another inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const copy = async () => {
    await writeClipboard(BRAND.email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button type="button" className={`copy-btn${copied ? ' is-copied' : ''}`} onClick={copy} data-copy-btn="result">
      {copied ? <Check size={15} strokeWidth={2.4} /> : <Copy size={15} strokeWidth={2} />}
      <span data-copy-label>{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
}
