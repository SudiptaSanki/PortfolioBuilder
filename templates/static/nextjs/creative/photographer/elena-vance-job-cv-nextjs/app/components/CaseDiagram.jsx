/* Hand-authored SVG architecture schematics for the four case-study dialogs.
   All geometry and labels are original; 560 × 300 viewBox, scales with the dialog width. */

const TXT = {
  title: { fill: '#F8FAFC', fontSize: 10.5, fontWeight: 600 },
  sub: { fill: '#94A3B8', fontSize: 8.6 },
  k: { fill: '#22D3EE', fontSize: 7.6, letterSpacing: '0.12em' },
};

function Box({ x, y, w, h, k, title, sub, tone = 'default' }) {
  const fill =
    tone === 'accent' ? 'rgba(6,182,212,0.15)' : tone === 'dark' ? 'rgba(8,12,16,0.75)' : 'rgba(14,23,31,0.96)';
  const stroke = tone === 'accent' ? '#22D3EE' : 'rgba(148,163,184,0.36)';
  const tx = x + 9;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="1" />
      {k ? (
        <text x={tx} y={y + 14} {...TXT.k}>
          {k}
        </text>
      ) : null}
      <text x={tx} y={y + (k ? 28 : 19)} {...TXT.title}>
        {title}
      </text>
      {sub ? (
        <text x={tx} y={y + (k ? 41 : 33)} {...TXT.sub}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Wire({ d, kind, dashed = false, both = false }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="#06B6D4"
      strokeOpacity="0.7"
      strokeWidth="1.25"
      strokeDasharray={dashed ? '4 4' : undefined}
      markerEnd={`url(#arw-${kind})`}
      markerStart={both ? `url(#arw-${kind})` : undefined}
    />
  );
}

function Defs({ kind }) {
  return (
    <defs>
      <marker id={`arw-${kind}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <pattern id={`grid-${kind}`} width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M28 0H0V28" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
      </pattern>
    </defs>
  );
}

function Frame({ kind, children, caption }) {
  return (
    <svg className="diagram" viewBox="0 0 560 300" role="img" aria-label={caption} preserveAspectRatio="xMidYMid meet">
      <Defs kind={kind} />
      <rect x="0" y="0" width="560" height="300" rx="10" fill="rgba(8,12,16,0.6)" />
      <rect x="0" y="0" width="560" height="300" rx="10" fill={`url(#grid-${kind})`} />
      {children}
    </svg>
  );
}

function ControlDiagram() {
  const kind = 'control';
  return (
    <Frame kind={kind} caption="Control-plane architecture: 14 regions route through a shard router, lease keepers, fencing tokens and a regional read cache.">
      <Box x={14} y={34} w={104} h={48} k="REGION 01" title="LHR · 9 shards" sub="router + local cache" />
      <Box x={14} y={102} w={104} h={48} k="REGION 02" title="FRA · 9 shards" sub="router + local cache" />
      <Box x={14} y={170} w={104} h={48} k="REGIONS 03—14" title="12 more regions" sub="same lease protocol" />
      <Box x={160} y={96} w={126} h={58} tone="accent" k="CONTROL PLANE" title="SHARD ROUTER" sub="4,096 shards · 30 s cache" />
      <Box x={160} y={196} w={156} h={56} k="LEASE KEEPERS" title="3-node quorum" sub="per shard group · ±12 ms" />
      <Box x={330} y={96} w={112} h={58} k="SHARD EPOCH" title="FENCING TOKEN" sub="monotonic on write" />
      <Box x={464} y={96} w={82} h={58} tone="accent" k="STORAGE" title="LEDGER" sub="rejects stale" />
      <Box x={330} y={196} w={150} h={56} k="READ PATH" title="REGIONAL CACHE" sub="60 s TTL · 180 ms invalidation" />
      <Wire kind={kind} d="M118 58 H140 V125 H160" />
      <Wire kind={kind} d="M118 126 H160" />
      <Wire kind={kind} d="M118 194 H140 V125 H160" />
      <Wire kind={kind} d="M238 196 V154" both />
      <Wire kind={kind} d="M286 125 H330" />
      <Wire kind={kind} d="M442 125 H464" />
      <Wire kind={kind} d="M505 154 V174 H405 V196" />
      <text x="14" y="286" {...TXT.k}>
        p99 HEARTBEAT 840 → 118 MS · FAILOVER 41 S → 4.2 S
      </text>
    </Frame>
  );
}

function FleetDiagram() {
  const kind = 'fleet';
  const before = [11, 15, 9, 13];
  const after = [23, 27, 21, 25];
  return (
    <Frame kind={kind} caption="Fleet scheduling: telemetry feeds a Rust planner, a 24-hour digital-twin replay gate and a failure-domain rollout controller.">
      <Box x={14} y={34} w={112} h={66} k="STEP 01" title="TELEMETRY" sub="15 s host snapshot" />
      <Box x={150} y={34} w={116} h={66} tone="accent" k="STEP 02" title="PLANNER · RUST" sub="best-fit + swaps" />
      <Box x={290} y={34} w={126} h={66} k="STEP 03" title="DIGITAL TWIN" sub="24 h replay gate" />
      <Box x={440} y={34} w={106} h={66} k="STEP 04" title="ROLLOUT" sub="1 failure domain" />
      <Wire kind={kind} d="M126 67 H150" />
      <Wire kind={kind} d="M266 67 H290" />
      <Wire kind={kind} d="M416 67 H440" />
      <Box x={14} y={128} w={140} h={28} k="" title="CPU steal · 15 s" />
      <Box x={14} y={162} w={140} h={28} k="" title="Memory bandwidth" />
      <Box x={14} y={196} w={140} h={28} k="" title="NIC queue depth" />
      <Wire kind={kind} d="M154 142 H196 V100" />
      <Wire kind={kind} d="M154 176 H196" dashed />
      <Wire kind={kind} d="M154 210 H196 V100" dashed />
      <g>
        <rect x={290} y={128} width={256} height={116} rx="7" fill="rgba(14,23,31,0.96)" stroke="rgba(148,163,184,0.36)" />
        <text x="299" y="144" {...TXT.k}>
          FLEET · BEFORE → AFTER
        </text>
        <text x="299" y="159" {...TXT.title}>
          41% → 78% median utilization
        </text>
        <text x="299" y="172" {...TXT.sub}>
          −38% hosts · tenant p99 2.4× → 1.08×
        </text>
        <text x="299" y="195" {...TXT.k}>
          BEFORE
        </text>
        <text x="430" y="195" {...TXT.k}>
          AFTER
        </text>
        {before.map((h, i) => (
          <rect key={`b${i}`} x={299 + i * 30} y={230 - h} width={20} height={h} rx="2" fill="rgba(148,163,184,0.42)" />
        ))}
        {after.map((h, i) => (
          <rect key={`a${i}`} x={430 + i * 28} y={230 - h} width={18} height={h} rx="2" fill="#22D3EE" />
        ))}
        <line x1="299" y1="230" x2="534" y2="230" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
      </g>
      <text x="14" y="286" {...TXT.k}>
        RE-PLAN 100K HOSTS IN 1.6 S · EVERY MOVE REPLAYED BEFORE ROLLOUT
      </text>
    </Frame>
  );
}

function MigrationDiagram() {
  const kind = 'migration';
  return (
    <Frame kind={kind} caption="Zero-downtime migration: a shadow router dual-writes to old and new layouts while a WAL reader and reconciler verify every row.">
      <Box x={14} y={118} w={92} h={58} k="TRAFFIC" title="APP WRITES" sub="1.2 TB / month" />
      <Box x={134} y={104} w={124} h={86} tone="accent" k="SHADOW ROUTER" title="DUAL-WRITE" sub="promote by shard epoch" />
      <Box x={296} y={26} w={118} h={62} k="OLD LAYOUT" title="40 SHARDS" sub="PostgreSQL 16" />
      <Box x={296} y={112} w={118} h={62} k="NEW LAYOUT" title="96 SHARDS" sub="all-column hash" />
      <Box x={444} y={26} w={102} h={62} k="CANARY" title="10% SHARDS" sub="24 h SLO watch" />
      <Box x={444} y={112} w={102} h={62} k="PROMOTE" title="EPOCH +1" sub="flip to revert" />
      <Box x={14} y={226} w={104} h={52} k="CHANGELOG" title="WAL READER" sub="commit order" />
      <Box x={140} y={226} w={186} h={52} k="RECONCILER · 60 S" title="ALL-COLUMN ROW HASH" sub="mismatch halts promotion" />
      <Wire kind={kind} d="M106 147 H134" />
      <Wire kind={kind} d="M258 128 H276 V57 H296" />
      <Wire kind={kind} d="M258 160 H276 V143 H296" />
      <Wire kind={kind} d="M414 57 H444" />
      <Wire kind={kind} d="M414 143 H444" />
      <Wire kind={kind} d="M495 88 V112" dashed />
      <Wire kind={kind} d="M66 226 V204 H196 V190" dashed />
      <Wire kind={kind} d="M118 252 H140" />
      <Wire kind={kind} d="M233 226 V206 H355 V174" dashed />
      <text x="14" y="294" {...TXT.k}>
        0 VISIBLE ERRORS · 40 → 96 SHARDS · 5 DAYS → 6 HOURS
      </text>
    </Frame>
  );
}

function TracingDiagram() {
  const kind = 'tracing';
  return (
    <Frame kind={kind} caption="Tail-based tracing: spans land in a 12-second regional ring buffer, a policy engine keeps errors and budget burn, then hot and warm storage tiers.">
      <Box x={14} y={34} w={92} h={60} k="SPANS" title="OTEL SDK" sub="12 s decision" />
      <Box x={130} y={34} w={150} h={60} tone="accent" k="RING BUFFER" title="REGIONAL · 12 S" sub="hash(trace_id) → pair" />
      <Box x={304} y={34} w={140} h={60} k="POLICY ENGINE" title="KEEP / DROP" sub="errors + SLO burn" />
      <Wire kind={kind} d="M106 64 H130" />
      <Wire kind={kind} d="M280 64 H304" />
      <Box x={304} y={130} w={140} h={54} tone="accent" k="ALWAYS KEEP" title="100% ERROR TRACES" sub="+ >2% budget burn" />
      <Box x={160} y={130} w={116} h={54} k="DROP" title="98% BASELINE" sub="never hits disk" />
      <Box x={456} y={130} w={90} h={54} k="SAMPLE" title="2% BASELINE" sub="deterministic" />
      <Wire kind={kind} d="M374 94 V130" />
      <Wire kind={kind} d="M330 94 V112 H218 V130" />
      <Wire kind={kind} d="M424 94 V112 H501 V130" />
      <Box x={304} y={226} w={242} h={50} tone="accent" k="STORAGE TIERS" title="CLICKHOUSE 7 D → PARQUET 30 D" sub="one query pane across both" />
      <Wire kind={kind} d="M374 184 V226" />
      <Wire kind={kind} d="M501 184 V226" />
      <text x="14" y="252" {...TXT.k}>
        INGEST −61% ($620K / YR)
      </text>
      <text x="14" y="266" {...TXT.sub}>
        MTTD 18 min → 2.4 min
      </text>
      <text x="14" y="280" {...TXT.sub}>
        collector memory −44%
      </text>
    </Frame>
  );
}

export default function CaseDiagram({ kind }) {
  if (kind === 'fleet') return <FleetDiagram />;
  if (kind === 'migration') return <MigrationDiagram />;
  if (kind === 'tracing') return <TracingDiagram />;
  return <ControlDiagram />;
}
