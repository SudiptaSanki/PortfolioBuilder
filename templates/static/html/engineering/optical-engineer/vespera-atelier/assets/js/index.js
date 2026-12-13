/* Vespera Atelier — Atelier page behaviour */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.VA.reduce;
  const toast = window.VA.toast;

  /* ------------------------------------------------------------ drawings */
  $$('[data-art="finished"]').forEach((el) => { el.innerHTML = window.VArt.finished('fv'); });
  $$('[data-art="blueprint"]').forEach((el) => { el.innerHTML = window.VArt.blueprint('bph'); });
  $$('[data-art="exploded"]').forEach((el) => { el.innerHTML = window.VArt.exploded('ex'); });
  $$('[data-mini]').forEach((el) => { el.innerHTML = window.VArt.mini(el.getAttribute('data-mini')); });

  /* ------------------------------------------------------------ curtain wipe */
  const stage = $('[data-wipe]');
  if (stage) {
    const handle = $('[data-wipe-handle]', stage);
    const layers = $$('.wipe-layer', stage);
    let split = 46;
    let touched = false;
    let dragging = false;
    let introRaf = 0;

    function apply(value) {
      split = clamp(value, 6, 94);
      stage.style.setProperty('--split', split.toFixed(2) + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(split)));
      handle.setAttribute('aria-valuetext', Math.round(split) + ' percent blueprint, ' + Math.round(100 - split) + ' percent finished body');
    }

    function fromPointer(clientX) {
      const r = stage.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * 100;
    }

    function intro() {
      if (reduce.matches) {
        apply(46);
        return;
      }
      const start = performance.now();
      const from = 94;
      const to = 46;
      const dur = 1300;
      function step(now) {
        const t = clamp((now - start) / dur, 0, 1);
        const e = 1 - Math.pow(1 - t, 3);
        apply(from + (to - from) * e);
        if (t < 1) introRaf = requestAnimationFrame(step);
      }
      introRaf = requestAnimationFrame(step);
    }

    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      cancelAnimationFrame(introRaf);
      dragging = true;
      touched = true;
      stage.setAttribute('data-dragging', 'true');
      stage.setAttribute('data-touched', 'true');
      stage.setPointerCapture(e.pointerId);
      apply(fromPointer(e.clientX));
      handle.focus({ preventScroll: true });
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      apply(fromPointer(e.clientX));
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      stage.setAttribute('data-dragging', 'false');
      if (e && e.pointerId !== undefined && stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    handle.addEventListener('keydown', (e) => {
      const stepSize = e.shiftKey ? 10 : 3;
      let next = null;
      if (e.key === 'ArrowLeft') next = split - stepSize;
      else if (e.key === 'ArrowRight') next = split + stepSize;
      else if (e.key === 'PageDown') next = split - 12;
      else if (e.key === 'PageUp') next = split + 12;
      else if (e.key === 'Home') next = 6;
      else if (e.key === 'End') next = 94;
      if (next !== null) {
        e.preventDefault();
        cancelAnimationFrame(introRaf);
        touched = true;
        stage.setAttribute('data-touched', 'true');
        apply(next);
      }
    });

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const p = clamp(1 - rect.top / (window.innerHeight * 0.9), 0, 1);
        layers.forEach((layer, i) => {
          layer.style.transform = 'translate3d(0,' + (p * (i ? 14 : 22)).toFixed(1) + 'px,0)';
        });
        if (!touched && window.scrollY > 0) apply(46 - p * 8);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    intro();
  }

  /* ------------------------------------------------------------ explode */
  const track = $('[data-explode-track]');
  if (track) {
    const art = $('[data-explode-art]', track);
    const svg = art.querySelector('svg');
    const pct = $('[data-explode-pct]', track);
    const bar = $('[data-explode-bar]', track);
    const chips = $$('[data-part-chip]', track);
    const parts = {
      top: { el: svg.querySelector('[data-part="top"]'), x: 0, y: -150, r: -2, win: [0.08, 0.28] },
      shutter: { el: svg.querySelector('[data-part="shutter"]'), x: 390, y: -74, r: 3, win: [0.28, 0.48] },
      helicoid: { el: svg.querySelector('[data-part="helicoid"]'), x: 0, y: 188, r: 0, win: [0.48, 0.68] },
      glass: { el: svg.querySelector('[data-part="glass"]'), x: -290, y: -20, r: -4, win: [0.68, 0.88] },
      body: { el: svg.querySelector('[data-part="body"]'), x: 0, y: 8, r: 0, s: 0.985, win: [0.88, 0.99] }
    };
    const blades = $$('.part--shutter .blade', svg);
    const threads = $$('.part--helicoid .thread', svg);
    const front = svg.querySelector('.el--front');
    const rear = svg.querySelector('.el--rear');
    const chipAt = [0.08, 0.3, 0.5, 0.7, 0.9];
    let progress = 0;

    const smooth = (t) => t * t * (3 - 2 * t);
    const windowed = (p, a, b) => smooth(clamp((p - a) / (b - a), 0, 1));

    function render(p) {
      progress = p;
      Object.keys(parts).forEach((key) => {
        const part = parts[key];
        if (!part.el) return;
        const local = windowed(p, part.win[0], part.win[1]);
        const x = part.x * local;
        const y = part.y * local;
        const rot = part.r * local;
        const scale = part.s ? 1 + (part.s - 1) * local : 1;
        part.el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + scale.toFixed(4) + ')';
      });

      if (blades.length) {
        const open = windowed(p, 0.3, 0.56);
        blades.forEach((b) => {
          b.style.transform = 'rotate(' + (open * 13).toFixed(2) + 'deg) scale(' + (1 + open * 0.05).toFixed(3) + ')';
        });
      }

      if (threads.length) {
        const spread = windowed(p, 0.52, 0.82);
        threads.forEach((t, i) => {
          t.style.transform = 'translateY(' + (spread * i * 16).toFixed(2) + 'px) scale(' + (1 + spread * i * 0.02).toFixed(3) + ')';
        });
      }

      if (front && rear) {
        const sep = windowed(p, 0.7, 0.95);
        front.style.transform = 'translate(' + (sep * 46).toFixed(1) + 'px,' + (sep * -30).toFixed(1) + 'px) scale(' + (1 + sep * 0.06).toFixed(3) + ')';
        rear.style.transform = 'translate(' + (sep * -46).toFixed(1) + 'px,' + (sep * 28).toFixed(1) + 'px) scale(' + (1 + sep * 0.04).toFixed(3) + ')';
      }

      if (pct) pct.textContent = String(Math.round(p * 100));
      if (bar) bar.style.width = (p * 100).toFixed(1) + '%';

      let active = 0;
      chipAt.forEach((threshold, i) => {
        if (p >= threshold - 0.02) active = i;
      });
      chips.forEach((chip, i) => chip.setAttribute('aria-selected', String(i === active)));
    }

    function measure() {
      const travel = track.offsetHeight - track.querySelector('.explode__stage').offsetHeight;
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 70;
      const start = track.getBoundingClientRect().top + window.scrollY - head;
      const p = clamp((window.scrollY - start) / Math.max(travel, 1), 0, 1);
      render(p);
    }

    let queued = false;
    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        measure();
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    chips.forEach((chip, i) => {
      chip.addEventListener('click', () => {
        const travel = track.offsetHeight - track.querySelector('.explode__stage').offsetHeight;
        const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 70;
        const start = track.getBoundingClientRect().top + window.scrollY - head;
        window.scrollTo({ top: start + travel * (chipAt[i] + 0.06), behavior: reduce.matches ? 'auto' : 'smooth' });
      });
    });
    measure();
    setTimeout(measure, 400);
  }

  /* ------------------------------------------------------------ pour */
  const pour = $('[data-pour-track]');
  if (pour) {
    const stageEl = pour.querySelector('.pour__stage');
    const fill = $('[data-pour-fill]', pour);
    const crest = $('[data-pour-crest]', pour);
    const shutterEl = $('[data-pour-shutter]', pour);
    const apertureEl = $('[data-pour-aperture]', pour);
    const dofEl = $('[data-pour-dof]', pour);
    const evEl = $('[data-pour-ev]', pour);
    const frameEl = $('[data-pour-frame]', pour);
    const labelEl = $('[data-pour-label]', pour);
    const barsEl = $('[data-pour-bars]', pour);
    const barEl = $('[data-pour-bar]', pour);
    const marksEl = $('[data-pour-marks]', pour);
    const iris = $('[data-pour-iris]', pour);
    const copyBtn = $('[data-pour-copy]', pour);

    const stops = [
      { s: '1/1000', f: 'f/1.4', num: 1.4, dof: 'depth 0.30 m at 3 m', label: 'wide open', r: 95 },
      { s: '1/500', f: 'f/2', num: 2, dof: 'depth 0.43 m at 3 m', label: 'one stop down', r: 78 },
      { s: '1/250', f: 'f/2.8', num: 2.8, dof: 'depth 0.61 m at 3 m', label: 'working aperture', r: 64 },
      { s: '1/125', f: 'f/4', num: 4, dof: 'depth 0.88 m at 3 m', label: 'portrait stop', r: 52 },
      { s: '1/60', f: 'f/5.6', num: 5.6, dof: 'depth 1.26 m at 3 m', label: 'street stop', r: 41 },
      { s: '1/30', f: 'f/8', num: 8, dof: 'depth 1.87 m at 3 m', label: 'near hyperfocal', r: 31 }
    ];
    let current = -1;

    // aperture blades
    if (iris) {
      const NS = 'http://www.w3.org/2000/svg';
      const bladesG = $('[data-iris-blades]', iris);
      const hole = $('[data-iris-hole]', iris);
      const defsEl = iris.querySelector('defs');
      const mask = document.createElementNS(NS, 'mask');
      mask.setAttribute('id', 'irisMask');
      mask.setAttribute('maskUnits', 'userSpaceOnUse');
      mask.innerHTML = '<rect x="0" y="0" width="300" height="300" fill="#fff"/><polygon data-iris-mask points="150,63 209,80 240,134 223,196 174,228 116,221 74,175" fill="#000"/>';
      defsEl.appendChild(mask);
      bladesG.setAttribute('mask', 'url(#irisMask)');
      const total = 7;
      const pt = (r, a) => [150 + Math.cos((a * Math.PI) / 180) * r, 150 + Math.sin((a * Math.PI) / 180) * r];
      for (let i = 0; i < total; i++) {
        const a0 = -90 + (i * 360) / total;
        const a1 = a0 + 360 / total + 7;
        const p1 = pt(126, a0);
        const p2 = pt(126, a1);
        const p3 = pt(26, a1);
        const p4 = pt(26, a0);
        const path = document.createElementNS(NS, 'path');
        path.setAttribute('d', 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) +
          'A126 126 0 0 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) +
          'L' + p3[0].toFixed(1) + ' ' + p3[1].toFixed(1) +
          'A26 26 0 0 0 ' + p4[0].toFixed(1) + ' ' + p4[1].toFixed(1) + 'Z');
        path.setAttribute('fill', i % 2 ? 'rgba(160,172,188,.97)' : 'rgba(246,249,252,.97)');
        path.setAttribute('stroke', '#0d1117');
        path.setAttribute('stroke-width', '1.2');
        bladesG.appendChild(path);
      }
      // f scale
      const scaleG = document.createElementNS(NS, 'g');
      const labels = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'];
      labels.forEach((v, i) => {
        const a = -145 + i * 14;
        const r0 = 112;
        const r1 = i % 2 ? 118 : 122;
        const line = document.createElementNS(NS, 'line');
        line.setAttribute('x1', (150 + Math.cos((a * Math.PI) / 180) * r0).toFixed(1));
        line.setAttribute('y1', (150 + Math.sin((a * Math.PI) / 180) * r0).toFixed(1));
        line.setAttribute('x2', (150 + Math.cos((a * Math.PI) / 180) * r1).toFixed(1));
        line.setAttribute('y2', (150 + Math.sin((a * Math.PI) / 180) * r1).toFixed(1));
        line.setAttribute('stroke', 'rgba(231,237,244,.4)');
        line.setAttribute('stroke-width', '1');
        scaleG.appendChild(line);
        const text = document.createElementNS(NS, 'text');
        text.setAttribute('x', (150 + Math.cos((a * Math.PI) / 180) * 105).toFixed(1));
        text.setAttribute('y', (150 + Math.sin((a * Math.PI) / 180) * 105 + 2.4).toFixed(1));
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-family', 'Commit Mono, monospace');
        text.setAttribute('font-size', '6.4');
        text.setAttribute('fill', 'rgba(231,237,244,.55)');
        text.textContent = v;
        scaleG.appendChild(text);
      });
      iris.appendChild(scaleG);

      iris._hole = hole;
      iris._outline = iris.querySelector('[data-iris-hole-outline]');
    }

    // graduation marks
    for (let i = 0; i <= 24; i++) {
      const s = document.createElement('span');
      s.style.bottom = ((i / 24) * 100).toFixed(2) + '%';
      const major = i % 6 === 0;
      s.setAttribute('data-major', String(major));
      if (major) {
        s.textContent = ['f/1.4', 'f/2.8', 'f/4', 'f/5.6', 'f/8'][i / 6] || '';
        s.style.color = 'rgba(231,237,244,.55)';
      }
      marksEl.appendChild(s);
    }

    for (let i = 0; i < stops.length; i++) {
      const b = document.createElement('i');
      barsEl.appendChild(b);
    }

    function polygon(r, angle) {
      const pts = [];
      for (let i = 0; i < 7; i++) {
        const a = angle + (i * 360) / 7;
        pts.push((150 + Math.cos((a * Math.PI) / 180) * r).toFixed(1) + ',' + (150 + Math.sin((a * Math.PI) / 180) * r).toFixed(1));
      }
      return pts.join(' ');
    }

    function paint(p) {
      const t = clamp(p, 0, 1) * (stops.length - 0.0001);
      const index = Math.floor(t);
      const local = t - index;
      const stop = stops[index];
      const percent = 4 + p * 92;
      fill.style.height = percent.toFixed(1) + '%';
      crest.style.bottom = percent.toFixed(1) + '%';
      if (barEl) barEl.style.width = (p * 100).toFixed(1) + '%';

      if (index !== current) {
        current = index;
        shutterEl.textContent = stop.s;
        apertureEl.textContent = stop.f;
        dofEl.textContent = stop.dof;
        labelEl.textContent = stop.label;
        frameEl.textContent = '0' + (index + 1) + ' / 0' + stops.length;
        Array.from(barsEl.children).forEach((b, i) => b.setAttribute('data-on', String(i <= index)));
        if (copyBtn) copyBtn.setAttribute('data-copy', stop.s + ' at ' + stop.f + ' · EV 12 · ISO 400');
      }

      if (iris && iris._hole) {
        const next = stops[Math.min(index + 1, stops.length - 1)];
        const r = stop.r + (next.r - stop.r) * local;
        const angle = 12 + index * 5 + local * 5;
        const pts = polygon(r, angle);
        iris._hole.setAttribute('points', pts);
        const ring = iris.querySelector('[data-iris-hole-outline]');
        if (ring) ring.setAttribute('points', polygon(r + 2.6, angle));
        const maskHole = iris.querySelector('[data-iris-mask]');
        if (maskHole) maskHole.setAttribute('points', pts);
      }
    }

    let queued = false;
    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const travel = pour.offsetHeight - stageEl.offsetHeight;
        const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 70;
        const start = pour.getBoundingClientRect().top + window.scrollY - head;
        paint(clamp((window.scrollY - start) / Math.max(travel, 1), 0, 1));
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const stop = stops[Math.max(current, 0)];
        const value = stop.s + ' at ' + stop.f + ' · EV 12 · ISO 400';
        if (navigator.clipboard) {
          navigator.clipboard.writeText(value).then(
            () => toast('Exposure copied', value, 'violet'),
            () => toast('Copy blocked', 'Select the readout and copy it by hand.', 'plain')
          );
        }
        window.VA.sound.shutter();
      });
    }

    paint(0);
    onScroll();
  }
})();
