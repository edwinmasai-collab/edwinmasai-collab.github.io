/* Uboreshaji wa picha usiotumia AI, mandhari zilizochorwa, miaka ya zamani, vipimo, PDF na DPI */
'use strict';
const px = c => ctx(c, 1).getImageData(0, 0, c.width, c.height);
const lum = (r, g, b) => r * .299 + g * .587 + b * .114;

/* ---------- Boresha kiotomatiki ---------- */
function autoStats(c) {
  const s = fitC(c, 320), d = px(s).data, H = [0, 1, 2].map(() => new Uint32Array(256)), L = new Uint32Array(256); let n = 0;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; n++; for (let k = 0; k < 3; k++) H[k][d[i + k]]++; L[lum(d[i], d[i + 1], d[i + 2]) | 0]++; }
  const pc = (h, p) => { let a = 0, t = n * p; for (let i = 0; i < 256; i++) { a += h[i]; if (a >= t) return i; } return 255; };
  return { lo: pc(L, .006), hi: pc(L, .994), mid: pc(L, .5), ch: H.map(h => [pc(h, .01), pc(h, .99), pc(h, .5)]) };
}
function autoEnhance(c, k = 1, colorFix = 1) {
  const s = autoStats(c), o = cloneC(c), im = px(o), d = im.data, T = [];
  for (let q = 0; q < 3; q++) {
    const lo = s.lo + (s.ch[q][0] - s.lo) * .6 * colorFix, hi = Math.max(lo + 40, s.hi + (s.ch[q][1] - s.hi) * .6 * colorFix), m = clamp((s.mid - s.lo) / (s.hi - s.lo || 1), .12, .85), g = clamp(Math.log(.46) / Math.log(m), .68, 1.35);
    T[q] = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const v = 255 * Math.pow(clamp((i - lo) / (hi - lo), 0, 1), g); T[q][i] = i + (v - i) * k; }
  }
  for (let i = 0; i < d.length; i += 4) { d[i] = T[0][d[i]]; d[i + 1] = T[1][d[i + 1]]; d[i + 2] = T[2][d[i + 2]]; }
  ctx(o).putImageData(im, 0, 0); return o;
}
/* Ukali (unsharp) kwenye mwanga tu */
function sharpen(c, amt = .6, r = 1.2) {
  const b = mkc(c.width, c.height), x = ctx(b, 1); x.filter = `blur(${r}px)`; x.drawImage(c, 0, 0); x.filter = 'none';
  const o = cloneC(c), a = px(o), B = px(b).data, d = a.data;
  for (let i = 0; i < d.length; i += 4) { let v = lum(d[i] - B[i], d[i + 1] - B[i + 1], d[i + 2] - B[i + 2]); v = Math.abs(v) < 2 ? 0 : clamp(v * amt, -40, 40); d[i] += v; d[i + 1] += v; d[i + 2] += v; }
  ctx(o).putImageData(a, 0, 0); return o;
}
/* Punguza chembechembe: wastani unaoheshimu kingo (guided, kwa kila rangi) */
function boxF(a, w, h, r) { const t = new Float32Array(w * h), o = new Float32Array(w * h); for (let y = 0; y < h; y++) { let s = 0, k = 0; const q = y * w; for (let x = -r; x < w; x++) { if (x + r < w) { s += a[q + x + r]; k++; } if (x - r > 0) { s -= a[q + x - r - 1]; k--; } if (x >= 0) t[q + x] = s / k; } } const s = new Float32Array(w); let k = 0; for (let y = -r; y < h; y++) { if (y + r < h) { const q = (y + r) * w; for (let x = 0; x < w; x++) s[x] += t[q + x]; k++; } if (y - r > 0) { const q = (y - r - 1) * w; for (let x = 0; x < w; x++) s[x] -= t[q + x]; k--; } if (y >= 0) { const q = y * w; for (let x = 0; x < w; x++) o[q + x] = s[x] / k; } } return o; }
function denoise(c, k = .5) {
  const o = cloneC(c), im = px(o), d = im.data, w = c.width, hh = c.height, n = w * hh, r = Math.max(2, Math.round(Math.max(w, hh) / 700)), eps = Math.pow(4 + 26 * k, 2);
  for (let q = 0; q < 3; q++) { const I = new Float32Array(n), Q = new Float32Array(n); for (let i = 0; i < n; i++) { I[i] = d[i * 4 + q]; Q[i] = I[i] * I[i]; } const m = boxF(I, w, hh, r), v = boxF(Q, w, hh, r), a = new Float32Array(n), b = new Float32Array(n); for (let i = 0; i < n; i++) { const s = Math.max(0, v[i] - m[i] * m[i]); a[i] = s / (s + eps); b[i] = m[i] * (1 - a[i]); } const A = boxF(a, w, hh, r), B = boxF(b, w, hh, r); for (let i = 0; i < n; i++) d[i * 4 + q] = A[i] * I[i] + B[i]; }
  ctx(o).putImageData(im, 0, 0); return o;
}
/* Tafuta mikwaruzo na madoa myembamba kwenye picha ya zamani (top-hat/black-hat). Inarudisha mask yenye alpha */
function scratchMask(c, sens = .5, faces = []) {
  const s = fitC(c, 1100), w = s.width, hh = s.height, n = w * hh, d = px(s).data, g = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = lum(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
  const R = 4, ext = (a, mx) => { const f = (a, dx, dy) => { const o = new Float32Array(n); for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) { let v = a[y * w + x]; for (let k = -R; k <= R; k++) { const X = x + k * dx, Y = y + k * dy; if (X < 0 || Y < 0 || X >= w || Y >= hh) continue; const t = a[Y * w + X]; if (mx ? t > v : t < v) v = t; } o[y * w + x] = v; } return o; }; return f(f(a, 1, 0), 0, 1); };
  const open = ext(ext(g, 0), 1), close = ext(ext(g, 1), 0), th = 58 - 40 * sens, bin = new Uint8Array(n);
  const near = boxF(g, w, hh, 14), sq = new Float32Array(n); for (let i = 0; i < n; i++) sq[i] = g[i] * g[i]; const v = boxF(sq, w, hh, 14);
  for (let i = 0; i < n; i++) { const sd = Math.sqrt(Math.max(0, v[i] - near[i] * near[i])), t = th + sd * .7; if (g[i] - open[i] > t || close[i] - g[i] > t * 1.25) bin[i] = 1; }
  for (const f of faces) { const k = w / c.width, x0 = f.x * k + f.w * k * .08, x1 = (f.x + f.w) * k - f.w * k * .08, y0 = f.y * k + f.h * k * .12, y1 = (f.y + f.h) * k; for (let y = Math.max(0, y0 | 0); y < Math.min(hh, y1); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(w, x1); x++) { const i = y * w + x; if (bin[i] && Math.max(g[i] - open[i], close[i] - g[i]) < th + 45) bin[i] = 0; } }
  // baki na mistari mirefu tu (mikwaruzo), si alama ndogo za kawaida
  const lab = new Int32Array(n), st = new Int32Array(n), m = mkc(w, hh), x = ctx(m), im = x.createImageData(w, hh); let L = 0, tot = 0;
  for (let i0 = 0; i0 < n; i0++) { if (!bin[i0] || lab[i0]) continue; L++; let sp = 0, cnt = 0, a = w, b = hh, e = 0, f = 0; const mem = []; st[sp++] = i0; lab[i0] = L; while (sp) { const i = st[--sp], X = i % w, Y = (i / w) | 0; mem.push(i); cnt++; if (X < a) a = X; if (X > e) e = X; if (Y < b) b = Y; if (Y > f) f = Y; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const nx = X + dx, ny = Y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= hh) continue; const j = ny * w + nx; if (bin[j] && !lab[j]) { lab[j] = L; st[sp++] = j; } } } const len = Math.hypot(e - a, f - b); if (len > Math.max(w, hh) * (.05 - .03 * sens) && cnt < len * 6) { tot += cnt; for (const i of mem) im.data[i * 4 + 3] = 255; } }
  x.putImageData(im, 0, 0); const o = mkc(c.width, c.height), y = ctx(o), k = c.width / w, q = Math.max(1.5, 2 * k);
  for (let a = 0; a < 8; a++) y.drawImage(m, Math.cos(a * .785) * q, Math.sin(a * .785) * q, o.width, o.height); y.drawImage(m, 0, 0, o.width, o.height);
  return { mask: o, share: tot / n };
}
/* Kufuta maeneo mengi kwa vipande */
async function eraseTiles(c, mask, prog) {
  let o = c; const T = Math.min(512, Math.max(256, Math.round(Math.max(c.width, c.height) / 4))), jobs = [], s = ctx(mask, 1);
  for (let y = 0; y < c.height; y += T) for (let x = 0; x < c.width; x += T) { const w = Math.min(T, c.width - x), hh = Math.min(T, c.height - y), d = s.getImageData(x, y, w, hh).data; let k = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 60) k++; if (k > 3) jobs.push([x, y, w, hh]); }
  for (let i = 0; i < jobs.length; i++) { const [x, y, w, hh] = jobs[i], p = T / 4 | 0, X = Math.max(0, x - p), Y = Math.max(0, y - p), W = Math.min(c.width - X, w + 2 * p), HH = Math.min(c.height - Y, hh + 2 * p), a = mkc(W, HH), m = mkc(W, HH); ctx(a).drawImage(o, -X, -Y); ctx(m).drawImage(mask, -X, -Y); const A = await createImageBitmap(flat(a)), M = await createImageBitmap(m), r = await AI.call('erase', { bmp: A, mask: M }, [A, M]); const q = mkc(W, HH), z = ctx(q); z.drawImage(r, 0, 0, W, HH); z.globalCompositeOperation = 'destination-in'; const sf = mkc(W, HH), sz = ctx(sf); sz.filter = 'blur(1px)'; sz.drawImage(m, 0, 0); sz.filter = 'none'; sz.drawImage(m, 0, 0); z.drawImage(sf, 0, 0); if (o === c) o = cloneC(c); const oz = ctx(o); oz.save(); oz.beginPath(); oz.rect(x, y, w, hh); oz.clip(); oz.drawImage(q, X, Y); oz.restore(); prog && prog((i + 1) / jobs.length); }
  return o;
}

