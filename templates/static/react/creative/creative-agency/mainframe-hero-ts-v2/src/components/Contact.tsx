import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { CONTACT_EMAIL, TOPICS } from '../data/site';
import { PREFILL_EVENT } from '../lib/nav';
import type { PrefillDetail } from '../lib/nav';
import { useCopyEmail } from '../hooks/useCopyEmail';

type Topic = (typeof TOPICS)[number];

interface Errors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

interface Confirmation {
  ref: string;
  mailto: string;
}

const FIELD =
  'w-full min-h-[48px] rounded-xl border border-white/15 bg-surface-2/60 px-4 text-[15px] text-chalk placeholder:text-muted/70 transition-colors focus:border-tangerine aria-[invalid=true]:border-tangerine';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<Topic>('New project pitch');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const { copied, copy } = useCopyEmail();
  const formRef = useRef<HTMLFormElement>(null);

  // Pills, shop items and role sheets pre-fill the form through this event.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<PrefillDetail>).detail || {};
      if (detail.topic && (TOPICS as readonly string[]).includes(detail.topic)) {
        setTopic(detail.topic as Topic);
      }
      if (detail.message) setMessage(detail.message);
      setErrors({});
      setConfirmation(null);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Please tell us who you are (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please add a valid email address, like you@studio.com.';
    if (!(TOPICS as readonly string[]).includes(topic)) next.topic = 'Please choose a topic.';
    if (message.trim().length < 10) next.message = 'Tell us a little more (at least 10 characters).';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const order: (keyof Errors)[] = ['name', 'email', 'topic', 'message'];
    const firstBad = order.find((key) => next[key]);
    if (firstBad) {
      const field = formRef.current?.querySelector<HTMLElement>(`#contact-${firstBad}`);
      field?.focus();
      return;
    }
    const digits = String(Math.floor(1000 + Math.random() * 9000));
    const ref = `MF-26-${digits}`;
    const lines = [
      `Reference: ${ref}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topic}`,
      '',
      message.trim()
    ];
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[${ref}] ${topic}, ${name.trim()}`
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
    setConfirmation({ ref, mailto });
  };

  const writeAnother = () => {
    setConfirmation(null);
    setMessage('');
    setErrors({});
  };

  const clearError = (key: keyof Errors) =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-white/[0.07] py-24 sm:py-32">
      <div className="container-mf">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2
              id="contact-title"
              className="text-balance text-[clamp(34px,5.4vw,68px)] font-medium leading-[0.98] tracking-[-0.035em] text-chalk"
            >
              Tell us what you&rsquo;re building
            </h2>
            <p className="mt-6 max-w-[44ch] text-pretty text-[16px] leading-[1.65] text-chalk/85">
              Write a few lines about the project, the timing and roughly what you have in mind.
              This form builds a draft for your own mail app; nothing leaves this page until you
              send it.
            </p>

            <div className="mt-9 rounded-[20px] border border-white/10 bg-surface/70 p-5 sm:p-6">
              <p className="text-[12.5px] text-muted">Email us directly</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[44px] items-center text-[18px] text-chalk underline decoration-tangerine underline-offset-4 transition-colors hover:text-tangerine sm:text-[20px]"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={() => void copy()}
                  aria-label={copied ? 'Email address copied' : `Copy email address ${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 text-[13.5px] text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
                >
                  {copied ? <Check size={15} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.5} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">
                We answer within two working days. Studio hours are Monday to Thursday, Lisbon and
                Bengaluru time.
              </p>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {confirmation ? (
              <div
                className="rounded-[20px] border border-white/12 bg-surface p-6 sm:p-9"
                role="status"
                aria-live="polite"
                data-ref={confirmation.ref}
              >
                <p className="font-mono text-[12.5px] text-tangerine">Brief logged</p>
                <p className="tabular mt-2 font-mono text-[clamp(30px,5vw,46px)] leading-none tracking-[-0.02em] text-chalk">
                  {confirmation.ref}
                </p>
                <p className="mt-5 max-w-[46ch] text-pretty text-[15.5px] leading-[1.65] text-chalk/85">
                  Thanks, {name.trim().split(' ')[0]}. Keep this reference for your notes. Nothing
                  has been sent yet: open the draft in your mail app, or copy the address and send
                  it yourself.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={confirmation.mailto}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-chalk px-5 text-[14.5px] font-medium text-ink transition-colors hover:bg-tangerine"
                  >
                    Open the draft in your mail app
                  </a>
                  <button
                    type="button"
                    onClick={() => void copy()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 text-[14.5px] text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
                  >
                    {copied ? <Check size={15} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.5} aria-hidden="true" />}
                    {copied ? 'Copied' : `Copy ${CONTACT_EMAIL}`}
                  </button>
                  <button
                    type="button"
                    onClick={writeAnother}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 text-[14.5px] text-chalk transition-colors hover:border-tangerine hover:text-tangerine"
                  >
                    Write another
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5" aria-describedby="contact-form-note">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-[13px] font-medium text-chalk/85">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        clearError('name');
                      }}
                      placeholder="Ada Lovelace"
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={FIELD}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-2 text-[13px] text-tangerine">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-[13px] font-medium text-chalk/85">
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        clearError('email');
                      }}
                      placeholder="you@studio.com"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={FIELD}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-2 text-[13px] text-tangerine">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="mb-2 block text-[13px] font-medium text-chalk/85">
                    What is it about
                  </label>
                  <div className="relative">
                    <select
                      id="contact-topic"
                      name="topic"
                      value={topic}
                      onChange={(event) => {
                        setTopic(event.target.value as Topic);
                        clearError('topic');
                      }}
                      aria-invalid={errors.topic ? true : undefined}
                      aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                      className={`${FIELD} cursor-pointer appearance-none pr-11`}
                    >
                      {TOPICS.map((option) => (
                        <option key={option} value={option} className="bg-surface text-chalk">
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                  </div>
                  {errors.topic && (
                    <p id="contact-topic-error" className="mt-2 text-[13px] text-tangerine">
                      {errors.topic}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-[13px] font-medium text-chalk/85">
                    What are we building
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      clearError('message');
                    }}
                    placeholder="A sentence or two about the work, who it is for, and when it needs to exist."
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? 'contact-message-error' : 'contact-form-note'}
                    className={`${FIELD} resize-y py-3 leading-relaxed`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-2 text-[13px] text-tangerine">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-chalk px-6 text-[15px] font-medium text-ink transition-colors hover:bg-tangerine"
                  >
                    Send brief
                  </button>
                  <p id="contact-form-note" className="text-[13px] text-muted">
                    You will get a reference like MF-26-4821 and a ready-to-send draft.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
