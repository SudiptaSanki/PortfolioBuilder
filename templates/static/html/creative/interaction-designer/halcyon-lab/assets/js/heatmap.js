/* Heat Map — every pointer sample leaves a mark.
   Samples accumulate in a quarter-scale buffer, then get colour-mapped
   teal → lime → rose and drawn to a fixed overlay. */

const SCALE = 0.25;

export class HeatMap {
  constructor(opts = {}) {
    this.enabled = false;
    this.count = 0;
    this.buttons = opts.buttons || [];
    this.readouts = opts.readouts || [];
    this.buffer = document.createElement('canvas');
    this.bctx = this.buffer.getContext('2d');
    this.layer = document.createElement('div');
    this.layer.className = 'heat-layer';
    this.layer.setAttribute('aria-hidden', 'true');
    this.canvas = document.createElement('canvas');
    this.layer.appendChild(this.canvas);
    document.body.appendChild(this.layer);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    this.pending = false;
    this.bind();
    this.sync();
  }

  bind() {
    this.onMove = (e) => {
      if (!this.enabled) return;
      this.stamp(e.clientX, e.clientY);
      this.count++;
      this.schedule();
      this.updateReadout();
    };
    document.addEventListener('pointermove', this.onMove, { passive: true });
    document.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      this.stamp(e.clientX, e.clientY, 1.9);
      this.count += 3;
      this.schedule();
      this.updateReadout();
    }, { passive: true });
    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize);
    this.buttons.forEach((btn) => {
      btn.addEventListener('click', () => this.toggle());
    });
    const resetBtns = document.querySelectorAll('[data-heat-reset]');
    resetBtns.forEach((b) => b.addEventListener('click', () => this.reset()));
  }

  resize() {
    const w = Math.max(1, Math.round(window.innerWidth * SCALE));
    const h = Math.max(1, Math.round(window.innerHeight * SCALE));
    this.buffer.width = w;
    this.buffer.height = h;
    this.canvas.width = w;
    this.canvas.height = h;
    this.bctx.clearRect(0, 0, w, h);
    this.ctx.clearRect(0, 0, w, h);
    this.render();
  }

  stamp(cx, cy, strength = 1) {
    const x = cx * SCALE;
    const y = cy * SCALE;
    const r = 34 * strength;
    const g = this.bctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.07)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    this.bctx.fillStyle = g;
    this.bctx.beginPath();
    this.bctx.arc(x, y, r, 0, Math.PI * 2);
    this.bctx.fill();
  }

  schedule() {
    if (this.pending) return;
    this.pending = true;
    setTimeout(() => {
      this.pending = false;
      this.render();
    }, 110);
  }

  render() {
    const w = this.buffer.width;
    const h = this.buffer.height;
    if (!w || !h) return;
    const src = this.bctx.getImageData(0, 0, w, h);
    const out = this.ctx.createImageData(w, h);
    const d = src.data;
    const o = out.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (a < 3) continue;
      let r, g, b;
      if (a < 46) {
        r = 20; g = 184; b = 166;
      } else if (a < 96) {
        r = 163; g = 230; b = 53;
      } else {
        r = 244; g = 63; b = 94;
      }
      o[i] = r;
      o[i + 1] = g;
      o[i + 2] = b;
      o[i + 3] = Math.min(210, a * 2.6);
    }
    this.ctx.putImageData(out, 0, 0);
  }

  toggle(force) {
    this.enabled = force === undefined ? !this.enabled : Boolean(force);
    this.layer.classList.toggle('on', this.enabled);
    this.sync();
    if (this.enabled) this.updateReadout();
    return this.enabled;
  }

  reset() {
    this.count = 0;
    this.bctx.clearRect(0, 0, this.buffer.width, this.buffer.height);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.updateReadout();
  }

  updateReadout() {
    this.readouts.forEach((el) => {
      const n = el.querySelector('b');
      if (n) n.textContent = String(this.count);
      else el.textContent = String(this.count);
    });
  }

  sync() {
    this.buttons.forEach((b) => {
      b.setAttribute('aria-pressed', String(this.enabled));
      const label = b.querySelector('[data-heat-label]');
      if (label) label.textContent = this.enabled ? 'Tracking heat' : 'Track heat';
    });
  }

  destroy() {
    document.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('resize', this.onResize);
    this.layer.remove();
  }
}
