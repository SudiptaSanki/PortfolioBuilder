import { useCallback, useEffect, useRef, useState } from 'react';
import { COFFEE_SLOTS, COFFEE_TOPICS, CONTACT } from '../data/content.js';
import { ArrowUpRight, CheckIcon, CloseIcon } from './Icons.jsx';

const EMPTY = { slot: '', name: '', email: '', topic: '', note: '' };

function validate(form) {
  const errs = {};
  if (!form.slot) errs.slot = 'Pick a slot that works for you.';
  if (!form.name.trim()) errs.name = 'Tell me your name.';
  if (!form.email.trim()) errs.email = 'I need an email to reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errs.email = 'That email address looks incomplete.';
  if (!form.topic) errs.topic = 'Pick a starting point.';
  return errs;
}

export default function CoffeeDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const readyRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
      if (step === 'ready') {
        setForm(EMPTY);
        setErrors({});
        setStep('form');
        setCopied(false);
      }
    }
  }, [open, step]);

  useEffect(() => {
    if (!open) return undefined;
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const onCancel = (e) => {
      e.preventDefault();
      onClose();
    };
    dlg.addEventListener('cancel', onCancel);
    return () => dlg.removeEventListener('cancel', onCancel);
  }, [open, onClose]);

  useEffect(() => {
    if (step === 'ready' && open) {
      window.setTimeout(() => readyRef.current?.focus(), 60);
    }
  }, [step, open]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    []
  );

  const updateField = useCallback(
    (key, value) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
      setCopied(false);
    },
    []
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      const order = ['slot', 'name', 'email', 'topic'];
      const first = order.find((k) => errs[k]);
      const targetId =
        first === 'slot'
          ? `slot-${COFFEE_SLOTS[0].id}`
          : first === 'topic'
            ? 'topic-0'
            : `coffee-${first}`;
      window.setTimeout(() => document.getElementById(targetId)?.focus(), 20);
      return;
    }
    setStep('ready');
  };

  const slot = COFFEE_SLOTS.find((s) => s.id === form.slot);
  const email = form.email.trim();
  const name = form.name.trim();
  const subject = `Coffee chat — ${name} — ${slot ? `${slot.day} ${slot.date}` : '2027'}`;
  const bodyLines = [
    `Hi Rohan,`,
    '',
    `I'd like to book a 20-minute coffee chat.`,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Slot: ${slot ? `${slot.day}, ${slot.date} · ${slot.time}` : ''}`,
    `Topic: ${form.topic}`,
    form.note.trim() ? `A little context: ${form.note.trim()}` : '',
    '',
    'Thanks!'
  ].filter((line, i, arr) => !(line === '' && arr[i - 1] === ''));
  const summary = bodyLines.join('\n');
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

  const legacyCopy = () => {
    try {
      const ta = document.createElement('textarea');
      ta.value = summary;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  };

  const copyDetails = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
        ok = true;
      }
    } catch (err) {
      ok = false;
    }
    /* Clipboard API can be blocked (permissions, non-secure context) — fall back */
    if (!ok) ok = legacyCopy();
    setCopied(ok);
    if (ok) {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const fieldError = (key) =>
    errors[key] ? (
      <p className="field__error" id={`err-${key}`} role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <dialog
      ref={dialogRef}
      className="dialog coffee-dialog"
      aria-labelledby="coffee-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="coffee-sheet">
        <header className="coffee-top">
          <div>
            <span className="eyebrow">Coffee chat · 20 minutes</span>
            <h2 id="coffee-title" className="coffee-title">
              {step === 'form' ? "Let's grab 20 minutes." : 'One last step.'}
            </h2>
          </div>
          <button type="button" className="dialog-close" onClick={onClose} aria-label="Close coffee chat">
            <CloseIcon size={20} />
          </button>
        </header>

        <div className="coffee-scroll">
          {step === 'form' ? (
            <form className="coffee-form" onSubmit={handleSubmit} noValidate>
              <p className="coffee-lead">
                Pick a slot and tell me a little about what you're working on. I'll reply with a calendar
                invite and a simple call link.
              </p>

              <fieldset
                className="field field--slots"
                aria-describedby={errors.slot ? 'err-slot' : undefined}
              >
                <legend className="field__label">
                  Pick a slot <span>20 min · Google Meet</span>
                </legend>
                <div className="slot-grid">
                  {COFFEE_SLOTS.map((s) => (
                    <label key={s.id} className="slot-option">
                      <input
                        type="radio"
                        name="slot"
                        value={s.id}
                        id={`slot-${s.id}`}
                        checked={form.slot === s.id}
                        onChange={() => updateField('slot', s.id)}
                      />
                      <span className="slot-card">
                        <span className="slot-day">{s.day}</span>
                        <span className="slot-date">{s.date}</span>
                        <span className="slot-time">{s.time}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {fieldError('slot')}
              </fieldset>

              <div className="field-row">
                <div className="field">
                  <label className="field__label" htmlFor="coffee-name">
                    Your name
                  </label>
                  <input
                    className={`field__input ${errors.name ? 'is-invalid' : ''}`}
                    id="coffee-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ananya Rao"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {fieldError('name')}
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="coffee-email">
                    Email
                  </label>
                  <input
                    className={`field__input ${errors.email ? 'is-invalid' : ''}`}
                    id="coffee-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {fieldError('email')}
                </div>
              </div>

              <fieldset
                className="field field--topics"
                aria-describedby={errors.topic ? 'err-topic' : undefined}
              >
                <legend className="field__label">What should we talk about?</legend>
                <div className="topic-grid">
                  {COFFEE_TOPICS.map((topic, i) => (
                    <label key={topic} className="topic-option">
                      <input
                        type="radio"
                        name="topic"
                        value={topic}
                        id={`topic-${i}`}
                        checked={form.topic === topic}
                        onChange={() => updateField('topic', topic)}
                      />
                      <span className="topic-card">{topic}</span>
                    </label>
                  ))}
                </div>
                {fieldError('topic')}
              </fieldset>

              <div className="field">
                <label className="field__label" htmlFor="coffee-note">
                  Anything I should know? <span>Optional</span>
                </label>
                <textarea
                  className="field__input field__input--area"
                  id="coffee-note"
                  name="note"
                  rows="3"
                  placeholder="The product, the deadline, the bit that's stuck…"
                  value={form.note}
                  onChange={(e) => updateField('note', e.target.value)}
                />
              </div>

              <div className="coffee-actions">
                <p className="coffee-fineprint">
                  No decks needed. If none of these times work,{' '}
                  <a href={`mailto:${CONTACT.email}`}>email me directly</a>.
                </p>
                <button type="submit" className="btn btn--primary">
                  Prepare request <ArrowUpRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <div className="coffee-ready">
              <div className="coffee-ready__badge" aria-hidden="true">
                <CheckIcon size={22} />
              </div>
              <h3 ref={readyRef} tabIndex="-1" className="coffee-ready__title">
                Request ready, {name.split(' ')[0]}.
              </h3>
              <p className="coffee-ready__lead">
                Open the pre-filled email draft below and hit send. That locks the slot in my inbox —
                I'll reply within two working days with an invite.
              </p>

              <dl className="coffee-summary">
                <div>
                  <dt>Slot</dt>
                  <dd>
                    {slot?.day}, {slot?.date} · {slot?.time}
                  </dd>
                </div>
                <div>
                  <dt>Name</dt>
                  <dd>{name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{email}</dd>
                </div>
                <div>
                  <dt>Topic</dt>
                  <dd>{form.topic}</dd>
                </div>
                {form.note.trim() && (
                  <div className="coffee-summary__wide">
                    <dt>Context</dt>
                    <dd>{form.note.trim()}</dd>
                  </div>
                )}
              </dl>

              <div className="coffee-ready__actions">
                <a className="btn btn--primary" href={mailtoHref} target="_blank" rel="noopener noreferrer">
                  Open email draft <ArrowUpRight size={16} />
                </a>
                <button type="button" className="btn btn--glass" onClick={copyDetails}>
                  {copied ? 'Copied to clipboard' : 'Copy details'}
                </button>
                <button type="button" className="btn btn--text" onClick={() => setStep('form')}>
                  Edit request
                </button>
              </div>

              <p className="coffee-fineprint coffee-fineprint--center">
                Or write to{' '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
