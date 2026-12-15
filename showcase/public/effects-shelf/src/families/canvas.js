import { R, F } from "../core/engine.js";

/* ===================== CANVAS & SHADERS ===================== */

F({
  cat: "Canvas & Shaders", slug: "cv-lines", name: "Particle network", seed: 1,
  note: "Dots drift and link up when they come close. The pointer pulls the nearest ones toward it.",
  html: (v) => `<div class="${v.c}"><canvas></canvas><span class="${v.c}-tag">60 fps · 42 nodes</span></div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:190px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;
  background:radial-gradient(circle at 50% 120%,rgba(255,255,255,.06),transparent 60%),#0b0f16;font-family:"Inter",system-ui,sans-serif}
.${v.c} canvas{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:11px;bottom:9px;font-family:ui-monospace,monospace;font-size:9.5px;color:rgba(255,255,255,.35)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, vis = true;
var nodes = [], mouse = { x: -999, y: -999 }, col = "#1d4ed8", spd = 1, glowF = 1, lastCol = -999;
function rgb(hex){ hex = String(hex || "").trim();
  var m = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(hex);
  if(m) return [+m[1], +m[2], +m[3]];
  hex = hex.replace("#",""); if(hex.length === 3) hex = hex.replace(/./g, "$&$&");
  if(!/^[0-9a-f]{6}$/i.test(hex)) return [29, 78, 216];
  return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)]; }
function readTokens(){
  var cs = getComputedStyle(root);
  col = cs.getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8";
  var s = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(s) && s > 0 ? s : 1;
  var g = parseFloat(cs.getPropertyValue("--glow-factor")); glowF = isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1;
}
function size(){
  cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  nodes = [];
  var n = Math.min(46, Math.round(box.clientWidth / 9));
  for(var i = 0; i < n; i++) nodes.push({ x: Math.random() * box.clientWidth, y: Math.random() * box.clientHeight,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
}
size(); readTokens();
box.addEventListener("mousemove", function(e){ var r = box.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
box.addEventListener("mouseleave", function(){ mouse.x = -999; mouse.y = -999; });
function drawStill(){
  readTokens();
  var W = box.clientWidth, H = box.clientHeight, c = rgb(col);
  ctx.clearRect(0, 0, W, H);
  for(var i = 0; i < nodes.length; i++){
    ctx.beginPath(); ctx.arc(nodes[i].x, nodes[i].y, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + c.join(",") + "," + Math.min(1, .9 * glowF).toFixed(3) + ")"; ctx.fill();
  }
}
root.addEventListener("pg:tune", function(){ readTokens(); if(!vis) drawStill(); });
function frame(now){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  if(!vis){ return; }
  if(now - lastCol > 120){ readTokens(); lastCol = now; }
  var W = box.clientWidth, H = box.clientHeight, c = rgb(col);
  ctx.clearRect(0, 0, W, H);
  for(var i = 0; i < nodes.length; i++){
    var p = nodes[i];
    p.x += p.vx * spd; p.y += p.vy * spd;
    if(p.x < 0 || p.x > W) p.vx *= -1;
    if(p.y < 0 || p.y > H) p.vy *= -1;
    var dxm = mouse.x - p.x, dym = mouse.y - p.y, dm = Math.hypot(dxm, dym);
    if(dm < 130){ p.x += dxm * .004 * spd; p.y += dym * .004 * spd; }
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + c.join(",") + "," + Math.min(1, .9 * glowF).toFixed(3) + ")"; ctx.fill();
  }
  for(var a = 0; a < nodes.length; a++){
    for(var b = a + 1; b < nodes.length; b++){
      var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y, d = Math.hypot(dx, dy);
      if(d < 78){
        ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, (1 - d / 78) * .34 * glowF).toFixed(3) + ")";
        ctx.lineWidth = 1; ctx.stroke();
      }
    }
  }
}
if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){ es.forEach(function(e){ vis = e.isIntersecting; }); }, { threshold: .1 }).observe(box);
}
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ vis = false; drawStill(); }
else frame(0);
window.addEventListener("resize", function(){ size(); });`,
  tw: (v) => `<div class="relative h-[190px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,.06),transparent_60%),#0b0f16]">
  <canvas class="block h-full w-full"></canvas>
</div>`
});

