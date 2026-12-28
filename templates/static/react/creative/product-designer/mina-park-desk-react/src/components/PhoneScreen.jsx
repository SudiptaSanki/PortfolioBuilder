import { forwardRef, useRef, useState } from 'react';
import { BookOpen, Check, Copy, Github, Linkedin, Send, Twitter, FileText, Mail, RotateCcw } from 'lucide-react';
import { PERSON } from '../data/portfolio.js';
import { validateNote, makeReceipt, mailtoHref, copyText } from '../lib/forms.js';

const SOCIAL_ICONS = { GitHub: Github, LinkedIn: Linkedin, X: Twitter, 'Read.cv': BookOpen };

// The phone's wake screen: copy email, printable résumé, socials and a validated note form.
const PhoneScreen = forwardRef(function PhoneScreen({ onResume, onToast }, ref) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [draft, setDraft] = useState(null);
  const timer = useRef(null);

  const copyEmail = async () => {
    const ok = await copyText(PERSON.email);
    onToast(ok ? `Copied ${PERSON.email}` : 'Copy blocked — the address is hello@minapark.example');
    if (ok) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    }
  };

  const setField = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const er = validateNote(form);
    setErrors(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      const el = e.currentTarget.querySelector(`[data-ph="${first}"]`);
      if (el) el.focus();
      return;
    }
    const code = makeReceipt();
    setReceipt(code);
    setDraft(mailtoHref(form, code));
    onToast(`Note ready — ${code}`);
  };

  const reset = () => {
    setReceipt(null);
    setDraft(null);
    setForm({ name: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <div className="phone-overlay" ref={ref} role="region" aria-label="Phone — contact Mina">
      <div className="ph-scroll">
        <div className="ph-top">
          <span className="ph-brand">minapark.dev</span>
          <span className="ph-tag">phone</span>
        </div>

        <div className="ph-hero">
          <h2 className="ph-title">Say hi.</h2>
          <p className="ph-lead">Internships, research, or a project that needs a second pair of hands. Email is fastest.</p>
        </div>

        <div className="ph-mailcard">
          <div className="ph-mail-row">
            <span className="ph-mail-ico" aria-hidden="true"><Mail size={16} strokeWidth={1.8} /></span>
            <span className="ph-email" data-ph-email>{PERSON.email}</span>
          </div>
          <button type="button" className={`ph-btn ph-btn--primary${copied ? ' is-copied' : ''}`} data-ph="copy-email" onClick={copyEmail}>
            {copied ? <Check size={16} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.9} aria-hidden="true" />}
            {copied ? 'Copied to clipboard' : 'Copy email'}
          </button>
        </div>

        <div className="ph-row">
          <button type="button" className="ph-btn ph-btn--ghost" data-ph="resume" onClick={onResume}>
            <FileText size={16} strokeWidth={1.8} aria-hidden="true" />
            Open résumé
          </button>
          <div className="ph-socials" aria-label="Social links">
            {PERSON.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label] || BookOpen;
              return (
                <a
                  key={s.label}
                  className="ph-social"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${s.label} — ${s.handle}`}
                  title={`${s.label} · ${s.handle}`}
                >
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="ph-divider" aria-hidden="true"><span>or send a note</span></div>

        {!receipt ? (
          <form className="ph-form" noValidate onSubmit={submit}>
            <label className="ph-field">
              <span className="ph-label">Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Ada Lovelace"
                value={form.name}
                onChange={setField('name')}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'ph-err-name' : undefined}
                data-ph="name"
              />
              <em className="ph-err" id="ph-err-name">{errors.name || ''}</em>
            </label>
            <label className="ph-field">
              <span className="ph-label">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@studio.com"
                value={form.email}
                onChange={setField('email')}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'ph-err-email' : undefined}
                data-ph="email"
              />
              <em className="ph-err" id="ph-err-email">{errors.email || ''}</em>
            </label>
            <label className="ph-field">
              <span className="ph-label">Note</span>
              <textarea
                name="message"
                rows={3}
                placeholder="A role, a question, a project…"
                value={form.message}
                onChange={setField('message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'ph-err-message' : undefined}
                data-ph="message"
              />
              <em className="ph-err" id="ph-err-message">{errors.message || ''}</em>
            </label>
            <button type="submit" className="ph-btn ph-btn--send" data-ph="send">
              <Send size={15} strokeWidth={1.9} aria-hidden="true" />
              Send a note
            </button>
            <p className="ph-fine">Nothing is sent from this page — it builds a mail draft and a receipt code.</p>
          </form>
        ) : (
          <div className="ph-success" data-ph="receipt">
            <span className="ph-success-ico" aria-hidden="true"><Check size={18} strokeWidth={2.4} /></span>
            <span className="ph-success-k">Note packed &amp; ready</span>
            <strong className="ph-receipt">{receipt}</strong>
            <p className="ph-success-p">Your draft is addressed to {PERSON.email}. Send it from your own mail app.</p>
            <a className="ph-btn ph-btn--send" href={draft} data-ph="mailto">
              <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
              Open in mail app
            </a>
            <button type="button" className="ph-btn ph-btn--link" onClick={reset}>
              <RotateCcw size={14} strokeWidth={1.9} aria-hidden="true" />
              Write another
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default PhoneScreen;
