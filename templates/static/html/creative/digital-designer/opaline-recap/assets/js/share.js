/* Opaline Recap — share card builder
   Stepper, format and stat toggles, live preview, validated form, PNG export. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const toast = (m) => window.Opaline.toast(m);

  const state = {
    step: 0,
    format: 'story',
    stats: { hours: true, projects: true, cities: false },
    note: 'Twelve months, with receipts.'
  };

  const DIMS = { story: [1080, 1920], square: [1080, 1080], wide: [1920, 1080] };
  const RATIO = { story: '9:16', square: '1:1', wide: '16:9' };

  /* ---------------- stepper ---------------- */

  const stepButtons = $$('[data-goto]');
  const panels = $$('[data-step-panel]');
  const stepCount = $('[data-step-count]');
  const prevBtn = $('[data-step-prev]');
  const nextBtn = $('[data-step-next]');

  function setStep(i, focus) {
    state.step = Math.max(0, Math.min(panels.length - 1, i));
    panels.forEach((p, n) => {
      const on = n === state.step;
      p.classList.toggle('is-active', on);
      if (on) { p.removeAttribute('aria-hidden'); p.removeAttribute('inert'); }
      else { p.setAttribute('aria-hidden', 'true'); p.setAttribute('inert', ''); }
    });
    stepButtons.forEach((b, n) => {
      if (n === state.step) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
      b.classList.toggle('is-done', n < state.step);
    });
    if (stepCount) stepCount.textContent = 'Step ' + (state.step + 1) + ' of ' + panels.length;
    if (prevBtn) prevBtn.disabled = state.step === 0;
    if (nextBtn) nextBtn.disabled = state.step === panels.length - 1;
    if (focus) {
      const heading = $('h3', panels[state.step]);
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }
  }

  stepButtons.forEach((b, i) => b.addEventListener('click', () => setStep(i, false)));
  if (prevBtn) prevBtn.addEventListener('click', () => setStep(state.step - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => setStep(state.step + 1, true));

  /* ---------------- format ---------------- */

  const preview = $('[data-preview]');
  const dimLabel = $('[data-preview-dim]');
  const exportNote = $('[data-export-note]');

  function setFormat(format) {
    state.format = format;
    if (preview) preview.setAttribute('data-format', format);
    $$('[data-format-btn]').forEach((b) => {
      b.setAttribute('aria-pressed', b.getAttribute('data-format-btn') === format ? 'true' : 'false');
    });
    if (dimLabel) dimLabel.textContent = RATIO[format];
    if (exportNote) {
      const d = DIMS[format];
      exportNote.textContent = d[0] + ' × ' + d[1];
    }
  }

  $$('[data-format-btn]').forEach((b) => {
    b.addEventListener('click', () => setFormat(b.getAttribute('data-format-btn')));
  });

  /* ---------------- stat switches ---------------- */

  const switchNote = $('[data-switch-note]');

  function paintStats() {
    const rows = $$('[data-pv-stat]');
    rows.forEach((row) => {
      const key = row.getAttribute('data-pv-stat');
      row.hidden = !state.stats[key];
    });
    const on = Object.keys(state.stats).filter((k) => state.stats[k]).length;
    if (switchNote) switchNote.textContent = on + ' of 3 shown. ' + (on >= 3 ? 'The card is full; the note will wrap.' : 'There is room under the note.');
  }

  $$('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle');
      const next = !state.stats[key];
      const visible = Object.keys(state.stats).filter((k) => state.stats[k]).length;
      if (!next && visible <= 1) {
        toast('Keep at least one number on the card.');
        return;
      }
      state.stats[key] = next;
      btn.setAttribute('aria-checked', next ? 'true' : 'false');
      paintStats();
    });
  });

  /* ---------------- note ---------------- */

  const noteInput = $('[data-note-input]');
  const noteCount = $('[data-note-count]');
  const pvLine = $('[data-pv-line]');

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderNote() {
    const text = state.note.trim() || 'Twelve months, with receipts.';
    if (noteCount) noteCount.textContent = String(state.note.length);
    if (pvLine) {
      const cut = text.lastIndexOf(' ');
      if (cut > 0) {
        pvLine.innerHTML = escapeHtml(text.slice(0, cut)) + ' <em>' + escapeHtml(text.slice(cut + 1)) + '</em>';
      } else {
        pvLine.innerHTML = '<em>' + escapeHtml(text) + '</em>';
      }
    }
  }

  if (noteInput) {
    noteInput.addEventListener('input', () => {
      state.note = noteInput.value;
      renderNote();
    });
    noteInput.value = state.note;
  }

  $$('[data-suggest]').forEach((b) => {
    b.addEventListener('click', () => {
      state.note = b.getAttribute('data-suggest');
      if (noteInput) { noteInput.value = state.note; noteInput.focus(); }
      renderNote();
    });
  });

  /* ---------------- accordion ---------------- */

  $$('[data-accordion] .acc-item button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const group = btn.closest('[data-accordion]');
      $$('button[aria-expanded="true"]', group).forEach((other) => {
        if (other === btn) return;
        other.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(other.getAttribute('aria-controls'));
        if (p) p.classList.remove('is-open');
      });
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.classList.toggle('is-open', !open);
    });
  });

  /* ---------------- form ---------------- */

  const form = $('[data-postcard]');
  const status = $('[data-form-status]');
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let attempted = false;

  function fieldError(name, message) {
    const input = form ? form.querySelector('[name="' + name + '"]') : null;
    const error = form ? form.querySelector('[data-error-for="' + name + '"]') : null;
    if (error) error.textContent = message || '';
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function validate() {
    if (!form) return true;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const to = String(data.get('to') || '').trim();
    let first = null;

    if (name.length < 2) {
      fieldError('name', name ? 'Two characters at least.' : 'A name is needed for the card.');
      first = first || form.querySelector('[name="name"]');
    } else fieldError('name', '');

    if (!email) {
      fieldError('email', 'An email address is needed.');
      first = first || form.querySelector('[name="email"]');
    } else if (!EMAIL.test(email)) {
      fieldError('email', 'That address is missing an @ or a domain.');
      first = first || form.querySelector('[name="email"]');
    } else fieldError('email', '');

    if (to && !EMAIL.test(to)) {
      fieldError('to', 'Check the recipient address, or leave it blank.');
      first = first || form.querySelector('[name="to"]');
    } else fieldError('to', '');

    if (first) first.focus();
    return !first;
  }

  if (form) {
    form.addEventListener('input', (e) => {
      if (!attempted) return;
      const name = e.target.getAttribute && e.target.getAttribute('name');
      if (name) {
        const ok = name === 'to' ? (!e.target.value || EMAIL.test(e.target.value)) : (name === 'name' ? e.target.value.trim().length >= 2 : EMAIL.test(e.target.value));
        if (ok) fieldError(name, '');
      }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      attempted = true;
      if (!validate()) {
        if (status) {
          status.textContent = 'Two fields need a look before the card can go anywhere.';
          status.classList.add('is-error');
        }
        return;
      }
      if (status) {
        status.textContent = 'Card ready for ' + (form.querySelector('[name="name"]').value.trim()) + '. This template does not send email; use Export PNG and attach it.';
        status.classList.remove('is-error');
      }
      toast('Postcard checked. Export the PNG to send it.');
    });
  }

  /* ---------------- copy as text ---------------- */

  const copyBtn = $('[data-copy-card]');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    const lines = ['Opaline, 2026', state.note.trim()];
    if (state.stats.hours) lines.push('12,480 hours');
    if (state.stats.projects) lines.push('38 projects');
    if (state.stats.cities) lines.push('4 cities');
    lines.push('opaline.studio / 2026');
    window.Opaline.copyText(lines.join('\n')).then((ok) => {
      toast(ok ? 'Card text copied.' : 'Copy blocked by the browser.');
    });
  });

  /* ---------------- export ---------------- */

  function wrap(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((word) => {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawCard(canvas, format) {
    const dims = DIMS[format] || DIMS.story;
    const W = dims[0];
    const H = dims[1];
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0A2A20');
    bg.addColorStop(0.55, '#071E17');
    bg.addColorStop(1, '#051712');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.82, H * 0.06, 0, W * 0.82, H * 0.06, W * 0.8);
    glow.addColorStop(0, 'rgba(168,85,247,.36)');
    glow.addColorStop(1, 'rgba(168,85,247,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(0, H, 0, 0, H, W * 0.9);
    glow2.addColorStop(0, 'rgba(190,242,100,.14)');
    glow2.addColorStop(1, 'rgba(190,242,100,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    const pad = Math.round(W * 0.075);
    const mono = (size, color) => {
      ctx.font = '400 ' + size + 'px "Commit Mono", monospace';
      ctx.fillStyle = color;
    };

    // halftone corner
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = 'rgba(190,242,100,.9)';
    const step = W * 0.018;
    for (let y = H - step * 6; y < H; y += step) {
      for (let x = W - step * 6; x < W; x += step) {
        const d = Math.hypot(x - (W - step * 3), y - (H - step * 3));
        if (d < step * 3.4) {
          ctx.beginPath();
          ctx.arc(x, y, step * 0.14, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    // brand
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 ' + Math.round(W * 0.024) + 'px "Switzer", sans-serif';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText('OPALINE', pad, pad + W * 0.014);

    mono(Math.round(W * 0.016), 'rgba(190,242,100,.9)');
    ctx.textAlign = 'right';
    ctx.fillText('2026', W - pad, pad + W * 0.014);
    ctx.textAlign = 'left';

    const stats = [];
    if (state.stats.hours) stats.push(['12,480', 'hours']);
    if (state.stats.projects) stats.push(['38', 'projects']);
    if (state.stats.cities) stats.push(['4', 'cities']);

    if (format === 'wide') {
      const yearSize = Math.round(W * 0.17);
      ctx.font = '800 ' + yearSize + 'px "Switzer", sans-serif';
      ctx.lineWidth = Math.max(2, W * 0.0016);
      ctx.strokeStyle = 'rgba(248,250,252,.8)';
      ctx.strokeText('2026', pad - W * 0.006, H * 0.56);

      ctx.font = '500 ' + Math.round(W * 0.024) + 'px "Switzer", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      const lineW = W * 0.36;
      const lines = wrap(ctx, state.note.trim() || 'Twelve months, with receipts.', lineW).slice(0, 2);
      lines.forEach((line, i) => ctx.fillText(line, pad, H * 0.66 + i * W * 0.034));

      let y = H * 0.34;
      stats.forEach(([value, label]) => {
        ctx.font = '400 ' + Math.round(W * 0.026) + 'px "Commit Mono", monospace';
        ctx.fillStyle = '#F8FAFC';
        ctx.textAlign = 'right';
        ctx.fillText(value, W - pad, y);
        ctx.font = '400 ' + Math.round(W * 0.013) + 'px "Commit Mono", monospace';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText(label.toUpperCase(), W - pad, y + W * 0.019);
        ctx.textAlign = 'left';
        ctx.strokeStyle = 'rgba(248,250,252,.16)';
        ctx.beginPath();
        ctx.moveTo(W - pad - W * 0.22, y + W * 0.032);
        ctx.lineTo(W - pad, y + W * 0.032);
        ctx.stroke();
        y += W * 0.072;
      });
    } else {
      const yearSize = format === 'square' ? Math.round(W * 0.34) : Math.round(W * 0.36);
      ctx.font = '800 ' + yearSize + 'px "Switzer", sans-serif';
      ctx.lineWidth = Math.max(2, W * 0.0018);
      ctx.strokeStyle = 'rgba(248,250,252,.8)';
      ctx.strokeText('2026', pad - W * 0.01, format === 'square' ? H * 0.44 : H * 0.36);

      ctx.font = '500 ' + Math.round(W * 0.045) + 'px "Switzer", sans-serif';
      ctx.fillStyle = '#F8FAFC';
      const lines = wrap(ctx, state.note.trim() || 'Twelve months, with receipts.', W - pad * 2).slice(0, 3);
      const startY = format === 'square' ? H * 0.56 : H * 0.47;
      lines.forEach((line, i) => ctx.fillText(line, pad, startY + i * W * 0.062));

      // stats
      let y = format === 'square' ? H * 0.72 : H * 0.76;
      if (format === 'square') {
        let x = pad;
        stats.forEach(([value, label]) => {
          ctx.font = '400 ' + Math.round(W * 0.04) + 'px "Commit Mono", monospace';
          ctx.fillStyle = '#F8FAFC';
          ctx.fillText(value, x, y);
          ctx.font = '400 ' + Math.round(W * 0.016) + 'px "Commit Mono", monospace';
          ctx.fillStyle = '#94A3B8';
          ctx.fillText(label.toUpperCase(), x, y + W * 0.03);
          x += (W - pad * 2) / Math.max(1, stats.length);
        });
      } else {
        stats.forEach(([value, label]) => {
          ctx.strokeStyle = 'rgba(248,250,252,.16)';
          ctx.beginPath();
          ctx.moveTo(pad, y - W * 0.03);
          ctx.lineTo(W - pad, y - W * 0.03);
          ctx.stroke();
          ctx.font = '400 ' + Math.round(W * 0.046) + 'px "Commit Mono", monospace';
          ctx.fillStyle = '#F8FAFC';
          ctx.fillText(value, pad, y);
          ctx.font = '400 ' + Math.round(W * 0.018) + 'px "Commit Mono", monospace';
          ctx.fillStyle = '#94A3B8';
          ctx.fillText(label.toUpperCase(), pad + W * 0.19, y - W * 0.004);
          y += W * 0.072;
        });
      }
    }

    mono(Math.round(W * 0.014), 'rgba(148,163,184,.9)');
    ctx.fillText('OPALINE.STUDIO / 2026', pad, H - pad);
    ctx.textAlign = 'right';
    ctx.fillText('12 / 26', W - pad, H - pad);
    ctx.textAlign = 'left';
  }

  const exportCanvases = [];
  function exportPng() {
    const canvas = exportCanvases.find((c) => c.getAttribute('data-format') === state.format) || exportCanvases[0];
    if (!canvas) return;
    drawCard(canvas, state.format);
    const name = 'opaline-2026-card-' + state.format + '.png';

    const finish = (href) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast('Card exported as ' + name + '.');
      if (status) {
        status.textContent = 'Exported ' + name + '.';
        status.classList.remove('is-error');
      }
    };

    const ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      drawCard(canvas, state.format);
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) { finish(canvas.toDataURL('image/png')); return; }
          const url = URL.createObjectURL(blob);
          finish(url);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        }, 'image/png');
      } else {
        finish(canvas.toDataURL('image/png'));
      }
    });
  }

  $$('[data-export]').forEach((b) => b.addEventListener('click', exportPng));

  // off-screen canvases, one per format, so exports are always at full size
  Object.keys(DIMS).forEach((f) => {
    const c = document.createElement('canvas');
    c.setAttribute('data-format', f);
    c.style.display = 'none';
    document.body.appendChild(c);
    exportCanvases.push(c);
  });

  window.OpalineCard = { render: (format) => {
    const c = exportCanvases.find((x) => x.getAttribute('data-format') === (format || state.format));
    if (c) drawCard(c, format || state.format);
    return c ? c.width + 'x' + c.height : null;
  }, state: state };

  /* ---------------- boot ---------------- */

  setStep(0, false);
  setFormat('story');
  paintStats();
  renderNote();
})();