/* ---------- Miaka ya zamani na mitindo (offline) ---------- */
const LOOKS = {
  asili: ['Asili', {}],
  m1920: ['1920 Sepia', { sat: -100, tint2: [112, 66, 20], tintK: .62, con: -8, fade: 26, vig: 62, grain: 46, blur: .7 }],
  m1950: ['1950 Nyeusi-nyeupe', { sat: -100, con: 24, fade: 10, vig: 34, grain: 34 }],
  m1960: ['1960 Kodachrome', { sat: 24, con: 20, temp: 16, fade: 8, vig: 20, grain: 14 }],
  m1970: ['1970 Joto', { sat: -12, con: -10, temp: 38, tint: 8, fade: 32, vig: 22, grain: 24 }],
  m1980: ['1980 Studio', { sat: 16, con: 8, temp: 12, tint: 14, fade: 20, vig: 26, grain: 22, blur: .45, leak: .34 }],
  vhs: ['1985 VHS', { sat: 28, con: -6, temp: -10, tint: 10, fade: 24, grain: 30, vhs: 1 }],
  m1990: ['1990 Kamera ya flash', { sat: 12, con: 26, temp: 6, exp: 12, vig: 44, grain: 16, date: 1 }],
  m2000: ['2000 Digital', { sat: 20, con: 16, temp: -12, sharp: 50 }],
  sinema: ['Sinema', { sat: -6, con: 24, vig: 34, split: 1 }],
  dhahabu: ['Saa ya dhahabu', { sat: 16, con: 8, temp: 34, exp: 6, vig: 16, leak: .22 }],
  usiku: ['Usiku wa buluu', { sat: -14, con: 14, temp: -42, exp: -14, vig: 42 }],
  safi: ['Safi na angavu', { exp: 12, shadows: 30, high: -14, vib: 24, clarity: 16 }],
  kolezo: ['HDR kali', { clarity: 62, shadows: 40, high: -36, vib: 26, sharp: 26 }],
  noir: ['Noir', { sat: -100, con: 58, vig: 58, grain: 18, clarity: 24 }]
};
function lookExtras(c, a) { // tabaka zisizoweza kufanyika kwenye GPU
  const o = cloneC(c), x = ctx(o), w = o.width, hh = o.height, M = Math.max(w, hh);
  if (a.leak) { x.globalCompositeOperation = 'screen'; let g = x.createRadialGradient(w * 1.02, hh * .3, 0, w * 1.02, hh * .3, M * .6); g.addColorStop(0, `rgba(255,120,50,${a.leak})`); g.addColorStop(1, 'rgba(255,60,90,0)'); x.fillStyle = g; x.fillRect(0, 0, w, hh); g = x.createRadialGradient(0, hh, 0, 0, hh, M * .45); g.addColorStop(0, `rgba(255,60,120,${a.leak * .6})`); g.addColorStop(1, 'rgba(255,60,90,0)'); x.fillStyle = g; x.fillRect(0, 0, w, hh); }
  if (a.vhs) { x.globalCompositeOperation = 'lighten'; x.globalAlpha = .35; const r = mkc(w, hh), y = ctx(r); y.drawImage(c, 0, 0); y.globalCompositeOperation = 'multiply'; y.fillStyle = '#ff2040'; y.fillRect(0, 0, w, hh); x.drawImage(r, M * .005, 0); x.globalAlpha = .22; x.globalCompositeOperation = 'multiply'; x.fillStyle = '#000'; const s = Math.max(2, hh / 300); for (let q = 0; q < hh; q += s * 2) x.fillRect(0, q, w, s); }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  if (a.date) { const s = M * .032, t = a.dateText || "'94  8 12"; x.font = `700 ${s}px "Courier New",monospace`; x.textAlign = 'right'; x.shadowColor = '#ff5a00'; x.shadowBlur = s * .4; x.fillStyle = '#ffb347'; x.fillText(t, w - s, hh - s); }
  if (hasAlpha(c)) { x.shadowBlur = 0; x.globalCompositeOperation = 'destination-in'; x.drawImage(c, 0, 0); } return o;
}

