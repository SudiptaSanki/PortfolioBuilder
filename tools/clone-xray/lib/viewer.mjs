// Clone X-Ray — self-contained offline viewer.html generator.
// Server-side renders every section to static HTML (zero client rendering → near-zero CLS) and embeds
// screenshots as resized JPEG data URIs. Small inline JS handles copy buttons + hover-preview toggle.

import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escCss = (s) => {
  const raw = String(s == null ? '' : s).replace(/[;{}\\<>]/g, '').trim();
  if (/url\s*\(|expression\s*\(|javascript:/i.test(raw)) return '';
  return esc(raw);
};
const safeHttpUrl = (u) => {
  const raw = String(u == null ? '' : u).trim();
  return /^https?:\/\//i.test(raw) ? raw : '#';
};
const trunc = (s, n) => { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const pct = (v) => Math.round(v * 1000) / 10;

function sparkline(values, { w = 240, h = 44, min = null, max = null, color = '#62d3ff' } = {}) {
  const vals = values.map((v) => (Number.isFinite(v) ? v : 0));
  const lo = min != null ? min : Math.min(...vals);
  const hi = max != null ? max : Math.max(...vals);
  const span = hi - lo || 1;
  const pad = 4;
  const pts = vals.map((v, i) => {
    const x = vals.length === 1 ? w / 2 : pad + (i * (w - pad * 2)) / (vals.length - 1);
    const y = h - pad - ((v - lo) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-hidden="true"><polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function fmtDeltaVal(v) {
  const s = String(v == null ? '' : v);
  return esc(trunc(s, 64));
}

export async function buildViewerHtml({ spec, tokensCss, reportMd, outDir, shotsDir, sharp, version }) {
  const { meta, tokens, hoverEffects, animations, blueprint } = spec;
  const images = {};
  let embeddedBytes = 0;

  const encode = async (file, { width, quality }) => {
    const buf = fs.readFileSync(path.join(outDir, file));
    if (sharp) {
      try {
        let p = sharp(buf);
        if (width) p = p.resize({ width, withoutEnlargement: true });
        const jb = await p.jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:2:0' }).toBuffer();
        const md = await sharp(jb).metadata();
        embeddedBytes += jb.length;
        return { src: 'data:image/jpeg;base64,' + jb.toString('base64'), w: md.width, h: md.height };
      } catch (e) { /* fall through to png */ }
    }
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    embeddedBytes += buf.length;
    return { src: 'data:image/png;base64,' + buf.toString('base64'), w, h };
  };

  const encSpec = { hero: { width: 1040, quality: 76 }, scroll: { width: 760, quality: 68 }, full: { width: 620, quality: 64 }, mobile: { width: 390, quality: 76 }, landscape: { width: 620, quality: 72 }, hover: { width: null, quality: 84 } };
  const shotByFile = new Map(meta.screenshots.map((s) => [s.file, s]));
  for (const s of meta.screenshots) {
    if (!fs.existsSync(path.join(outDir, s.file))) continue;
    if (s.kind === 'hero') images['hero'] = await encode(s.file, encSpec.hero);
    else if (s.kind === 'scroll') images['scroll-' + (s.caption.match(/Scroll step (\d+)/) || [])[1]] = await encode(s.file, encSpec.scroll);
    else if (s.kind === 'full') images['full'] = await encode(s.file, encSpec.full);
    else if (s.kind === 'mobile') images['mobile'] = await encode(s.file, encSpec.mobile);
    else if (s.kind === 'landscape') images['landscape'] = await encode(s.file, encSpec.landscape);
    else if (s.kind === 'hover') {
      const key = path.basename(s.file).replace(/\.png$/, '');
      images[key] = await encode(s.file, encSpec.hover);
    }
  }
  // Hover crops live under hoverEffects, not meta.screenshots — encode them explicitly.
  for (const e of hoverEffects.effects) {
    const pairs = [[e.screenshots && e.screenshots.rest, `hover-${e.effectNo}-rest`], [e.screenshots && e.screenshots.hover, path.basename((e.screenshots && e.screenshots.hover) || '').replace(/\.png$/, '')]];
    for (const [file, key] of pairs) {
      if (!file || !key || images[key] || !fs.existsSync(path.join(outDir, file))) continue;
      try { images[key] = await encode(file, encSpec.hover); } catch {}
    }
  }

  const img = (key, alt, cls = '', style = '') => {
    const im = images[key];
    if (!im) return '';
    return `<img class="${cls}" src="${im.src}" alt="${esc(alt)}" width="${im.w}" height="${im.h}" decoding="async"${style ? ` style="${style}"` : ''}>`;
  };

  const H = [];
  const P = (s = '') => H.push(s);
  const flags = blueprint.audit.flags;
  const failed = flags.filter((f) => !f.pass);
  const dateStr = new Date(meta.extractedAt).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

  P(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>Clone X-Ray — ${esc(meta.title || meta.name)}</title>
<meta name="description" content="Clone X-Ray extraction report for ${esc(meta.title || meta.name)}: design tokens, typography, hover recipes, keyframes, scroll choreography and anti-slop audit.">
<style>
:root{
  --bg:#070b10;--bg2:#0a1017;--card:#0d151e;--card2:#101a25;--line:rgba(154,186,214,.15);--line2:rgba(154,186,214,.28);
  --ink:#e9eff5;--muted:#93a4b7;--faint:#61748a;--lime:#c8f169;--cyan:#62d3ff;--pink:#ff7ab8;--amber:#ffcf5c;--violet:#b191ff;
  --mono:ui-monospace,"SF Mono","Cascadia Code",Menlo,Consolas,"Liberation Mono",monospace;
  --sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --r:14px;--r-sm:9px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition-duration:.01ms !important;animation-duration:.01ms !important}}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--sans);font-size:15px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:clip;
  background-image:radial-gradient(1100px 520px at 82% -8%,rgba(98,211,255,.10),transparent 60%),radial-gradient(900px 480px at -5% 12%,rgba(200,241,105,.07),transparent 55%),linear-gradient(rgba(154,186,214,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(154,186,214,.035) 1px,transparent 1px);
  background-size:auto,auto,44px 44px,44px 44px;background-attachment:fixed}
a{color:var(--cyan);text-decoration:none}
a:hover{text-decoration:underline}
img{max-width:100%;height:auto;display:block}
button{font:inherit;color:inherit}
code,kbd{font-family:var(--mono);font-size:.86em}
h1,h2,h3{line-height:1.12;margin:0;font-weight:650;letter-spacing:-.02em;text-wrap:balance}
h1{font-size:clamp(34px,5.4vw,62px);letter-spacing:-.035em}
h2{font-size:clamp(24px,3.2vw,36px)}
h3{font-size:17px;letter-spacing:-.01em}
p{margin:0;text-wrap:pretty}

.topbar{position:sticky;top:0;z-index:40;background:rgba(7,11,16,.82);backdrop-filter:blur(14px) saturate(140%);-webkit-backdrop-filter:blur(14px) saturate(140%);border-bottom:1px solid var(--line)}
.topbar-in{max-width:1200px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;gap:14px}
.brand{display:flex;align-items:center;gap:9px;font-weight:700;letter-spacing:-.02em;font-size:15px;color:var(--ink);white-space:nowrap;text-decoration:none}
.brand:hover{text-decoration:none}
.brand svg{width:22px;height:22px;flex:none}
.brand b{color:var(--lime);font-weight:700}
.nav{display:flex;gap:4px;margin-left:auto;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;max-width:100%}
.nav::-webkit-scrollbar{display:none}
.nav a{white-space:nowrap;padding:6px 10px;border-radius:999px;color:var(--muted);font-size:13.5px;font-weight:520;text-decoration:none}
.nav a:hover{color:var(--ink);background:rgba(154,186,214,.1);text-decoration:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 20px}
section{scroll-margin-top:74px;padding-top:64px}
.sec-head{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:8px}
.sec-no{font-family:var(--mono);font-size:12.5px;color:var(--lime);letter-spacing:.06em}
.sec-lede{color:var(--muted);max-width:78ch;margin-bottom:22px}
.kicker{font-family:var(--mono);font-size:12.5px;color:var(--muted);letter-spacing:.02em;margin-bottom:14px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:rgba(13,21,30,.7);font-size:12.5px;color:var(--muted);font-family:var(--mono);max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.35}
.chip b{color:var(--ink);font-weight:600}
.chip.good{border-color:rgba(200,241,105,.35);color:var(--lime)}
.chip.bad{border-color:rgba(255,122,184,.4);color:var(--pink)}
.chip.cy{border-color:rgba(98,211,255,.3);color:var(--cyan)}
.tag{display:inline-block;padding:3px 8px;border-radius:6px;background:rgba(98,211,255,.12);color:var(--cyan);font-family:var(--mono);font-size:11.5px;white-space:nowrap}
.tag.pink{background:rgba(255,122,184,.12);color:var(--pink)}
.tag.lime{background:rgba(200,241,105,.12);color:var(--lime)}
.tag.amber{background:rgba(255,207,92,.12);color:var(--amber)}
.tag.violet{background:rgba(177,145,255,.14);color:var(--violet)}

/* hero */
.hero{padding-top:56px}
.hero .lede{color:var(--muted);font-size:17px;max-width:74ch;margin:14px 0 18px}
.hero .url{font-family:var(--mono);font-size:13px;color:var(--cyan);word-break:break-all}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:10px;margin:26px 0}
.stat{background:linear-gradient(180deg,rgba(16,26,37,.9),rgba(11,18,26,.9));border:1px solid var(--line);border-radius:var(--r);padding:14px 16px}
.stat .v{font-size:26px;font-weight:680;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.stat .v small{font-size:13px;color:var(--muted);font-weight:500}
.stat .k{font-size:12px;color:var(--muted);margin-top:2px}
.stat.alert .v{color:var(--pink)}
.stat.ok .v{color:var(--lime)}
.frame{border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:var(--card);box-shadow:0 24px 70px -30px rgba(0,0,0,.85)}
.frame-bar{display:flex;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid var(--line);background:rgba(11,18,26,.8);font-family:var(--mono);font-size:11.5px;color:var(--faint)}
.frame-bar i{width:9px;height:9px;border-radius:50%;background:var(--line2);display:inline-block}
.frame-bar span{margin-left:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.figure{margin:0}
.figcap{padding:9px 12px;font-family:var(--mono);font-size:11.5px;color:var(--faint);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.figcap b{color:var(--muted);font-weight:520}

/* sightings */
.shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.shots3{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:16px;margin-top:16px;align-items:start}
.shots-col{display:grid;gap:16px}
.fullframe{max-height:780px;overflow:auto;overscroll-behavior:contain;border-bottom:1px solid var(--line);background:#05080c}
@media (max-width:820px){.shots,.shots3{grid-template-columns:minmax(0,1fr)}}

/* palette */
.swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:14px}
.swatch{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;display:flex;flex-direction:column}
.swatch .chipc{height:74px;position:relative;border-bottom:1px solid var(--line)}
.swatch .chipc .role{position:absolute;left:10px;top:10px;font-family:var(--mono);font-size:11px;padding:2px 7px;border-radius:6px;background:rgba(0,0,0,.5);color:#fff;backdrop-filter:blur(4px)}
.swatch .sb{padding:12px 13px 13px;display:flex;flex-direction:column;gap:3px}
.swatch .tok{font-family:var(--mono);font-size:11.5px;color:var(--lime)}
.swatch .hex{font-family:var(--mono);font-size:17px;font-weight:600;letter-spacing:.01em}
.swatch .ok{font-family:var(--mono);font-size:11.5px;color:var(--muted)}
.swatch .use{font-size:12px;color:var(--faint);margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.swatch .cp{display:flex;gap:6px;margin-top:9px}
.mini-btn{border:1px solid var(--line);background:rgba(154,186,214,.06);border-radius:7px;padding:4px 9px;font-family:var(--mono);font-size:11.5px;color:var(--muted);cursor:pointer;transition:border-color .15s,color .15s,background-color .15s}
.mini-btn:hover{border-color:var(--line2);color:var(--ink);background:rgba(154,186,214,.12)}
.mini-btn:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
.neutrals{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.nsw{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:10px;padding:5px 10px 5px 5px;background:var(--card);cursor:pointer;font-family:var(--mono);font-size:12px;color:var(--muted)}
.nsw i{width:22px;height:22px;border-radius:6px;display:block;border:1px solid rgba(255,255,255,.12)}
.nsw:hover{color:var(--ink);border-color:var(--line2)}
.nsw:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
.contrast{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-top:16px}
.crow{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:9px 12px;background:var(--card);font-family:var(--mono);font-size:12px}
.crow i{width:18px;height:18px;border-radius:5px;flex:none;border:1px solid rgba(255,255,255,.12)}
.crow b{margin-left:auto;color:var(--ink)}
.crow .aa{color:var(--lime)}.crow .no{color:var(--pink)}

/* type */
.scrollx{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r);background:var(--card);overscroll-behavior:contain}
table{border-collapse:collapse;width:100%;font-size:13px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-family:var(--mono);font-size:11.5px;color:var(--muted);font-weight:520;white-space:nowrap;background:rgba(11,18,26,.6);position:sticky;top:0}
tr:last-child td{border-bottom:none}
td.mono,th.mono{font-family:var(--mono);font-size:12px}
.specimen{white-space:nowrap;min-width:130px;line-height:1.1}
.tbl-type table{min-width:860px}
.tbl-motion table{min-width:720px}
.tbl-deltas{table-layout:fixed;width:100%}
.tbl-deltas td{font-family:var(--mono);font-size:11.5px;padding:6px 8px;word-break:break-word}
.tbl-deltas th{padding:6px 8px}

/* code */
.code{border:1px solid var(--line);border-radius:var(--r);background:#080d13;overflow:hidden;min-width:0}
.code-head{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--line);background:rgba(13,21,30,.85);font-family:var(--mono);font-size:11.5px;color:var(--muted)}
.code-head .name{color:var(--lime);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.code-head .src{color:var(--faint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.copy{margin-left:auto;flex:none;border:1px solid var(--line);background:rgba(154,186,214,.07);border-radius:7px;padding:4px 10px;font-family:var(--mono);font-size:11.5px;color:var(--ink);cursor:pointer;transition:border-color .15s,background-color .15s}
.copy:hover{border-color:var(--line2);background:rgba(154,186,214,.14)}
.copy:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
pre{margin:0;padding:13px 14px;overflow-x:auto;font-family:var(--mono);font-size:12px;line-height:1.58;color:#cfe0ef;tab-size:2;max-width:100%}
.kf-grid{display:grid;gap:14px}
.subhead{font-family:var(--mono);font-size:12px;color:var(--lime);letter-spacing:.05em;margin:26px 0 10px;display:flex;align-items:center;gap:10px}
.subhead:after{content:"";height:1px;flex:1;background:var(--line)}

/* motion cards */
.choreo{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.chcard{border:1px solid var(--line);border-radius:var(--r);background:var(--card);padding:13px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}
.chcard .sel{font-family:var(--mono);font-size:12px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chcard .txt{font-size:12.5px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chcard .sparks{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.spark{display:block;max-width:100%;height:auto}
.legend{display:flex;flex-direction:column;gap:3px;font-family:var(--mono);font-size:10.5px;color:var(--faint);white-space:nowrap}
.legend i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}
.chmeta{font-family:var(--mono);font-size:11px;color:var(--faint);display:flex;flex-wrap:wrap;gap:4px 10px}
.signals{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:14px}
.sig{border:1px solid var(--line);border-radius:var(--r);background:var(--card);padding:12px 14px;min-width:0}
.sig h4{margin:0 0 6px;font-size:12px;font-family:var(--mono);color:var(--lime);font-weight:520;letter-spacing:.03em}
.sig p{font-size:12.5px;color:var(--muted);overflow-wrap:anywhere}

/* hover */
.fx-list{display:grid;gap:20px}
.fx{border:1px solid var(--line);border-radius:var(--r);background:linear-gradient(180deg,rgba(16,26,37,.75),rgba(11,18,26,.85));padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.fx-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.fx-no{font-family:var(--mono);font-size:12px;color:var(--lime);border:1px solid rgba(200,241,105,.35);padding:2px 8px;border-radius:7px}
.fx-head h3{font-size:16.5px}
.fx-head .sel{font-family:var(--mono);font-size:11.5px;color:var(--muted);background:rgba(154,186,214,.08);padding:2px 7px;border-radius:6px;overflow-wrap:anywhere}
.fx-head .state{margin-left:auto}
.fx-tags{display:flex;flex-wrap:wrap;gap:6px}
.fx-note{font-size:12px;color:var(--amber);border-left:2px solid rgba(255,207,92,.5);padding-left:10px}
.fx-body{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:16px;align-items:start}
@media (max-width:880px){.fx-body{grid-template-columns:minmax(0,1fr)}}
.compare{position:relative;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#05080c;cursor:pointer;width:100%;max-width:560px;outline:none;display:block;padding:0;text-align:left}
.compare img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.compare .a{position:relative}
.compare .b{opacity:0;transition:opacity var(--dur,260ms) var(--ease,ease)}
@media (hover:hover){.compare:hover .b{opacity:1}}
.compare.is-on .b{opacity:1}
.compare:focus-visible{outline:2px solid var(--lime);outline-offset:3px}
.compare .hint{position:absolute;left:8px;bottom:8px;font-family:var(--mono);font-size:10.5px;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,.62);color:#dfe9f3;backdrop-filter:blur(4px);pointer-events:none;z-index:2}
.compare .badge{position:absolute;right:8px;top:8px;font-family:var(--mono);font-size:10px;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,.62);color:#dfe9f3;z-index:2;pointer-events:none}
.fx .code pre{max-height:340px}
.unchanged{border:1px solid var(--line);border-radius:var(--r);background:var(--card);padding:13px 15px;margin-top:16px}
.unchanged p{font-size:12.5px;color:var(--muted);margin-bottom:8px}

/* blueprint */
.secrows{border:1px solid var(--line);border-radius:var(--r);background:var(--card);overflow:hidden}
.secrow{display:grid;grid-template-columns:100px minmax(0,1fr) auto;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line);align-items:center}
.secrow:last-child{border-bottom:none}
.secrow .k{font-family:var(--mono);font-size:11px;color:var(--cyan)}
.secrow .l{font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.secrow .m{font-family:var(--mono);font-size:11px;color:var(--faint);white-space:nowrap;text-align:right}
@media (max-width:640px){.secrow{grid-template-columns:78px minmax(0,1fr)}.secrow .m{display:none}}
.audit-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:22px 0 12px}
.bigscore{font-size:34px;font-weight:680;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.audit-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.flag{border:1px solid var(--line);border-radius:var(--r);background:var(--card);padding:13px 14px;display:flex;flex-direction:column;gap:7px;min-width:0}
.flag.pass{border-color:rgba(200,241,105,.22)}
.flag.fail{border-color:rgba(255,122,184,.42);background:linear-gradient(180deg,rgba(255,122,184,.07),rgba(13,21,30,.9))}
.flag-head{display:flex;align-items:center;gap:8px}
.flag-ic{width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex:none}
.flag.pass .flag-ic{background:rgba(200,241,105,.16);color:var(--lime)}
.flag.fail .flag-ic{background:rgba(255,122,184,.18);color:var(--pink)}
.flag-head b{font-size:13.5px;font-weight:600}
.flag-head .cnt{margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--muted);white-space:nowrap}
.flag p{font-size:12px;color:var(--muted)}
.flag ul{margin:0;padding-left:16px;font-family:var(--mono);font-size:11px;color:var(--faint);display:grid;gap:3px}
.flag li{overflow-wrap:anywhere}
details.outline{border:1px solid var(--line);border-radius:var(--r);background:var(--card);padding:12px 14px;margin-top:14px}
details.outline summary{cursor:pointer;font-family:var(--mono);font-size:12px;color:var(--lime)}
.outline ol{margin:10px 0 0;padding-left:20px;font-size:12.5px;color:var(--muted);display:grid;gap:4px}
.outline li span{font-family:var(--mono);font-size:11px;color:var(--faint);margin-left:6px}

/* rebuild + footer */
.rebuild-grid{display:grid;gap:16px}
.rebuild-actions{display:flex;gap:8px;flex-wrap:wrap}
footer{margin-top:70px;border-top:1px solid var(--line);padding:26px 20px 44px;color:var(--faint);font-size:12.5px}
footer .in{max-width:1200px;margin:0 auto;display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between}
#toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,14px);background:#101b26;border:1px solid var(--line2);color:var(--ink);padding:9px 16px;border-radius:999px;font-family:var(--mono);font-size:12px;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s;z-index:60;max-width:calc(100vw - 32px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#toast.on{opacity:1;transform:translate(-50%,0)}
@media (max-width:640px){
  .wrap{padding:0 16px}
  section{padding-top:48px}
  .topbar-in{padding:8px 14px;gap:8px}
  .brand span.t{display:none}
  th,td{padding:8px 10px}
  .fx{padding:13px}
  .fx-head .state{margin-left:0}
}
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-in">
    <a class="brand" href="#overview" aria-label="Clone X-Ray report top">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3" fill="#c8f169" stroke="none"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/></svg>
      <span class="t">Clone</span>&nbsp;<b>X-Ray</b>
    </a>
    <nav class="nav" aria-label="Report sections">
      <a href="#overview">Overview</a><a href="#sightings">Screens</a><a href="#palette">Palette</a><a href="#type">Type</a><a href="#motion">Motion</a><a href="#hover">Hover</a><a href="#blueprint">Blueprint</a><a href="#rebuild">Rebuild</a>
    </nav>
  </div>
</header>
<main>
`);

  // ── OVERVIEW
  P(`<section id="overview" class="wrap hero">
  <p class="kicker">Extraction report · ${esc(dateStr)} · desktop ${meta.viewport.width}×${meta.viewport.height}${meta.mobile && meta.mobile.captured ? ' · mobile 390×844 · landscape 844×390' : ''} · offline single-file viewer</p>
  <h1>${esc(meta.title || meta.name)}</h1>
  <p class="lede">${esc(meta.description || `A UI, hover and motion X-ray of ${meta.url}. Every token, recipe and flag below was pulled from the live computed styles, CSSOM and real mouse-hover snapshots.`)}</p>
  <p class="url"><a href="${esc(safeHttpUrl(meta.url))}" target="_blank" rel="noopener noreferrer">${esc(meta.url)}</a></p>
  <div class="stats">
    <div class="stat"><div class="v">${tokens.uniqueColors}</div><div class="k">unique colours</div></div>
    <div class="stat"><div class="v">${hoverEffects.meta.changed}<small> / ${hoverEffects.meta.tested} tested</small></div><div class="k">hover &amp; focus effects captured</div></div>
    <div class="stat"><div class="v">${animations.keyframes.length}</div><div class="k">@keyframes parsed</div></div>
    <div class="stat"><div class="v">${animations.scrollChoreography.changedCount}<small> / ${animations.scrollChoreography.trackedCount}</small></div><div class="k">elements moving with scroll</div></div>
    <div class="stat ${flags.length && flags.some((f) => !f.pass) ? 'alert' : 'ok'}"><div class="v">${blueprint.audit.summary.passed}<small> / ${blueprint.audit.summary.total}</small></div><div class="k">anti-slop checks passed</div></div>
  </div>
  <div class="chips" style="margin-bottom:22px">
    ${animations.libraries.slice(0, 6).map((l) => `<span class="chip cy">${esc(l.name)}</span>`).join('')}
    <span class="chip">${meta.scrollHeight}px page · ${meta.domNodes} DOM nodes</span>
    ${meta.mobile && meta.mobile.captured ? `<span class="chip">mobile overflow-x ${meta.mobile['mobile-hero'] ? meta.mobile['mobile-hero'].overflowX : 0}px</span>` : ''}
  </div>
  <figure class="figure frame">
    <div class="frame-bar"><i></i><i></i><i></i><span>desktop-hero.png — 1440×900</span></div>
    ${img('hero', `Desktop hero screenshot of ${meta.title}`, 'heroimg', 'width:100%')}
    <figcaption class="figcap"><b>Desktop hero · 1440×900</b><span>${esc(trunc(meta.url, 60))}</span></figcaption>
  </figure>
</section>`);

  // ── SIGHTINGS
  P(`<section id="sightings" class="wrap">
  <div class="sec-head"><span class="sec-no">01</span><h2>Sightings</h2></div>
  <p class="sec-lede">The page walked top to bottom at 1440×900, then a full-page capture, then the mobile and landscape heroes. Tap any shot to open it full size.</p>
  <div class="shots">`);
  for (const st of meta.scrollSteps) {
    const key = 'scroll-' + st.index;
    if (!images[key]) continue;
    P(`    <figure class="figure frame">
      <div class="frame-bar"><i></i><i></i><i></i><span>desktop-scroll-${st.index}.png — y=${st.y}px (${st.pct}%)</span></div>
      <a href="#" data-full="${esc(key)}" class="zoomlink">${img(key, `Scroll step ${st.index} of ${meta.title}`, '', 'width:100%')}</a>
      <figcaption class="figcap"><b>Step ${st.index} · ${st.pct}% down</b><span>${esc(st.heading || '—')}</span></figcaption>
    </figure>`);
  }
  P(`  </div>
  <div class="shots3">
    <figure class="figure frame">
      <div class="frame-bar"><i></i><i></i><i></i><span>desktop-full.png${meta.scrollHeight > 5200 ? ' — capped at 5200px of ' + meta.scrollHeight + 'px' : ''}</span></div>
      <div class="fullframe">${img('full', `Full page screenshot of ${meta.title}`, '', 'width:100%')}</div>
      <figcaption class="figcap"><b>Full desktop page</b><span>scroll inside the frame to pan</span></figcaption>
    </figure>
    <div class="shots-col">
      <figure class="figure frame">
        <div class="frame-bar"><i></i><i></i><i></i><span>mobile-hero.png — 390×844 @2x</span></div>
        ${img('mobile', `Mobile hero screenshot of ${meta.title}`, '', 'width:100%;max-width:390px;margin:0 auto')}
        <figcaption class="figcap"><b>Mobile hero · 390×844</b><span>${meta.mobile && meta.mobile['mobile-hero'] ? (meta.mobile['mobile-hero'].overflowX > 0 ? 'overflow-x ' + meta.mobile['mobile-hero'].overflowX + 'px' : 'no horizontal overflow') : ''}</span></figcaption>
      </figure>
      <figure class="figure frame">
        <div class="frame-bar"><i></i><i></i><i></i><span>landscape-hero.png — 844×390 @2x</span></div>
        ${img('landscape', `Landscape hero screenshot of ${meta.title}`, '', 'width:100%')}
        <figcaption class="figcap"><b>Landscape hero · 844×390</b><span>${meta.mobile && meta.mobile['landscape-hero'] ? 'page height ' + meta.mobile['landscape-hero'].scrollHeight + 'px' : ''}</span></figcaption>
      </figure>
    </div>
  </div>
</section>`);

  // ── PALETTE
  P(`<section id="palette" class="wrap">
  <div class="sec-head"><span class="sec-no">02</span><h2>Palette</h2></div>
  <p class="sec-lede">${tokens.uniqueColors} unique colours observed across backgrounds, text, borders, shadows and gradients. Role tokens are ranked by painted area and use count; click <b>hex</b> or <b>oklch</b> on any swatch to copy it.</p>
  <div class="swatches">`);
  const roleEntries = tokens.palette.filter((c) => c.token);
  for (const c of roleEntries) {
    P(`    <div class="swatch">
      <div class="chipc" style="background-color:${escCss(c.css || c.hex)}"><span class="role">${esc(c.role)}</span></div>
      <div class="sb">
        <span class="tok">${esc(c.token)}</span>
        <span class="hex">${esc(c.hex)}</span>
        <span class="ok">${esc(c.oklch)}${c.alpha < 0.999 ? ' · α ' + c.alpha : ''}</span>
        <span class="ok">chroma ${c.chroma} · ${c.count} uses</span>
        <span class="use" title="${esc((c.samples || []).join(', '))}">${esc((c.samples || []).join(', ') || '—')}</span>
        <div class="cp"><button type="button" class="mini-btn" data-copy="${esc(c.hex)}" aria-label="Copy hex ${esc(c.hex)}">copy hex</button><button type="button" class="mini-btn" data-copy="${esc(c.oklch)}" aria-label="Copy oklch ${esc(c.oklch)}">copy oklch</button></div>
      </div>
    </div>`);
  }
  P(`  </div>`);
  const nonRole = tokens.palette.filter((c) => !c.token).slice(0, 18);
  if (nonRole.length) {
    P(`  <div class="subhead">Other observed colours</div><div class="neutrals">`);
    for (const c of nonRole) P(`    <button type="button" class="nsw" data-copy="${esc(c.css || c.hex)}" title="${esc(c.oklch)} · ${c.count} uses"><i style="background:${escCss(c.css || c.hex)}"></i>${esc(c.hex)} · ${c.count}×</button>`);
    P(`  </div>`);
  }
  if (tokens.contrast.length) {
    P(`  <div class="subhead">Contrast vs ${esc(tokens.roles.bg ? tokens.roles.bg.token : 'background')} (WCAG)</div><div class="contrast">`);
    for (const c of tokens.contrast) P(`    <div class="crow"><i style="background:${escCss(c.hex)}"></i>${esc(c.token)} <b>${c.ratio}:1</b><span class="${c.passAA ? 'aa' : (c.passAAAlarge ? '' : 'no')}">${c.passAA ? 'AA ✓' : (c.passAAAlarge ? 'AA-large' : 'fail')}</span></div>`);
    P(`  </div>`);
  }
  P(`</section>`);

  // ── TYPE
  P(`<section id="type" class="wrap">
  <div class="sec-head"><span class="sec-no">03</span><h2>Typography</h2></div>
  <p class="sec-lede">Computed text roles at 1440px. <b>${esc(tokens.typography.pairing.display || '—')}</b> for display paired with <b>${esc(tokens.typography.pairing.body || '—')}</b> for body text. Specimens render in the captured stacks (swap for open-licensed equivalents in a rebuild).</p>
  <div class="chips" style="margin-bottom:16px">${tokens.typography.families.map((f) => `<span class="chip cy"><b>${esc(f.family)}</b> ${esc(f.roles.join(', '))}</span>`).join('')}</div>
  <div class="scrollx tbl-type"><table>
    <thead><tr><th>Role</th><th>Specimen</th><th>Family</th><th>Size / weight</th><th>Line-height · tracking</th><th>Colour</th></tr></thead>
    <tbody>`);
  for (const [k, r] of Object.entries(tokens.typography.roles)) {
    const fs = Math.min(parseFloat(r.size) || 16, 30);
    P(`      <tr><td class="mono">${esc(k)}</td><td><span class="specimen" style="font-family:${escCss(r.family)};font-size:${fs}px;font-weight:${escCss(r.weight)};letter-spacing:${escCss(r.letterSpacing)};color:${escCss(r.colorHex)}">${esc(trunc(r.sample || 'Aa Bb Cc', 38))}</span></td><td class="mono">${esc(r.primaryFamily)}</td><td class="mono">${esc(r.size)} / ${esc(r.weight)}</td><td class="mono">${esc(r.lineHeight)} · ${esc(r.letterSpacing)}${r.textTransform && r.textTransform !== 'none' ? ' · ' + esc(r.textTransform) : ''}</td><td class="mono"><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${escCss(r.colorHex)};margin-right:6px;vertical-align:-1px"></span>${esc(r.colorHex)}</td></tr>`);
  }
  P(`    </tbody>
  </table></div>`);
  if (tokens.typography.loadedFonts.length) P(`  <div class="subhead">document.fonts</div><div class="chips">${tokens.typography.loadedFonts.map((f) => `<span class="chip"><b>${esc(f.family)}</b> ${esc(f.weight)} · ${esc(f.status)}</span>`).join('')}</div>`);
  if (animations.fontFaces.length) P(`  <div class="subhead">@font-face</div><div class="chips">${animations.fontFaces.map((f) => `<span class="chip">${esc(f.family)} ${esc(f.weight)}${f.display ? ' · ' + esc(f.display) : ''}${f.sources && f.sources.length ? ' ← ' + esc(trunc(f.sources.join(', '), 40)) : ''}</span>`).join('')}</div>`);
  P(`</section>`);

  // ── MOTION
  const sc = animations.scrollChoreography;
  P(`<section id="motion" class="wrap">
  <div class="sec-head"><span class="sec-no">04</span><h2>Motion</h2></div>
  <p class="sec-lede">Keyframes from the accessible CSSOM, live animations from <code>document.getAnimations()</code>, and scroll choreography sampled across ${sc.scrollPositions.length} scroll positions (${sc.scrollPositions.join(', ')}px).</p>
  <div class="chips" style="margin-bottom:18px">
    <span class="chip cy"><b>${animations.keyframes.length}</b> @keyframes</span>
    <span class="chip"><b>${animations.webAnimations.length}</b> live animations</span>
    <span class="chip"><b>${animations.inventory.transitions.length}</b> transitioned elements sampled</span>
    <span class="chip"><b>${sc.changedCount}</b> scroll-linked of ${sc.trackedCount} tracked</span>
    <span class="chip"><b>${animations.inventory.stickyFixed.length}</b> sticky/fixed layers</span>
  </div>
  <div class="subhead">@keyframes</div>`);
  if (animations.keyframes.length) {
    P(`  <div class="kf-grid">`);
    for (const k of animations.keyframes) P(`    <div class="code"><div class="code-head"><span class="name">@keyframes ${esc(k.name)}</span><span class="src">${esc(k.source)}</span><button type="button" class="copy" data-copy-self>Copy</button></div><pre>${esc(k.cssText)}</pre></div>`);
    P(`  </div>`);
  } else P(`  <p class="sec-lede">No readable @keyframes rules.</p>`);

  if (animations.webAnimations.length) {
    P(`  <div class="subhead">Live animations (document.getAnimations)</div>
  <div class="scrollx tbl-motion"><table><thead><tr><th>Name</th><th>Target</th><th>Duration</th><th>Delay</th><th>Iterations</th><th>Easing</th><th>State</th></tr></thead><tbody>`);
    for (const a of animations.webAnimations.slice(0, 12)) P(`    <tr><td class="mono">${esc(a.name || '—')}</td><td class="mono">${esc(a.target || '—')}${a.targetText ? ' · ' + esc(trunc(a.targetText, 26)) : ''}</td><td class="mono">${a.durationMs != null ? a.durationMs + 'ms' : '—'}</td><td class="mono">${a.delayMs}ms</td><td class="mono">${esc(a.iterations)}</td><td class="mono">${esc(trunc(a.easing || '—', 26))}</td><td class="mono">${esc(a.playState)}</td></tr>`);
    P(`  </tbody></table></div>`);
  }

  P(`  <div class="subhead">Scroll choreography</div>
  <div class="chips" style="margin-bottom:14px">
    <span class="chip cy">scroll-linked transform <b>${sc.summary.scrollLinkedTransform}</b></span>
    <span class="chip cy">parallax <b>${sc.summary.parallax}</b></span>
    <span class="chip cy">opacity reveal <b>${sc.summary.opacityReveal}</b></span>
    <span class="chip cy">clip reveal <b>${sc.summary.clipReveal}</b></span>
    <span class="chip cy">sticky pins <b>${sc.summary.sticky}</b></span>
    <span class="chip">scroll-behavior: ${esc(animations.scrollBehavior.htmlScrollBehavior)} · snap: ${esc(animations.scrollBehavior.htmlSnap)}</span>
  </div>`);
  if (sc.changed.length) {
    P(`  <div class="choreo">`);
    for (const e of sc.changed.slice(0, 12)) {
      const opSeries = e.series.map((s) => s.o);
      const topSeries = e.series.map((s) => s.top);
      P(`    <div class="chcard">
      <div class="sel" title="${esc(e.selector)}">${esc(e.selector)}</div>
      ${e.text ? `<div class="txt">“${esc(trunc(e.text, 44))}”</div>` : ''}
      <div class="chips">${e.classes.map((c, i) => `<span class="tag ${i === 0 ? 'lime' : (i === 1 ? 'cy' : 'violet')}">${esc(c)}</span>`).join('')}</div>
      <div class="sparks">${sparkline(opSeries, { min: 0, max: 1, color: '#62d3ff' })}<div class="legend"><span><i style="background:#62d3ff"></i>opacity ${e.delta.opacityRange[0]}→${e.delta.opacityRange[1]}</span><span><i style="background:#c8f169"></i>top ${e.delta.topRange[0]}→${e.delta.topRange[1]}px</span><span><i style="background:#b191ff"></i>speed ×${e.delta.speedVsScroll == null ? '—' : Math.abs(e.delta.speedVsScroll)}</span></div></div>
      <div class="chmeta"><span>${esc(e.section || '')}</span><span>${e.delta.transformChanged ? 'transform moves' : 'transform static'}</span></div>
    </div>`);
    }
    P(`  </div>`);
  } else P(`  <p class="sec-lede">No tracked element changed transform, opacity, clip-path or filter across the sampled scroll positions.</p>`);

  // signals
  const inv = animations.inventory;
  P(`  <div class="subhead">Signals &amp; surfaces</div>
  <div class="signals">
    <div class="sig"><h4>Libraries</h4><p>${animations.libraries.length ? animations.libraries.map((l) => `<b>${esc(l.name)}</b> — ${esc(l.evidence)}`).join('<br>') : 'None detected'}</p></div>
    <div class="sig"><h4>Canvas / video / svg</h4><p>${animations.canvas.length ? 'Canvas: ' + animations.canvas.map((c) => `${esc(c.selector)} ${c.w}×${c.h} ${esc(c.context)}`).join('; ') : 'No canvas'}${animations.video.length ? '<br>Video: ' + animations.video.map((v) => `${esc(v.src)} · ${esc(v.scrubHint || (v.playing ? 'playing' : 'paused'))}`).join('; ') : ''}<br>SVG: ${animations.svg.count} svgs · ${animations.svg.smilAnimations} SMIL · ${animations.svg.cssAnimatedSvg} css-animated nodes</p></div>
    <div class="sig"><h4>Sticky / fixed</h4><p>${inv.stickyFixed.length ? inv.stickyFixed.slice(0, 8).map((s) => `${esc(s.selector)} (${esc(s.position)}${s.top && s.top !== 'auto' ? ', top ' + esc(s.top) : ''})`).join('<br>') : 'None'}</p></div>
    <div class="sig"><h4>Backdrop / blend / filter</h4><p>${inv.backdropFilter.length ? 'backdrop-filter: ' + inv.backdropFilter.slice(0, 4).map((s) => esc(s.value)).join('; ') : 'No backdrop-filter'}${inv.mixBlendMode.length ? '<br>mix-blend-mode: ' + inv.mixBlendMode.slice(0, 5).map((s) => esc(s.selector) + ' ' + esc(s.value)).join(', ') : ''}${inv.filters.length ? '<br>filter: ' + inv.filters.slice(0, 3).map((s) => esc(s.value)).join('; ') : ''}</p></div>
    <div class="sig"><h4>Preloaders / overlays</h4><p>${animations.preloaders.length ? animations.preloaders.map((p) => `${esc(p.selector)} — ${esc(p.display)}, opacity ${esc(p.opacity)}${p.covers ? ', full-screen' : ''}`).join('<br>') : 'None in post-load DOM'}</p></div>
    <div class="sig"><h4>Cursor &amp; resources</h4><p>body cursor ${esc(animations.customCursor.body || '—')}${animations.customCursor.urlCursors.length ? ' · url() cursors: ' + animations.customCursor.urlCursors.map((c) => esc(c.selector)).join(', ') : ''}<br>${esc(animations.resources.scripts.slice(0, 5).join(', ') || 'no scripts')}<br>${animations.stylesheets.filter((s) => s.accessible).reduce((a, s) => a + s.rules, 0)} rules read${animations.cssSignals.blockedSheets ? ' · ' + animations.cssSignals.blockedSheets + ' stylesheet(s) blocked by CORS' : ''}</p></div>
  </div>
</section>`);

  // ── HOVER
  P(`<section id="hover" class="wrap">
  <div class="sec-head"><span class="sec-no">05</span><h2>Hover recipes</h2></div>
  <p class="sec-lede">${hoverEffects.meta.changed} real effects captured from ${hoverEffects.meta.tested} hover-tested controls (${hoverEffects.meta.candidatesDiscovered} candidates discovered). Each card holds a rest crop, the hovered crop (press or hover to preview with the captured timing), the exact style deltas and a copy-ready CSS recipe. ${
    hoverEffects.meta.hoverMediaQuery.hover ? 'Headless Chromium reported <code>(hover: hover)</code> = true, so hover-only @media rules applied.' : 'Headless Chromium reported <code>(hover: hover)</code> = false; hover-only rules may be missing.'
  }</p>
  <div class="fx-list">`);
  for (const e of hoverEffects.effects) {
    const restKey = `hover-${e.effectNo}-rest`;
    const hovKey = `hover-${e.effectNo}-${e.state === 'focus-visible' ? 'focus' : 'hover'}`;
    const restIm = images[restKey], hovIm = images[hovKey];
    const maxDur = e.transitions && e.transitions.length ? Math.min(Math.max(...e.transitions.map((t) => t.durationMs + (t.delayMs || 0))), 900) : 260;
    const ease = e.transitions && e.transitions.length ? e.transitions[0].easing : 'ease';
    const aspect = restIm ? `${restIm.w} / ${restIm.h}` : '16 / 5';
    const rows = [];
    for (const [sec, label] of [['style', 'el'], ['before', '::before'], ['after', '::after']]) for (const [p, v] of Object.entries((e.deltas || {})[sec] || {})) rows.push(`<tr><td class="mono">${esc(label)}</td><td class="mono">${esc(p)}</td><td class="mono">${fmtDeltaVal(v.rest)}</td><td class="mono">${fmtDeltaVal(v.hover)}</td></tr>`);
    P(`    <article class="fx">
      <div class="fx-head"><span class="fx-no">#${e.effectNo}</span><h3>${esc(trunc(e.text || e.tag || e.selector, 44))}</h3><code class="sel">${esc(e.selector)}</code><span class="state tag ${e.state === 'focus-visible' ? 'amber' : 'lime'}">${e.state === 'focus-visible' ? 'focus-visible only' : 'hover'}</span></div>
      <div class="fx-tags">${e.effectTypes.map((t) => `<span class="tag pink">${esc(t)}</span>`).join('')}<span class="chip">Δ ${e.diffPct}% pixels</span><span class="chip">${e.transitions.length ? e.transitions.map((t) => esc(t.durationMs + 'ms ' + t.easing)).join(' · ') : 'no transition declared'}</span><span class="chip">${esc(trunc(e.section || '', 34))}</span></div>
      ${e.aside ? `<p class="fx-note">${esc(e.aside)}</p>` : ''}
      <div class="fx-body">
        <button type="button" class="compare" aria-pressed="false" aria-label="Preview ${e.state === 'focus-visible' ? 'focus' : 'hover'} state for ${esc(trunc(e.text || e.selector, 30))}" style="aspect-ratio:${escCss(aspect)};--dur:${maxDur}ms;--ease:${escCss(ease)}">
          ${restIm ? `<img class="a" src="${restIm.src}" alt="Rest state of ${esc(trunc(e.text || e.selector, 30))}" width="${restIm.w}" height="${restIm.h}">` : ''}
          ${hovIm ? `<img class="b" src="${hovIm.src}" alt="${e.state === 'focus-visible' ? 'Focus' : 'Hover'} state of ${esc(trunc(e.text || e.selector, 30))}" width="${hovIm.w}" height="${hovIm.h}">` : ''}
          <span class="hint">${e.state === 'focus-visible' ? 'Hover / tap to preview focus state' : 'Hover / tap to preview hover state'}</span>
          <span class="badge">rest → ${e.state === 'focus-visible' ? 'focus-visible' : 'hover'}</span>
        </button>
        <div class="scrollx"><table class="tbl-deltas"><thead><tr><th>Part</th><th>Property</th><th>Rest</th><th>${e.state === 'focus-visible' ? 'Focus-visible' : 'Hover'}</th></tr></thead><tbody>${rows.join('') || '<tr><td colspan="4" class="mono">no computed style delta</td></tr>'}</tbody></table></div>
      </div>
      <div class="code"><div class="code-head"><span class="name">recipe.css</span><span class="src">${esc(e.recipe ? e.recipe.selector : '.xray-hover-' + e.effectNo)}${e.recipe && e.recipe.layoutShift ? ' · layout-shifting effect' : ''}</span><button type="button" class="copy" data-copy-self>Copy</button></div><pre>${esc(e.recipe ? e.recipe.css : '')}</pre></div>
    </article>`);
  }
  if (!hoverEffects.effects.length) P(`    <p class="sec-lede">No hover or focus-visible deltas were captured.</p>`);
  P(`  </div>`);
  if (hoverEffects.unchanged.length) {
    P(`  <div class="unchanged"><p>Tested with zero visual delta on both mouse hover and keyboard focus-visible (${hoverEffects.unchanged.length}):</p><div class="chips">${hoverEffects.unchanged.map((u) => `<span class="chip">${esc(u.selector)}${u.text ? ' · ' + esc(trunc(u.text, 22)) : ''}</span>`).join('')}</div></div>`);
  }
  P(`</section>`);

  // ── BLUEPRINT
  P(`<section id="blueprint" class="wrap">
  <div class="sec-head"><span class="sec-no">06</span><h2>Blueprint &amp; audit</h2></div>
  <p class="sec-lede">Semantic regions with their document position, heading hierarchy, CTA counts and media, followed by the automated anti-slop audit run against the reference.</p>
  <div class="chips" style="margin-bottom:16px">
    <span class="chip"><b>${blueprint.counts.sections}</b> regions</span><span class="chip"><b>${blueprint.counts.headings}</b> headings</span><span class="chip"><b>${blueprint.counts.images}</b> images</span><span class="chip"><b>${blueprint.counts.buttons}</b> buttons</span><span class="chip"><b>${blueprint.counts.links}</b> links</span><span class="chip"><b>${blueprint.counts.canvases}</b> canvas</span><span class="chip"><b>${blueprint.counts.videos}</b> video</span><span class="chip"><b>${blueprint.counts.forms}</b> forms</span>
  </div>
  <div class="secrows">`);
  for (const s of blueprint.sections) {
    P(`    <div class="secrow"><span class="k">${esc(s.kind)}</span><span class="l">${esc(trunc(s.label || s.selector, 64))}</span><span class="m">y ${s.top} · h ${s.height} · ${s.ctaCount} CTA${s.mediaCount ? ' · ' + s.mediaCount + ' media' : ''}${s.bg && s.bg !== 'rgba(0, 0, 0, 0)' ? ' · ' + esc(s.bg) : ''}</span></div>`);
  }
  P(`  </div>`);
  P(`  <div class="audit-top"><span class="bigscore">${blueprint.audit.summary.passed}/${blueprint.audit.summary.total}</span><span class="chips">${failed.length ? failed.map((f) => `<span class="chip bad">${esc(f.id)}</span>`).join('') : '<span class="chip good">all anti-slop checks passed</span>'}<span class="chip">score ${blueprint.audit.summary.score}%</span></span></div>
  <div class="audit-grid">`);
  for (const f of flags) {
    P(`    <div class="flag ${f.pass ? 'pass' : 'fail'}">
      <div class="flag-head"><span class="flag-ic">${f.pass ? '✓' : '!'}</span><b>${esc(f.label)}</b><span class="cnt">${f.pass ? 'pass' : 'flag'} · ${f.count}</span></div>
      <p>${esc(f.detail)}</p>
      ${f.samples.length ? `<ul>${f.samples.slice(0, 6).map((s) => `<li>${esc(s.selector)}${s.text ? ' — ' + esc(trunc(s.text, 70)) : ''}${s.meta ? ' · ' + esc(trunc(s.meta, 60)) : ''}</li>`).join('')}</ul>` : ''}
    </div>`);
  }
  P(`  </div>
  <div class="chips" style="margin-top:14px">${blueprint.audit.info.map((i) => `<span class="chip">${esc(i.label)}: <b>${esc(i.value)}</b></span>`).join('')}</div>
  <details class="outline"><summary>Heading outline (${blueprint.headings.length}) &amp; layout notes</summary>
    <ol>${blueprint.headings.slice(0, 44).map((h) => `<li style="margin-left:${(h.level - 1) * 14}px">${esc(trunc(h.text, 64))}<span>h${h.level} · ${esc(h.fontSize)} · ${esc(h.fontWeight)} · y ${h.docY}</span></li>`).join('')}</ol>
    ${blueprint.layout.maxWidths.length ? `<p class="kicker" style="margin-top:12px">Container max-widths: ${blueprint.layout.maxWidths.map((m) => esc(m.value) + ' ×' + m.count).join(', ')} · body background ${esc(blueprint.layout.bodyBg)}</p>` : ''}
  </details>
</section>`);

  // ── REBUILD
  P(`<section id="rebuild" class="wrap">
  <div class="sec-head"><span class="sec-no">07</span><h2>Rebuild kit</h2></div>
  <p class="sec-lede">Everything needed to rebuild this design as a 100% original site: a copy-ready prompt for any build agent, and the extracted <code>tokens.css</code> (palette, type roles, radii, spacing, shadows, easing vocabulary and @keyframes).</p>
  <div class="rebuild-grid">
    <div class="code"><div class="code-head"><span class="name">rebuild-prompt.txt</span><span class="src">100% original name, copy, media enforced</span><button type="button" class="copy" data-copy-self>Copy prompt</button></div><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(spec.rebuildPrompt || '')}</pre></div>
    <div class="code"><div class="code-head"><span class="name">tokens.css</span><span class="src">${tokensCss.split('\n').length} lines</span><button type="button" class="copy" data-copy-self>Copy CSS</button></div><pre>${esc(tokensCss)}</pre></div>
  </div>
</section>
</main>
<footer>
  <div class="in">
    <span>Clone X-Ray ${esc(version)} · ${esc(dateStr)} · ${Object.keys(images).length} screenshots embedded (${Math.round(embeddedBytes / 1024)} KB) · single-file offline viewer</span>
    <span>Extracted for study. Rebuild with original branding, copy and licensed media.</span>
  </div>
</footer>
<div id="toast" role="status" aria-live="polite"></div>
<dialog id="zoom-dialog" style="max-width:94vw;max-height:94vh;padding:12px;border:1px solid #2b2b34;border-radius:12px;background:#0b0b0e;color:#f4f4f5">
  <form method="dialog" style="display:flex;justify-content:flex-end;margin-bottom:8px"><button type="submit" class="copy">Close</button></form>
  <img id="zoom-img" alt="Zoomed screenshot" style="max-width:90vw;max-height:84vh;display:block;border-radius:6px">
</dialog>
<script>
(function(){
  var toast = document.getElementById('toast'); var timer;
  function flash(msg){ if(!toast) return; toast.textContent = msg; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(function(){ toast.classList.remove('on'); }, 1500); }
  function fallbackCopy(t){
    var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta); return ok;
  }
  function doCopy(t, label){
    var done = function(){ flash((label || 'Copied') + ' — ' + (t.length > 30 ? t.slice(0,28) + '…' : t)); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(done, function(){ if (fallbackCopy(t)) done(); else flash('Copy blocked by browser'); });
    } else if (fallbackCopy(t)) done(); else flash('Copy blocked by browser');
  }
  document.addEventListener('click', function(ev){
    var t = ev.target;
    if (!t || !t.closest) return;
    var cp = t.closest('[data-copy]');
    if (cp) { doCopy(cp.getAttribute('data-copy'), 'Copied'); return; }
    var cs = t.closest('[data-copy-self]');
    if (cs) { var box = cs.closest('.code'); var pre = box && box.querySelector('pre'); if (pre) doCopy(pre.textContent, 'Copied'); return; }
    var cmp = t.closest('.compare');
    if (cmp) { var on = cmp.classList.toggle('is-on'); cmp.setAttribute('aria-pressed', on ? 'true' : 'false'); return; }
    var zoom = t.closest('[data-full]');
    if (zoom) { ev.preventDefault(); var el = zoom.querySelector('img'); var dlg = document.getElementById('zoom-dialog'); var zi = document.getElementById('zoom-img'); if (el && dlg && zi) { zi.src = el.src; zi.alt = el.alt || 'Zoomed screenshot'; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); } return; }
  });
})();
</script>
</body>
</html>
`);

  return H.join('\n');
}
