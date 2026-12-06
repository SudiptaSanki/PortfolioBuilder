/* Refract — the shader library.
   Every effect is a single fragment shader sharing one uniform contract:
   uRes, uTime, uScale, uWarp, uAngle, uGrain, uC0..uC3.
   The prelude is real, portable GLSL ES 1.00 — it ships in the exports too. */

export const PRELUDE = `precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uScale;
uniform float uWarp;
uniform float uAngle;
uniform float uGrain;
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;

#define PI 3.141592653589793

mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float hash21(vec2 p){
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p){
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++){
    v += amp * vnoise(p);
    p = rot2(0.73) * p * 2.03;
    amp *= 0.5;
  }
  return v;
}

vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x){ return mod289(((x * 34.0) + 1.0) * x); }

/* Simplex noise, 2D — Gustavson / Quilez, public domain. */
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

/* Four-stop palette lookup with linear in-between segments. */
vec3 pal(float t){
  t = clamp(t, 0.0, 1.0) * 3.0;
  if (t < 1.0) return mix(uC0, uC1, t);
  if (t < 2.0) return mix(uC1, uC2, t - 1.0);
  return mix(uC2, uC3, clamp(t - 2.0, 0.0, 1.0));
}
`;

export const MAIN = `void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  uv = rot2(radians(uAngle)) * uv * uScale;
  vec3 col = shade(uv);
  float g = hash21(gl_FragCoord.xy + vec2(uTime * 7.13, uTime * 3.71));
  col += (g - 0.5) * uGrain * 0.11;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const SHADERS = [
  {
    id: 'aurora',
    name: 'Grainy Aurora Mesh',
    family: 'noise',
    blurb: 'Vertical aurora curtains warped by two octaves of domain noise.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv;
  float t = uTime * 0.12;
  vec2 q = vec2(p.x * 1.35, p.y * 1.5);
  float n = fbm(q * 1.25 + vec2(t * 0.35, -t * 0.12));

  /* two curtains riding a wavy ridge line, so a band is always in frame */
  float ridge = q.y + 0.5 * sin(q.x * 1.15 + t * 1.1) + (n - 0.5) * (0.42 + uWarp * 1.1);
  float main  = exp(-pow((ridge + 0.10) / 0.26, 2.0));
  float lower = exp(-pow((ridge + 0.78) / 0.18, 2.0));
  float veil  = pow(0.5 + 0.5 * sin(ridge * 5.0 + t * 1.8), 8.0);

  vec3 col = mix(uC0, uC1, smoothstep(-0.9, 0.7, q.y) * 0.8);
  col = mix(col, uC2, main * 0.7);
  col = mix(col, uC2, lower * 0.45);
  col += uC3 * (main * main * 0.35 + veil * 0.12);
  col += uC2 * pow(max(0.0, n - 0.6), 2.0) * 0.25;
  return col;
}
`
  },
  {
    id: 'ambient',
    name: 'Ambient Mesh',
    family: 'mesh',
    blurb: 'Five Gaussian fields drift and blend four stops into a soft mesh gradient.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv;
  vec2 w = vec2(
    fbm(p * 1.1 + vec2(uTime * 0.07, 0.0)),
    fbm(p * 1.1 + vec2(4.7, uTime * 0.06))
  );
  p += (w - 0.5) * (0.2 + uWarp * 0.9);

  vec2 a = vec2(-0.30, 0.26) + 0.06 * vec2(sin(uTime * 0.31), cos(uTime * 0.24));
  vec2 b = vec2(0.34, -0.26) + 0.06 * vec2(cos(uTime * 0.21), sin(uTime * 0.29));
  vec2 c = vec2(0.10, 0.36) + 0.05 * vec2(sin(uTime * 0.17), cos(uTime * 0.19));

  float base = smoothstep(-0.9, 0.9, p.y + 0.35 * sin(p.x * 0.9 + uTime * 0.2));
  vec3 col = mix(uC0, uC1 * 0.55, base * 0.55);

  float f1 = pow(smoothstep(1.0, 0.0, length(p - a) / 0.72), 2.0);
  float f2 = pow(smoothstep(1.0, 0.0, length(p - b) / 0.64), 2.2);
  float f3 = pow(smoothstep(1.0, 0.0, length(p - c) / 0.28), 2.0);

  col = mix(col, uC1, f1 * 0.85);
  col = mix(col, uC2, f2 * 0.8);
  col = mix(col, uC3, f3 * 0.7);
  col += uC2 * pow(f2, 6.0) * 0.22;
  return col;
}
`
  },
  {
    id: 'chrome',
    name: 'Liquid Chrome',
    family: 'metal',
    blurb: 'A warped metal band with a hard specular ridge and a soft horizon reflection.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv;
  float t = uTime * 0.14;
  vec2 q = p * 1.3;
  float n = fbm(q * 1.05 + vec2(t * 0.28, -t * 0.16));
  q += (n - 0.5) * (0.32 + uWarp * 1.3);

  float phase = q.y * 7.2 + q.x * 2.4 + n * 2.4 + t * 1.1;
  float v = 0.5 + 0.5 * sin(phase);
  v = clamp(v + 0.13 * sin(phase * 3.3 + n * 2.4), 0.0, 1.0);

  vec3 col = pal(0.08 + 0.74 * v);
  col += uC3 * pow(v, 14.0) * 0.3;
  col *= 0.9 + 0.14 * smoothstep(-1.0, 0.9, p.y);
  col *= 0.88 + 0.18 * smoothstep(-1.0, 0.9, p.y);
  return col;
}
`
  },
  {
    id: 'plasma',
    name: 'Simplex Plasma',
    family: 'noise',
    blurb: 'Two simplex fields folded through each other, read through the palette.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv * 2.2;
  float t = uTime * 0.35;
  float warp = uWarp * 1.3;

  float n1 = snoise(p + vec2(t * 0.6, 0.0) + warp * snoise(p * 0.7));
  float n2 = snoise(p * 1.7 - vec2(0.0, t * 0.5) + warp * n1);
  float v = 0.5 + 0.5 * (0.62 * n1 + 0.38 * n2);

  float ridge = 1.0 - abs(n1);
  vec3 col = pal(v);
  col = mix(col, uC3, pow(clamp(ridge, 0.0, 1.0), 4.0) * 0.5);
  return col;
}
`
  },
  {
    id: 'silk',
    name: 'Iridescent Silk',
    family: 'metal',
    blurb: 'Thin-film interference over a folded sheet, lit by a grazing sheen.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv * 1.9;
  float t = uTime * 0.2;
  float warp = 0.25 + uWarp * 1.45;

  p.y += 0.5 * sin(p.x * 1.1 + t * 0.8);
  float flow = fbm(p * 0.9 + vec2(t * 0.15, -t * 0.1));
  p += (flow - 0.5) * warp;

  float f = p.y * 1.4 + flow * 3.2 + sin(p.x * 0.8 - t * 0.5) * 0.8;
  float fold = 0.5 + 0.5 * sin(f);
  float rib = 0.5 + 0.5 * sin(f * 2.7 + 1.2);

  vec3 col = pal(0.16 + 0.62 * fold);
  col = mix(col, pal(0.78), pow(rib, 3.0) * 0.16);
  col += uC3 * pow(fold, 9.0) * 0.34;
  col *= 0.84 + 0.28 * (0.5 + 0.5 * sin(f * 0.45 + 0.6));
  return col;
}
`
  },
  {
    id: 'topo',
    name: 'Topo Contour Waves',
    family: 'line',
    blurb: 'Elevation contours cut across drifting terrain, drawn at seven levels.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv * 1.9;
  float t = uTime * 0.15;
  float h = fbm(p * 1.2 + vec2(t * 0.4, 0.0)) * 0.7 + fbm(p * 0.55 - t * 0.25) * 0.5;
  h += uWarp * 0.22 * sin(p.x * 2.0 + t) * cos(p.y * 1.6 - t);

  float bands = 7.0;
  float f = fract(h * bands);
  float d = min(f, 1.0 - f);
  float line = 1.0 - smoothstep(0.0, 0.055, d);

  vec3 col = mix(uC0, uC1, smoothstep(0.0, 0.52, h));
  col = mix(col, uC2, smoothstep(0.38, 0.95, h));
  col = mix(col, uC3, line * 0.85);
  return col;
}
`
  },
  {
    id: 'caustics',
    name: 'Glass Caustics',
    family: 'light',
    blurb: 'Two warped noise crests sharpened into the web of light under glass.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv * 2.6;
  float t = uTime * 0.25;
  vec2 q = p;
  float n = fbm(q * 0.9 + vec2(t * 0.3, -t * 0.2));
  q += (n - 0.5) * (0.8 + uWarp * 2.2);

  float c1 = 1.0 - abs(fbm(q + vec2(t * 0.2, 0.0)) * 2.0 - 1.0);
  float c2 = 1.0 - abs(fbm(q * 1.9 - vec2(0.0, t * 0.3)) * 2.0 - 1.0);
  float web = pow(clamp(c1, 0.0, 1.0), 7.0) + pow(clamp(c2, 0.0, 1.0), 5.0) * 0.7;

  vec3 col = mix(uC0, uC1, smoothstep(0.0, 0.8, n));
  col = mix(col, uC2, clamp(web, 0.0, 1.0) * 0.9);
  col += uC3 * pow(clamp(web, 0.0, 1.0), 3.0) * 0.6;
  return col;
}
`
  },
  {
    id: 'halftone',
    name: 'Halftone Gradient',
    family: 'line',
    blurb: 'A dot screen whose radius follows the field, inked with the upper stops.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv;
  float t = uTime * 0.16;
  float sweep = 0.5 + 0.5 * sin(p.x * 1.5 + p.y * 1.1 + t * 0.5);
  float grainField = fbm(p * 1.05 + vec2(t * 0.2, 0.0));
  float field = clamp(0.14 + 0.86 * sweep * (0.42 + 1.05 * grainField) + uWarp * 0.28 * (grainField - 0.5), 0.0, 1.0);

  vec3 base = mix(uC0, uC1, smoothstep(0.0, 0.7, field));
  vec3 ink = mix(uC2, uC3, smoothstep(0.2, 0.9, field));

  float cells = 40.0;
  vec2 g = (p * 0.5 + 0.5) * cells;
  vec2 cell = fract(g) - 0.5;
  float d = length(cell);
  float radius = sqrt(clamp(field, 0.0, 1.0)) * 0.6;
  float aa = smoothstep(radius + 0.015, radius - 0.06, d);

  return mix(base, ink, aa);
}
`
  },
  {
    id: 'dither',
    name: 'Noise Dither Field',
    family: 'noise',
    blurb: 'A continuous field quantised to five levels with a hash dither laced through it.',
    body: `vec3 shade(vec2 uv){
  vec2 p = uv * 1.6;
  float t = uTime * 0.18;
  float f = fbm(p + vec2(t * 0.25, 0.0)) * 0.85 + 0.15 * (0.5 + 0.5 * sin(p.y * 1.6 - t));
  f += uWarp * 0.3 * (fbm(p * 2.4 + 3.0) - 0.5);
  f = clamp(f, 0.0, 1.0);

  float L = 5.0;
  float g = f * (L - 1.0);
  float lo = floor(g) / (L - 1.0);
  float hi = min(lo + 1.0 / (L - 1.0), 1.0);
  float d = hash21(floor(gl_FragCoord.xy * 0.5));
  vec3 col = mix(pal(lo), pal(hi), step(fract(g), d));
  col += uC1 * 0.05;
  return col;
}
`
  }
];

export function fragmentFor(shader) {
  return `${PRELUDE}\n${shader.body}\n${MAIN}`;
}

export function glslFile(shader, state) {
  const header = [
    `/* ${shader.name} — Refract shader & mesh gradient studio`,
    `   Fragment shader, GLSL ES 1.00 (WebGL 1).`,
    `   Palette: ${state.paletteName} — ${state.colors.join(' ')}`,
    `   Uniforms: uRes, uTime, uScale, uWarp, uAngle, uGrain, uC0..uC3`,
    `   Vertex shader: attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); } */`,
    ''
  ].join('\n');
  return header + fragmentFor(shader);
}
