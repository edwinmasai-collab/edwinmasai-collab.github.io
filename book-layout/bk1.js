/* ===== MASSAI BOOK LAYOUT STUDIO — injini ya kupanga kurasa (c) Edwin Brown Massai 2027 ===== */
const MM = 3.7795275591;
const TRIMS = { a5: [148, 210, 'A5 (148×210 mm)'], b5: [176, 250, 'B5 (176×250 mm)'], a4: [210, 297, 'A4 (210×297 mm)'], royal: [156, 234, 'Royal (156×234 mm)'], us69: [152.4, 228.6, '6×9 in (152×229 mm)'], demy: [138, 216, 'Demy (138×216 mm)'], us55: [139.7, 215.9, '5.5×8.5 in'], pocket: [110, 178, 'Mfukoni (110×178 mm)'] };
const BFONTS = [['Georgia', 'Georgia,serif'], ['Times New Roman', '"Times New Roman",Times,serif'], ['Palatino', '"Palatino Linotype","Book Antiqua",Palatino,serif'], ['Garamond', 'Garamond,"EB Garamond",serif'], ['Cambria', 'Cambria,Georgia,serif'], ['Bookman', '"Bookman Old Style",serif'], ['Century Schoolbook', '"Century Schoolbook",serif'], ['Arial', 'Arial,Helvetica,sans-serif'], ['Verdana', 'Verdana,sans-serif'], ['Tahoma', 'Tahoma,sans-serif'], ['Trebuchet', '"Trebuchet MS",sans-serif'], ['Calibri', 'Calibri,Carlito,sans-serif'], ['Arial Black', '"Arial Black",Arial,sans-serif'], ['Impact', 'Impact,sans-serif']];
const NUMW = ['', 'MOJA', 'MBILI', 'TATU', 'NNE', 'TANO', 'SITA', 'SABA', 'NANE', 'TISA', 'KUMI', 'KUMI NA MOJA', 'KUMI NA MBILI', 'KUMI NA TATU', 'KUMI NA NNE', 'KUMI NA TANO', 'KUMI NA SITA', 'KUMI NA SABA', 'KUMI NA NANE', 'KUMI NA TISA', 'ISHIRINI'];
const ENW = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN', 'TWENTY'];
const roman = n => { const v = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']]; let s = ''; for (const [a, r] of v) while (n >= a) { s += r; n -= a; } return s; };
const BX = { kumbuka: ['KUMBUKA', '#d97706', '#fef3c7'], mfano: ['MFANO', '#1d4ed8', '#dbeafe'], zoezi: ['ZOEZI', '#15803d', '#dcfce7'], ufafanuzi: ['UFAFANUZI', '#7c3aed', '#ede9fe'], muhtasari: ['MUHTASARI', '#0f766e', '#ccfbf1'], tahadhari: ['TAHADHARI', '#b91c1c', '#fee2e2'] };
const BE = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function chLabel(b, n) { const st = b.chNum || 'word'; const num = st === 'word' ? (b.chLang === 'en' ? ENW[n] : NUMW[n]) || n : st === 'roman' ? roman(n).toUpperCase() : n; return (b.chLang === 'en' ? 'CHAPTER ' : 'SURA YA ') + num; }
function bookVars(b) { return `--bf:${b.font};--bs:${b.size}pt;--bl:${b.lead};--hf:${b.hfont};--hc:${b.hcol};--ac:${b.acol};--ind:${b.indent}em;--ps:${b.pspace}em;--al:${b.align};--cht:${b.chTop};--cha:${b.chAlign};--chm:${b.chAlign === 'center' ? 'auto' : '0'}`.replace(/"/g, "'"); }

/* ---------- kugawa maneno ---------- */
const wcount = el => (el.textContent.match(/\S+/g) || []).length;
function cutWords(el, k, head) { const c = el.cloneNode(true), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), tn = []; let n, cnt = 0; while ((n = w.nextNode())) tn.push(n);
  for (const t of tn) { const parts = t.data.split(/(\s+)/), words = parts.filter(p => p.trim()).length;
    if (head) { if (cnt >= k) { t.data = ''; continue; } if (cnt + words <= k) { cnt += words; continue; } let out = '', c2 = 0; for (const p of parts) { if (p.trim()) { if (cnt + c2 >= k) break; c2++; } out += p; } t.data = out.replace(/\s+$/, ''); cnt = k; }
    else { if (cnt >= k) continue; if (cnt + words <= k) { cnt += words; t.data = ''; continue; } let i = 0, c2 = 0; for (; i < parts.length; i++) { if (parts[i].trim()) { if (cnt + c2 >= k) break; c2++; } } t.data = parts.slice(i).join('').replace(/^\s+/, ''); cnt = k; } }
  if (head) { /* ondoa picha zilizo baada ya kukata */ } else c.querySelectorAll('img').forEach(im => { if (!im.closest('p') || true) { } });
  return c; }

/* ---------- kupanga kurasa ---------- */
function paginate(b, onProg) {
  const T = TRIMS[b.trim] || TRIMS.a5, m = b.mar, cw = (T[0] - m.inner - m.outer) * MM, ch = (T[1] - m.top - m.bottom - (b.header ? 0 : 0)) * MM, lineH = b.size * 1.3333 * b.lead;
  const host = document.createElement('div'); host.className = 'bk'; host.setAttribute('style', bookVars(b) + `;position:absolute;left:-9999px;top:0;width:${cw}px;visibility:hidden`); document.body.appendChild(host);
  const pages = [], toc = []; let cur, chap = null;
  const newPage = (kind, c) => { cur = { kind, chap: c, el: document.createElement('div') }; cur.el.className = 'pcin'; host.innerHTML = ''; host.appendChild(cur.el); pages.push(cur); return cur; };
  const H = () => cur.el.offsetHeight, fits = () => H() <= ch + .5;
  function splitP(n) { const tot = wcount(n); if (tot < 6) return null; let lo = 0, hi = tot - 1, best = 0; while (lo <= hi) { const mid = (lo + hi) >> 1, a = cutWords(n, mid, 1); cur.el.appendChild(a); const ok = fits(); cur.el.removeChild(a); if (ok) { best = mid; lo = mid + 1; } else hi = mid - 1; }
    if (best < 3 || tot - best < 3) { if (tot - best < 3 && best > 6) best -= 3; else return null; } const a = cutWords(n, best, 1), r = cutWords(n, best, 0); r.classList.add('cnt'); r.classList.remove('dc'); return [a, r]; }
  function splitKids(n) { const isT = n.tagName === 'TABLE', thead = isT ? n.querySelector('thead') : null, kids = isT ? [...n.querySelectorAll('tr')].filter(r => !r.closest('thead')) : [...n.children]; if (kids.length < 2 && !(kids[0] && kids[0].tagName === 'P')) return null;
    const head = n.cloneNode(false); let tgt = head; if (isT) { if (thead) head.appendChild(thead.cloneNode(true)); tgt = document.createElement('tbody'); head.appendChild(tgt); }
    cur.el.appendChild(head); let i = 0, part = null; for (; i < kids.length; i++) { tgt.appendChild(kids[i].cloneNode(true)); if (!fits()) { tgt.removeChild(tgt.lastChild); break; } }
    if (i < kids.length && (kids[i].tagName === 'P' || kids[i].tagName === 'LI')) { const k = kids[i], tot = wcount(k); let lo = 1, hi = tot - 1, best = 0; while (lo <= hi) { const mid = (lo + hi) >> 1, a = cutWords(k, mid, 1); tgt.appendChild(a); const ok = fits(); tgt.removeChild(a); if (ok) { best = mid; lo = mid + 1; } else hi = mid - 1; } if (best >= 3 && tot - best >= 2) { tgt.appendChild(cutWords(k, best, 1)); part = cutWords(k, best, 0); part.classList.add('cnt'); } }
    cur.el.removeChild(head); if (i === 0 && !part) return null; if (i >= kids.length) return null;
    const tail = n.cloneNode(false); let tt = tail; if (isT) { if (thead) tail.appendChild(thead.cloneNode(true)); tt = document.createElement('tbody'); tail.appendChild(tt); }
    if (part) { if (part.tagName === 'LI') part.style.listStyle = 'none'; tt.appendChild(part); i++; } for (let j = i; j < kids.length; j++) tt.appendChild(kids[j].cloneNode(true));
    if (n.tagName === 'OL') tail.setAttribute('start', (+n.getAttribute('start') || 1) + i - (part ? 1 : 0)); if (n.classList.contains('bx')) tail.classList.add('cnt2'); return [head, tail]; }
  function place(n, depth = 0) {
    if (n.nodeType === 3) { if (!n.data.trim()) return; const p = document.createElement('p'); p.textContent = n.data; n = p; }
    if (n.nodeType !== 1) return;
    if (n.tagName === 'HR' && n.classList.contains('pgb')) { if (cur.el.childNodes.length) newPage('body', chap); return; }
    cur.el.appendChild(n);
    if (/^H[1-4]$/.test(n.tagName)) { if (ch - H() < lineH * 2.6 && cur.el.childNodes.length > 1) { cur.el.removeChild(n); newPage('body', chap); cur.el.appendChild(n); } if (n.tagName === 'H2' && b.tocH2) toc.push({ l: 2, t: n.textContent, p: pages.length - 1 }); return; }
    if (fits()) return;
    cur.el.removeChild(n);
    let sp = null; if (n.tagName === 'P' || n.tagName === 'LI') sp = splitP(n); else if (['UL', 'OL', 'TABLE', 'DIV', 'BLOCKQUOTE'].includes(n.tagName)) sp = splitKids(n);
    if (sp) { cur.el.appendChild(sp[0]); newPage('body', chap); place(sp[1], depth + 1); return; }
    if (!cur.el.childNodes.length || depth > 40) { n.style.maxHeight = (ch - 4) + 'px'; n.querySelectorAll && n.querySelectorAll('img').forEach(im => { im.style.maxHeight = (ch - 30) + 'px'; im.style.width = 'auto'; }); if (n.tagName === 'IMG') { n.style.width = 'auto'; } cur.el.appendChild(n); newPage('body', chap); return; }
    newPage('body', chap); place(n, depth + 1);
  }
  const body = b.chapters.filter(c => !c.fm), front = b.chapters.filter(c => c.fm); let num = 0;
  const run = (list, isFront) => list.forEach((c, ci) => {
    if (!isFront) num++;
    if (b.recto && pages.length % 2 === 1) newPage('blank', null);
    chap = { t: c.title, n: num, fm: isFront }; newPage('open', chap); toc.push({ l: 1, t: (isFront ? '' : (b.tocNum ? chLabel(b, num) + ': ' : '')) + c.title, p: pages.length - 1, fm: isFront });
    const hd = document.createElement('div'); hd.className = 'chh'; hd.innerHTML = (isFront || b.chNum === 'none' ? '' : `<div class="chn">${BE(chLabel(b, num))}</div>`) + `<h1>${BE(c.title)}</h1>`; cur.el.appendChild(hd);
    const tmp = document.createElement('div'); tmp.innerHTML = c.html || ''; let first = true;
    [...tmp.childNodes].forEach(n => { if (first && n.nodeType === 1 && n.tagName === 'P' && b.dropcap && !isFront) { n.classList.add('dc'); first = false; } else if (n.nodeType === 1) first = false; place(n.nodeType === 1 ? n : n); });
    onProg && onProg(ci);
  });
  run(front, true); const nFront = pages.length; if (b.recto && nFront % 2 === 1 && body.length) newPage('blank', null); const bodyStart = pages.length; run(body, false);
  const out = pages.map((p, i) => ({ kind: p.kind, chap: p.chap, html: p.el.innerHTML, fm: i < bodyStart, num: i < bodyStart ? null : i - bodyStart + 1 }));
  host.remove(); return { pages: out, toc, bodyStart, T, cw, ch };
}
/* kurasa za mwanzo (front matter) */
function frontPages(b, R) {
  const L = [], add = (kind, html) => L.push({ kind, html, fixed: 1 });
  if (b.halfTitle) { add('half', `<div class="ht">${BE(b.title)}</div>`); add('blank', ''); }
  add('title', `<div class="tp"><div class="tps">${BE(b.series || '')}</div><div class="tpt">${BE(b.title)}</div><div class="tpu">${BE(b.subtitle || '')}</div><div class="tpr"></div><div class="tpa">${BE(b.author || '')}</div><div class="tpp">${b.logo ? `<img src="${b.logo}">` : ''}${BE(b.publisher || '')}<small>${BE(b.city || '')}${b.year ? ' • ' + BE(b.year) : ''}</small></div></div>`);
  if (b.copyPage) add('copy', `<div class="cp">${b.copyTop ? `<p>${BE(b.copyTop)}</p>` : ''}<p><b>${BE(b.title)}</b>${b.subtitle ? '<br>' + BE(b.subtitle) : ''}</p><p>© ${BE(b.author || '')} ${BE(b.year || '')}</p><p>${BE(b.rights || '').replace(/\n/g, '<br>')}</p>${b.isbn ? `<p>ISBN: ${BE(b.isbn)}</p>` : ''}${b.edition ? `<p>${BE(b.edition)}</p>` : ''}<p>Kimechapishwa na:<br><b>${BE(b.publisher || '')}</b><br>${BE(b.pubAddr || '').replace(/\n/g, '<br>')}</p></div>`);
  else add('blank', '');
  if (b.dedication) { add('ded', `<div class="dd">${BE(b.dedication).replace(/\n/g, '<br>')}</div>`); add('blank', ''); }
  return L;
}
function tocPages(b, R, startRoman) {
  if (!b.showToc) return [];
  const T = R.T, m = b.mar, cw = (T[0] - m.inner - m.outer) * MM, ch = (T[1] - m.top - m.bottom) * MM;
  const host = document.createElement('div'); host.className = 'bk'; host.setAttribute('style', bookVars(b) + `;position:absolute;left:-9999px;top:0;width:${cw}px;visibility:hidden`); document.body.appendChild(host);
  const out = []; let el; const np = () => { el = document.createElement('div'); el.className = 'pcin'; host.innerHTML = ''; host.appendChild(el); out.push(el); };
  np(); el.innerHTML = `<div class="chh toch"><h1>${b.chLang === 'en' ? 'CONTENTS' : 'YALIYOMO'}</h1></div>`;
  R.toc.forEach(e => { const pg = R.pages[e.p], n = pg.fm ? '' : pg.num; const d = document.createElement('div'); d.className = 'tocr l' + e.l; d.innerHTML = `<span>${BE(e.t)}</span><i></i><b data-tp="${e.p}">${n}</b>`; el.appendChild(d); if (el.offsetHeight > ch) { el.removeChild(d); np(); el.appendChild(d); } });
  host.remove(); return out.map(e => ({ kind: 'toc', html: e.innerHTML, fixed: 1 }));
}
/* kitabu kizima: kurasa zote kwa mpangilio */
function buildBook(b) {
  const R = paginate(b), F = frontPages(b, R); let pre = F.slice(); if (b.showToc && pre.length % 2 === 1) pre.push({ kind: 'blank', html: '' });
  const tp = tocPages(b, R); pre = pre.concat(tp); if (pre.length % 2 === 1) pre.push({ kind: 'blank', html: '' });
  tp.forEach(pg => { pg.html = pg.html.replace(/<b data-tp="(\d+)"><\/b>/g, (m0, q) => `<b>${roman(pre.length + +q + 1)}</b>`); });
  /* sura za mwanzo (dibaji n.k.) zimo ndani ya R.pages kabla ya bodyStart */
  const fmPages = R.pages.slice(0, R.bodyStart).map(p => Object.assign({}, p)), bodyPages = R.pages.slice(R.bodyStart);
  const all = pre.concat(fmPages); all.forEach((p, i) => { p.num = null; p.rom = roman(i + 1); p.fm = true; }); if (all.length % 2 === 1) all.push({ kind: 'blank', html: '', fm: true, rom: roman(all.length + 1) });
  return { pages: all.concat(bodyPages), T: R.T, nBody: bodyPages.length, nFront: all.length, toc: R.toc };
}
function pageHTML(b, p, i) {
  const T = TRIMS[b.trim] || TRIMS.a5, m = b.mar, rec = i % 2 === 0, L = rec ? m.inner : m.outer, Rr = rec ? m.outer : m.inner;
  let hd = '', ft = '';
  if (b.header && !p.fm && p.kind === 'body' && p.chap) hd = `<div class="ph" style="left:${L}mm;right:${Rr}mm;top:${Math.max(4, m.top - 9)}mm;text-align:${rec ? 'right' : 'left'}">${BE(rec ? (p.chap.fm ? p.chap.t : (b.hdrChap === 'label' ? chLabel(b, p.chap.n) + ': ' : '') + p.chap.t) : b.title)}</div>`;
  const pn = p.fm ? (b.romanFront && p.kind !== 'blank' && p.kind !== 'half' && p.kind !== 'title' && p.kind !== 'copy' && p.kind !== 'ded' ? p.rom : '') : (p.kind === 'blank' ? '' : p.num);
  if (pn !== '' && pn != null) { const pos = b.pnPos === 'out' ? `text-align:${rec ? 'right' : 'left'}` : 'text-align:center'; ft = `<div class="pf" style="left:${L}mm;right:${Rr}mm;bottom:${Math.max(4, m.bottom - 11)}mm;${pos}">${b.pnDeco ? '— ' + pn + ' —' : pn}</div>`; }
  const box = p.fixed ? `<div class="pc fx ${p.kind}" style="left:${L}mm;right:${Rr}mm;top:${m.top}mm;bottom:${m.bottom}mm">${p.html}</div>` : `<div class="pc" style="left:${L}mm;right:${Rr}mm;top:${m.top}mm;bottom:${m.bottom}mm"><div class="pcin">${p.html}</div></div>`;
  return `<div class="pg ${p.kind}" style="width:${T[0]}mm;height:${T[1]}mm">${hd}${box}${ft}</div>`;
}

/* ---------- jalada ---------- */
let BMC = null; function wrapT(t, f, wt, size, maxW) { BMC = BMC || document.createElement('canvas').getContext('2d'); BMC.font = `${wt} ${size * 10}px ${f}`; const out = []; String(t || '').split('\n').forEach(par => { let line = ''; par.split(/\s+/).forEach(w => { const tst = line ? line + ' ' + w : w; if (BMC.measureText(tst).width / 10 > maxW && line) { out.push(line); line = w; } else line = tst; }); out.push(line); }); return out; }
function fitT(t, f, wt, maxW, max) { BMC = BMC || document.createElement('canvas').getContext('2d'); BMC.font = `${wt} 100px ${f}`; const w = BMC.measureText(String(t || ' ')).width / 100 || 1; return Math.min(max, maxW / w); }
const svT = (t, x, y, sz, f, col, o = {}) => `<text x="${x}" y="${y}" font-family='${f}' font-size="${sz.toFixed(2)}" font-weight="${o.w || 700}" fill="${col}" text-anchor="${o.a || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.it ? ' font-style="italic"' : ''}${o.tr ? ` transform="${o.tr}"` : ''}>${BE(t)}</text>`;
const svML = (t, x, y, sz, f, col, maxW, o = {}) => { const L = wrapT(t, f, o.w || 700, sz, maxW), lh = sz * (o.lh || 1.15); return { h: L.length * lh, s: L.map((l, i) => svT(l, x, y + i * lh, sz, f, col, o)).join('') }; };
function shadeB(h, k) { if (!/^#[0-9a-f]{6}$/i.test(h)) return h; return '#' + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join(''); }
/* EAN-13 kwa ISBN */
function ean13(isbn) { let d = String(isbn || '').replace(/\D/g, ''); if (d.length === 12) { let s = 0; for (let i = 0; i < 12; i++) s += +d[i] * (i % 2 ? 3 : 1); d += (10 - s % 10) % 10; } if (d.length !== 13) return null;
  const Lc = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], G = Lc.map(c => c.split('').reverse().map(x => x === '1' ? '0' : '1').join('').split('').reverse().join('')), Rc = Lc.map(c => c.split('').map(x => x === '1' ? '0' : '1').join(''));
  const Gc = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'], par = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'][+d[0]];
  let bits = '101'; for (let i = 1; i <= 6; i++) bits += par[i - 1] === 'L' ? Lc[+d[i]] : Gc[+d[i]]; bits += '01010'; for (let i = 7; i <= 12; i++) bits += Rc[+d[i]]; bits += '101'; return { d, bits }; }
function barcodeSVG(isbn, x, y, w) { const e = ean13(isbn), h = w * .55; if (!e) return `<rect x="${x}" y="${y}" width="${w}" height="${h + 6}" fill="#fff"/><text x="${x + w / 2}" y="${y + h / 2 + 3}" font-size="3.2" text-anchor="middle" font-family="Arial" fill="#888">ISBN / BARCODE</text>`;
  const mw = (w - 6) / 95; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h + 9}" fill="#fff"/>`; [...e.bits].forEach((b, i) => { if (b === '1') { const g = i < 3 || (i >= 45 && i < 50) || i >= 92; s += `<rect x="${(x + 4 + i * mw).toFixed(3)}" y="${y + 4}" width="${(mw + .02).toFixed(3)}" height="${(g ? h : h - 3).toFixed(2)}" fill="#000"/>`; } });
  s += `<text x="${x + 1.2}" y="${y + h + 2.6}" font-size="3.4" font-family="Arial" fill="#000">${e.d[0]}</text><text x="${x + 4 + 24 * mw}" y="${y + h + 2.6}" font-size="3.4" font-family="Arial" fill="#000" text-anchor="middle" letter-spacing=".55">${e.d.slice(1, 7)}</text><text x="${x + 4 + 70 * mw}" y="${y + h + 2.6}" font-size="3.4" font-family="Arial" fill="#000" text-anchor="middle" letter-spacing=".55">${e.d.slice(7)}</text><text x="${x + w / 2}" y="${y + 2.8}" font-size="2.6" font-family="Arial" fill="#000" text-anchor="middle">ISBN ${BE(isbn)}</text>`; return s; }
const COVS = [['textbook', 'Kitabu cha kiada'], ['band', 'Mkanda wa rangi'], ['novel', 'Riwaya (picha nzima)'], ['geo', 'Maumbo ya kisasa'], ['minimal', 'Rahisi (minimal)']];
function coverFront(b, W, H, ox = 0, oy = 0) { const c = b.cov || {}, c1 = c.c1 || '#0b3d6e', c2 = c.c2 || '#d4a017', hf = b.hfont, st = c.style || 'textbook', img = c.img, id = 'cv' + Math.random().toString(36).slice(2, 7); let s = '';
  const im = (x, y, w, h, r = 0) => img ? `<clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}c)"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${shadeB(c1, .25)}"/><text x="${x + w / 2}" y="${y + h / 2}" font-size="${w * .06}" text-anchor="middle" fill="#fff" font-family="Arial" opacity=".7">picha ya jalada</text>`;
  const T = b.title || '', A = b.author || '', P = b.publisher || '', S = c.series || b.series || '', U = b.subtitle || '';
  if (st === 'textbook') { s += `<rect width="${W}" height="${H}" fill="#ffffff"/><rect width="${W}" height="${H * .16}" fill="${c1}"/><rect y="${H * .16}" width="${W}" height="${H * .012}" fill="${c2}"/>` + svT(S, W / 2, H * .1, fitT(S, hf, 800, W * .86, H * .045), hf, '#fff', { w: 800, ls: .6 });
    const t = svML(T.toUpperCase(), W / 2, H * .25, Math.min(fitT(T.toUpperCase(), hf, 900, W * .88, H * .075), H * .075) * (T.length > 18 ? 1 : 1), hf, c1, W * .88, { w: 900 }); s += t.s; let y = H * .25 + t.h; if (U) { const u = svML(U, W / 2, y + H * .01, H * .03, b.font, '#333', W * .84, { w: 600, it: 1 }); s += u.s; y += u.h + H * .01; }
    s += im(W * .1, Math.max(y + H * .02, H * .38), W * .8, H * .4, W * .03) + `<rect y="${H * .86}" width="${W}" height="${H * .14}" fill="${c1}"/><rect y="${H * .848}" width="${W}" height="${H * .012}" fill="${c2}"/>` + svT(A, W / 2, H * .915, fitT(A, hf, 700, W * .8, H * .032), hf, '#fff') + svT(P, W / 2, H * .965, fitT(P, hf, 700, W * .7, H * .022), hf, c2, { ls: .4 }); }
  else if (st === 'band') { s += `<rect width="${W}" height="${H}" fill="${c1}"/>` + im(0, 0, W, H * .52) + `<rect y="${H * .5}" width="${W}" height="${H * .3}" fill="${c2}"/>`; const t = svML(T.toUpperCase(), W / 2, H * .6, fitT(T.toUpperCase(), hf, 900, W * .86, H * .07), hf, c1, W * .88, { w: 900 }); s += t.s + (U ? svT(U, W / 2, H * .6 + t.h + H * .01, fitT(U, b.font, 600, W * .84, H * .028), b.font, shadeB(c1, -.3), { w: 600, it: 1 }) : '') + (S ? svT(S, W / 2, H * .535, fitT(S, hf, 700, W * .8, H * .022), hf, c1, { ls: .5 }) : '') + svT(A, W / 2, H * .88, fitT(A, hf, 700, W * .8, H * .034), hf, '#fff') + svT(P, W / 2, H * .95, fitT(P, hf, 700, W * .6, H * .02), hf, c2, { ls: .4 }); }
  else if (st === 'novel') { s += `<rect width="${W}" height="${H}" fill="${c1}"/>` + im(0, 0, W, H) + `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".45" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}g)"/>` + svT(A.toUpperCase(), W / 2, H * .09, fitT(A.toUpperCase(), hf, 700, W * .8, H * .03), hf, '#fff', { ls: 1 });
    const t = svML(T, W / 2, H * .7, fitT(T, hf, 900, W * .9, H * .1), hf, '#fff', W * .9, { w: 900 }); s += t.s + `<rect x="${W * .4}" y="${H * .7 + t.h - H * .02}" width="${W * .2}" height="${H * .004}" fill="${c2}"/>` + (U ? svT(U, W / 2, H * .7 + t.h + H * .03, fitT(U, b.font, 600, W * .8, H * .026), b.font, c2, { it: 1, w: 600 }) : '') + svT(P, W / 2, H * .96, fitT(P, hf, 700, W * .6, H * .018), hf, '#fff', { ls: .5 }); }
  else if (st === 'geo') { s += `<rect width="${W}" height="${H}" fill="${c1}"/><polygon points="0,${H * .62} ${W},${H * .38} ${W},${H} 0,${H}" fill="${shadeB(c1, -.35)}"/><circle cx="${W * .85}" cy="${H * .15}" r="${W * .32}" fill="${c2}" opacity=".9"/><circle cx="${W * .1}" cy="${H * .55}" r="${W * .12}" fill="none" stroke="${c2}" stroke-width="${W * .012}"/>` + (img ? im(W * .52, H * .45, W * .4, W * .4, W * .2) : '') + (S ? svT(S, W * .08, H * .1, fitT(S, hf, 700, W * .55, H * .024), hf, '#fff', { a: 'start', ls: .5 }) : '');
    const t = svML(T.toUpperCase(), W * .08, H * .24, fitT(T.toUpperCase().split(' ').sort((a, b2) => b2.length - a.length)[0] || 'A', hf, 900, W * .8, H * .085), hf, '#fff', W * .84, { w: 900, a: 'start', lh: 1.05 }); s += t.s + (U ? svML(U, W * .08, H * .24 + t.h + H * .01, H * .028, b.font, c2, W * .8, { a: 'start', it: 1, w: 600 }).s : '') + svT(A, W * .08, H * .9, fitT(A, hf, 700, W * .6, H * .03), hf, '#fff', { a: 'start' }) + svT(P, W * .08, H * .95, fitT(P, hf, 700, W * .6, H * .02), hf, c2, { a: 'start', ls: .4 }); }
  else { s += `<rect width="${W}" height="${H}" fill="#fbfaf7"/><rect x="${W * .06}" y="${W * .06}" width="${W * .88}" height="${H - W * .12}" fill="none" stroke="${c1}" stroke-width="${W * .006}"/>` + (S ? svT(S.toUpperCase(), W / 2, H * .16, fitT(S, b.font, 600, W * .7, H * .022), b.font, c2, { ls: 1, w: 600 }) : '');
    const t = svML(T, W / 2, H * .32, fitT(T, hf, 800, W * .76, H * .08), hf, c1, W * .76, { w: 800 }); s += t.s + `<rect x="${W * .42}" y="${H * .32 + t.h}" width="${W * .16}" height="${H * .003}" fill="${c2}"/>` + (U ? svML(U, W / 2, H * .32 + t.h + H * .05, H * .028, b.font, '#444', W * .7, { it: 1, w: 500 }).s : '') + (img ? im(W * .3, H * .58, W * .4, W * .4, W * .2) : '') + svT(A, W / 2, H * .86, fitT(A, hf, 700, W * .7, H * .03), hf, c1) + svT(P, W / 2, H * .91, fitT(P, hf, 600, W * .6, H * .018), hf, '#666', { ls: .5, w: 600 }); }
  return `<g transform="translate(${ox} ${oy})">${s}</g>`; }
function coverBack(b, W, H, ox = 0, oy = 0) { const c = b.cov || {}, c1 = c.c1 || '#0b3d6e', c2 = c.c2 || '#d4a017', hf = b.hfont, dark = (c.style !== 'minimal' && c.style !== 'textbook'); const bg = dark ? c1 : '#ffffff', fg = dark ? '#ffffff' : '#222';
  let s = `<rect width="${W}" height="${H}" fill="${bg}"/>` + (c.style === 'textbook' ? `<rect width="${W}" height="${H * .06}" fill="${c1}"/><rect y="${H * .94}" width="${W}" height="${H * .06}" fill="${c1}"/>` : '');
  let y = H * .13; if (c.blurbTitle) { s += svT(c.blurbTitle, W / 2, y, fitT(c.blurbTitle, hf, 800, W * .8, H * .035), hf, dark ? c2 : c1, { w: 800 }); y += H * .05; }
  const bl = svML(c.blurb || '', W * .1, y, H * .021, b.font, fg, W * .8, { a: 'start', w: 400, lh: 1.45 }); s += bl.s; y += bl.h + H * .03;
  if (c.bio) { s += `<rect x="${W * .1}" y="${y}" width="${W * .8}" height="${H * .002}" fill="${c2}"/>`; y += H * .035; if (c.photo) s += `<clipPath id="bp${ox | 0}"><circle cx="${W * .18}" cy="${y + H * .045}" r="${H * .045}"/></clipPath><image href="${c.photo}" x="${W * .18 - H * .045}" y="${y}" width="${H * .09}" height="${H * .09}" preserveAspectRatio="xMidYMid slice" clip-path="url(#bp${ox | 0})"/>`; const bi = svML(c.bio, c.photo ? W * .3 : W * .1, y + H * .015, H * .018, b.font, fg, c.photo ? W * .6 : W * .8, { a: 'start', w: 400, lh: 1.4, it: 1 }); s += bi.s; }
  s += barcodeSVG(b.isbn, W * .6, H * .8, W * .3) + svT(b.publisher || '', W * .1, H * .85, fitT(b.publisher || '', hf, 700, W * .45, H * .02), hf, dark ? c2 : c1, { a: 'start' }) + (c.price ? svT(c.price, W * .1, H * .885, H * .018, b.font, fg, { a: 'start', w: 600 }) : '') + svT(b.web || b.phone || '', W * .1, H * .915, H * .015, b.font, fg, { a: 'start', w: 400 });
  return `<g transform="translate(${ox} ${oy})">${s}</g>`; }
function coverSpine(b, S, H, ox) { const c = b.cov || {}, c1 = c.c1 || '#0b3d6e', c2 = c.c2 || '#d4a017', hf = b.hfont; let s = `<rect x="${ox}" width="${S}" height="${H}" fill="${c1}"/>`; if (S >= 5) { const sz = Math.min(S * .5, 6); s += `<g transform="translate(${ox + S / 2 + sz * .35} ${H * .06}) rotate(90)">${svT((b.title || '').toUpperCase(), 0, 0, sz, hf, '#fff', { a: 'start', w: 800 })}${svT(b.author || '', H * .62, 0, sz * .85, hf, c2, { a: 'start' })}${svT(b.publisherShort || (b.publisher || '').split(' ').map(w => w[0]).join(''), H * .86, 0, sz * .85, hf, '#fff', { a: 'start' })}</g>`; } return s; }
