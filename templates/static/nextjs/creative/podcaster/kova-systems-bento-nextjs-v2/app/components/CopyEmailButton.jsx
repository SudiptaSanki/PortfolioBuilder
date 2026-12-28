'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { EMAIL } from '../lib/data';

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {}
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
  } catch (_) {
    return false;
  }
}

export default function CopyEmailButton() {
  const [state, setState] = useState('idle'); // idle | copied | failed
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const copy = async () => {
    const ok = await writeClipboard(EMAIL);
    setState(ok ? 'copied' : 'failed');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState('idle'), 2200);
  };

  const label = state === 'copied' ? 'Copied' : state === 'failed' ? 'Press Ctrl+C' : 'Copy';

  return (
    <span className="copy-email">
      <button
        type="button"
        className={`copy-btn${state === 'copied' ? ' is-copied' : ''}`}
        onClick={copy}
        data-testid="copy-email"
        aria-label="Copy email address"
      >
        {state === 'copied' ? (
          <Check size={15} strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? 'Email address copied.' : state === 'failed' ? 'Could not copy automatically.' : ''}
      </span>
    </span>
  );
}
