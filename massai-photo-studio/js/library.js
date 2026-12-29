/* Maktaba ya picha (mtindo wa Picasa): albamu, nyota, utafutaji, slideshow, nakala rudufu */
'use strict';
const Lib = {
  items: [], sel: new Set, album: '*', q: '', sort: 'mpya', urls: new Map, shown: 120, picking: null,
  async load() { this.items = (await DB.all('photos')).sort((a, b) => b.date - a.date); },
  url(p) { if (!this.urls.has(p.id)) this.urls.set(p.id, URL.createObjectURL(p.thumb)); return this.urls.get(p.id); },
  async add(blob, name, album = '', extra = {}) {
    const c = await blobToC(blob, 1200); const png = /png|webp|gif|svg/.test(blob.type) && hasAlpha(c);
    const p = { id: uid(), name: name || 'picha', album, star: 0, date: extra.date || Date.now(), added: Date.now(), w: extra.w || c.width, h: extra.h || c.height, size: blob.size, thumb: await toBlob(fitC(c, 360), png ? 'image/png' : 'image/jpeg', .8), trash: 0 };
    await DB.put('blobs', blob, p.id); await DB.put('photos', p); this.items.unshift(p); return p;
  },
  async addC(c, name, album = 'Kazi zangu') { const png = hasAlpha(c); const b = await toBlob(c, png ? 'image/png' : 'image/jpeg', .95); return this.add(b, outName(name, png ? 'png' : 'jpg'), album, { w: c.width, h: c.height }); },
  blob(id) { return DB.get('blobs', id); }, async canvas(id, max) { const b = await this.blob(id); if (!b) throw new Error('Picha haipo tena'); return blobToC(b, max); },
  async upd(p, o) { Object.assign(p, o); await DB.put('photos', p); },
  async purge(p) { await DB.del('photos', p.id); await DB.del('blobs', p.id); this.items = this.items.filter(x => x !== p); const u = this.urls.get(p.id); if (u) URL.revokeObjectURL(u); this.urls.delete(p.id); },
  async importFiles(files, album) {
    files = files.filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif|svg)$/i.test(f.name)); if (!files.length) return [];
    const a = album ?? (this.album !== '*' && !this.album.startsWith('#') ? this.album : ''), out = []; let bad = 0;
    await work('Inaingiza picha…', async () => { for (let i = 0; i < files.length; i++) { busy.set(`Inaingiza picha ${i + 1} kati ya ${files.length}`, i / files.length); try { const f = files[i]; out.push(await this.add(f, f.name, a, { date: f.lastModified })); } catch (e) { bad++; console.warn(e); if (/imejaa/.test(e.message)) throw e; } } });
    this.items.sort((x, y) => y.date - x.date); if (bad) toast(`Picha ${bad} hazikufunguka`, 1); if (out.length) toast(`Picha ${out.length} zimeingia Maktaba`); if (App.cur === 'lib') this.render(); return out;
  },
  list() {
    const q = this.q.toLowerCase(); let l = this.items.filter(p => (this.album === '#taka' ? p.trash : !p.trash) && (this.album === '*' || this.album === '#taka' || (this.album === '#nyota' ? p.star : p.album === this.album)) && (!q || (p.name + ' ' + p.album + ' ' + new Date(p.date).toLocaleDateString('sw-TZ', { year: 'numeric', month: 'long' })).toLowerCase().includes(q)));
    if (this.sort === 'zamani') l.sort((a, b) => a.date - b.date); else if (this.sort === 'jina') l.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })); else if (this.sort === 'ukubwa') l.sort((a, b) => b.size - a.size); else l.sort((a, b) => b.date - a.date); return l;
  },
  albums() { return [...new Set(this.items.filter(p => p.album && !p.trash).map(p => p.album))].sort(); },
  render() {
    const v = $('#v-lib'), l = this.list(), al = this.albums(), n = this.items.filter(p => !p.trash).length;
    v.innerHTML = `<div class="sec" style="margin-top:4px"><h2>Maktaba <span class="dim" style="font-weight:400">${n}</span></h2><button class="btn hot" id="lAdd">${ic('plus')}Ingiza picha</button>${isPhone ? '' : `<button class="btn" id="lDir">${ic('open')}Ingiza folda</button>`}<button class="ib" id="lMore" aria-label="Zaidi">${ic('dots')}</button></div>
    <div class="row" style="margin-bottom:10px"><input class="in grow" id="lq" placeholder="Tafuta jina, albamu, mwezi au mwaka" value="${esc(this.q)}" style="flex:1 1 180px"><select class="in" id="ls" style="width:auto" aria-label="Panga">${[['mpya', 'Mpya kwanza'], ['zamani', 'Za zamani kwanza'], ['jina', 'Jina'], ['ukubwa', 'Ukubwa']].map(([k, t]) => `<option value="${k}"${k === this.sort ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="scr">${[['*', 'Zote'], ['#nyota', '★ Nyota'], ...al.map(a => [a, a]), ['#taka', 'Taka']].map(([k, t]) => `<button class="chip" data-al="${esc(k)}" aria-pressed="${k === this.album}">${esc(t)}</button>`).join('')}</div>
    ${l.length ? `<div class="grid" style="margin-top:8px">${l.slice(0, this.shown).map(p => `<button class="ph" data-id="${p.id}" aria-pressed="${this.sel.has(p.id)}" title="${esc(p.name)}"><img loading="lazy" src="${this.url(p)}" alt="${esc(p.name)}">${p.star ? `<span class="st">${ic('star')}</span>` : ''}<span class="nm">${esc(p.name)}</span></button>`).join('')}</div>${l.length > this.shown ? `<p style="text-align:center;margin:16px"><button class="btn" id="lmoreb">Onyesha zaidi (${l.length - this.shown})</button></p>` : ''}` : `<div class="empty"><h3>${this.album === '#taka' ? 'Taka ni tupu' : this.q ? 'Hakuna picha inayolingana' : 'Bado hakuna picha hapa'}</h3>${this.album === '#taka' || this.q ? '' : '<p>Ingiza picha kutoka kwenye kifaa chako. Zinabaki humu humu, hazipandi mtandaoni.</p>'}</div>`}
    ${this.picking ? `<div class="selbar"><b>Umechagua ${this.sel.size}</b><span class="grow"></span><button class="btn" data-a="pcancel">Ghairi</button><button class="btn" data-a="pok">Tumia hizi</button></div>` : this.sel.size ? `<div class="selbar"><b>${this.sel.size}</b>${(this.album === '#taka' ? [['restore', 'Rudisha'], ['purge', 'Futa kabisa']] : [['edit', 'Editor'], ['pass', 'Passport'], ['bg', 'Background'], ['vfx', 'VFX'], ['video', 'Video'], ['album', 'Albamu'], ['star', 'Nyota'], ['export', 'Hifadhi nje'], ['share', 'Shiriki'], ['trash', 'Taka']]).map(([k, t]) => `<button class="btn" data-a="${k}">${t}</button>`).join('')}<button class="btn" data-a="none">Acha</button></div>` : ''}`;
    if ($('#lDir')) $('#lDir').onclick = async () => { const f = await pickFiles('', true, true); if (f.length) await this.importFiles(f, f[0].webkitRelativePath.split('/')[0] || ''); }; $('#lAdd').onclick = async () => this.importFiles(await pickFiles()); $('#lq').oninput = e => { this.q = e.target.value; clearTimeout(this.t); this.t = setTimeout(() => { this.render(); const i = $('#lq'); i.focus(); i.setSelectionRange(99, 99); }, 250); };
    $('#ls').onchange = e => { this.sort = e.target.value; this.render(); }; $$('[data-al]', v).forEach(b => b.onclick = () => { this.album = b.dataset.al; this.sel.clear(); this.shown = 120; this.render(); });
    if ($('#lmoreb')) $('#lmoreb').onclick = () => { this.shown += 240; const y = v.scrollTop; this.render(); v.scrollTop = y; }; $('#lMore').onclick = () => this.more();
    $$('.ph', v).forEach(b => { let t, lng = 0; const tg = () => { const i = b.dataset.id; this.sel.has(i) ? this.sel.delete(i) : this.sel.add(i); const y = v.scrollTop; this.render(); v.scrollTop = y; }; b.onpointerdown = () => { lng = 0; t = setTimeout(() => { lng = 1; tg(); }, 480); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t); b.oncontextmenu = e => { e.preventDefault(); }; b.onclick = e => { if (lng) { lng = 0; return; } if (this.sel.size || this.picking || e.ctrlKey || e.shiftKey) tg(); else this.view(b.dataset.id); }; });
    $$('[data-a]', v).forEach(b => b.onclick = () => this.act(b.dataset.a));
  },
  chosen() { return [...this.sel].map(i => this.items.find(p => p.id === i)).filter(Boolean); },
  async act(a) {
    const s = this.chosen(), done = () => { this.sel.clear(); this.render(); };
    if (a === 'pcancel' || a === 'pok') { const r = this.picking; this.picking = null; this.sel.clear(); r(a === 'pok' ? s : []); return; }
    if (a === 'none') return done(); if (!s.length) return;
    if (a === 'edit') { this.sel.clear(); return App.openPhoto('edit', s[0]).then(async () => { for (const p of s.slice(1)) Ed.addImage(await this.canvas(p.id), p.name); }); }
    if (a === 'vfx') { this.sel.clear(); return App.openPhoto('vfx', s[0]); } if (['pass', 'bg', 'video'].includes(a)) { this.sel.clear(); App.go(a); return ({ pass: Pass, bg: Bg, video: Vid })[a].addPhotos(s); }
    if (a === 'star') { const on = s.some(p => !p.star); for (const p of s) await this.upd(p, { star: on ? 1 : 0 }); }
    if (a === 'album') { const l = this.albums(), n = await dialog('Weka kwenye albamu', `<label class="fld">Jina la albamu (mpya au iliyopo)<input id="an" list="al"><datalist id="al">${l.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label>`, [['Ghairi', null], ['Weka', d => $('#an', d).value.trim()]]); if (n == null) return; for (const p of s) await this.upd(p, { album: n }); }
    if (a === 'trash') for (const p of s) await this.upd(p, { trash: Date.now() });
    if (a === 'restore') for (const p of s) await this.upd(p, { trash: 0 });
    if (a === 'purge') { if (!await ask('Futa kabisa?', `Picha ${s.length} zitafutwa na haziwezi kurudi.`, 'Futa kabisa')) return; for (const p of s) await this.purge(p); }
    if (a === 'share') { const b = await this.blob(s[0].id); return shareBlob(b, s[0].name); }
    if (a === 'export') await this.export(s); done();
  },
  async export(s) { if (s.length === 1) return saveBlob(await this.blob(s[0].id), s[0].name); await work('Inafunga picha kwenye ZIP…', async () => { await need('fflate'); const z = {}; for (const p of s) { let n = p.name, i = 1; while (z[n]) n = p.name.replace(/(\.\w+)?$/, `-${i++}$1`); z[n] = [new Uint8Array(await (await this.blob(p.id)).arrayBuffer()), { level: 0 }]; } await saveBlob(new Blob([fflate.zipSync(z)], { type: 'application/zip' }), 'MASSAI-picha.zip'); }); },
  async more() {
    const r = await dialog('Maktaba', `<p class="dim">Fanya nakala rudufu mara kwa mara. Ukifuta data za browser au app, picha za Maktaba nazo hufutika.</p>`, [['Funga', null], ['Rudisha nakala', 'in'], ['Nakala rudufu (ZIP)', 'out']]);
    if (r === 'out') await work('Inaandaa nakala rudufu…', async () => { await need('fflate'); const z = {}, m = []; for (const p of this.items) { const b = await this.blob(p.id); if (!b) continue; const { thumb, ...o } = p; o.type = b.type; m.push(o); z['picha/' + p.id] = [new Uint8Array(await b.arrayBuffer()), { level: 0 }]; } z['maktaba.json'] = fflate.strToU8(JSON.stringify(m)); await saveBlob(new Blob([fflate.zipSync(z)]), 'MASSAI-maktaba-' + new Date().toISOString().slice(0, 10) + '.zip'); });
    if (r === 'in') { const [f] = await pickFiles('.zip', false); if (f) await work('Inarudisha maktaba…', async () => { await need('fflate'); const z = fflate.unzipSync(new Uint8Array(await f.arrayBuffer())); if (!z['maktaba.json']) throw new Error('Hii si nakala rudufu ya app hii'); const m = JSON.parse(fflate.strFromU8(z['maktaba.json'])), have = new Set(this.items.map(p => p.id)); let k = 0; for (const o of m) { if (have.has(o.id) || !z['picha/' + o.id]) continue; const b = new Blob([z['picha/' + o.id]], { type: o.type }), p = await this.add(b, o.name, o.album, o); await this.purge(p); Object.assign(p, { id: o.id, star: o.star, trash: o.trash }); await DB.put('blobs', b, p.id); await DB.put('photos', p); this.items.push(p); k++; } toast(`Picha ${k} zimerudishwa`); }); this.render(); }
  },
  view(id, l = this.list()) { Viewer.open(l.map(p => ({ name: p.name, photo: p, date: p.date, get: () => this.blob(p.id) })), Math.max(0, l.findIndex(p => p.id === id))); },
  /* kuchagua picha kwa sehemu nyingine */
  async pick(multi = true) {
    const has = this.items.some(p => !p.trash); let src = 'dev';
    if (has) src = await dialog('Chagua picha', '<p class="dim">Picha zitoke wapi?</p>', [['Ghairi', null], ['Maktaba', 'lib'], ['Kifaa hiki', 'dev']]);
    if (!src) return []; if (src === 'dev') { const f = await pickFiles('image/*', multi); return f.length ? this.importFiles(f, this.album.startsWith('#') || this.album === '*' ? '' : this.album) : []; }
    const back = App.cur; App.go('lib'); this.sel.clear(); this.album = '*'; const r = await new Promise(ok => { this.picking = ok; this.render(); }); App.go(back); return multi ? r : r.slice(0, 1);
  }
};
/* kupakia maktaba za ziada pale zinapohitajika tu */
const _need = {}; function need(n) { const f = { fflate: 'fflate', agPsd: 'ag-psd', Mediabunny: 'mediabunny', T3L: 'three3d', ImageTracer: 'imagetracer' }[n]; return _need[n] = _need[n] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'lib/' + f + '.js'; s.onload = ok; s.onerror = () => { delete _need[n]; no(new Error('Sehemu ya ' + f + ' haikupakia')); }; document.head.append(s); }); }
