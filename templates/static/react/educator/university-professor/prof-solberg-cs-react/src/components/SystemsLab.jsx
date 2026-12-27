import { useEffect, useRef, useState } from 'react';
import { RaftSim, NODE_COUNT } from '../lib/raftSim.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { PHOTOS, photo } from '../data/content.js';
import { ArrowRight } from './Icons.jsx';

const PRESETS = {
  midnight: {
    label: 'Midnight', swatch: '#38BDF8',
    bg0: '#0d1424', bg1: '#070b13', node: '#13203a', accent: '#38BDF8', accent2: '#F43F5E',
    ink: '#F1F5F9', ink2: 'rgba(241,245,249,0.85)', dim: 'rgba(241,245,249,0.52)',
    nodeEdge: 'rgba(241,245,249,0.36)', grid: 'rgba(241,245,249,0.07)', ring: 'rgba(241,245,249,0.09)',
    mesh: 'rgba(241,245,249,0.06)', spoke: 'rgba(56,189,248,0.24)', cutline: 'rgba(244,63,94,0.36)',
    uncommitted: 'rgba(241,245,249,0.55)', tickEmpty: 'rgba(241,245,249,0.14)'
  },
  steel: {
    label: 'Cold steel', swatch: '#7DD3FC',
    bg0: '#18212c', bg1: '#0e131a', node: '#202c3a', accent: '#7DD3FC', accent2: '#FB7185',
    ink: '#E2E8F0', ink2: 'rgba(226,232,240,0.85)', dim: 'rgba(226,232,240,0.52)',
    nodeEdge: 'rgba(226,232,240,0.42)', grid: 'rgba(226,232,240,0.07)', ring: 'rgba(226,232,240,0.09)',
    mesh: 'rgba(226,232,240,0.07)', spoke: 'rgba(125,211,252,0.26)', cutline: 'rgba(251,113,133,0.4)',
    uncommitted: 'rgba(226,232,240,0.5)', tickEmpty: 'rgba(226,232,240,0.14)'
  },
  clean: {
    label: 'Cleanroom', swatch: '#0284C7',
    bg0: '#F4F8FC', bg1: '#DEE9F3', node: '#FFFFFF', accent: '#0284C7', accent2: '#E11D48',
    ink: '#0B0F17', ink2: 'rgba(11,15,23,0.8)', dim: 'rgba(11,15,23,0.58)',
    nodeEdge: 'rgba(11,15,23,0.42)', grid: 'rgba(11,15,23,0.08)', ring: 'rgba(11,15,23,0.1)',
    mesh: 'rgba(11,15,23,0.08)', spoke: 'rgba(2,132,199,0.28)', cutline: 'rgba(225,29,72,0.4)',
    uncommitted: 'rgba(11,15,23,0.5)', tickEmpty: 'rgba(11,15,23,0.14)'
  },
  rose: {
    label: 'Signal rose', swatch: '#FB7185',
    bg0: '#1d0f18', bg1: '#0c060a', node: '#2b1826', accent: '#FB7185', accent2: '#38BDF8',
    ink: '#FDE7EA', ink2: 'rgba(253,231,234,0.85)', dim: 'rgba(253,231,234,0.52)',
    nodeEdge: 'rgba(253,231,234,0.36)', grid: 'rgba(253,231,234,0.07)', ring: 'rgba(253,231,234,0.09)',
    mesh: 'rgba(253,231,234,0.06)', spoke: 'rgba(251,113,133,0.24)', cutline: 'rgba(56,189,248,0.4)',
    uncommitted: 'rgba(253,231,234,0.5)', tickEmpty: 'rgba(253,231,234,0.14)'
  }
};

const PRESET_KEYS = ['midnight', 'steel', 'clean', 'rose'];

function nodePos(i, w, h) {
  const cx = w / 2;
  const cy = h * 0.5;
  const rx = Math.min(w * 0.34, 330);
  const ry = Math.min(h * 0.32, 152);
  const a = -Math.PI / 2 + (i * Math.PI * 2) / NODE_COUNT;
  return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
}

