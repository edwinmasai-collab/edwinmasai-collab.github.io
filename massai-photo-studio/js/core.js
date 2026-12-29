/* MASSAI PHOTO STUDIO - msingi: vifaa vya pamoja, hifadhi (IndexedDB), mazungumzo na AI worker */
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), wait = ms => new Promise(r => setTimeout(r, ms)), uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const isPhone = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900, PC = window.massaiPC || null;
const MAXPX = isPhone ? 3600 : 6000;
function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

/* ---------- ujumbe, dirisha, maendeleo ---------- */
function toast(msg, bad) { const t = h(`<div class="toast${bad ? ' bad' : ''}" role="status">${esc(msg)}</div>`); const T = $('#toasts'); while (T.children.length > 1) T.firstChild.remove(); T.append(t); setTimeout(() => t.remove(), bad ? 6500 : 3200); }
const busy = {
  n: 0, show(m) { this.n++; $('#busy').hidden = false; this.set(m, null); }, set(m, p) { if (m != null) $('#busyMsg').textContent = m; const b = $('#busyBar'); b.classList.toggle('indef', p == null); b.firstElementChild.style.width = (p == null ? 35 : Math.round(p * 100)) + '%'; },
  hide() { this.n = Math.max(0, this.n - 1); if (!this.n) $('#busy').hidden = true; }
};
async function work(msg, fn) {
  busy.show(msg || 'Subiri…'); await wait(30);
  try { return await fn(); } catch (e) { console.error(e); toast('Imeshindikana: ' + (e.message || e), 1); return null; } finally { busy.hide(); }
}
function dialog(title, body, buttons = [['Sawa', true]]) {
  return new Promise(res => {
    const d = h(`<dialog class="dlg"><form method="dialog"><h2>${esc(title)}</h2><div class="dlgb"></div><div class="row end"></div></form></dialog>`);
    const b = $('.dlgb', d); typeof body === 'string' ? b.innerHTML = body : b.append(body);
    let val = null;
    buttons.forEach(([t, v], i) => { const k = h(`<button type="button" class="btn${i === buttons.length - 1 ? ' hot' : ''}">${esc(t)}</button>`); k.onclick = () => { val = typeof v === 'function' ? v(d) : v; if (val !== undefined) d.close(); }; $('.row.end', d).append(k); });
    $('form', d).onsubmit = e => { e.preventDefault(); $('.row.end .btn:last-child', d).click(); };
    d.addEventListener('close', () => { d.remove(); res(val); }); document.body.append(d); d.showModal(); const f = $('input:not([type=checkbox]),select,textarea', d); f && f.focus();
  });
}
const ask = (t, m, yes = 'Ndiyo') => dialog(t, `<p>${esc(m)}</p>`, [['Hapana', false], [yes, true]]);
const askText = (t, l, v = '') => dialog(t, `<label class="fld">${esc(l)}<input id="askv" value="${esc(v)}"></label>`, [['Ghairi', null], ['Sawa', d => $('#askv', d).value.trim()]]);

/* ---------- turubai na faili ---------- */
function mkc(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
const ctx = (c, r) => c.getContext('2d', { willReadFrequently: !!r });
function cloneC(c) { const o = mkc(c.width, c.height); ctx(o).drawImage(c, 0, 0); return o; }
function fitC(src, max) { const k = Math.min(1, max / Math.max(src.width, src.height)); return scaleC(src, src.width * k, src.height * k); }
function scaleC(src, w, h) { // kupunguza kwa hatua: ubora mzuri zaidi
  w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); let c = src;
  while (c.width > w * 2 && c.height > h * 2) { const n = mkc(c.width / 2, c.height / 2), x = ctx(n); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, n.width, n.height); c = n; }
  const o = mkc(w, h), x = ctx(o); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h); return o;
}
async function blobToC(blob, max = MAXPX) {
  let b; try { b = await createImageBitmap(blob, { imageOrientation: 'from-image' }); }
  catch (e) { // SVG na aina nyingine
    b = await new Promise((ok, no) => { const i = new Image, u = URL.createObjectURL(blob); i.onload = () => { ok(i); setTimeout(() => URL.revokeObjectURL(u), 5000); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error('Aina hii ya picha haifunguki hapa (kama ni HEIC ya iPhone, ibadili kuwa JPG kwanza)')); }; i.src = u; });
  }
  const w = b.width, hh = b.height, k = Math.min(1, max / Math.max(w, hh)), c = mkc(w * k, hh * k), x = ctx(c); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height); b.close && b.close(); return c;
}
const toBlob = (c, type = 'image/jpeg', q = .93) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('Picha ni kubwa mno kwa kifaa hiki')), type, q));
function flat(c, col = '#fff') { const o = mkc(c.width, c.height), x = ctx(o); x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); return o; }
function hasAlpha(c) { const s = fitC(c, 200), d = ctx(s, 1).getImageData(0, 0, s.width, s.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; }
const outName = (n, ext) => (n || 'picha').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 80) + '.' + ext;
async function saveBlob(blob, name) {
  if (PC) { const p = await PC.save(name, new Uint8Array(await blob.arrayBuffer())); if (p) toast('Imehifadhiwa: ' + p); return !!p; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('Imepakuliwa: ' + name); return true;
}
async function shareBlob(blob, name) { const f = new File([blob], name, { type: blob.type }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], title: name }); } catch (e) { if (e.name === 'AbortError') return; } saveBlob(blob, name); }
function pickFiles(accept = 'image/*', multi = true, dir) { return new Promise(r => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.multiple = multi; if (dir) i.webkitdirectory = true; i.onchange = () => r([...i.files]); i.oncancel = () => r([]); i.click(); }); }

