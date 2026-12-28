'use client';

import { useState } from 'react';
import { FAQS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);
  const { play } = useAudio();

  return (
    <div className="faq">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="faq__h">
              <button
                type="button"
                className="faq__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => { setOpen(isOpen ? -1 : i); play('tick'); }}
              >
                <span className="faq__n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq__q">{item.q}</span>
                <span className="faq__plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            <div id={panelId} className="faq__panel" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
