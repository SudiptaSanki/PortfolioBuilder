import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BRIEF_TYPES, PROFILE } from '../data/site.js';

const DRAFT_KEY = 'oren.brief.v1';
const EMPTY = { name: '', email: '', type: '', brief: '' };

function readDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      type: typeof parsed.type === 'string' ? parsed.type : '',
      brief: typeof parsed.brief === 'string' ? parsed.brief : ''
    };
  } catch (err) {
    return EMPTY;
  }
}

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Add your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Add a valid email so I can reply.';
  if (!form.type) errors.type = 'Choose the closest fit.';
  if (form.brief.trim().length < 12) errors.brief = 'A line or two about the project, at least 12 characters.';
  return errors;
}

function makeRef() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let tail = '';
  for (let i = 0; i < 4; i++) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `OH-26-${tail}`;
}

/* Inline contact brief. The form validates in place, then turns into a prepared
   brief the visitor can open in their own mail app or copy. Nothing is sent
   from the page itself. */
export default function BriefForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => {
    setForm(readDraft());
    return () => window.clearTimeout(copyTimer.current);
  }, []);

  const update = (key) => (e) => {
    const next = { ...form, [key]: e.target.value };
    setForm(next);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch (err) {
      /* storage unavailable */
    }
  };

  const briefText = useMemo(() => {
    return [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project: ${form.type}`,
      '',
      form.brief.trim(),
      '',
      `Reference: ${reference}`
    ].join('\n');
  }, [form, reference]);

  const mailto = useMemo(() => {
    const subject = `Project brief - ${form.type}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
  }, [form.type, briefText]);

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = ['name', 'email', 'type', 'brief'].find((k) => found[k]);
      const el = document.getElementById(`brief-${first}`);
      if (el) el.focus();
      return;
    }
    setReference(makeRef());
    setSubmitted(true);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="brief-done" role="status" data-testid="brief-done">
        <p className="brief-done__ref">Reference {reference}</p>
        <h3 className="brief-done__title">Brief ready</h3>
        <p className="brief-done__lede">
          Open it in your mail app to send it to {PROFILE.email}, or copy it into whichever inbox you prefer. I reply within two working days.
        </p>
        <pre className="brief-done__text">{briefText}</pre>
        <div className="brief-done__actions">
          <a className="btn btn--solid" href={mailto} data-testid="brief-mailto">
            Open in mail app
          </a>
          <button type="button" className="btn btn--ghost" onClick={onCopy} data-testid="brief-copy">
            {copied ? <Check size={17} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={17} strokeWidth={1.5} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy brief'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => { setSubmitted(false); setCopied(false); }}>
            Edit brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="brief" noValidate onSubmit={onSubmit} data-testid="brief-form">
      <div className="brief__row">
        <div className="field">
          <label htmlFor="brief-name">Name</label>
          <input
            id="brief-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'brief-name-err' : undefined}
          />
          {errors.name && (
            <p className="field__err" id="brief-name-err" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="brief-email">Email</label>
          <input
            id="brief-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={update('email')}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'brief-email-err' : undefined}
          />
          {errors.email && (
            <p className="field__err" id="brief-email-err" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="brief-type">What are we making?</label>
        <select
          id="brief-type"
          name="type"
          value={form.type}
          onChange={update('type')}
          aria-invalid={errors.type ? 'true' : 'false'}
          aria-describedby={errors.type ? 'brief-type-err' : undefined}
        >
          <option value="">Choose one</option>
          {BRIEF_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {errors.type && (
          <p className="field__err" id="brief-type-err" role="alert">
            {errors.type}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="brief-brief">The project</label>
        <textarea
          id="brief-brief"
          name="brief"
          rows={4}
          value={form.brief}
          onChange={update('brief')}
          aria-invalid={errors.brief ? 'true' : 'false'}
          aria-describedby={errors.brief ? 'brief-brief-err' : undefined}
          placeholder="Timing, scope, anything already on the table."
        />
        {errors.brief && (
          <p className="field__err" id="brief-brief-err" role="alert">
            {errors.brief}
          </p>
        )}
      </div>

      <div className="brief__actions">
        <button type="submit" className="btn btn--solid" data-testid="brief-submit">
          Prepare brief
        </button>
      </div>
    </form>
  );
}
