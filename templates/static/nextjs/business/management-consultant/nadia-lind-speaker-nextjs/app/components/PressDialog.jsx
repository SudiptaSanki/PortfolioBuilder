'use client';

import { useEffect, useRef, useState } from 'react';
import { PRESS, SITE } from '../lib/data';
import { copyText } from '../lib/clipboard';
import { useModalDialog } from './useModalDialog';
import MailLink from './MailLink';

function CopyBlock({ id, label, text, copied, onCopy, testid }) {
  return (
    <div className="kit-block">
      <div className="kit-block__top">
        <h3 className="kit-block__h">{label}</h3>
        <button
          type="button"
          className="copy-btn"
          data-testid={testid}
          data-copied={copied === id ? 'true' : 'false'}
          onClick={() => onCopy(id, text)}
        >
          {copied === id ? 'Copied' : 'Copy'}
        </button>
      </div>
      <p className="kit-block__txt">{text}</p>
    </div>
  );
}

export default function PressDialog({ open, onClose }) {
  const ref = useModalDialog(open, onClose);
  const [copied, setCopied] = useState('');
  const [status, setStatus] = useState('');
  const timer = useRef(0);

  useEffect(() => {
    if (!open) {
      setCopied('');
      setStatus('');
    }
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async (id, text) => {
    const ok = await copyText(text);
    setCopied(ok ? id : '');
    setStatus(ok ? 'Copied to clipboard.' : 'Copy failed. Select the text and copy it manually.');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopied('');
      setStatus('');
    }, 2400);
  };

  const longBio = PRESS.kit.longBio.join('\n\n');

  return (
    <dialog ref={ref} className="sheet press-dialog" data-testid="press-dialog" aria-labelledby="press-dialog-title">
      {open ? (
        <div className="sheet__scroll">
          <div className="sheet__top">
            <p className="sheet__eyebrow">Press kit</p>
            <button
              type="button"
              className="dialog-close"
              data-testid="press-close"
              onClick={onClose}
              aria-label="Close press kit"
            >
              Close <span className="dialog-close__x" aria-hidden="true">×</span>
            </button>
          </div>

          <h2 className="sheet__title" id="press-dialog-title">
            Nadia Lind, in print
          </h2>
          <p className="sheet__lead">
            Copy any version below straight into a programme or article. For anything else, the press office answers
            within one business day.
          </p>

          <p className="kit-status" data-testid="kit-status" role="status" aria-live="polite">
            {status}
          </p>

          <CopyBlock
            id="line"
            label="One line"
            text={PRESS.kit.oneLine}
            copied={copied}
            onCopy={onCopy}
            testid="kit-copy-line"
          />
          <CopyBlock
            id="short"
            label="Short bio (50 words)"
            text={PRESS.kit.shortBio}
            copied={copied}
            onCopy={onCopy}
            testid="kit-copy-short"
          />
          <CopyBlock
            id="long"
            label="Long bio (150 words)"
            text={longBio}
            copied={copied}
            onCopy={onCopy}
            testid="kit-copy-long"
          />

          <h3 className="sheet__h">Fast facts</h3>
          <dl className="sheet__dl">
            {PRESS.kit.fastFacts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="sheet__h">Past stages</h3>
          <ul className="kit-list">
            {PRESS.kit.pastStages.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <h3 className="sheet__h">Photography</h3>
          <p className="sheet__rider">{PRESS.kit.photoNote}</p>

          <div className="sheet__actions">
            <MailLink className="btn btn--gold" testid="kit-mail" email={SITE.pressEmail}>
              Email the press office
            </MailLink>
            <button type="button" className="btn btn--text" data-testid="press-done" onClick={onClose}>
              Back to the site
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