F({
  cat: "Canvas & Shaders", slug: "cv-waves", name: "Layered waves", seed: 2,
  note: "Three sine bands at different speeds and opacities, drawn on one canvas.",
  html: (v) => `<div class="${v.c}"><canvas></canvas></div>`,
  css: (v) => `.${v.c}{width:100%;height:170px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;background:#0b0f16}
.${v.c} canvas{display:block;width:100%;height:100%}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, t = 0, vis = true, col = "#1d4ed8", spd = 1, glowF = 1, last = -999;
function rgb(hex){ hex = String(hex || "").trim();
  var m = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(hex);
  if(m) return [+m[1], +m[2], +m[3]];
  hex = hex.replace("#",""); if(hex.length === 3) hex = hex.replace(/./g, "$&$&");
  if(!/^[0-9a-f]{6}$/i.test(hex)) return [29, 78, 216];
  return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)]; }
function readTokens(){
  var cs = getComputedStyle(root);
  col = cs.getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8";
  var s = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(s) && s > 0 ? s : 1;
  var g = parseFloat(cs.getPropertyValue("--glow-factor")); glowF = isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1;
}
function size(){ cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
size(); readTokens();
function wave(yBase, amp, speed, alpha, c){
  ctx.beginPath(); ctx.moveTo(0, box.clientHeight);
  for(var x = 0; x <= box.clientWidth; x += 4){
    var y = yBase + Math.sin((x * .012) + t * speed) * amp + Math.sin((x * .031) - t * speed * 1.6) * amp * .35;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(box.clientWidth, box.clientHeight); ctx.closePath();
  ctx.fillStyle = "rgba(" + c.join(",") + "," + Math.min(1, alpha * glowF).toFixed(3) + ")"; ctx.fill();
}
root.addEventListener("pg:tune", readTokens);
function frame(now){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  if(!vis) return;
  if(now - last > 120){ readTokens(); last = now; }
  t += .014 * spd;
  var H = box.clientHeight, c = rgb(col);
  ctx.clearRect(0, 0, box.clientWidth, H);
  wave(H * .62, 12, 1, .22, c);
  wave(H * .74, 18, .8, .34, c);
  wave(H * .88, 9, 1.4, .55, c);
}
if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ es.forEach(function(e){ vis = e.isIntersecting; }); }, { threshold: .1 }).observe(box); }
frame(0);
window.addEventListener("resize", size);`,
  tw: (v) => `<div class="h-[170px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <canvas class="block h-full w-full"></canvas>
</div>`
});

F({
  cat: "Canvas & Shaders", slug: "cv-grid", name: "Perspective grid", seed: 3,
  note: "A horizon grid scrolling toward the viewer, with a soft accent sun on the line.",
  html: (v) => `<div class="${v.c}"><canvas></canvas><span class="${v.c}-tag">grid · 24 rows</span></div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;background:#080b11}
.${v.c} canvas{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:11px;bottom:9px;font-family:ui-monospace,monospace;font-size:9.5px;color:rgba(255,255,255,.3)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, t = 0, vis = true, last = -999, col = "#1d4ed8", spd = 1, glowF = 1;
function rgb(hex){ hex = String(hex || "").trim();
  var m = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(hex);
  if(m) return [+m[1], +m[2], +m[3]];
  hex = hex.replace("#",""); if(hex.length === 3) hex = hex.replace(/./g, "$&$&");
  if(!/^[0-9a-f]{6}$/i.test(hex)) return [29, 78, 216];
  return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)]; }
function readTokens(){
  var cs = getComputedStyle(root);
  col = cs.getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8";
  var s = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(s) && s > 0 ? s : 1;
  var g = parseFloat(cs.getPropertyValue("--glow-factor")); glowF = isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1;
}
function size(){ cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
size(); readTokens();
root.addEventListener("pg:tune", readTokens);
function frame(now){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  if(!vis) return;
  if(now - last > 120){ readTokens(); last = now; }
  var W = box.clientWidth, H = box.clientHeight, hz = H * .48, c = rgb(col);
  t += .006 * spd;
  ctx.clearRect(0, 0, W, H);
  var sky = ctx.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, "rgba(11,15,22,1)");
  sky.addColorStop(1, "rgba(" + c.join(",") + "," + Math.min(1, .22 * glowF).toFixed(3) + ")");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz);
  ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, .18 * glowF).toFixed(3) + ")"; ctx.lineWidth = 1;
  for(var i = 0; i < 12; i++){
    var x = (i / 11) * W;
    ctx.beginPath(); ctx.moveTo(W / 2 + (x - W / 2) * .06, hz); ctx.lineTo(x, H); ctx.stroke();
  }
  for(var r = 0; r < 14; r++){
    var k = ((r / 14) + (t % (1 / 14))) % 1;
    var y = hz + Math.pow(k, 2.4) * (H - hz);
    ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, (0.06 + k * .5) * glowF).toFixed(3) + ")";
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  var glow = ctx.createRadialGradient(W / 2, hz, 0, W / 2, hz, W * .55);
  glow.addColorStop(0, "rgba(" + c.join(",") + "," + Math.min(1, .5 * glowF).toFixed(3) + ")"); glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
}
if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ es.forEach(function(e){ vis = e.isIntersecting; }); }, { threshold: .1 }).observe(box); }
frame(0);
window.addEventListener("resize", size);`,
  tw: (v) => `<div class="h-[180px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#080b11]">
  <canvas class="block h-full w-full"></canvas>
</div>`
});

