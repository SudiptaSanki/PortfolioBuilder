'use client';

import { useState } from 'react';
import { FAQS } from '../lib/data';

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq" data-testid="faq">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="faq__head">
              <button
                type="button"
                className="faq__btn"
                id={`faq-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                data-testid={`faq-btn-${i}`}
              >
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className="faq__panel"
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
