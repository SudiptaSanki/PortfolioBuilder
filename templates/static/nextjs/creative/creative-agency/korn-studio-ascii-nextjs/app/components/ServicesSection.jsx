'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SERVICES } from '../lib/content';

export default function ServicesSection() {
  const [openId, setOpenId] = useState('brand');

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="services-title" className="sec-title">
            Services
          </h2>
          <p className="sec-lead">
            Six disciplines under one roof. Most clients start with identity and storefront, then
            stay for the steady monthly work after launch.
          </p>
        </div>

        <ul className="svc-list">
          {SERVICES.map((s) => {
            const open = openId === s.id;
            return (
              <li key={s.id} className={`svc-row${open ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="svc-btn"
                  id={`svc-btn-${s.id}`}
                  aria-expanded={open}
                  aria-controls={`svc-${s.id}`}
                  onClick={() => setOpenId(open ? null : s.id)}
                >
                  <span className="svc-name">{s.name}</span>
                  <span className="svc-sum">{s.summary}</span>
                  <span className="svc-ico" aria-hidden="true">
                    <Plus size={17} strokeWidth={1.5} />
                  </span>
                </button>
                <div
                  className="svc-panel"
                  id={`svc-${s.id}`}
                  role="region"
                  aria-labelledby={`svc-btn-${s.id}`}
                >
                  <div className="svc-panel-in">
                    <div className="svc-cols">
                      <p className="svc-text">{s.text}</p>
                      <div className="svc-side">
                        <ul className="svc-inc">
                          {s.includes.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <p className="svc-time">
                          <span>Typical engagement</span>
                          {s.time}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
