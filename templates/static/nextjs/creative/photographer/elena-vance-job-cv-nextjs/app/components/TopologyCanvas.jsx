'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

/* Interactive 3D isometric server-node topology.
   The canvas draws the isometric floor grid, rack cubes, links and travelling
   data packets. Accessible HTML hotspots sit over each projected node so the
   nodes are hoverable, clickable and keyboard-selectable. */

const W = 960;
const H = 600;
const CX = 480;
const CY = 330;
const TILE_X = 82;
const TILE_Y = 42;
const Z_LIFT = 42;
const TOP_H = 30;
const CUBE_H = 38;
const CUBE_W = 46;
const CUBE_D = 26;

export const TOPOLOGY_NODES = [
  {
    id: 'edge-lhr',
    code: 'LHR-EDGE',
    name: 'Edge ingress',
    region: 'London',
    role: 'Anycast edge · TLS termination',
    x: -2.4,
    y: -1.0,
    z: 0.2,
    baseLatency: 8,
    baseThr: 1.1,
    unit: 'M req/s',
    digits: 1,
    baseLoad: 34,
  },
  {
    id: 'control-lhr',
    code: 'LHR-CTRL',
    name: 'Control plane',
    region: 'London',
    role: 'Lease keepers · fencing tokens',
    x: -0.8,
    y: -2.0,
    z: 1.1,
    baseLatency: 118,
    baseThr: 9.6,
    unit: 'M ops/s',
    digits: 1,
    baseLoad: 61,
  },
  {
    id: 'ledger-fra',
    code: 'FRA-LEDGER',
    name: 'Shard ledger',
    region: 'Frankfurt',
    role: 'Dual-write · 4,096 shards',
    x: 1.2,
    y: -1.5,
    z: 0.9,
    baseLatency: 42,
    baseThr: 1.2,
    unit: 'TB / mo',
    digits: 1,
    baseLoad: 48,
  },
  {
    id: 'cache-ams',
    code: 'AMS-CACHE',
    name: 'Regional read cache',
    region: 'Amsterdam',
    role: '60 s TTL · epoch invalidated',
    x: -1.6,
    y: 0.7,
    z: 0.7,
    baseLatency: 17,
    baseThr: 84,
    unit: 'K qps',
    digits: 0,
    baseLoad: 39,
  },
  {
    id: 'telemetry-iad',
    code: 'IAD-OBS',
    name: 'Telemetry ring',
    region: 'Virginia',
    role: 'Tail sampling · ring buffers',
    x: 0.7,
    y: 0.2,
    z: 1.5,
    baseLatency: 86,
    baseThr: 310,
    unit: 'K spans/s',
    digits: 0,
    baseLoad: 57,
  },
  {
    id: 'storage-sin',
    code: 'SIN-REPLICA',
    name: 'Replica store',
    region: 'Singapore',
    role: 'Warm replica · 30-day parity',
    x: 2.0,
    y: 1.5,
    z: 0.8,
    baseLatency: 164,
    baseThr: 420,
    unit: 'MB/s',
    digits: 0,
    baseLoad: 44,
  },
  {
    id: 'edge-nrt',
    code: 'NRT-EDGE',
    name: 'Edge ingress',
    region: 'Tokyo',
    role: 'Anycast edge · local reads',
    x: -1.2,
    y: 2.0,
    z: 0.5,
    baseLatency: 149,
    baseThr: 1.1,
    unit: 'M req/s',
    digits: 1,
    baseLoad: 31,
  },
];

const EDGES = [
  ['edge-lhr', 'control-lhr', 0.24, 0.0],
  ['control-lhr', 'ledger-fra', 0.2, 0.22],
  ['control-lhr', 'cache-ams', 0.22, 0.54],
  ['cache-ams', 'edge-lhr', 0.26, 0.12],
  ['ledger-fra', 'telemetry-iad', 0.18, 0.38],
  ['cache-ams', 'telemetry-iad', 0.18, 0.72],
  ['telemetry-iad', 'storage-sin', 0.17, 0.06],
  ['ledger-fra', 'storage-sin', 0.14, 0.62],
  ['edge-nrt', 'cache-ams', 0.16, 0.34],
  ['edge-nrt', 'telemetry-iad', 0.15, 0.8],
  ['edge-nrt', 'storage-sin', 0.13, 0.48],
];

function rawProject(x, y, z = 0) {
  return {
    x: CX + (x - y) * TILE_X,
    y: CY + (x + y) * TILE_Y - z * Z_LIFT,
  };
}

