/* Refract — WebGL runtime.
   One canvas, one program at a time, a shared uniform contract so any shader
   can replace any other without touching the UI or the exports. */

import { fragmentFor } from './shaders.js';

const VERT = `attribute vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const UNIFORM_NAMES = ['uRes', 'uTime', 'uScale', 'uWarp', 'uAngle', 'uGrain', 'uC0', 'uC1', 'uC2', 'uC3'];

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`shader compile failed: ${log}`);
  }
  return sh;
}

function program(gl, fragSrc) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragSrc);
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(`program link failed: ${gl.getProgramInfoLog(p)}`);
  }
  const u = {};
  for (const name of UNIFORM_NAMES) u[name] = gl.getUniformLocation(p, name);
  return { program: p, u };
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export class Engine {
  constructor(canvas, shaders) {
    this.canvas = canvas;
    this.shaders = shaders;
    this.gl = canvas.getContext('webgl', {
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    });
    if (!this.gl) throw new Error('WebGL is not available in this browser');
    this.gl.disable(this.gl.DEPTH_TEST);
    this.gl.disable(this.gl.CULL_FACE);

    this.buffer = this.gl.createBuffer();
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffer);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), this.gl.STATIC_DRAW);

    this.programs = new Map();
    this.current = null;
    this.time = 6.4; /* open on a composed frame, not a blank first second */
    this.uniforms = { speed: 1, scale: 1, warp: 0.35, angle: 0, grain: 0.25 };
    this.colors = ['#05070D', '#1E3A8A', '#38BDF8', '#E8F9FF'];
    this.playing = true;
    this.dirty = true;
    this.frames = 0;
    this.fps = 60;
    this.lastFpsAt = 0;
    this.lastNow = 0;
    this.hidden = false;

    this.resize();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  setShader(id) {
    if (!this.programs.has(id)) {
      const shader = this.shaders.find((s) => s.id === id);
      if (!shader) return;
      this.programs.set(id, program(this.gl, fragmentFor(shader)));
    }
    this.current = this.programs.get(id);
    this.dirty = true;
  }

  setUniforms(patch) {
    Object.assign(this.uniforms, patch);
    this.dirty = true;
  }

  setColors(colors) {
    this.colors = colors.slice();
    this.dirty = true;
  }

  setPlaying(v) {
    this.playing = !!v;
    this.dirty = true;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
    this.dirty = true;
  }

  draw() {
    const gl = this.gl;
    const c = this.current;
    if (!c) return;
    gl.useProgram(c.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    const loc = gl.getAttribLocation(c.program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(c.u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(c.u.uTime, this.time);
    gl.uniform1f(c.u.uScale, this.uniforms.scale);
    gl.uniform1f(c.u.uWarp, this.uniforms.warp);
    gl.uniform1f(c.u.uAngle, this.uniforms.angle);
    gl.uniform1f(c.u.uGrain, this.uniforms.grain);
    gl.uniform3fv(c.u.uC0, hexToRgb(this.colors[0]));
    gl.uniform3fv(c.u.uC1, hexToRgb(this.colors[1]));
    gl.uniform3fv(c.u.uC2, hexToRgb(this.colors[2]));
    gl.uniform3fv(c.u.uC3, hexToRgb(this.colors[3]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.frames++;
  }

  loop(now) {
    this.raf = requestAnimationFrame(this.loop);
    const dt = this.lastNow ? Math.min(80, now - this.lastNow) : 16.6;
    this.lastNow = now;
    if (this.playing) this.time += (dt / 1000) * this.uniforms.speed;

    if (this.playing || this.dirty) {
      this.draw();
      this.dirty = false;
    }

    if (now - this.lastFpsAt > 500) {
      this.fps = Math.round((this.frames * 1000) / Math.max(1, now - this.lastFpsAt || 1));
      this.frames = 0;
      this.lastFpsAt = now;
    }
  }

  /* Read a centre patch back from the current frame — used by the harness. */
  sample(size = 120) {
    const gl = this.gl;
    this.draw();
    const w = Math.min(size, this.canvas.width);
    const h = Math.min(size, this.canvas.height);
    const x = Math.floor((this.canvas.width - w) / 2);
    const y = Math.floor((this.canvas.height - h) / 2);
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(x, y, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    let min = 255, max = 0, sum = 0;
    const seen = new Set();
    for (let i = 0; i < px.length; i += 4) {
      const l = (px[i] * 0.2126 + px[i + 1] * 0.7152 + px[i + 2] * 0.0722) | 0;
      if (l < min) min = l;
      if (l > max) max = l;
      sum += l;
      if (i % 64 === 0) seen.add(`${px[i] >> 4},${px[i + 1] >> 4},${px[i + 2] >> 4}`);
    }
    const n = px.length / 4;
    return { min, max, mean: +(sum / n).toFixed(2), spread: max - min, buckets: seen.size, w, h };
  }

  dispose() {
    cancelAnimationFrame(this.raf);
  }
}

/* Thumbnails: render each shader once into an offscreen buffer and keep the
   result as a data URL, so the shader list shows real frames, not mockups. */
export function renderThumbnails(shaders, colors, size = { w: 240, h: 150 }) {
  const canvas = document.createElement('canvas');
  canvas.width = size.w;
  canvas.height = size.h;
  const gl = canvas.getContext('webgl', {
    antialias: false,
    depth: false,
    preserveDrawingBuffer: true,
    premultipliedAlpha: false
  });
  if (!gl) return {};
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.viewport(0, 0, size.w, size.h);

  const rgb = colors.map(hexToRgb);
  const out = {};
  for (const shader of shaders) {
    let p;
    try {
      p = program(gl, fragmentFor(shader));
    } catch (err) {
      out[shader.id] = '';
      continue;
    }
    gl.useProgram(p.program);
    const loc = gl.getAttribLocation(p.program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(p.u.uRes, size.w, size.h);
    gl.uniform1f(p.u.uTime, 6.4);
    gl.uniform1f(p.u.uScale, 1);
    gl.uniform1f(p.u.uWarp, 0.35);
    gl.uniform1f(p.u.uAngle, 0);
    gl.uniform1f(p.u.uGrain, 0.12);
    gl.uniform3fv(p.u.uC0, rgb[0]);
    gl.uniform3fv(p.u.uC1, rgb[1]);
    gl.uniform3fv(p.u.uC2, rgb[2]);
    gl.uniform3fv(p.u.uC3, rgb[3]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    out[shader.id] = canvas.toDataURL('image/jpeg', 0.82);
    gl.deleteProgram(p.program);
  }
  gl.deleteBuffer(buf);
  return out;
}