/* ---------- hifadhidata ---------- */
const DB = {
  _d: null,
  open() { return this._d = this._d || new Promise((ok, no) => { const r = indexedDB.open('massai-photo-studio', 1); r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('photos', { keyPath: 'id' }); d.createObjectStore('blobs'); d.createObjectStore('projects', { keyPath: 'id' }); d.createObjectStore('bgs', { keyPath: 'id' }); d.createObjectStore('kv'); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); },
  async tx(s, m, f) { const d = await this.open(); return new Promise((ok, no) => { const t = d.transaction(s, m), q = f(t.objectStore(s)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error && t.error.name === 'QuotaExceededError' ? new Error('Nafasi ya kifaa imejaa') : t.error); }); },
  get(s, k) { return this.tx(s, 'readonly', o => o.get(k)); }, all(s) { return this.tx(s, 'readonly', o => o.getAll()); },
  put(s, v, k) { return this.tx(s, 'readwrite', o => k === undefined ? o.put(v) : o.put(v, k)); }, del(s, k) { return this.tx(s, 'readwrite', o => o.delete(k)); }
};
const conf = { get(k, d) { try { const v = localStorage.getItem('mps.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('mps.' + k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- AI ya ndani ---------- */
const AI = {
  w: null, n: 0, cb: {},
  call(op, o = {}, tr = [], prog) {
    if (!this.w) {
      this.w = new Worker('js/ai-worker.js');
      this.w.onmessage = e => { const m = e.data, c = this.cb[m.id]; if (!c) return; if (m.prog != null) return c.prog && c.prog(m.prog); delete this.cb[m.id]; m.err ? c.no(new Error(m.err)) : c.ok(m.ok); };
      this.w.onerror = e => { const m = new Error('AI imesimama: ' + (e.message || 'kumbukumbu haitoshi')); Object.values(this.cb).forEach(c => c.no(m)); this.cb = {}; this.w.terminate(); this.w = null; };
    }
    const id = ++this.n; return new Promise((ok, no) => { this.cb[id] = { ok, no, prog }; this.w.postMessage({ id, op, gpu: conf.get('gpu', !isPhone), ...o }, tr); });
  },
  reset() { if (this.w) this.w.terminate(); this.w = null; this.cb = {}; },
  async bmp(c, max) { return createImageBitmap(max ? fitC(c, max) : c); },
  async faces(c) { const s = fitC(c, 1280), k = c.width / s.width, b = await createImageBitmap(s), f = await this.call('faces', { bmp: b }, [b]); return f.map(a => ({ p: a.p, x: a.x * k, y: a.y * k, w: a.w * k, h: a.h * k })); },
  /* mask kamili (nyeupe yenye alpha) yenye ukubwa wa picha */
  async matte(c, kind = 'auto') { const b = await this.bmp(flat(c), 1400), r = await this.call('matte', { bmp: b, kind }, [b]), m = mkc(c.width, c.height), x = ctx(m); x.imageSmoothingQuality = 'high'; x.drawImage(r.mask, 0, 0, m.width, m.height); if (hasAlpha(c)) { x.globalCompositeOperation = 'destination-in'; x.drawImage(c, 0, 0); } return { mask: m, kind: r.kind }; },
  async cut(c, kind) { const { mask, kind: k } = await this.matte(c, kind); return { canvas: applyMask(c, mask), mask, kind: k }; },
  async upscale(c, scale, clean, prog) { const b = await createImageBitmap(flat(c)), r = await this.call('upscale', { bmp: b, scale, clean }, [b], prog), o = mkc(r.width, r.height); ctx(o).drawImage(r, 0, 0); if (hasAlpha(c)) { const x = ctx(o); x.globalCompositeOperation = 'destination-in'; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, o.width, o.height); } return o; },
  /* futa kitu: mask ina alpha palipopakwa */
  async erase(c, mask) {
    const bb = maskBox(mask); if (!bb) throw new Error('Paka rangi juu ya kitu unachotaka kukifuta kwanza');
    const s = Math.min(Math.max(c.width, c.height), Math.max(256, Math.max(bb.w, bb.h) * 2.2)), W = Math.min(s, c.width), HH = Math.min(s, c.height);
    const X = clamp(bb.x + bb.w / 2 - W / 2, 0, c.width - W), Y = clamp(bb.y + bb.h / 2 - HH / 2, 0, c.height - HH);
    const a = mkc(W, HH), m = mkc(W, HH); ctx(a).drawImage(c, -X, -Y); ctx(m).drawImage(mask, -X, -Y);
    const A = await createImageBitmap(flat(a)), M = await createImageBitmap(m), r = await this.call('erase', { bmp: A, mask: M }, [A, M]);
    const p = mkc(W, HH), px = ctx(p), soft = mkc(W, HH), so = ctx(soft); px.imageSmoothingQuality = 'high'; px.drawImage(r, 0, 0, p.width, p.height);
    const bl = Math.max(1, W / 512 * 2); so.filter = `blur(${bl}px)`; for (let i = 0; i < 3; i++) so.drawImage(m, 0, 0); so.filter = 'none'; so.drawImage(m, 0, 0); px.globalCompositeOperation = 'destination-in'; px.drawImage(soft, 0, 0);
    const o = cloneC(c), ox = ctx(o); ox.globalCompositeOperation = 'source-atop'; ox.drawImage(p, X, Y); return o;
  }
};
function maskBox(m) { const s = fitC(m, 700), k = m.width / s.width, d = ctx(s, 1).getImageData(0, 0, s.width, s.height).data; let a = 1e9, b = 1e9, c = -1, e = -1; for (let y = 0, i = 3; y < s.height; y++) for (let x = 0; x < s.width; x++, i += 4) if (d[i] > 60) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } return c < 0 ? null : { x: a * k, y: b * k, w: (c - a + 1) * k, h: (e - b + 1) * k }; }
/* Kata mtu + safisha rangi ya background ya zamani kwenye kingo */
function applyMask(c, mask) {
  const o = cloneC(c), x = ctx(o); x.globalCompositeOperation = 'destination-in'; x.imageSmoothingQuality = 'high'; x.drawImage(mask, 0, 0, o.width, o.height);
  const s = fitC(o, 900), solid = mkc(s.width, s.height), sx = ctx(solid, 1); sx.drawImage(s, 0, 0);
  const d = sx.getImageData(0, 0, s.width, s.height); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 242 ? 255 : 0; sx.putImageData(d, 0, 0);
  const fg = mkc(s.width, s.height), f = ctx(fg), r = Math.max(2, s.width / 130); for (const k of [6, 3, 1.4]) { f.filter = `blur(${r * k}px)`; for (let i = 0; i < 4; i++) f.drawImage(solid, 0, 0); } f.filter = 'none';
  // rangi ya mtu iliyopanuliwa inaingia pale tu ambapo kingo ni nusu-uwazi
  const e = ctx(mkc(s.width, s.height), 1), m2 = ctx(mkc(s.width, s.height), 1); m2.drawImage(mask, 0, 0, s.width, s.height); const md = m2.getImageData(0, 0, s.width, s.height), ed = e.createImageData(s.width, s.height);
  for (let i = 0; i < md.data.length; i += 4) { const a = md.data[i + 3] / 255; ed.data[i] = ed.data[i + 1] = ed.data[i + 2] = 255; ed.data[i + 3] = a > .97 || a < .01 ? 0 : 255 * Math.min(.85, (1 - a) * 1.5); }
  e.putImageData(ed, 0, 0); f.globalCompositeOperation = 'destination-in'; f.drawImage(e.canvas, 0, 0);
  x.globalCompositeOperation = 'source-atop'; x.drawImage(fg, 0, 0, o.width, o.height); return o;
}
