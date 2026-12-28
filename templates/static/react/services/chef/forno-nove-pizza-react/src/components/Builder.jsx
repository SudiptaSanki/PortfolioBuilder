import { useEffect, useMemo, useRef, useState } from 'react';
import { BASE_BAKE, BASE_PRICE, PRESETS, TOPPINGS } from '../data/site.js';
import { createPizzaStage } from '../lib/pizzaStage.js';

const INITIAL = ['sanmarzano', 'fiordilatte', 'basil'];

export default function Builder({ reduced, onReservePie }) {
  const [selected, setSelected] = useState(() => new Set(INITIAL));
  const [char, setChar] = useState('classic');

  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const prevRef = useRef(null);
  const selectedRef = useRef(selected);
  const charRef = useRef(char);
  selectedRef.current = selected;
  charRef.current = char;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const stage = createPizzaStage(canvas, {
      mode: 'builder',
      reduced,
      initialToppings: [...selectedRef.current],
      initialChar: charRef.current,
      autoSpeed: 0.08
    });
    stageRef.current = stage;
    prevRef.current = new Set(selectedRef.current);
    return () => {
      stage.dispose();
      stageRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    const stage = stageRef.current;
    const prev = prevRef.current;
    if (!stage || !prev) return;
    for (const t of TOPPINGS) {
      const on = selected.has(t.id);
      const was = prev.has(t.id);
      if (on !== was) stage.setTopping(t.id, on);
    }
    prevRef.current = new Set(selected);
  }, [selected]);

  useEffect(() => {
    stageRef.current?.setChar(char);
  }, [char]);

  const chosen = useMemo(() => TOPPINGS.filter((t) => selected.has(t.id)), [selected]);
  const price = BASE_PRICE + chosen.reduce((sum, t) => sum + t.price, 0);
  const seconds = BASE_BAKE + chosen.reduce((sum, t) => sum + t.seconds, 0);
  const presetMatch = PRESETS.find((p) => p.toppings.length === selected.size && p.toppings.every((id) => selected.has(id)));
  const pieName = presetMatch ? presetMatch.name : selected.size === 0 ? 'Plain Dough' : 'Custom Nove';

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const applyPreset = (preset) => setSelected(new Set(preset.toppings));
  const clearPie = () => setSelected(new Set());

  const orderPie = () => {
    onReservePie({
      name: pieName,
      toppings: chosen.map((t) => t.name),
      price,
      seconds,
      char: char === 'extra' ? 'Extra Char' : 'Classic Leopard'
    });
  };

  return (
    <section className="section builder" id="build" aria-labelledby="build-title">
      <div className="container">
        <header className="section-head builder-head" data-reveal>
          <div>
            <p className="kicker">Build your own — live 3D</p>
            <h2 id="build-title" className="section-title">
              Your pie, <em>fired to order</em>
            </h2>
          </div>
          <p className="section-lede">
            Tap a topping and watch it land on the pie. Change the char, drag it around — the price and bake time follow
            every choice.
          </p>
        </header>

        <div className="builder-grid">
          <div className="builder-stage" data-stage="builder" data-reveal>
            <div className="builder-canvas-box">
              <div className="builder-glow" aria-hidden="true" />
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Interactive 3D pizza builder. Each topping you choose drops onto the pizza; drag horizontally to spin it."
              />
              <div className="builder-stage-top">
                <span className="stage-chip" data-pie-name>
                  {pieName}
                </span>
                <span className="stage-hint">Drag to spin</span>
              </div>
            </div>
            <div className="builder-readout">
              <div className="readout-cell">
                <span className="readout-label">Your build</span>
                <strong className="readout-value price-pop" key={price} data-price>
                  ${price}
                </strong>
              </div>
              <div className="readout-cell">
                <span className="readout-label">Bake at 485°C</span>
                <strong className="readout-value" data-bake-time>
                  {seconds}s
                </strong>
              </div>
              <button type="button" className="btn btn-ember readout-cta" data-order-pie onClick={orderPie}>
                Order / Reserve This Pie
              </button>
            </div>
          </div>

          <div className="builder-panel" data-reveal>
            <div className="preset-row" role="group" aria-label="Signature combinations">
              {PRESETS.map((p) => {
                const active = presetMatch && presetMatch.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`preset${active ? ' is-active' : ''}`}
                    data-preset={p.id}
                    aria-pressed={!!active}
                    onClick={() => applyPreset(p)}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            <div className="char-row">
              <span className="char-label">Crust char</span>
              <div className="char-toggle" role="group" aria-label="Crust char level">
                <button
                  type="button"
                  className={`char-opt${char === 'classic' ? ' is-active' : ''}`}
                  data-char="classic"
                  aria-pressed={char === 'classic'}
                  onClick={() => setChar('classic')}
                >
                  Classic Leopard
                </button>
                <button
                  type="button"
                  className={`char-opt${char === 'extra' ? ' is-active' : ''}`}
                  data-char="extra"
                  aria-pressed={char === 'extra'}
                  onClick={() => setChar('extra')}
                >
                  Extra Char
                </button>
              </div>
            </div>

            <ul className="topping-list">
              {TOPPINGS.map((t) => {
                const on = selected.has(t.id);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      className={`topping${on ? ' is-on' : ''}`}
                      data-topping={t.id}
                      aria-pressed={on}
                      onClick={() => toggle(t.id)}
                    >
                      <span className="topping-dot" style={{ background: t.color }} aria-hidden="true" />
                      <span className="topping-text">
                        <strong>{t.name}</strong>
                        <small>
                          {t.origin} — {t.note}
                        </small>
                      </span>
                      <span className="topping-side">
                        <span className="topping-price">+${t.price}</span>
                        <span className="topping-check" aria-hidden="true">
                          {on ? '✓' : '+'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="builder-foot">
              <p className="builder-note">
                Dough and fire are included in the ${BASE_PRICE} base. Burrata and truffle honey are finished after the bake.
              </p>
              <button type="button" className="text-link" data-clear onClick={clearPie}>
                Clear the pie
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
