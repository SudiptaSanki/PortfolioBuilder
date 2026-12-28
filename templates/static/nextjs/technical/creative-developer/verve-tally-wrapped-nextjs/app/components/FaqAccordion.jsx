'use client';

import { useState } from 'react';
import { FAQ } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

export default function FaqAccordion({ defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const { play } = useAudio();

  return (
    <div className="faq" data-testid="faq">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <h3 className="faq__h">
              <button
                type="button"
                className="faq__btn"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => { setOpen(isOpen ? -1 : i); play('tick'); }}
                data-testid={`faq-btn-${i}`}
              >
                <span className="faq__q">{item.q}</span>
                <span className="faq__icon" aria-hidden="true"><i /><i /></span>
              </button>
            </h3>
            <div
              className="faq__panel"
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              hidden={!isOpen}
              data-testid={`faq-panel-${i}`}
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