F({
  cat: "Canvas & Shaders", slug: "cv-flow", name: "Flow field drift", seed: 4,
  note: "Particles follow a slow noise field, leaving pale trails — a cheap, calm shader look.",
  html: (v) => `<div class="${v.c}"><canvas></canvas></div>`,
  css: (v) => `.${v.c}{width:100%;height:180px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;background:#0b0f16}
.${v.c} canvas{display:block;width:100%;height:100%}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, vis = true, t = 0, last = -999, col = "#1d4ed8", spd = 1, glowF = 1;
function rgb(hex){ hex = String(hex || "").trim();
  var m = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(hex);
  if(m) return [+m[1], +m[2], +m[3]];
  hex = hex.replace("#",""); if(hex.length === 3) hex = hex.replace(/./g, "$&$&");
  if(!/^[0-9a-f]{6}$/i.test(hex)) return [29, 78, 216];
  return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)]; }
function readTokens(){
  var cs = getComputedStyle(root);
  col = cs.getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8";
  var s = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(s) && s > 0 ? s : 1;
  var g = parseFloat(cs.getPropertyValue("--glow-factor")); glowF = isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1;
}
function size(){ cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
size(); readTokens();
root.addEventListener("pg:tune", readTokens);
function frame(now){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  if(!vis) return;
  if(now - last > 120){ readTokens(); last = now; }
  var W = box.clientWidth, H = box.clientHeight, c = rgb(col);
  t += .008 * spd;
  ctx.fillStyle = "rgba(11,15,22,.06)"; ctx.fillRect(0, 0, W, H);
  for(var i = 0; i < 34; i++){
    var a = Math.sin(i * 12.9898) * 43758.5453;
    var seed = a - Math.floor(a);
    var x = (seed * W + Math.sin(t * 1.4 + i) * 60) % W;
    var y = (seed * H * 1.7 + Math.cos(t * 1.1 + i * .7) * 50) % H;
    var ang = Math.sin(x * .011 + t) * 2 + Math.cos(y * .017 - t * 1.2) * 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    var nx = x + Math.cos(ang) * 9, ny = y + Math.sin(ang) * 9;
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, .55 * glowF).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.stroke();
  }
}
if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ es.forEach(function(e){ vis = e.isIntersecting; }); }, { threshold: .1 }).observe(box); }
frame(0);
window.addEventListener("resize", size);`,
  tw: (v) => `<div class="h-[180px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <canvas class="block h-full w-full"></canvas>
</div>`
});

