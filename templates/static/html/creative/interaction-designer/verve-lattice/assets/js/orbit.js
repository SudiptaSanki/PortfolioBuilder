/* Verve Lattice — orbiting studio phase dial on an SVG motion path. */
(function () {
  'use strict';

  var stage = document.querySelector('[data-orbit]');
  if (!stage) return;

  var svg = stage.querySelector('.orbit-svg');
  var readoutName = stage.querySelector('[data-phase-name]');
  var readoutDesc = stage.querySelector('[data-phase-desc]');
  var readoutLead = stage.querySelector('[data-phase-lead]');
  var readoutIndex = stage.querySelector('[data-phase-index]');
  var pauseBtn = document.querySelector('[data-orbit-pause]');
  var speedBtns = Array.prototype.slice.call(document.querySelectorAll('[data-orbit-speed]'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var PHASES = [
    { name: 'Brief', desc: 'We read the building, the software it already runs, and the people who will have to live with both.', lead: 'Week 1' },
    { name: 'Survey', desc: 'Measured drawings, a shadow study, and a week of quietly watching the room do its work.', lead: 'Week 2' },
    { name: 'Sketch', desc: 'Three directions, argued on paper before anything is argued in code.', lead: 'Weeks 3–4' },
    { name: 'Test', desc: 'Cardboard, paper, a screen at the wrong angle. One crowded afternoon of objections.', lead: 'Week 5' },
    { name: 'Draw', desc: 'The chosen direction becomes a set of documents someone else can build from.', lead: 'Weeks 6–8' },
    { name: 'Build', desc: 'We stay on site or in the repository while it goes up, and keep the drawings honest.', lead: 'Weeks 9–14' },
    { name: 'Prove', desc: 'Accessibility, load, acoustics, wear. Measured, written down, handed over.', lead: 'Week 15' },
    { name: 'Tend', desc: 'A year of small corrections, because rooms keep changing after handover.', lead: 'Ongoing' }
  ];

  var N = PHASES.length;
  var RADIUS = 37.5;
  var CENTER = 50;
  var speedFactor = 1;
  var baseSpeed = (Math.PI * 2) / 108; /* one revolution per 108s at 1x */
  var angle = -Math.PI / 2;
  var active = 0;
  var paused = reduce.matches;
  var last = performance.now();
  var nodes = [];

  /* ---------- static drawing ---------- */

  function polar(r, a) {
    return { x: CENTER + Math.cos(a) * r, y: CENTER + Math.sin(a) * r };
  }

  function ring(radius, cls, dash) {
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    p.setAttribute('cx', CENTER);
    p.setAttribute('cy', CENTER);
    p.setAttribute('r', radius);
    p.setAttribute('class', cls);
    if (dash) p.setAttribute('stroke-dasharray', dash);
    return p;
  }

  var NS = 'http://www.w3.org/2000/svg';
  svg.appendChild(ring(43, 'orbit-track'));
  svg.appendChild(ring(37.5, 'orbit-track-inner', '1.5 5'));

  for (var t = 0; t < 40; t += 1) {
    var ta = (t / 40) * Math.PI * 2;
    var p1 = polar(41.2, ta);
    var p2 = polar(43, ta);
    var tickMark = document.createElementNS(NS, 'line');
    tickMark.setAttribute('x1', p1.x.toFixed(2));
    tickMark.setAttribute('y1', p1.y.toFixed(2));
    tickMark.setAttribute('x2', p2.x.toFixed(2));
    tickMark.setAttribute('y2', p2.y.toFixed(2));
    tickMark.setAttribute('class', 'orbit-tick');
    svg.appendChild(tickMark);
  }

  var arc = document.createElementNS(NS, 'path');
  arc.setAttribute('class', 'orbit-arc');
  svg.appendChild(arc);

  /* ---------- nodes ---------- */

  PHASES.forEach(function (phase, i) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'orbit-node';
    btn.setAttribute('data-phase', String(i));
    btn.setAttribute('aria-label', phase.name + ' — ' + phase.lead);
    btn.innerHTML = '<span class="dot" aria-hidden="true"></span><span class="label">' + phase.name + '</span>';
    btn.addEventListener('pointerenter', function () { setActive(i); });
    btn.addEventListener('focus', function () { setActive(i); });
    btn.addEventListener('click', function () { setActive(i); });
    stage.appendChild(btn);
    nodes.push(btn);
  });

  function setActive(i) {
    active = i;
    var phase = PHASES[i];
    nodes.forEach(function (node, k) {
      node.classList.toggle('is-on', k === i);
      node.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    if (readoutName) readoutName.textContent = phase.name;
    if (readoutDesc) readoutDesc.textContent = phase.desc;
    if (readoutLead) readoutLead.textContent = phase.lead;
    if (readoutIndex) readoutIndex.textContent = (i + 1) + ' / ' + N;
  }

  /* ---------- arc geometry ---------- */

  function updateArc() {
    var a0 = angle + (active / N) * Math.PI * 2;
    var a1 = a0 + (Math.PI * 2) / N;
    var p0 = polar(RADIUS, a0);
    var p1 = polar(RADIUS, a1);
    var large = a1 - a0 > Math.PI ? 1 : 0;
    arc.setAttribute('d', 'M' + p0.x.toFixed(2) + ' ' + p0.y.toFixed(2) +
      ' A' + RADIUS + ' ' + RADIUS + ' 0 ' + large + ' 1 ' + p1.x.toFixed(2) + ' ' + p1.y.toFixed(2));
  }

  /* ---------- animation ---------- */

  function render() {
    nodes.forEach(function (node, i) {
      var a = angle + (i / N) * Math.PI * 2;
      var p = polar(RADIUS, a);
      node.style.left = p.x.toFixed(2) + '%';
      node.style.top = p.y.toFixed(2) + '%';
      var cos = Math.cos(a);
      node.setAttribute('data-side', cos > 0.25 ? 'left' : cos < -0.25 ? 'right' : 'center');
    });
    updateArc();
  }

  function tick(now) {
    var dt = Math.min(64, now - last) / 1000;
    last = now;
    if (!paused && !reduce.matches) {
      angle = (angle + dt * baseSpeed * speedFactor) % (Math.PI * 2);
      render();
    }
    requestAnimationFrame(tick);
  }

  /* ---------- controls ---------- */

  function setPaused(next) {
    paused = next;
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pauseBtn.querySelector('[data-pause-label]').textContent = paused ? 'Resume orbit' : 'Pause orbit';
    }
    if (!paused) { last = performance.now(); }
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () { setPaused(!paused); });
  }

  speedBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      speedFactor = parseFloat(btn.getAttribute('data-orbit-speed')) || 1;
      speedBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  });

  setActive(0);
  render();
  if (reduce.matches) setPaused(true);
  requestAnimationFrame(tick);
})();