/* ---------- Mandhari zilizochorwa na app yenyewe ---------- */
function rnd(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const G = (x, y0, y1, st) => { const g = x.createLinearGradient(0, y0, 0, y1); st.forEach(([p, c]) => g.addColorStop(p, c)); return g; };
function ridge(x, w, hh, base, amp, seed, fill, rough = 5) { const r = rnd(seed), ph = [...Array(rough)].map(() => r() * 6.3); x.beginPath(); x.moveTo(0, hh); for (let i = 0; i <= w; i += Math.max(1, w / 400)) { let v = 0; for (let k = 0; k < rough; k++) v += Math.sin(i / w * 6.3 * (k * 1.7 + .7) + ph[k]) / (k + 1); x.lineTo(i, hh * base - v * hh * amp); } x.lineTo(w, hh); x.closePath(); x.fillStyle = fill; x.fill(); }
function clouds(x, w, hh, y0, y1, seed, a, col = '255,255,255') { const r = rnd(seed); for (let c = 0; c < 9; c++) { const X = r() * w, Y = hh * (y0 + r() * (y1 - y0)), S = w * (.05 + r() * .1); for (let i = 0; i < 16; i++) { const px = X + (r() - .5) * S * 3.4, py = Y + (r() - .5) * S * .55, R = S * (.35 + r() * .6), g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2); } } }
function acacia(x, X, Y, s, col) { x.strokeStyle = x.fillStyle = col; x.lineCap = 'round'; x.lineWidth = s * .05; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X - s * .04, Y - s * .3, X + s * .02, Y - s * .5); x.stroke(); x.lineWidth = s * .026; for (const a of [-.42, -.2, .16, .4]) { x.beginPath(); x.moveTo(X, Y - s * .4); x.quadraticCurveTo(X + a * s * .5, Y - s * .62, X + a * s, Y - s * .74); x.stroke(); } const r = rnd(X | 0 || 3); for (let i = 0; i < 26; i++) { const t = (r() - .5) * 2; x.beginPath(); x.ellipse(X + t * s * .56, Y - s * (.76 + (1 - t * t) * .1 * r()), s * .14, s * .045, 0, 0, 7); x.fill(); } }
const studio = (a, b, f) => (x, w, hh) => { const g = x.createRadialGradient(w / 2, hh * .4, 0, w / 2, hh * .45, Math.max(w, hh) * .75); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, hh); if (f) { x.fillStyle = G(x, hh * .74, hh, [[0, 'rgba(0,0,0,0)'], [.12, 'rgba(0,0,0,.16)'], [1, 'rgba(0,0,0,.02)']]); x.fillRect(0, hh * .74, w, hh * .26); } };
const SCENES = {
  studioKijivu: ['Studio kijivu', studio('#d9dadb', '#73777b', 1)], studioBluu: ['Studio bluu', studio('#6fa8dc', '#123a68', 1)], studioKahawia: ['Studio kahawia', studio('#a98a69', '#33241a', 1)], studioNyeupe: ['Studio nyeupe', studio('#ffffff', '#d5d8da', 1)], studioNyekundu: ['Studio nyekundu', studio('#c4414a', '#3d0a12', 1)],
  michirizi1980: ['Studio ya 1980', (x, w, hh) => { studio('#7d6fb5', '#1b1440')(x, w, hh); const r = rnd(8); x.lineCap = 'round'; for (let i = 0; i < 60; i++) { const X = r() * w, Y = r() * hh, L = w * (.1 + r() * .3); x.strokeStyle = ['rgba(255,120,190,.16)', 'rgba(110,220,255,.17)', 'rgba(255,225,150,.12)'][i % 3]; x.lineWidth = w * (.008 + r() * .03); x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L * .5, Y - L); x.stroke(); } x.filter = `blur(${w / 160}px)`; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; }],
  bahari: ['Bahari na ufukwe', (x, w, hh) => { x.fillStyle = G(x, 0, hh * .55, [[0, '#2f8fd6'], [1, '#cdeefb']]); x.fillRect(0, 0, w, hh * .56); clouds(x, w, hh, .08, .36, 4, .2); x.fillStyle = G(x, hh * .54, hh * .8, [[0, '#0b6d9c'], [.5, '#17a3b8'], [1, '#8be3dc']]); x.fillRect(0, hh * .54, w, hh * .28); const r = rnd(5); for (let i = 0; i < 260; i++) { const y = hh * (.545 + Math.pow(r(), 1.6) * .24), k = (y / hh - .54) / .26; x.fillStyle = `rgba(255,255,255,${.1 + r() * .22})`; x.fillRect(r() * w, y, w * (.01 + k * .07), Math.max(1, hh * .0014 * (1 + k * 2))); } x.beginPath(); x.moveTo(0, hh); x.lineTo(0, hh * .8); x.bezierCurveTo(w * .3, hh * .75, w * .6, hh * .86, w, hh * .79); x.lineTo(w, hh); x.fillStyle = G(x, hh * .76, hh, [[0, '#f5e7c4'], [.1, '#ecd7a6'], [1, '#cfae74']]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = hh * .008; x.stroke(); }],
  savana: ['Savana machweo', (x, w, hh) => { x.fillStyle = G(x, 0, hh * .72, [[0, '#3c1d4a'], [.35, '#b3324a'], [.68, '#f5822f'], [1, '#ffd166']]); x.fillRect(0, 0, w, hh); const R = Math.min(w, hh) * .13, g = x.createRadialGradient(w * .66, hh * .6, 0, w * .66, hh * .6, R * 4); g.addColorStop(0, 'rgba(255,240,180,.95)'); g.addColorStop(.24, 'rgba(255,220,130,.8)'); g.addColorStop(.27, 'rgba(255,190,90,.35)'); g.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = g; x.fillRect(0, 0, w, hh); ridge(x, w, hh, .7, .012, 3, '#7a2b2f'); ridge(x, w, hh, .76, .01, 9, '#3a1519'); acacia(x, w * .2, hh * .79, Math.min(w, hh) * .5, '#1c0a0d'); acacia(x, w * .86, hh * .77, Math.min(w, hh) * .24, '#1c0a0d'); x.fillStyle = G(x, hh * .78, hh, [[0, '#2a0f12'], [1, '#0e0506']]); x.fillRect(0, hh * .79, w, hh * .21); }],
  kilimanjaro: ['Mlima wenye theluji', (x, w, hh) => { x.fillStyle = G(x, 0, hh * .7, [[0, '#2766b0'], [1, '#e8f1f7']]); x.fillRect(0, 0, w, hh); const p = [[.0, .62], [.2, .47], [.36, .27], [.44, .235], [.56, .24], [.64, .28], [.8, .47], [1, .6]]; x.beginPath(); x.moveTo(0, hh); p.forEach(([a, b]) => x.lineTo(a * w, b * hh)); x.lineTo(w, hh); x.fillStyle = G(x, hh * .24, hh * .7, [[0, '#6f8199'], [1, '#93a9bb']]); x.fill(); x.save(); x.clip(); const r = rnd(11); for (let i = 0; i < 90; i++) { const X = w * (.3 + r() * .4), Y = hh * .22, L = hh * (.05 + r() * r() * .2); x.fillStyle = `rgba(255,255,255,${.5 + r() * .5})`; x.beginPath(); x.moveTo(X - w * .013, Y); x.lineTo(X + w * .013, Y); x.lineTo(X + (X - w / 2) * .3, Y + L); x.fill(); } x.restore(); clouds(x, w, hh, .5, .62, 2, .22); ridge(x, w, hh, .7, .02, 4, '#5f8a57'); ridge(x, w, hh, .8, .015, 7, '#3f6d3a'); x.fillStyle = G(x, hh * .82, hh, [[0, 'rgba(60,100,45,0)'], [1, '#274a22']]); x.fillRect(0, hh * .8, w, hh * .2); }],
  bustani: ['Bustani (blur)', (x, w, hh) => { x.fillStyle = G(x, 0, hh, [[0, '#dff0b8'], [.45, '#7fb352'], [1, '#2d5a26']]); x.fillRect(0, 0, w, hh); const r = rnd(21); for (let i = 0; i < 150; i++) { const R = w * (.02 + r() * .07), X = r() * w, Y = r() * hh * .85; x.fillStyle = ['rgba(255,255,220,.13)', 'rgba(150,210,90,.17)', 'rgba(30,90,40,.15)', 'rgba(255,170,190,.1)'][i % 4]; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); } x.filter = `blur(${w / 90}px)`; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; }],
  jiji: ['Jiji usiku', (x, w, hh) => { x.fillStyle = G(x, 0, hh, [[0, '#070b1e'], [.6, '#27274d'], [1, '#54395e']]); x.fillRect(0, 0, w, hh); const r = rnd(31); for (let L = 0; L < 3; L++) { let X = -w * .02; while (X < w) { const W = w * (.04 + r() * .08), T = hh * (.72 - L * .02 - r() * (.42 - L * .1)); x.fillStyle = ['#1a1c3a', '#12132b', '#090a1a'][L]; x.fillRect(X, T, W, hh); const s = Math.max(3, w / 170); for (let y = T + s * 2; y < hh * .92; y += s * 2.4) for (let q = X + s; q < X + W - s * 1.6; q += s * 2) if (r() > .56) { x.fillStyle = ['rgba(255,214,130,', 'rgba(255,240,200,', 'rgba(150,200,255,'][r() * 3 | 0] + (.35 + L * .2) + ')'; x.fillRect(q, y, s, s * 1.3); } X += W + w * .004; } } }],
  bokeh: ['Taa za sherehe', (x, w, hh) => { x.fillStyle = G(x, 0, hh, [[0, '#2a0d23'], [1, '#0b0410']]); x.fillRect(0, 0, w, hh); const r = rnd(41); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const R = w * (.01 + r() * .055), c = ['255,190,90', '255,110,120', '255,230,170', '180,110,255'][i % 4], X = r() * w, Y = r() * hh; x.fillStyle = `rgba(${c},${.07 + r() * .2})`; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); x.strokeStyle = `rgba(${c},.2)`; x.lineWidth = R * .06; x.stroke(); } x.globalCompositeOperation = 'source-over'; }],
  maktaba: ['Rafu za vitabu', (x, w, hh) => { x.fillStyle = '#2b1a10'; x.fillRect(0, 0, w, hh); const r = rnd(51), n = 6, H = hh / n; for (let s = 0; s < n; s++) { let X = 0; while (X < w) { const W = w * (.008 + r() * .022), T = H * (.6 + r() * .3); x.fillStyle = ['#7d2f2a', '#2d4a5e', '#8a6a34', '#3c5a3b', '#cdbb94', '#4b3350', '#1f2f45', '#a3562c'][r() * 8 | 0]; x.fillRect(X, s * H + H * .94 - T, W, T); x.fillStyle = 'rgba(255,225,160,.35)'; x.fillRect(X + W * .15, s * H + H * .94 - T * .8, W * .7, T * .035); x.fillRect(X + W * .15, s * H + H * .94 - T * .3, W * .7, T * .025); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(X + W * .84, s * H + H * .94 - T, W * .16, T); X += W; } x.fillStyle = '#5b3a20'; x.fillRect(0, s * H + H * .94, w, H * .06); } x.filter = `blur(${w / 420}px)`; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; const g = x.createRadialGradient(w / 2, hh * .4, 0, w / 2, hh * .5, w * .8); g.addColorStop(0, 'rgba(255,190,110,.18)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); x.fillStyle = g; x.fillRect(0, 0, w, hh); }],
  ofisi: ['Ofisi ya kisasa', (x, w, hh) => { x.fillStyle = '#e9ecec'; x.fillRect(0, 0, w, hh); for (let i = 0; i < 4; i++) { const X = w * (.03 + i * .245), W = w * .225; x.fillStyle = G(x, 0, hh * .7, [[0, '#9fc6e4'], [1, '#eef6f8']]); x.fillRect(X, hh * .06, W, hh * .62); const r = rnd(60 + i); for (let k = 0; k < 5; k++) { const B = W * (.14 + r() * .16), T = hh * (.12 + r() * .34); x.fillStyle = 'rgba(110,140,165,.42)'; x.fillRect(X + k * W * .2, hh * .68 - T, B, T); } x.strokeStyle = '#59646b'; x.lineWidth = w * .006; x.strokeRect(X, hh * .06, W, hh * .62); } x.fillStyle = G(x, hh * .74, hh, [[0, '#b9a48b'], [1, '#8c7459']]); x.fillRect(0, hh * .76, w, hh * .24); x.filter = `blur(${w / 130}px)`; x.drawImage(x.canvas, 0, 0); x.filter = 'none'; }],
  anga: ['Anga la buluu', (x, w, hh) => { x.fillStyle = G(x, 0, hh, [[0, '#1f78c8'], [1, '#c9ecff']]); x.fillRect(0, 0, w, hh); clouds(x, w, hh, .15, .9, 6, .24); clouds(x, w, hh, .4, 1, 12, .2); }],
  nyota: ['Anga la nyota', (x, w, hh) => { x.fillStyle = G(x, 0, hh, [[0, '#03040f'], [.7, '#141a45'], [1, '#3f2a5e']]); x.fillRect(0, 0, w, hh); const r = rnd(71); x.save(); x.translate(w / 2, hh / 2); x.rotate(-.5); for (let i = 0; i < 70; i++) { const X = (r() - .5) * w * 1.7, Y = (r() + r() - 1) * hh * .16, R = w * (.04 + r() * .1), g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, ['rgba(170,140,255,.1)', 'rgba(120,190,255,.1)', 'rgba(255,170,200,.09)'][i % 3]); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(X - R, Y - R, 2 * R, 2 * R); } x.restore(); for (let i = 0; i < 900; i++) { const s = w * .0006 * (1 + Math.pow(r(), 8) * 5); x.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; x.beginPath(); x.arc(r() * w, r() * hh, s, 0, 7); x.fill(); } ridge(x, w, hh, .93, .02, 5, '#04040c'); }]
};
function scene(id, w, hh) { const c = mkc(w, hh); SCENES[id][1](ctx(c), c.width, c.height); return c; }
/* Background: {color}|{c2}|{scene}|{canvas} */
function drawBg(x, bg, w, hh) {
  if (!bg) return; if (bg.canvas) { const c = bg.canvas, k = Math.max(w / c.width, hh / c.height); x.save(); x.imageSmoothingQuality = 'high'; if (bg.blur) x.filter = `blur(${bg.blur * Math.max(w, hh) / 1000}px)`; const o = bg.blur ? 1.06 : 1; x.drawImage(c, (w - c.width * k * o) / 2, (hh - c.height * k * o) / 2, c.width * k * o, c.height * k * o); x.restore(); }
  else if (bg.scene) { const c = scene(bg.scene, w, hh); x.save(); if (bg.blur) x.filter = `blur(${bg.blur * Math.max(w, hh) / 1000}px)`; const p = bg.blur ? Math.max(w, hh) * .03 : 0; x.drawImage(c, -p, -p, w + 2 * p, hh + 2 * p); x.restore(); }
  else if (bg.c2) { x.fillStyle = G(x, 0, hh, [[0, bg.color], [1, bg.c2]]); x.fillRect(0, 0, w, hh); } else if (bg.color) { x.fillStyle = bg.color; x.fillRect(0, 0, w, hh); }
}
/* Linganisha rangi ya mtu na mandhari mpya ili aonekane yupo pale kweli */
function harmonize(fg, bgC, k = .3) {
  const st = c => { const s = fitC(c, 160), d = px(s).data, m = [0, 0, 0]; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; for (let q = 0; q < 3; q++) m[q] += d[i + q]; } return m.map(v => v / (n || 1)); };
  const a = st(fg), b = st(bgC), la = lum(...a), lb = lum(...b), gain = [0, 1, 2].map(q => clamp(1 + ((b[q] / (lb || 1)) / (a[q] / (la || 1)) - 1) * k * .3, .92, 1.08) * clamp(1 + (lb / (la || 1) - 1) * k * .3, .82, 1.1));
  const o = cloneC(fg), im = px(o), d = im.data; for (let i = 0; i < d.length; i += 4) for (let q = 0; q < 3; q++) d[i + q] *= gain[q]; ctx(o).putImageData(im, 0, 0); return o;
}
function compose(cut, bg, o = {}) {
  const w = o.w || cut.width, hh = o.h || cut.height, c = mkc(w, hh), x = ctx(c); drawBg(x, bg, w, hh);
  let f = cut; if (o.match && !bg.color) f = harmonize(cut, c, o.match);
  const s = o.scale || 1, k = Math.min(w / f.width, hh / f.height) * s, W = f.width * k, HH = f.height * k, X = (w - W) / 2 + (o.dx || 0) * w, Y = hh - HH + (o.dy || 0) * hh;
  x.imageSmoothingQuality = 'high'; if (o.shadow) { x.save(); x.shadowColor = `rgba(0,0,0,${o.shadow})`; x.shadowBlur = w * .03; x.shadowOffsetX = w * .01; x.shadowOffsetY = w * .012; x.drawImage(f, X, Y, W, HH); x.restore(); } x.drawImage(f, X, Y, W, HH); return c;
}