F({
  cat: "Canvas & Shaders", slug: "cv-radar", name: "Radar sweep", seed: 5,
  note: "A sweeping beam with range rings and blips that flare as the beam passes them.",
  html: (v) => `<div class="${v.c}"><canvas></canvas><span class="${v.c}-tag">sweep · 4 contacts</span></div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:190px;border-radius:${R(v)};overflow:hidden;border:1px solid #232a36;background:#080b11}
.${v.c} canvas{display:block;width:100%;height:100%}
.${v.c}-tag{position:absolute;left:11px;bottom:9px;font-family:ui-monospace,monospace;font-size:9.5px;color:rgba(255,255,255,.3)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var dpr = Math.min(window.devicePixelRatio || 1, 2), raf = 0, a = 0, vis = true, last = -999, col = "#1d4ed8", spd = 1, glowF = 1;
var blips = [{ r:.28, a:0.4 }, { r:.55, a:2.1 }, { r:.72, a:4.4 }, { r:.4, a:5.6 }];
function rgb(hex){ hex = String(hex || "").trim();
  var m = /^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)/i.exec(hex);
  if(m) return [+m[1], +m[2], +m[3]];
  hex = hex.replace("#",""); if(hex.length === 3) hex = hex.replace(/./g, "$&$&");
  if(!/^[0-9a-f]{6}$/i.test(hex)) return [29, 78, 216];
  return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)]; }
function readTokens(){
  var cs = getComputedStyle(root);
  col = cs.getPropertyValue("--accent").trim() || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#1d4ed8";
  var s = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(s) && s > 0 ? s : 1;
  var g = parseFloat(cs.getPropertyValue("--glow-factor")); glowF = isFinite(g) ? Math.max(0.15, Math.min(1.6, g)) : 1;
}
function size(){ cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
size(); readTokens();
root.addEventListener("pg:tune", readTokens);
function frame(now){
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  raf = requestAnimationFrame(frame);
  if(!vis) return;
  if(now - last > 120){ readTokens(); last = now; }
  var W = box.clientWidth, H = box.clientHeight, c = rgb(col);
  var cx = W / 2, cy = H / 2, R = Math.min(W, H) * .44;
  a += .018 * spd;
  ctx.clearRect(0, 0, W, H);
  for(var i = 1; i <= 4; i++){
    ctx.beginPath(); ctx.arc(cx, cy, R * i / 4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, .14 * glowF).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
  ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, .1 * glowF).toFixed(3) + ")"; ctx.stroke();
  var g = ctx.createConicGradient ? ctx.createConicGradient(a - 1.2, cx, cy) : null;
  if(g){
    g.addColorStop(0, "rgba(" + c.join(",") + ",0)");
    g.addColorStop(.12, "rgba(" + c.join(",") + "," + Math.min(1, .5 * glowF).toFixed(3) + ")");
    g.addColorStop(.16, "rgba(" + c.join(",") + ",0)");
    g.addColorStop(1, "rgba(" + c.join(",") + ",0)");
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  }
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  ctx.strokeStyle = "rgba(" + c.join(",") + "," + Math.min(1, .85 * glowF).toFixed(3) + ")"; ctx.lineWidth = 1.5; ctx.stroke();
  blips.forEach(function(b){
    var x = cx + Math.cos(b.a) * R * b.r, y = cy + Math.sin(b.a) * R * b.r;
    var diff = Math.abs(((a - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2));
    var glowAmt = Math.max(0, 1 - Math.min(diff, Math.PI * 2 - diff) / 1.4);
    ctx.beginPath(); ctx.arc(x, y, 2 + glowAmt * 2.6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(" + c.join(",") + "," + Math.min(1, (.25 + glowAmt * .75) * glowF).toFixed(2) + ")"; ctx.fill();
  });
}
if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ es.forEach(function(e){ vis = e.isIntersecting; }); }, { threshold: .1 }).observe(box); }
frame(0);
window.addEventListener("resize", size);`,
  tw: (v) => `<div class="relative h-[190px] w-full overflow-hidden rounded-xl border border-[#232a36] bg-[#080b11]">
  <canvas class="block h-full w-full"></canvas>
</div>`
});

/* ====================================================================
   Cursor & trail pieces, round two — particle trail, magnetic dot field
   and a pointer spotlight. Each canvas pauses when it leaves the
   viewport and caps DPR so cards stay smooth.
   ==================================================================== */

function curPanel(v, extra) {
  return "position:relative;width:100%;max-width:360px;aspect-ratio:16/10;overflow:hidden;border:1px solid #e8dcc3;" +
    "border-radius:" + R(v) + ";background:#0a0d14;font-family:\"Inter\",system-ui,sans-serif;cursor:crosshair;" + (extra || "");
}
function curTag(v, text) {
  return `<span class="${v.c}-tag">${text}</span>`;
}
function curTagCss(v) {
  return `.${v.c}-tag{position:absolute;left:11px;bottom:10px;font-size:8.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(255,253,246,.7);background:rgba(11,15,22,.5);padding:3px 7px;border-radius:999px;pointer-events:none}`;
}

