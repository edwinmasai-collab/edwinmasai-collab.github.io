/* ===== MASSAI CBT — kisomaji cha pepa na marking guide (Word/PDF → maswali) (c) Edwin Brown Massai 2026 ===== */
(function (G) {
  const SUBJ = [
    ['HTM', 'HISTORIA YA TANZANIA NA MAADILI', 'sw', /historia\s+ya\s+tanzania|\bHTM\b/i],
    ['EDK', 'ELIMU YA DINI YA KIISLAMU', 'sw', /elimu\s+ya\s+dini\s+ya\s+kiislamu|\bEDK\b/i],
    ['KIS', 'KISWAHILI', 'sw', /kiswahili/i],
    ['BIB', 'BIBLE KNOWLEDGE', 'en', /bible/i],
    ['LIT', 'LITERATURE IN ENGLISH', 'en', /literature\s+in\s+english/i],
    ['ENG', 'ENGLISH LANGUAGE', 'en', /english/i],
    ['HIS', 'HISTORY', 'en', /\bhistory\b/i],
    ['GEO', 'GEOGRAPHY', 'en', /geography/i],
    ['CIV', 'CIVICS', 'en', /civics/i],
    ['BIO', 'BIOLOGY', 'en', /biology/i],
    ['CHE', 'CHEMISTRY', 'en', /chemistry/i],
    ['PHY', 'PHYSICS', 'en', /physics/i],
    ['MAT', 'MATHEMATICS', 'en', /mathematics|basic\s+math/i],
    ['BST', 'BUSINESS STUDIES', 'en', /business\s+studies/i],
    ['COM', 'COMMERCE', 'en', /commerce/i],
    ['BKP', 'BOOK KEEPING', 'en', /book\s*-?\s*keeping/i],
    ['CSC', 'COMPUTER SCIENCE', 'en', /computer\s+science/i],
    ['CAP', 'COMPUTER APPLICATION', 'en', /computer\s+application/i],
    ['ICS', 'INFORMATION AND COMPUTER STUDIES', 'en', /\bICS\b|information\s+and\s+computer/i],
    ['AGR', 'AGRICULTURE', 'en', /agriculture/i],
    ['SPS', 'SPORTS STUDIES', 'en', /sports?\s+stud/i],
    ['PED', 'PHYSICAL EDUCATION', 'en', /physical\s+educ/i],
    ['FOD', 'FOOD AND HUMAN NUTRITION', 'en', /food\s+(production|and\s+(human\s+)?nutrition)/i]];
  const ROM = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi', 'xvii', 'xviii', 'xix', 'xx'];
  const romN = r => ROM.indexOf(String(r).toLowerCase()) + 1;
  function subjOf(t) { const h = String(t).slice(0, 2500); for (const s of SUBJ) if (s[3].test(h)) return { code: s[0], name: s[1], lang: s[2] }; return null; }
  function formOf(t) { const h = String(t).slice(0, 2500).toUpperCase();
    const m = h.match(/(?:FORM|KIDATO\s+CHA)\s+(ONE|TWO|THREE|FOUR|FIVE|SIX|I{1,3}V?|IV|VI?|KWANZA|PILI|TATU|NNE|TANO|SITA|[1-6])\b/) || h.match(/\bF([1-6])\b|\b(FTNA)\b|\b(CSEE|PRE-?NECTA)\b/); if (!m) return 0;
    const v = m[1] || m[2] || m[3] || ''; return { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6, I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, KWANZA: 1, PILI: 2, TATU: 3, NNE: 4, TANO: 5, SITA: 6, FTNA: 2, CSEE: 4, PRENECTA: 4, 'PRE-NECTA': 4 }[v] || +v || 0; }
  const clean = s => String(s).replace(/\r/g, '').replace(/\u00a0|\t/g, ' ').replace(/[\u200b\ufeff]/g, '').replace(/\s*\bPage\s+\d+\s+of\s+\d+\b\s*/gi, ' ').replace(/^\s*\d+\s+Kati\s+ya\s+\d+\s*$/gim, '').replace(/^\s*Namba\s+ya\s+(Mtahiniwa|Mtihani)[^\n]*$/gim, '').replace(/^\s*(Candidate'?s?\s+)?Exam(ination)?\s+No\.?[ .…_]*$/gim, '').replace(/\(\s*\)/g, '');
  const isBlankLine = l => /^[\s_.…\-–—•·]*$/.test(l) || /^\(?[ivx]+\)?[.)]?\s*[_.…]{5,}\s*$/i.test(l) || (l.replace(/[^_.…]/g, '').length > l.length * .6 && l.length > 8);
  function lines(t) { return clean(t).split('\n').map(l => l.replace(/\s+$/, '')).filter(l => !isBlankLine(l.trim())); }
  const secRe = k => new RegExp('^\\s*(SECTION|SEHEMU)\\s+' + k + '\\b', 'i');
  function sections(L) { const f = k => L.findIndex(l => secRe(k).test(l.trim())); return { a: f('A'), b: f('B'), c: f('C') }; }
  let LOOSE = false;
  const qStart = l => { let m = l.match(/^\s*(?:swali\s*(?:la\s*)?|question\s*|qn\.?\s*)?(\d{1,2})\s*[.):]\s*(.*)$/i) || l.match(/^\s*(?:swali\s*(?:la\s*)?|question|qn\.?)\s*(\d{1,2})\b\s*[:.\-–]?\s*(.*)$/i) || (LOOSE && l.match(/^\s*(\d{1,2})(?:\s{2,}|\t)(.*)$/)); return m ? { n: +m[1], rest: m[2] } : null; };
  /* gawanya kwa maswali makuu (1., 2., 3. ...) yanayoongezeka */
  function splitQ(L, from, to, firstN) {
    const out = []; let cur = null; const f = firstN || 1;
    for (let i = from; i < to; i++) { const l = L[i], q = qStart(l);
      if (q && ((cur && q.n === cur.n + 1) || (!cur && q.n >= f && q.n <= f + 2))) { if (cur) out.push(cur); cur = { n: q.n, L: q.rest ? [q.rest] : [] }; continue; }
      if (cur) cur.L.push(l.trim()); }
    if (cur) out.push(cur); return out;
  }
  /* MCQ: (i) ... A. ... B. ... */
  const itemRe = /^\(?\s*([ivx]{1,5})\s*[.)]\s*(.*)$/i, optRe = /^\(?([A-E])\s*[.):]\s*(.*)$/;
  function splitOpts(s) { const m = [...s.matchAll(/(?:^|\s{2,}|\t|\s(?=[A-E][.)]\s))\(?([A-E])[.)]\s+/g)]; if (m.length < 2 || m[0].index > 2 && !/^\s*$/.test(s.slice(0, m[0].index))) return null; const o = []; m.forEach((x, k) => o.push([x[1], s.slice(x.index + x[0].length, k + 1 < m.length ? m[k + 1].index : s.length).trim()])); return o; }
  function parseMCQ(Ls) {
    const items = []; let cur = null, pre = [];
    for (const raw of Ls) { const l = raw.trim(); let m;
      if ((m = l.match(itemRe)) && (!cur || romN(m[1]) === items.length + 1 || romN(m[1]) === items.length + 2 - (cur ? 0 : 1))) { if (romN(m[1]) === (cur ? items.length + 1 : 1) || (!cur && romN(m[1]) === 1)) { cur = { q: m[2], opts: [] }; items.push(cur); const so = splitOpts(m[2]); if (so && so[0][0] === 'A') { const i0 = m[2].search(/\(?A[.)]\s/); cur.q = m[2].slice(0, i0).trim(); so.forEach(x => cur.opts.push(x[1])); } continue; } }
      if (!cur) { pre.push(l); continue; }
      const so = splitOpts(l); if (so && (so[0][0] === 'A' || cur.opts.length)) { so.forEach(x => cur.opts.push(x[1])); continue; }
      if ((m = l.match(optRe)) && (m[1] === 'ABCDE'[cur.opts.length])) { cur.opts.push(m[2]); continue; }
      if (/^(MAJIBU|ANSWERS?)\b|^\(?i\)?\s+\(?ii\)?\s+\(?iii\)?/i.test(l) || /^(i\s+ii\s+iii|[ivx]+\s*$)/i.test(l)) { continue; }
      if (cur.opts.length) { if (cur.opts.length < 5 && l.length < 160) cur.opts[cur.opts.length - 1] += ' ' + l; } else cur.q += ' ' + l; }
    return { instr: pre.join(' '), items: items.filter(x => x.q && x.opts.length >= 2).map(x => ({ q: x.q.replace(/\s+/g, ' ').trim(), opts: x.opts.map(o => o.replace(/\s+/g, ' ').trim()).slice(0, 5) })) };
  }
  /* MATCHING: orodha A (i..) na orodha B (A..) */
  function parseMatch(Ls) {
    const left = [], right = [], pre = []; let last = null;
    for (const raw of Ls) { let l = raw.trim(); if (/^(LIST|ORODHA)\s*[AB]\b\s*(LIST|ORODHA)?\s*[AB]?\s*$/i.test(l) || /^(MAJIBU|ANSWERS?)\b|^(ORODHA|LIST)\s+[AB]\s+[ivx]/i.test(l)) continue;
      const parts = raw.split(/\s{3,}|\t/).map(s => s.trim()).filter(Boolean); let used = false;
      for (const p of parts.length > 1 ? parts : [l]) { let m;
        if ((m = p.match(/^\(?\s*([ivx]{1,5})\s*[.)]\s*(.+)$/i)) && romN(m[1]) === left.length + 1) { left.push(m[2]); last = ['L', left.length - 1]; used = true; continue; }
        if ((m = p.match(/^\(?([A-Z])\s*[.):]\s*(.+)$/)) && m[1].charCodeAt(0) - 65 === right.length) { right.push(m[2]); last = ['R', right.length - 1]; used = true; continue; }
        if (used && last) { (last[0] === 'L' ? left : right)[last[1]] += ' ' + p; } }
      if (!used) { if (!left.length && !right.length) pre.push(l); else if (last && l.length < 200) (last[0] === 'L' ? left : right)[last[1]] += ' ' + l; } }
    return { instr: pre.join(' ').replace(/\s+/g, ' ').trim(), left: left.map(s => s.replace(/\s+/g, ' ').trim()), right: right.map(s => s.replace(/\s+/g, ' ').trim()) };
  }
  const isOrder = s => /arrange|chronological|re-?arrange|put .* in (the )?(correct|logical) order|panga.*(mfuatano|mtiririko|mpangilio)|mfuatano\s+sahihi/i.test(s);
  function parseOrder(Ls) { const items = [], pre = []; for (const raw of Ls) { const l = raw.trim(), m = l.match(/^\(?\s*([ivx]{1,5}|[a-f])\s*[.)]\s*(.+)$/i); if (m && (romN(m[1]) === items.length + 1 || 'abcdef'.indexOf(m[1].toLowerCase()) === items.length)) items.push(m[2]); else if (!items.length) pre.push(l); else if (!/^(i\s+ii|[ivx]+$)/i.test(l)) items[items.length - 1] += ' ' + l; } return { instr: pre.join(' '), items: items.map(s => s.replace(/\s+/g, ' ').trim()) }; }
  function parsePaper(text) {
    const L = lines(text), S = sections(L), meta = { subj: subjOf(text), form: formOf(text), head: L.slice(0, 8).join(' | ').slice(0, 300) };
    const aFrom = S.a >= 0 ? S.a + 1 : 0, bFrom = S.b >= 0 ? S.b : -1, cFrom = S.c >= 0 ? S.c : L.length;
    const QA = splitQ(L, aFrom, bFrom > 0 ? bFrom : cFrom, 1), out = { meta, mcq: null, match: null, b: [], warn: [] }, bm = bFrom > 0 ? (L[bFrom].match(/\(\s*(?:alama|marks?)?\s*(\d+)\s*(?:alama|marks?)?\s*\)/i) || [])[1] : 0; out.bMarks = +bm || 0;
    QA.forEach(q => { const t = q.L.join('\n'); if (/match|oanisha|list\s*a|orodha\s*a/i.test(t.slice(0, 600)) && !out.match) { const m = parseMatch(q.L); m.n = q.n; out.match = m; } else if (!out.mcq) { const m = parseMCQ(q.L); m.n = q.n; if (m.items.length) out.mcq = m; } });
    if (bFrom > 0) { const QB = splitQ(L, bFrom + 1, cFrom, (QA.length ? QA[QA.length - 1].n + 1 : 3)); QB.forEach(q => { const t = q.L.join('\n').trim(); if (!t) return; const o = { n: q.n, text: q.L.filter(x => x.trim()).join('\n').replace(/\n{2,}/g, '\n').trim() }; if (isOrder(t)) { o.order = parseOrder(q.L); if (o.order.items.length < 3) delete o.order; } out.b.push(o); }); }
    if (!out.mcq) out.warn.push('Maswali ya kuchagua hayakupatikana'); if (!out.match) out.warn.push('Matching haikupatikana'); if (S.b < 0) out.warn.push('Sehemu B haikutambuliwa');
    return out;
  }
  /* ---------- MARKING GUIDE ---------- */
  function lettersIn(Ls, max, n) {
    const M = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, max), byRom = {}, solo = [], rx = new RegExp('^\\(?\\s*([ivx]{1,5})\\s*[.)]?\\s*(?:[-–:→=]|\\s)\\s*(?:[^A-Z]{0,40}?(?:→|-|–|:)\\s*)?\\(?([' + M + '])\\)?(?=$|[\\s.,;)–\\-])', 'i');
    let hdr = null;
    for (const raw of Ls) { const l = raw.trim(); if (!l) continue; let m;
      const rt = l.replace(/^(SWALI|ORODHA\s*A|LIST\s*A|QN)\s*/i, '').split(/\s+/); if (rt.length >= 3 && rt.every(t => romN(t.replace(/[().]/g, '')))) { hdr = rt.map(t => romN(t.replace(/[().]/g, ''))); continue; }
      const lt = l.replace(/^(JIBU|ORODHA\s*B|LIST\s*B)\s*/i, '').split(/\s+/); if (hdr && lt.length === hdr.length && lt.every(t => new RegExp('^\\(?[' + M + ']\\)?$').test(t))) { lt.forEach((t, k) => byRom[hdr[k]] = t.replace(/[()]/g, '')); hdr = null; continue; }
      if (new RegExp('^\\(?[' + M + ']\\)?$').test(l)) { solo.push(l.replace(/[()]/g, '')); continue; }
      const lb = l.match(/^(?:ORODHA\s*B|LIST\s*B|JIBU|MAJIBU|ANSWERS?|RESPONSES?)\s*[:.]?\s+((?:\(?[A-Z]\)?\s*){2,})$/i); if (lb) { lb[1].trim().split(/\s+/).forEach(t => solo.push(t.replace(/[()]/g, '').toUpperCase())); continue; }
      const toks = l.split(/\s+/); if (toks.length >= 3 && toks.every(t => new RegExp('^\\(?[' + M + ']\\)?$').test(t))) { toks.forEach(t => solo.push(t.replace(/[()]/g, ''))); continue; }
      if ((m = l.match(/^\(?\s*([ivx]{1,5})\s*[.)]?.*?(?:→|=>|->)\s*\(?([A-Z])\b/i)) && romN(m[1])) { byRom[romN(m[1])] = m[2].toUpperCase(); continue; }
      const all = [...l.matchAll(new RegExp('\\(?\\b([ivx]{1,5})\\b\\)?[.)]?\\s*[-–:→=]?\\s*\\(?([' + M + '])\\)?(?=$|[\\s.,;)–\\-])', 'gi'))].filter(x => x[2] === x[2].toUpperCase() && romN(x[1]));
      if (all.length >= 1) { all.forEach(x => byRom[romN(x[1])] = x[2].toUpperCase()); continue; }
      if ((m = l.match(rx)) && m[2] === m[2].toUpperCase() && romN(m[1])) byRom[romN(m[1])] = m[2].toUpperCase(); }
    const r = []; for (let i = 1; i <= n; i++) r.push(byRom[i] || '');
    if (r.filter(Boolean).length && r.filter(Boolean).length < n && solo.length && solo.length <= n - r.filter(Boolean).length) { let k = 0; for (let i = 0; i < n; i++) if (!r[i] && k < solo.length) r[i] = solo[k++]; return r; }
    if (r.filter(Boolean).length >= Math.min(n, 2) && r.filter(Boolean).length >= solo.length) return r;
    if (solo.length >= n) return solo.slice(solo.length > n ? 0 : 0, n);
    return r.some(Boolean) ? r : solo.concat(Array(Math.max(0, n - solo.length)).fill('')).slice(0, n);
  }
  function numbersIn(Ls, n) { const nums = []; for (const raw of Ls) { const l = raw.trim(); let m; if (/^\d$/.test(l)) nums.push(+l); else if ((m = [...l.matchAll(/\(?\b([ivx]{1,5})\b\)?[.)]?\s*[-–:=]?\s*(\d)\b/gi)]).length) m.forEach(x => nums[romN(x[1]) - 1] = +x[2]); else if (/^(\d\s+){2,}\d$/.test(l)) l.split(/\s+/).forEach(x => nums.push(+x)); } return nums.slice(0, n); }
  function parseMS(text, P) {
    const L = lines(text), S = sections(L), aFrom = S.a >= 0 ? S.a + 1 : 0, bFrom = S.b >= 0 ? S.b : -1, cFrom = S.c >= 0 ? S.c : L.length;
    LOOSE = true; const QA = splitQ(L, aFrom, bFrom > 0 ? bFrom : cFrom, 1), R = { mcq: [], match: [], b: {} };
    const nM = P.mcq ? P.mcq.items.length : 10, nT = P.match ? P.match.left.length : 5;
    const qa1 = QA.find(q => P.mcq && q.n === P.mcq.n) || QA[0], qa2 = QA.find(q => P.match && q.n === P.match.n) || QA[1];
    if (qa1) R.mcq = lettersIn(qa1.L, 5, nM);
    if (qa2) R.match = lettersIn(qa2.L, Math.max(10, (P.match ? P.match.right.length : 10)), nT);
    if (!R.mcq.filter(Boolean).length || (P.match && !R.match.filter(Boolean).length)) { // fallback: herufi pekee kwenye Sehemu A kwa mpangilio
      const solo = []; L.slice(aFrom, bFrom > 0 ? bFrom : Math.min(cFrom, aFrom + 120)).forEach(l => { const t = l.trim(); if (/^\(?[A-J]\)?$/.test(t)) solo.push(t.replace(/[()]/g, '')); else if (/^([A-J]\s+){2,}[A-J]$/.test(t)) t.split(/\s+/).forEach(x => solo.push(x)); });
      if (solo.length >= nM) { if (!R.mcq.filter(Boolean).length) R.mcq = solo.slice(0, nM); if (P.match && !R.match.filter(Boolean).length && solo.length >= nM + nT) R.match = solo.slice(nM, nM + nT); } }
    if (bFrom > 0 || P.b.length) { const QB = splitQ(L, bFrom > 0 ? bFrom + 1 : (qa2 ? 0 : 0), cFrom, P.b.length ? P.b[0].n : 3); QB.forEach(q => { const o = P.b.find(x => x.n === q.n); R.b[q.n] = { text: q.L.filter(x => x.trim()).join('\n').trim() }; if (o && o.order) R.b[q.n].nums = numbersIn(q.L, o.order.items.length); }); }
    LOOSE = false; return R;
  }
  /* ---------- kuunganisha → maswali ya benki ---------- */
  const tidy = x => String(x || '').replace(/\s*Namba\s+ya\s+(Mtihani|Mtahiniwa)[^\n]*?[.…_]{3,}/gi, '').replace(/\s*(?:(?:ORODHA|LIST|COLUMN|SAFU)\s+[AB]\s*){2,}$/i, '').replace(/(\s+\(?(?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)?){3,}\s*$/i, '').replace(/\s+(ORODHA|LIST|COLUMN|SAFU)\s+[AB]\s*$/i, '').replace(/\s{2,}/g, ' ').trim();
  function toBank(P, M, meta) {
    if (P.mcq) P.mcq.items.forEach(it => { it.q = tidy(it.q); it.opts = it.opts.map(tidy); }); if (P.match) { P.match.instr = tidy(P.match.instr); P.match.left = P.match.left.map(tidy); P.match.right = P.match.right.map(tidy); }
    const base = { subj: meta.subj, form: meta.form, cur: meta.cur, lang: meta.lang, src: meta.src, topic: '', sub: '', ok: 0, at: Date.now() }, out = [];
    const id = () => 'B' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    if (P.mcq) P.mcq.items.forEach((it, i) => { const a = M && M.mcq[i] ? 'ABCDE'.indexOf(M.mcq[i]) : -1; out.push(Object.assign({}, base, { id: id(), part: 'A1', t: 'mc', q: it.q, opts: it.opts, ans: a >= 0 && a < it.opts.length ? a : 0, noAns: a < 0 ? 1 : 0, m: 1 })); });
    if (P.match && P.match.left.length && P.match.right.length) { const ans = P.match.left.map((_, i) => (M && M.match[i]) || ''); out.push(Object.assign({}, base, { id: id(), part: 'A2', t: 'match', q: P.match.instr || (meta.lang === 'sw' ? 'Oanisha maelezo ya Orodha A na majibu sahihi katika Orodha B.' : 'Match the items in List A with the correct responses in List B.'), left: P.match.left, right: P.match.right, ans, noAns: ans.some(x => !x) ? 1 : 0, m: P.match.left.length })); }
    const bm = P.bMarks && P.b.length ? Math.max(1, Math.round(P.bMarks / P.b.length)) : 0;
    P.b.forEach(b => { const g = M && M.b[b.n]; if (b.order) out.push(Object.assign({}, base, { id: id(), part: 'B', t: 'order', q: b.order.instr || b.text.split('\n')[0], items: b.order.items, ans: (g && g.nums && g.nums.length === b.order.items.length) ? g.nums : [], noAns: !(g && g.nums && g.nums.length === b.order.items.length) ? 1 : 0, guide: g ? g.text : '', m: b.order.items.length }));
      else out.push(Object.assign({}, base, { id: id(), part: 'B', t: 'open', q: b.text, guide: g ? g.text : '', noAns: g && g.text ? 0 : 1, m: bm })); });
    return out;
  }
  const API = { SUBJ, subjOf, formOf, parsePaper, parseMS, toBank, lines };
  if (typeof module !== 'undefined') module.exports = API; else G.PP = API;
})(typeof window !== 'undefined' ? window : globalThis);
