import { useCallback, useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/nav';
import { CONTACT_EMAIL } from '../data/site';

/** Copies the studio email and keeps a short "copied" flag for the check icon. */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const copy = useCallback(async (text: string = CONTACT_EMAIL) => {
    const ok = await copyText(text);
    if (!ok) return false;
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    return true;
  }, []);

  return { copied, copy };
}

export default useCopyEmail;