F({
  cat: "Cursor & Trails", slug: "cur-particles", name: "Particle trail", seed: 241,
  note: "The pointer sheds a soft particle trail that drifts and fades behind it.",
  html: (v) => `<div class="${v.c}"><canvas class="${v.c}-cv"></canvas>${curTag(v, "Canvas · trail")}</div>`,
  css: (v) => `.${v.c}{${curPanel(v)}}
.${v.c}-cv{display:block;width:100%;height:100%}
${curTagCss(v)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var cv = box.querySelector("canvas");
var ctx = cv.getContext("2d");
var DPR = Math.min(window.devicePixelRatio || 1, 1.5), W = 2, H = 2, raf = 0, live = true;
var pts = [], mouse = null, acc = [0.1, 0.3, 0.9];
function accent() {
  var s = (getComputedStyle(root).getPropertyValue("--accent") || "").trim();
  var m = /^#?([0-9a-f]{6})$/i.exec(s);
  var h = m ? m[1] : "1d4ed8";
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}
function size() {
  var r = box.getBoundingClientRect();
  W = Math.max(2, Math.round(r.width * DPR)); H = Math.max(2, Math.round(r.height * DPR));
  cv.width = W; cv.height = H;
}
function frame() {
  raf = 0;
  if (!live || !box.isConnected) return;
  acc = accent();
  var cs = getComputedStyle(root);
  var spd = parseFloat(cs.getPropertyValue("--speed-factor")); spd = isFinite(spd) && spd > 0 ? spd : 1;
  var gf = parseFloat(cs.getPropertyValue("--glow-factor")); gf = isFinite(gf) ? Math.max(0.15, Math.min(1.6, gf)) : 1;
  ctx.fillStyle = "rgba(10,13,20,0.22)";
  ctx.fillRect(0, 0, W, H);
  for (var i = pts.length - 1; i >= 0; i--) {
    var p = pts[i];
    p.x += p.vx * spd; p.y += p.vy * spd; p.life -= 0.016 * spd; p.vy += 0.02 * spd;
    if (p.life <= 0) { pts.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * p.life * DPR, 0, 6.2832);
    ctx.fillStyle = "rgba(" + acc[0] + "," + acc[1] + "," + acc[2] + "," + Math.min(1, p.life * 0.7 * gf).toFixed(3) + ")";
    ctx.fill();
  }
  raf = window.requestAnimationFrame(frame);
}
function spawn(x, y) {
  for (var i = 0; i < 3; i++) {
    pts.push({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 1.1, vy: (Math.random() - 0.5) * 1.1 - 0.3,
      r: 1.4 + Math.random() * 2.4, life: 1 });
  }
}
box.addEventListener("pointermove", function (e) {
  var r = cv.getBoundingClientRect();
  spawn(e.clientX - r.left, e.clientY - r.top);
  if (!raf && live) raf = window.requestAnimationFrame(frame);
});
box.addEventListener("pointerleave", function () { mouse = null; });
if (window.IntersectionObserver) {
  new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { live = en.isIntersecting; if (live && !raf) raf = window.requestAnimationFrame(frame); });
  }, { threshold: 0.05 }).observe(box);
}
window.addEventListener("resize", size);
size();`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#0a0d14]">
  <span class="absolute bottom-2.5 left-3 rounded-full bg-[#0b0f16]/50 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#fffdf6]/70">Canvas · trail</span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-magnetic", name: "Magnetic dot field", seed: 242,
  note: "A grid of dots leans toward the pointer, then springs back when it leaves.",
  html: (v) => `<div class="${v.c}"><canvas class="${v.c}-cv"></canvas>${curTag(v, "Canvas · magnetic")}</div>`,
  css: (v) => `.${v.c}{${curPanel(v)};background:#fbf6e9;border-color:#e8dcc3}
.${v.c}-cv{display:block;width:100%;height:100%}
${curTagCss(v)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var cv = box.querySelector("canvas"), ctx = cv.getContext("2d");
var DPR = Math.min(window.devicePixelRatio || 1, 1.5), W = 2, H = 2, raf = 0, live = true;
var mouse = { x: -999, y: -999 };
function accent() {
  var s = (getComputedStyle(root).getPropertyValue("--accent") || "").trim();
  var m = /^#?([0-9a-f]{6})$/i.exec(s);
  var h = m ? m[1] : "1d4ed8";
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}
function size() {
  var r = box.getBoundingClientRect();
  W = Math.max(2, Math.round(r.width * DPR)); H = Math.max(2, Math.round(r.height * DPR));
  cv.width = W; cv.height = H;
}
function frame() {
  raf = 0;
  if (!live || !box.isConnected) return;
  var a = accent();
  var gf = parseFloat(getComputedStyle(root).getPropertyValue("--glow-factor"));
  gf = isFinite(gf) ? Math.max(0.15, Math.min(1.6, gf)) : 1;
  ctx.clearRect(0, 0, W, H);
  var gap = 20 * DPR;
  for (var y = gap / 2; y < H; y += gap) for (var x = gap / 2; x < W; x += gap) {
    var dx = mouse.x - x, dy = mouse.y - y;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var pull = Math.max(0, 1 - d / (78 * DPR));
    var px = x + (dx / d) * pull * 12 * DPR, py = y + (dy / d) * pull * 12 * DPR;
    ctx.beginPath();
    ctx.arc(px, py, (1.1 + pull * 1.9) * DPR, 0, 6.2832);
    ctx.fillStyle = "rgba(" + a[0] + "," + a[1] + "," + a[2] + "," + Math.min(1, (0.22 + pull * 0.72) * gf).toFixed(3) + ")";
    ctx.fill();
  }
  raf = window.requestAnimationFrame(frame);
}
box.addEventListener("pointermove", function (e) {
  var r = cv.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * DPR; mouse.y = (e.clientY - r.top) * DPR;
  if (!raf && live) raf = window.requestAnimationFrame(frame);
});
box.addEventListener("pointerleave", function () { mouse.x = -999; mouse.y = -999; });
if (window.IntersectionObserver) {
  new window.IntersectionObserver(function (es) {
    es.forEach(function (en) { live = en.isIntersecting; if (live && !raf) raf = window.requestAnimationFrame(frame); });
  }, { threshold: 0.05 }).observe(box);
}
window.addEventListener("resize", size);
size(); raf = window.requestAnimationFrame(frame);`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fbf6e9]">
  <div class="absolute inset-0 bg-[radial-gradient(#1d4ed8_1.2px,transparent_1.4px)] bg-[size:16px_16px] opacity-30"></div>
  <span class="absolute bottom-2.5 left-3 rounded-full bg-[#0b0f16]/50 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#fffdf6]/70">Canvas · magnetic</span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-spotlight", name: "Pointer spotlight mask", seed: 243,
  note: "A pool of accent light follows the pointer and reveals the content beneath it.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-content"><b>Reveal on move</b><span>Hover anywhere in the panel</span></div>
  <i class="${v.c}-mask"></i>
  ${curTag(v, "Mask · spotlight")}
</div>`,
  css: (v) => `.${v.c}{${curPanel(v)};background:#0a0d14}
.${v.c}-content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:3px;padding:20px;color:#fffdf6}
.${v.c}-content b{font-size:15px;font-weight:800;letter-spacing:-.02em}
.${v.c}-content span{font-size:10.5px;color:rgba(255,253,246,.65)}
.${v.c}-mask{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle 110px at 50% 50%,var(--accent-glow) 0 36%,transparent 58%,rgba(10,13,20,.92) 100%)}
${curTagCss(v)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var mask = box.querySelector(".${v.c}-mask");
var curX = "50%", curY = "50%";
function paintMask() {
  mask.style.background = "radial-gradient(circle 110px at " + curX + " " + curY + ",var(--accent-glow) 0 36%,transparent 58%,rgba(10,13,20,.92) 100%)";
}
box.addEventListener("pointermove", function (e) {
  var r = box.getBoundingClientRect();
  curX = ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%";
  curY = ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%";
  paintMask();
});
box.addEventListener("pointerleave", function () {
  curX = "50%"; curY = "50%";
  paintMask();
});`,
  tw: (v) => `<div class="relative aspect-[16/10] w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#0a0d14]">
  <div class="absolute inset-0 flex flex-col justify-center gap-1 p-5 text-[#fffdf6]"><b class="text-[15px] font-extrabold">Reveal on move</b><span class="text-[10.5px] text-[#fffdf6]/65">Hover anywhere in the panel</span></div>
  <div class="absolute inset-0 bg-[radial-gradient(circle_90px_at_50%_50%,transparent_0_60%,rgba(10,13,20,0.92))]"></div>
</div>`
});
