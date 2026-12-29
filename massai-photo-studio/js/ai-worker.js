/* MASSAI PHOTO STUDIO - AI ya ndani ya kifaa (offline). Inafanya kazi kwenye Worker ili app isigande. */
let mode = null, ready = null;
const sessions = {}, base = new URL('../', self.location.href).href;
const PARTS = { object: ['object.onnx.p0', 'object.onnx.p1', 'object.onnx.p2'] };
const CPU_ONLY = { object: 1, face: 1, person: 1 };
const post = (id, m, t) => self.postMessage({ id, ...m }, t || []);

async function grab(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('Faili la AI halikupatikana: ' + url.split('/').pop() + ' (' + r.status + ')');
  return r;
}
async function init(useGpu) {
  let gpu = false;
  if (useGpu && self.navigator.gpu) { try { gpu = !!(await navigator.gpu.requestAdapter()); } catch (e) {} }
  mode = gpu ? 'gpu' : 'cpu';
  importScripts(base + 'lib/' + (gpu ? 'ort.webgpu.min.js' : 'ort.wasm.min.js'));
  const r = await grab(base + 'lib/ort-' + mode + '.wasm.gz.bin');
  ort.env.wasm.wasmBinary = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  ort.env.wasm.wasmPaths = { mjs: base + 'lib/' + (gpu ? 'ort-wasm-simd-threaded.asyncify.mjs' : 'ort-wasm-simd-threaded.mjs') };
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(8, Math.max(1, (navigator.hardwareConcurrency || 4) - 1)) : 1;
  ort.env.logLevel = 'error';
}
async function session(name, blob) {
  const key = name + (CPU_ONLY[name] || mode === 'cpu' ? ':cpu' : ':gpu');
  if (sessions[key]) return sessions[key];
  let buf;
  if (blob) buf = await blob.arrayBuffer();
  else buf = await new Blob(await Promise.all((PARTS[name] || [name + '.onnx']).map(async p => (await grab(base + 'models/' + p)).blob()))).arrayBuffer();
  const eps = key.endsWith('gpu') ? ['webgpu', 'wasm'] : ['wasm'];
  let s;
  try { s = await ort.InferenceSession.create(buf, { executionProviders: eps, graphOptimizationLevel: 'all', logSeverityLevel: 3 }); }
  catch (e) { if (eps.length < 2) throw e; s = await ort.InferenceSession.create(buf, { executionProviders: ['wasm'], logSeverityLevel: 3 }); }
  if (blob) for (const k in sessions) if (/^(gfpgan|deoldify)/.test(k)) { try { await sessions[k].release(); } catch (e) {} delete sessions[k]; }
  return sessions[key] = s;
}
async function run(name, data, dims, blob) {
  const s = await session(name, blob);
  const go = async s => { const o = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', data, dims) }); return s.outputNames.map(n => o[n]); };
  let out;
  try { out = await go(s); if (mode === 'gpu' && !CPU_ONLY[name]) { const d = out[0].data; let bad = true; for (let i = 0; i < d.length; i += 997) { if (d[i] !== d[i]) { bad = true; break; } if (d[i] !== d[0]) bad = false; } if (bad && name !== 'erase') throw new Error('gpu'); } }
  catch (e) {
    if (mode !== 'gpu' || CPU_ONLY[name]) throw e;
    CPU_ONLY[name] = 1; return run(name, data, dims, blob);   // GPU imekosea: rudi CPU
  }
  return out;
}
const mk = (w, h) => new OffscreenCanvas(w, h);
function pix(img, w, h) { const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; }
function chw(d, n, m, s) { const f = new Float32Array(3 * n); for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) f[c * n + i] = (d[i * 4 + c] / 255 - m[c]) / s[c]; return f; }
const H = [.5, .5, .5];