function drawLab(ctx, sim, dims, pal, cfg, now) {
  const { w, h, dpr } = dims;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, pal.bg0);
  g.addColorStop(1, pal.bg1);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  /* dot grid */
  ctx.fillStyle = pal.grid;
  for (let x = 22; x < w; x += 30) {
    for (let y = 22; y < h; y += 30) ctx.fillRect(x, y, 1.2, 1.2);
  }

  const small = w < 560;
  const R = small ? 20 : 26;
  const pos = (i) => nodePos(i, w, h);
  const rx = Math.min(w * 0.34, 330);
  const ry = Math.min(h * 0.32, 152);

  /* orbit guide */
  ctx.strokeStyle = pal.ring;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.5, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  /* mesh */
  for (let i = 0; i < NODE_COUNT; i += 1) {
    for (let j = i + 1; j < NODE_COUNT; j += 1) {
      const [x1, y1] = pos(i);
      const [x2, y2] = pos(j);
      ctx.strokeStyle = pal.mesh;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  /* leader spokes */
  const leader = sim.nodes[sim.leaderId];
  if (leader) {
    const [lx, ly] = pos(leader.id);
    for (const n of sim.nodes) {
      if (n.id === leader.id) continue;
      const [x, y] = pos(n.id);
      ctx.strokeStyle = sim.isCut(leader.id) || sim.isCut(n.id) ? pal.cutline : pal.spoke;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  /* packets on quadratic arcs */
  for (const p of sim.packets) {
    const span = Math.max(1, p.arriveAt - p.sentAt);
    const prog = Math.max(0, Math.min(1, (sim.t - p.sentAt) / span));
    const [x1, y1] = pos(p.from);
    const [x2, y2] = pos(p.to);
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - (small ? 10 : 16);
    const qx = (t) => (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const qy = (t) => (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const px = qx(prog);
    const py = qy(prog);
    if (p.drop) {
      const a = 1 - prog;
      ctx.save();
      ctx.globalAlpha = 0.2 + a * 0.6;
      ctx.strokeStyle = pal.accent2;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px - 4, py - 4);
      ctx.lineTo(px + 4, py + 4);
      ctx.moveTo(px + 4, py - 4);
      ctx.lineTo(px - 4, py + 4);
      ctx.stroke();
      ctx.restore();
      continue;
    }
    let col = pal.accent;
    if (p.kind === 'VOTE') col = pal.accent2;
    if (p.kind === 'ACK' || p.kind === 'VOTEOK') col = pal.ink2;
    ctx.save();
    const bx = qx(Math.max(0, prog - 0.15));
    const by = qy(Math.max(0, prog - 0.15));
    const tg = ctx.createLinearGradient(bx, by, px, py);
    tg.addColorStop(0, 'rgba(0,0,0,0)');
    tg.addColorStop(1, col);
    ctx.strokeStyle = tg;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(px, py, p.kind === 'AE' ? 3.4 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* nodes */
  for (const n of sim.nodes) {
    const [nx, ny] = pos(n.id);
    const isLeader = n.state === 'leader';
    const isCand = n.state === 'candidate';
    const cut = sim.isCut(n.id);

    if (isLeader) {
      const pulse = 0.5 + 0.5 * Math.sin(now / 420);
      ctx.save();
      ctx.strokeStyle = pal.accent;
      ctx.globalAlpha = 0.26 + 0.24 * pulse;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(nx, ny, R + 9 + pulse * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = pal.node;
    ctx.beginPath();
    ctx.arc(nx, ny, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isLeader ? pal.accent : isCand ? pal.accent2 : pal.nodeEdge;
    ctx.lineWidth = isLeader || isCand ? 2.6 : 1.6;
    if (cut) ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(nx, ny, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (cut) {
      ctx.strokeStyle = pal.accent2;
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(nx, ny, R + 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${small ? 12 : 14}px Syne, sans-serif`;
    ctx.fillText(`N${n.id + 1}`, nx, ny - 2);

    ctx.font = `600 ${small ? 7.4 : 8.5}px "IBM Plex Mono", monospace`;
    ctx.fillStyle = cut ? pal.accent2 : isLeader ? pal.accent : isCand ? pal.accent2 : pal.dim;
    ctx.fillText(cut ? 'ISOLATED' : `${n.state.toUpperCase()} · T${n.term}`, nx, ny + R + (small ? 11 : 14));

    /* log ticks: 8 cells, committed bright */
    const tbW = small ? 4 : 5;
    const tbG = 2;
    const total = 8 * (tbW + tbG) - tbG;
    const tx = nx - total / 2;
    const ty = ny + R + (small ? 18 : 23);
    for (let k = 0; k < 8; k += 1) {
      ctx.fillStyle = k < n.commit ? pal.accent : k < n.logLen ? pal.uncommitted : pal.tickEmpty;
      ctx.fillRect(tx + k * (tbW + tbG), ty, tbW, small ? 4 : 5);
    }
    ctx.restore();
  }

  /* HUD labels */
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = pal.dim;
  ctx.font = `600 ${small ? 9 : 10}px "IBM Plex Mono", monospace`;
  ctx.fillText(small ? 'RAFT · 5 NODES' : '5-NODE RAFT CLUSTER', 16, 22);
  ctx.fillText(`TERM ${sim.term}`, 16, small ? 34 : 36);
  ctx.textAlign = 'right';
  ctx.fillText(small ? `LOSS ${cfg.loss}% · LAT ${cfg.latency} ms` : `LOSS ${cfg.loss}% · LAT ${cfg.latency} ms · JIT ${cfg.jitter} ms`, w - 16, 22);
  ctx.fillText(`t + ${(sim.t / 1000).toFixed(1)} s`, w - 16, small ? 34 : 36);

  /* legend */
  ctx.textAlign = 'left';
  const ly = h - 16;
  const leg = [
    [pal.accent, 'AppendEntries'],
    [pal.accent2, 'Vote'],
    [pal.ink2, 'Ack'],
    [pal.accent2, 'dropped']
  ];
  let lx = 16;
  for (const [c, label] of leg) {
    ctx.fillStyle = c;
    if (label.startsWith('×')) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillText('×', lx, ly);
      lx += 12;
    } else {
      ctx.beginPath();
      ctx.arc(lx + 3, ly - 3, 3.2, 0, Math.PI * 2);
      ctx.fill();
      lx += 12;
    }
    ctx.fillStyle = pal.dim;
    ctx.font = '500 9.5px "IBM Plex Mono", monospace';
    ctx.fillText(label, lx, ly);
    lx += ctx.measureText(label).width + 16;
  }
  ctx.restore();
}

export default function SystemsLab() {
  const simRef = useRef(null);
  if (!simRef.current) simRef.current = new RaftSim();
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const dimsRef = useRef({ w: 900, h: 440, dpr: 1 });

  const [loss, setLoss] = useState(2);
  const [latency, setLatency] = useState(30);
  const [jitter, setJitter] = useState(15);
  const [preset, setPreset] = useState('midnight');
  const [paused, setPaused] = useState(false);
  const [stats, setStats] = useState(() => simRef.current.snapshot());

  const cfgRef = useRef({ loss, latency, jitter });
  cfgRef.current = { loss, latency, jitter };
  const presetRef = useRef(PRESETS[preset]);
  presetRef.current = PRESETS[preset];
  const { play } = useAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, r.width);
      const h = Math.max(300, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      dimsRef.current = { w, h, dpr };
    };
    resize();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', resize);
    }

    let raf = 0;
    let alive = true;
    let last = performance.now();
    let lastStats = 0;
    const loop = (now) => {
      if (!alive) return;
      const dt = now - last;
      last = now;
      simRef.current.tick(dt, cfgRef.current);
      drawLab(ctx, simRef.current, dimsRef.current, presetRef.current, cfgRef.current, now);
      if (now - lastStats > 140) {
        lastStats = now;
        setStats(simRef.current.snapshot());
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    if (document.fonts && document.fonts.ready) document.fonts.ready.catch(() => {});

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
  }, []);

  const sync = () => setStats(simRef.current.snapshot());

  const addProposal = () => {
    const ok = simRef.current.addProposal();
    sync();
    play(ok ? 'ping' : 'err');
  };
  const togglePartition = () => {
    simRef.current.togglePartition();
    sync();
    play('clack');
  };
  const togglePause = () => {
    const next = !paused;
    simRef.current.paused = next;
    setPaused(next);
    sync();
    play('ping');
  };
  const resetSim = () => {
    simRef.current.reset();
    setPaused(false);
    sync();
    play('clack');
  };
  const pickPreset = (key) => {
    setPreset(key);
    play('ping');
  };

  const statusText = stats.partitioned
    ? `Partition active — N${stats.partitionNode + 1} isolated`
    : `Stable — N${stats.leader} leading term ${stats.term}`;

  return (
    <div className="view view--lab">
      <section className="view-hero view-hero--lab" aria-labelledby="lab-title">
        <img className="view-hero__bg" src={photo('chipMacro', 1600)} alt="" aria-hidden="true" />
        <div className="view-hero__veil" aria-hidden="true" />
        <div className="wrap view-hero__in">
          <p className="kicker kicker--dark">03 / Systems Lab · Nordhavn Systems Lab C2.08</p>
          <h1 className="view-title" id="lab-title">The Systems Lab.<br /><em>Raft on five unreliable nodes.</em></h1>
          <p className="view-lede">Lose packets, stretch node latency, partition the leader — and watch a quorum of three elect a new term and commit entries anyway. Every number below is live.</p>
        </div>
      </section>

      <section className="sec sec--lab" aria-label="Raft simulator">
        <div className="wrap">
          <div className="lab-shell" data-preset={preset}>
            <div className="lab-head">
              <div>
                <p className="lab-kicker">Raft consensus simulator · 5 nodes · quorum 3/5</p>
                <h2 className="lab-title">Cluster console</h2>
              </div>
              <div className="lab-presets" role="group" aria-label="Lab light preset">
                <span className="lab-presets__label">Light</span>
                {PRESET_KEYS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`preset-btn${preset === k ? ' is-on' : ''}`}
                    aria-pressed={preset === k}
                    onClick={() => pickPreset(k)}
                    data-preset-btn={k}
                  >
                    <i style={{ background: PRESETS[k].swatch }} aria-hidden="true" />
                    {PRESETS[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-main">
              <div className="lab-canvas-wrap" ref={wrapRef}>
                <canvas
                  ref={canvasRef}
                  className="lab-canvas"
                  role="img"
                  aria-label={`Raft cluster simulation. ${statusText}. ${stats.committed} entries committed of ${stats.logLen} in the log.`}
                />
                {paused && <span className="lab-badge lab-badge--pause">Paused</span>}
                {stats.partitioned && <span className="lab-badge lab-badge--cut">N{stats.partitionNode + 1} isolated</span>}
              </div>

              <div className="lab-side">
                <div className="lab-stats" aria-live="polite">
                  <div className="lab-stat"><span>Status</span><b className={stats.partitioned ? 'is-rose' : 'is-sky'}>{stats.partitioned ? 'Partitioned' : 'Stable'}</b></div>
                  <div className="lab-stat"><span>Term</span><b>{stats.term}</b></div>
                  <div className="lab-stat"><span>Leader</span><b>N{stats.leader}</b></div>
                  <div className="lab-stat"><span>Committed</span><b>#{stats.committed}</b></div>
                  <div className="lab-stat"><span>Log length</span><b>{stats.logLen}</b></div>
                  <div className="lab-stat"><span>Packets sent</span><b>{stats.sent}</b></div>
                  <div className="lab-stat"><span>Dropped</span><b>{stats.dropped} <small>{stats.lossPct}%</small></b></div>
                  <div className="lab-stat"><span>Avg hop</span><b>{stats.avgHop || cfgRef.current.latency} <small>ms</small></b></div>
                </div>
                <p className="lab-status-line" data-state={stats.partitioned ? 'cut' : 'ok'}>
                  <i aria-hidden="true" /> {statusText}
                </p>
              </div>
            </div>

            <div className="lab-controls">
              <div className="lab-sliders">
                <div className="lab-slider">
                  <label htmlFor="lab-loss">Packet loss <b>{loss}%</b></label>
                  <input id="lab-loss" type="range" min="0" max="40" step="1" value={loss} onChange={(e) => setLoss(Number(e.target.value))} />
                </div>
                <div className="lab-slider">
                  <label htmlFor="lab-lat">Node latency <b>{latency} ms</b></label>
                  <input id="lab-lat" type="range" min="10" max="200" step="5" value={latency} onChange={(e) => setLatency(Number(e.target.value))} />
                </div>
                <div className="lab-slider">
                  <label htmlFor="lab-jit">Jitter <b>{jitter} ms</b></label>
                  <input id="lab-jit" type="range" min="0" max="80" step="5" value={jitter} onChange={(e) => setJitter(Number(e.target.value))} />
                </div>
              </div>
              <div className="lab-btns">
                <button type="button" className="btn btn--primary btn--sm" id="lab-propose" onClick={addProposal}>New proposal</button>
                <button type="button" className={`btn btn--sm ${stats.partitioned ? 'btn--rose' : 'btn--ghost-lab'}`} id="lab-partition" onClick={togglePartition}>
                  {stats.partitioned ? 'Heal partition' : 'Partition leader'}
                </button>
                <button type="button" className="btn btn--ghost-lab btn--sm" id="lab-pause" onClick={togglePause} aria-pressed={paused}>
                  {paused ? 'Resume' : 'Pause'}
                </button>
                <button type="button" className="btn btn--ghost-lab btn--sm" id="lab-reset" onClick={resetSim}>Reset cluster</button>
              </div>
            </div>

            <div className="lab-events-wrap">
              <p className="lab-events__title">Event log <span>latest first</span></p>
              <ol className="lab-events" id="lab-events" aria-live="polite">
                {stats.events.map((ev) => (
                  <li key={ev.id} data-kind={ev.kind}>
                    <span className="lab-events__t">+{(ev.t / 1000).toFixed(1)}s</span>
                    <span className="lab-events__dot" aria-hidden="true" />
                    <span>{ev.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lab-steps">
            <article className="lab-step">
              <span className="lab-step__no">01</span>
              <h3>Election</h3>
              <p>Every follower carries a randomised timeout. Silence a leader and the first node to time out becomes a candidate, bumps the term and asks the other four for a vote. Three votes — itself included — make it leader.</p>
            </article>
            <article className="lab-step">
              <span className="lab-step__no">02</span>
              <h3>Replication</h3>
              <p>The leader sends an AppendEntries heartbeat every 300 ms with its log length. Followers acknowledge, and a <b>New proposal</b> adds one command that has to travel out and back before anyone may act on it.</p>
            </article>
            <article className="lab-step">
              <span className="lab-step__no">03</span>
              <h3>Commit</h3>
              <p>An entry commits the moment three of five nodes hold it. Drag packet loss to 25% or partition the leader and watch the remaining quorum keep committing — slower, but never stuck.</p>
            </article>
          </div>

          <div className="lab-note">
            <figure className="lab-note__fig">
              <img src={photo('moboGaming', 1200)} alt={PHOTOS.moboGaming.alt} width="1400" height="1050" loading="lazy" decoding="async" />
            </figure>
            <div className="lab-note__copy">
              <span className="kicker kicker--dark">From the course</span>
              <h2>CS-411 runs this lab in Week 03.</h2>
              <p>Students arrive with the Raft paper marked up, then use this console to make a partition they can explain. The exam question is always the same: which node was wrong, and for how long?</p>
              <a href="#/courses" className="btn btn--primary">See CS-411 in the catalogue <ArrowRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