export function projectNode(n) {
  return rawProject(n.x, n.y, n.z);
}

function groundPoint(x, y) {
  return rawProject(x, y, 0);
}

function drawDiamond(ctx, cx, cy, w, d) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - d / 2);
  ctx.lineTo(cx + w / 2, cy);
  ctx.lineTo(cx, cy + d / 2);
  ctx.lineTo(cx - w / 2, cy);
  ctx.closePath();
}

function drawScene(ctx, nodes, activeId, time, reduced) {
  ctx.clearRect(0, 0, W, H);

  /* Isometric floor grid */
  const gridRange = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  ctx.lineWidth = 1;
  for (let i = 0; i < gridRange.length; i += 1) {
    const v = gridRange[i];
    const a = groundPoint(v, -4);
    const b = groundPoint(v, 4);
    const c = groundPoint(-4, v);
    const d = groundPoint(4, v);
    ctx.strokeStyle = v === 0 ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.075)';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(d.x, d.y);
    ctx.stroke();
  }

  /* Outer floor diamond */
  const corners = [groundPoint(-4, -4), groundPoint(4, -4), groundPoint(4, 4), groundPoint(-4, 4)];
  ctx.strokeStyle = 'rgba(148,163,184,0.14)';
  ctx.beginPath();
  ctx.moveTo(corners[0].x, corners[0].y);
  corners.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.stroke();

  /* Projection + anchors */
  const pts = nodes.map((n) => {
    const p = projectNode(n);
    return { ...p, ax: p.x, ay: p.y - TOP_H + 4 };
  });
  const byId = Object.fromEntries(nodes.map((n, i) => [n.id, i]));

  /* Edges + travelling packets */
  for (const [fromId, toId, speed, offset] of EDGES) {
    const fi = byId[fromId];
    const ti = byId[toId];
    if (fi == null || ti == null) continue;
    const a = pts[fi];
    const b = pts[ti];
    const lit = nodes[fi].id === activeId || nodes[ti].id === activeId;
    ctx.strokeStyle = lit ? 'rgba(34,211,238,0.52)' : 'rgba(148,163,184,0.2)';
    ctx.lineWidth = lit ? 1.5 : 1;
    ctx.setLineDash(lit ? [] : [3, 5]);
    ctx.beginPath();
    ctx.moveTo(a.ax, a.ay);
    ctx.lineTo(b.ax, b.ay);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let k = 0; k < 2; k += 1) {
      const t = reduced ? (offset + k * 0.5) % 1 : (time * speed + offset + k * 0.5) % 1;
      const x = a.ax + (b.ax - a.ax) * t;
      const y = a.ay + (b.ay - a.ay) * t;
      if (!reduced) {
        const t2 = Math.max(0, t - 0.07);
        ctx.strokeStyle = 'rgba(6,182,212,0.42)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.ax + (b.ax - a.ax) * t2, a.ay + (b.ay - a.ay) * t2);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
      glow.addColorStop(0, 'rgba(248,250,252,0.95)');
      glow.addColorStop(0.35, 'rgba(34,211,238,0.7)');
      glow.addColorStop(1, 'rgba(6,182,212,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* Draw cubes back to front */
  const order = nodes
    .map((n, i) => ({ i, depth: n.x + n.y }))
    .sort((a, b) => a.depth - b.depth);

  for (const item of order) {
    const n = nodes[item.i];
    const p = pts[item.i];
    const active = n.id === activeId;
    const topY = p.y - TOP_H;
    const h = CUBE_H + n.z * 9;
    const hw = CUBE_W / 2;
    const hd = CUBE_D / 2;

    /* Selected pulse ring on the floor below the cube */
    if (active) {
      const pulse = reduced ? 0.5 : 0.5 + Math.sin(time * 3.2) * 0.5;
      ctx.strokeStyle = `rgba(34,211,238,${0.32 + pulse * 0.34})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(p.x, topY + h + 2, 29 + pulse * 5, 14 + pulse * 2.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    /* Soft drop shadow */
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(p.x + 3, topY + h + 5, hw + 6, hd + 4, 0, 0, Math.PI * 2);
    ctx.fill();

    /* Left face */
    ctx.beginPath();
    ctx.moveTo(p.x - hw, topY);
    ctx.lineTo(p.x, topY + hd);
    ctx.lineTo(p.x, topY + hd + h);
    ctx.lineTo(p.x - hw, topY + h);
    ctx.closePath();
    ctx.fillStyle = active ? 'rgba(8,56,68,0.96)' : 'rgba(10,19,26,0.98)';
    ctx.fill();
    ctx.strokeStyle = active ? '#22D3EE' : 'rgba(148,163,184,0.48)';
    ctx.lineWidth = active ? 1.5 : 1;
    ctx.stroke();

    /* Right face */
    ctx.beginPath();
    ctx.moveTo(p.x, topY + hd);
    ctx.lineTo(p.x + hw, topY);
    ctx.lineTo(p.x + hw, topY + h);
    ctx.lineTo(p.x, topY + hd + h);
    ctx.closePath();
    ctx.fillStyle = active ? 'rgba(5,36,46,0.98)' : 'rgba(5,11,16,0.98)';
    ctx.fill();
    ctx.stroke();

    /* Top face */
    drawDiamond(ctx, p.x, topY, CUBE_W, CUBE_D);
    ctx.fillStyle = active ? 'rgba(6,182,212,0.34)' : 'rgba(17,31,42,0.98)';
    ctx.fill();
    ctx.stroke();

    /* Rack face detail: LED slots */
    ctx.strokeStyle = active ? 'rgba(248,250,252,0.8)' : 'rgba(148,163,184,0.38)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 3; k += 1) {
      const ly = topY + hd + 6 + k * 6;
      ctx.beginPath();
      ctx.moveTo(p.x + 4, ly);
      ctx.lineTo(p.x + hw - 6, ly - (hw - 10) / 2);
      ctx.stroke();
    }
    /* Status LED */
    ctx.fillStyle = active ? '#F8FAFC' : '#22D3EE';
    ctx.beginPath();
    ctx.arc(p.x - hw + 7, topY + h + 9, 2, 0, Math.PI * 2);
    ctx.fill();

    /* Node label */
    ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labelY = topY + h + 27;
    const tw = ctx.measureText(n.code).width;
    ctx.fillStyle = active ? 'rgba(6,182,212,0.22)' : 'rgba(8,12,16,0.78)';
    ctx.strokeStyle = active ? 'rgba(34,211,238,0.7)' : 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(p.x - tw / 2 - 8, labelY - 9.5, tw + 16, 19, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = active ? '#F8FAFC' : '#94A3B8';
    ctx.fillText(n.code, p.x, labelY + 0.5);
  }
}

export default function TopologyCanvas({ reduced }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [activeId, setActiveId] = useState('control-lhr');
  const [telemetry, setTelemetry] = useState(() =>
    Object.fromEntries(
      TOPOLOGY_NODES.map((n) => [n.id, { latency: n.baseLatency, thr: n.baseThr, load: n.baseLoad }])
    )
  );
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const active = useMemo(() => TOPOLOGY_NODES.find((n) => n.id === activeId) || TOPOLOGY_NODES[1], [activeId]);
  const activeTelemetry = telemetry[active.id];
  const latencyLabel = active.baseLatency < 20 ? activeTelemetry.latency.toFixed(1) : String(Math.round(activeTelemetry.latency));

  /* Canvas scene + packet loop, paused when off screen and drawn once for reduced motion */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let visible = true;
    let last = 0;
    let elapsed = 0;

    const paint = (time) => drawScene(ctx, TOPOLOGY_NODES, activeRef.current, time, reducedRef.current);
    const loop = (t) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      elapsed += dt;
      paint(elapsed);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (reducedRef.current || raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    paint(reducedRef.current ? 0.35 : 0);

    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries.some((e) => e.isIntersecting);
          if (visible) start();
          else stop();
        },
        { threshold: 0.02 }
      );
      io.observe(wrap);
    }
    if (!reducedRef.current) start();

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  /* Redraw immediately when selection or reduced motion changes */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene(ctx, TOPOLOGY_NODES, activeId, 0.35, true);
  }, [activeId, reduced]);

  /* Live telemetry jitter — frozen at base values under reduced motion */
  useEffect(() => {
    if (reduced) {
      setTelemetry(
        Object.fromEntries(
          TOPOLOGY_NODES.map((n) => [n.id, { latency: n.baseLatency, thr: n.baseThr, load: n.baseLoad }])
        )
      );
      return undefined;
    }
    const tick = () => {
      setTelemetry((prev) => {
        const next = {};
        TOPOLOGY_NODES.forEach((n, i) => {
          const p = prev[n.id] || { latency: n.baseLatency, thr: n.baseThr, load: n.baseLoad };
          const phase = (Date.now() / 900 + i * 1.37) % 1;
          const lat = n.baseLatency * (1 + Math.sin(phase * Math.PI * 2) * 0.055 + (Math.random() - 0.5) * 0.025);
          const thr = n.baseThr * (1 + Math.sin(phase * Math.PI * 2 + 0.8) * 0.035 + (Math.random() - 0.5) * 0.015);
          const load = Math.max(18, Math.min(88, p.load + (n.baseLoad - p.load) * 0.35 + (Math.random() - 0.5) * 3.4));
          next[n.id] = {
            latency: n.baseLatency < 20 ? lat : Math.max(1, Math.round(lat)),
            thr: Math.max(0.05, thr),
            load: Math.round(load),
          };
        });
        return next;
      });
    };
    const id = window.setInterval(tick, 1100);
    return () => window.clearInterval(id);
  }, [reduced]);

  const selectedIndex = TOPOLOGY_NODES.findIndex((n) => n.id === activeId);

  return (
    <div className="topo" data-testid="topology" data-active={active.id}>
      <header className="topo__head">
        <div className="topo__head-l">
          <span className="topo__live" aria-hidden="true" />
          <span>LIVE TOPOLOGY · 14-REGION CONTROL PLANE</span>
        </div>
        <span className="topo__head-r">HOVER / CLICK A NODE · {String(selectedIndex + 1).padStart(2, '0')}/07</span>
      </header>

      <div className="topo__canvas-wrap" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          className="topo__canvas"
          role="img"
          aria-label="Interactive 3D isometric server-node topology with animated data packets. Use the node buttons to inspect live latency and throughput."
          data-testid="topo-canvas"
        />
        <div className="topo__hotspots">
          {TOPOLOGY_NODES.map((n, i) => {
            const p = projectNode(n);
            return (
              <button
                key={n.id}
                type="button"
                className={`topo__hot${activeId === n.id ? ' is-active' : ''}`}
                style={{ left: `${(p.x / W) * 100}%`, top: `${((p.y - TOP_H + CUBE_H / 2 + n.z * 4) / H) * 100}%` }}
                onMouseEnter={() => setActiveId(n.id)}
                onFocus={() => setActiveId(n.id)}
                onClick={() => setActiveId(n.id)}
                aria-label={`${n.name}, ${n.region}: p99 ${activeTelemetry && n.id === activeId ? activeTelemetry.latency : n.baseLatency} milliseconds, throughput ${n.baseThr} ${n.unit}`}
                aria-pressed={activeId === n.id}
                data-testid={`topo-node-${n.id}`}
              >
                <span className="sr-only">
                  {n.code} — {n.name}, {n.region}
                </span>
              </button>
            );
          })}
        </div>
        <div className="topo__corner topo__corner--tl" aria-hidden="true">
          ISO 27.5° / Z↑
        </div>
        <div className="topo__corner topo__corner--br" aria-hidden="true">
          {reduced ? 'STATIC SNAPSHOT' : 'PACKETS IN FLIGHT'}
        </div>
      </div>

      <div className="topo__readout" data-testid="topo-readout" aria-live="polite">
        <div className="topo__node">
          <p className="topo__node-k">
            <span>{active.code}</span>
            <span>{active.region}</span>
          </p>
          <p className="topo__node-name" data-testid="topo-node-name">
            {active.name}
          </p>
          <p className="topo__node-role">{active.role}</p>
        </div>
        <dl className="topo__stats">
          <div>
            <dt>P99 LATENCY</dt>
            <dd data-testid="topo-latency">
              <strong>{latencyLabel}</strong>
              <span>ms</span>
            </dd>
          </div>
          <div>
            <dt>THROUGHPUT</dt>
            <dd data-testid="topo-throughput">
              <strong>
                {activeTelemetry.thr.toFixed(active.digits)}
              </strong>
              <span>{active.unit}</span>
            </dd>
          </div>
          <div>
            <dt>LOAD</dt>
            <dd data-testid="topo-load">
              <strong>{activeTelemetry.load}</strong>
              <span>%</span>
            </dd>
          </div>
        </dl>
        <div className="topo__meter" aria-hidden="true">
          <span style={{ width: `${activeTelemetry.load}%` }} />
        </div>
      </div>
    </div>
  );
}