/* ---------- DPI, ukubwa wa KB, PDF ---------- */
async function jpegDpi(blob, dpi) { const b = new Uint8Array(await blob.arrayBuffer()); if (b[2] === 0xFF && b[3] === 0xE0) { b[13] = 1; b[14] = b[16] = dpi >> 8; b[15] = b[17] = dpi & 255; return new Blob([b], { type: 'image/jpeg' }); } return blob; }
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return b => { let c = 0xFFFFFFFF; for (const v of b) c = t[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }; })();
async function pngDpi(blob, dpi) { const b = new Uint8Array(await blob.arrayBuffer()), p = new Uint8Array(21), v = new DataView(p.buffer), m = Math.round(dpi / .0254); v.setUint32(0, 9); p.set([112, 72, 89, 115], 4); v.setUint32(8, m); v.setUint32(12, m); p[16] = 1; v.setUint32(17, CRC(p.subarray(4, 17))); return new Blob([b.subarray(0, 33), p, b.subarray(33)], { type: 'image/png' }); }
async function jpegUnder(c, kb, dpi = 300) { let lo = .3, hi = .97, best = null; const f = flat(c); for (let i = 0; i < 8; i++) { const q = (lo + hi) / 2, b = await toBlob(f, 'image/jpeg', q); if (b.size <= kb * 1024) { best = b; lo = q; } else hi = q; } return { blob: await jpegDpi(best || await toBlob(f, 'image/jpeg', .3), dpi), ok: !!best }; }
async function toPdf(pages) { // pages: [{canvas,wmm,hmm}]
  const enc = new TextEncoder, out = []; let pos = 0; const off = []; const w = s => { const b = typeof s === 'string' ? enc.encode(s) : s; out.push(b); pos += b.length; }; const obj = (n, f) => { off[n] = pos; w(n + ' 0 obj\n'); f(); w('\nendobj\n'); };
  w('%PDF-1.4\n'); const N = pages.length; obj(1, () => w('<</Type/Catalog/Pages 2 0 R>>')); obj(2, () => w(`<</Type/Pages/Count ${N}/Kids[${pages.map((_, i) => 3 + i * 3 + ' 0 R').join(' ')}]>>`));
  for (let i = 0; i < N; i++) { const p = pages[i], a = 3 + i * 3, W = (p.wmm * 72 / 25.4).toFixed(3), H = (p.hmm * 72 / 25.4).toFixed(3), j = new Uint8Array(await (await toBlob(flat(p.canvas), 'image/jpeg', .96)).arrayBuffer()), s = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`; obj(a, () => w(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I ${a + 2} 0 R>>>>/Contents ${a + 1} 0 R>>`)); obj(a + 1, () => w(`<</Length ${s.length}>>stream\n${s}\nendstream`)); obj(a + 2, () => { w(`<</Type/XObject/Subtype/Image/Width ${p.canvas.width}/Height ${p.canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`); w(j); w('\nendstream'); }); }
  const x = pos, T = 3 + N * 3; w(`xref\n0 ${T}\n0000000000 65535 f \n`); for (let i = 1; i < T; i++) w(String(off[i]).padStart(10, '0') + ' 00000 n \n'); w(`trailer<</Size ${T}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`); return new Blob(out, { type: 'application/pdf' });
}
async function printPages(pages) { // ukurasa mmoja kwa karatasi moja, bila karatasi tupu ya ziada
  const p = $('#print'); p.textContent = ''; const st = h(`<style>@page{size:${pages[0].wmm}mm ${pages[0].hmm}mm;margin:0}</style>`); p.append(st);
  for (const g of pages) { const i = new Image; i.src = URL.createObjectURL(await toBlob(flat(g.canvas), 'image/jpeg', .97)); i.style.width = g.wmm + 'mm'; i.style.height = (g.hmm - .4) + 'mm'; p.append(i); await i.decode(); }
  await wait(60); window.print(); setTimeout(() => { $$('img', p).forEach(i => URL.revokeObjectURL(i.src)); p.textContent = ''; }, 90000);
}
