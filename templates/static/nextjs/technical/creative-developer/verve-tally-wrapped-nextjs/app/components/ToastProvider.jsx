'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastCtx = createContext({ toast: () => 0 });

export const useToast = () => useContext(ToastCtx);

export default function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const seq = useRef(0);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setItems((xs) => xs.filter((t) => t.id !== id));
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  }, []);

  const toast = useCallback((message, opts = {}) => {
    seq.current += 1;
    const id = seq.current;
    const item = { id, message, tone: opts.tone || 'emerald' };
    setItems((xs) => [...xs.slice(-2), item]);
    timers.current[id] = setTimeout(() => dismiss(id), opts.duration || 3800);
    return id;
  }, [dismiss]);

  return (
    <ToastCtx.Provider value={{ toast, dismiss }}>
      {children}
      <div className="toast-region" role="status" aria-live="polite" aria-atomic="false" data-testid="toast-region">
        {items.map((t) => (
          <div key={t.id} className={`toast toast--${t.tone}`} data-testid="toast">
            <span className="toast__mark" aria-hidden="true" />
            <span className="toast__msg">{t.message}</span>
            <button
              type="button"
              className="toast__close"
              aria-label="Dismiss notification"
              data-testid="toast-dismiss"
              onClick={() => dismiss(t.id)}
            >
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
                <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