async function faces(bmp) {
  const d = pix(bmp, 320, 240), n = 320 * 240, f = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) f[c * n + i] = (d[i * 4 + c] - 127) / 128;
  const [sc, bx] = await run('face', f, [1, 3, 240, 320]);
  let l = [];
  for (let i = 0; i < 4420; i++) { const p = sc.data[i * 2 + 1]; if (p > .7) l.push({ p, x0: bx.data[i * 4], y0: bx.data[i * 4 + 1], x1: bx.data[i * 4 + 2], y1: bx.data[i * 4 + 3] }); }
  l.sort((a, b) => b.p - a.p); const keep = [];
  for (const a of l) if (!keep.some(b => { const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (w <= 0 || h <= 0) return 0; const I = w * h; return I / ((a.x1 - a.x0) * (a.y1 - a.y0) + (b.x1 - b.x0) * (b.y1 - b.y0) - I) > .3; })) keep.push(a);
  return keep.map(a => ({ p: a.p, x: a.x0 * bmp.width, y: a.y0 * bmp.height, w: (a.x1 - a.x0) * bmp.width, h: (a.y1 - a.y0) * bmp.height }));
}
/* Guided filter: inarudisha kingo kali (nywele) kutoka kwenye picha yenyewe */
function box(a, w, h, r) {
  const t = new Float32Array(w * h), o = new Float32Array(w * h);
  for (let y = 0; y < h; y++) { let s = 0, k = 0; for (let x = -r; x < w; x++) { if (x + r < w) { s += a[y * w + x + r]; k++; } if (x - r - 1 >= 0) { s -= a[y * w + x - r - 1]; k--; } if (x >= 0) t[y * w + x] = s / k; } }
  for (let x = 0; x < w; x++) { let s = 0, k = 0; for (let y = -r; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; k++; } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; k--; } if (y >= 0) o[y * w + x] = s / k; } }
  return o;
}
function guided(I, p, w, h, r, eps) {
  const n = w * h, mul = (a, b) => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = a[i] * b[i]; return o; };
  const mI = box(I, w, h, r), mp = box(p, w, h, r), cI = box(mul(I, I), w, h, r), cp = box(mul(I, p), w, h, r), a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) { a[i] = (cp[i] - mI[i] * mp[i]) / (cI[i] - mI[i] * mI[i] + eps); b[i] = mp[i] - a[i] * mI[i]; }
  const A = box(a, w, h, r), B = box(b, w, h, r), o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = Math.min(1, Math.max(0, A[i] * I[i] + B[i]));
  return o;
}
async function matte(bmp, kind) {
  if (kind === 'auto') { const f = await faces(bmp); const big = f.some(a => a.w * a.h > bmp.width * bmp.height * .004); kind = big ? 'person' : 'object'; }
  let mw, mh, m;
  if (kind === 'person') {
    const s = 512 / Math.min(bmp.width, bmp.height), cap = Math.min(1, 1024 / (Math.max(bmp.width, bmp.height) * s));
    mw = Math.max(32, Math.round(bmp.width * s * cap / 32) * 32); mh = Math.max(32, Math.round(bmp.height * s * cap / 32) * 32);
    m = Float32Array.from((await run('person', chw(pix(bmp, mw, mh), mw * mh, H, H), [1, 3, mh, mw]))[0].data);
  } else {
    mw = mh = 320;
    m = Float32Array.from((await run('object', chw(pix(bmp, 320, 320), 102400, [.485, .456, .406], [.229, .224, .225]), [1, 3, 320, 320]))[0].data);
    let a = 1e9, b = -1e9; for (const v of m) { if (v < a) a = v; if (v > b) b = v; } for (let i = 0; i < m.length; i++) m[i] = (m[i] - a) / (b - a || 1);
  }
  // panua alpha hadi ukubwa wa kati kisha noa kingo kwa kutumia picha
  const k = Math.min(1, 1400 / Math.max(bmp.width, bmp.height)), W = Math.max(1, Math.round(bmp.width * k)), HH = Math.max(1, Math.round(bmp.height * k));
  const sm = mk(mw, mh), sx = sm.getContext('2d'), id = sx.createImageData(mw, mh);
  for (let i = 0; i < m.length; i++) { const v = Math.max(0, Math.min(255, m[i] * 255)); id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
  sx.putImageData(id, 0, 0);
  const up = pix(sm, W, HH), g = pix(bmp, W, HH), n = W * HH, I = new Float32Array(n), p = new Float32Array(n);
  for (let i = 0; i < n; i++) { I[i] = (g[i * 4] * .3 + g[i * 4 + 1] * .59 + g[i * 4 + 2] * .11) / 255; p[i] = up[i * 4] / 255; }
  const r = Math.max(2, Math.round((kind === 'person' ? .006 : .01) * Math.max(W, HH))), q = guided(I, p, W, HH, r, 1e-4);
  const oc = mk(W, HH), ox = oc.getContext('2d'), od = ox.createImageData(W, HH);
  for (let i = 0; i < n; i++) {
    // eneo la uhakika libaki lilivyo; kingo tu zinanolewa
    const e = 4 * p[i] * (1 - p[i]), v0 = p[i] * (1 - e) + q[i] * e, v = Math.min(1, Math.max(0, (v0 - .04) / .91));
    od.data[i * 4] = od.data[i * 4 + 1] = od.data[i * 4 + 2] = 255; od.data[i * 4 + 3] = v * 255;
  }
  ox.putImageData(od, 0, 0);
  return { mask: oc.transferToImageBitmap(), kind };
}
async function upscale(id, bmp, scale, clean) {
  const name = clean ? 'srclean' : 'sr', T = 192, P = 10, w = bmp.width, h = bmp.height;
  const out = mk(Math.round(w * scale), Math.round(h * scale)), ox = out.getContext('2d'); ox.imageSmoothingQuality = 'high';
  const src = mk(w, h).getContext('2d', { willReadFrequently: true }); src.drawImage(bmp, 0, 0);
  const nx = Math.ceil(w / T), ny = Math.ceil(h / T); let done = 0;
  const S = T + 2 * P, tile = mk(S * 4, S * 4), tx = tile.getContext('2d');
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const X = i * T - P, Y = j * T - P, n = S * S, f = new Float32Array(3 * n), d = src.getImageData(Math.max(0, X), Math.max(0, Y), Math.min(w, X + S) - Math.max(0, X), Math.min(h, Y + S) - Math.max(0, Y));
    const ax = Math.max(0, X), ay = Math.max(0, Y);
    for (let y = 0; y < S; y++) { const sy = Math.min(d.height - 1, Math.max(0, Y + y - ay)); for (let x = 0; x < S; x++) { const sx = Math.min(d.width - 1, Math.max(0, X + x - ax)), q = (sy * d.width + sx) * 4, z = y * S + x; f[z] = d.data[q] / 255; f[n + z] = d.data[q + 1] / 255; f[2 * n + z] = d.data[q + 2] / 255; } }
    const [o] = await run(name, f, [1, 3, S, S]), N = S * 4, M = N * N, im = tx.createImageData(N, N), od = o.data;
    for (let z = 0; z < M; z++) { im.data[z * 4] = od[z] * 255; im.data[z * 4 + 1] = od[M + z] * 255; im.data[z * 4 + 2] = od[2 * M + z] * 255; im.data[z * 4 + 3] = 255; }
    tx.putImageData(im, 0, 0);
    const cw = Math.min(T, w - i * T), ch = Math.min(T, h - j * T), dx = Math.round(i * T * scale), dy = Math.round(j * T * scale), ex = Math.round((i * T + cw) * scale), ey = Math.round((j * T + ch) * scale);
    ox.drawImage(tile, P * 4, P * 4, cw * 4, ch * 4, dx, dy, ex - dx, ey - dy);
    post(id, { prog: ++done / (nx * ny) });
  }
  return out.transferToImageBitmap();
}
async function erase(bmp, mask) { // zote 512x512
  const a = pix(bmp, 512, 512), k = pix(mask, 512, 512), n = 512 * 512, f = new Float32Array(4 * n);
  for (let i = 0; i < n; i++) { const m = k[i * 4 + 3] > 100 ? 1 : 0; f[i] = .5 - m; for (let c = 0; c < 3; c++) f[(c + 1) * n + i] = (a[i * 4 + c] / 127.5 - 1) * (1 - m); }
  const o = (await run('erase', f, [1, 4, 512, 512]))[0].data, c = mk(512, 512), x = c.getContext('2d'), d = x.createImageData(512, 512);
  for (let i = 0; i < n; i++) { for (let q = 0; q < 3; q++) d.data[i * 4 + q] = o[q * n + i] * 127.5 + 127.5; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); return c.transferToImageBitmap();
}
async function facefix(bmp, blob) {
  const o = (await run('gfpgan', chw(pix(bmp, 512, 512), 262144, H, H), [1, 3, 512, 512], blob))[0].data, n = 262144, c = mk(512, 512), x = c.getContext('2d'), d = x.createImageData(512, 512);
  for (let i = 0; i < n; i++) { for (let q = 0; q < 3; q++) d.data[i * 4 + q] = o[q * n + i] * 127.5 + 127.5; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0); return c.transferToImageBitmap();
}
async function colorize(bmp, blob) {
  const S = 512, d = pix(bmp, S, S), n = S * S, f = new Float32Array(3 * n);
  const m = [.485, .456, .406], s = [.229, .224, .225];
  for (let i = 0; i < n; i++) { const g = d[i * 4] * .299 + d[i * 4 + 1] * .587 + d[i * 4 + 2] * .114; for (let c = 0; c < 3; c++) f[c * n + i] = COLOR_RAW ? g : (g / 255 - m[c]) / s[c]; }
  const o = (await run('deoldify', f, [1, 3, S, S], blob))[0].data, c = mk(S, S), x = c.getContext('2d'), q = x.createImageData(S, S);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) q.data[i * 4 + k] = COLOR_RAW ? o[k * n + i] : (o[k * n + i] * s[k] + m[k]) * 255; q.data[i * 4 + 3] = 255; }
  x.putImageData(q, 0, 0); return c.transferToImageBitmap();
}
const COLOR_RAW = true;
let chain = Promise.resolve();
self.onmessage = e => { chain = chain.then(() => handle(e.data)); };
async function handle(m) {
  try {
    ready = ready || init(m.gpu); await ready;
    let r, t = [];
    if (m.op === 'warm') r = { mode, threads: ort.env.wasm.numThreads };
    else if (m.op === 'faces') r = await faces(m.bmp);
    else if (m.op === 'matte') { r = await matte(m.bmp, m.kind); t = [r.mask]; }
    else if (m.op === 'upscale') { r = await upscale(m.id, m.bmp, m.scale, m.clean); t = [r]; }
    else if (m.op === 'erase') { r = await erase(m.bmp, m.mask); t = [r]; }
    else if (m.op === 'facefix') { r = await facefix(m.bmp, m.blob); t = [r]; }
    else if (m.op === 'colorize') { r = await colorize(m.bmp, m.blob); t = [r]; }
    post(m.id, { ok: r }, t);
  } catch (err) { if (!mode || !self.ort) ready = null; post(m.id, { err: String(err && err.message || err) }); }
}
