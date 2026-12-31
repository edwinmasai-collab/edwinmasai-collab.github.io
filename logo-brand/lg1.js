/* ===== MASSAI LOGO & BRAND MAKER — injini ya kuchora (c) Edwin Brown Massai 2027 ===== */
const XE = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let GUID = 0; const gid = () => 'z' + (++GUID).toString(36);
const starPts = (cx, cy, R, r, n = 5) => { let p = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; p.push((cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1)); } return p.join(' '); };
const star = (cx, cy, R, r, f) => `<polygon points="${starPts(cx, cy, R, r)}" fill="${f}"/>`;
const shade = (h, k = -.25) => { h = String(h); if (!/^#[0-9a-f]{6}$/i.test(h)) return h; const n = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)); return '#' + n.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join(''); };
const rgb = h => [1, 3, 5].map(i => parseInt(String(h).slice(i, i + 2), 16));
const cmyk = h => { const [r, g, b] = rgb(h).map(v => v / 255), k = 1 - Math.max(r, g, b); if (k >= 1) return [0, 0, 0, 100]; return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map(v => Math.round(v * 100)); };
const lum = h => { const [r, g, b] = rgb(h); return (r * 299 + g * 587 + b * 114) / 1000; };

/* ---------- alama (icons) 100x100 ---------- */
const gearPath = () => { let d = ''; const n = 9; for (let i = 0; i < n; i++) { const a0 = i * 2 * Math.PI / n; [[-.17, 34], [-.11, 46], [.11, 46], [.17, 34]].forEach(([o, r], j) => { const a = a0 + o; d += (i === 0 && j === 0 ? 'M' : 'L') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1) + ' '; }); } return d + 'Z'; };
const wheat = c => { let s = `<path d="M50 96V22" stroke="${c}" stroke-width="4"/>`; for (let i = 0; i < 5; i++) { const y = 26 + i * 13; s += `<ellipse cx="40" cy="${y + 6}" rx="9" ry="5" transform="rotate(-35 40 ${y + 6})" fill="${c}"/><ellipse cx="60" cy="${y + 6}" rx="9" ry="5" transform="rotate(35 60 ${y + 6})" fill="${c}"/>`; } return s + `<ellipse cx="50" cy="16" rx="5" ry="9" fill="${c}"/>`; };
const IC = {
  cap: ['Kofia ya kuhitimu', (c, d) => `<path d="M50 20 96 40 50 60 4 40Z" fill="${c}"/><path d="M24 49v18c0 9 52 9 52 0V49L50 60Z" fill="${c}"/><path d="M89 43v24" stroke="${c}" stroke-width="3"/><circle cx="89" cy="70" r="4.5" fill="${c}"/>`],
  book: ['Kitabu', (c, d) => `<path d="M50 27C38 19 22 18 8 22v58c14-4 30-3 42 5 12-8 28-9 42-5V22c-14-4-30-3-42 5Z" fill="${c}"/><path d="M50 29v54" stroke="${d}" stroke-width="3"/><path d="M16 34c9-2 19-1 27 3M16 46c9-2 19-1 27 3M16 58c9-2 19-1 27 3M57 37c8-4 18-5 27-3M57 49c8-4 18-5 27-3M57 61c8-4 18-5 27-3" stroke="${d}" stroke-width="2.5" fill="none"/>`],
  torch: ['Mwenge', (c, d) => `<path d="M50 6c13 15 17 25 11 37-2-8-6-10-8-14 0 10-8 12-8 21-9-9-7-26 5-44Z" fill="${c}"/><path d="M33 50h34l-7 11H40Z" fill="${c}"/><path d="M42 63h16l-4 31h-8Z" fill="${c}"/>`],
  pen: ['Kalamu (nib)', (c, d) => `<path d="M50 6 73 40 61 78H39L27 40Z" fill="${c}"/><circle cx="50" cy="48" r="6" fill="${d}"/><path d="M50 54v24" stroke="${d}" stroke-width="3"/><rect x="37" y="81" width="26" height="11" rx="2" fill="${c}"/>`],
  pencil: ['Penseli', (c, d) => `<g transform="rotate(40 50 50)"><rect x="40" y="2" width="20" height="68" fill="${c}"/><path d="M40 70h20L50 96Z" fill="${c}"/><path d="M46 86h8l-4 10Z" fill="${d}"/><rect x="40" y="12" width="20" height="5" fill="${d}"/></g>`],
  bulb: ['Balbu (wazo)', (c, d) => `<path d="M50 6a30 30 0 0 1 18 54v10H32V60A30 30 0 0 1 50 6Z" fill="${c}"/><rect x="34" y="74" width="32" height="7" rx="2" fill="${c}"/><rect x="38" y="84" width="24" height="7" rx="2" fill="${c}"/><path d="M42 58V44l8 6 8-6v14" stroke="${d}" stroke-width="3" fill="none"/>`],
  globe: ['Dunia', (c, d) => `<g fill="none" stroke="${c}"><circle cx="50" cy="50" r="40" stroke-width="7"/><ellipse cx="50" cy="50" rx="16" ry="40" stroke-width="5"/><path d="M10 50h80M16 30h68M16 70h68" stroke-width="5"/></g>`],
  atom: ['Atomu (sayansi)', (c, d) => `<g fill="none" stroke="${c}" stroke-width="5"><ellipse cx="50" cy="50" rx="44" ry="16"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(120 50 50)"/></g><circle cx="50" cy="50" r="9" fill="${c}"/>`],
  star: ['Nyota', (c, d) => star(50, 52, 46, 19, c)],
  shield: ['Ngao', (c, d) => `<path d="M50 6 88 20v28c0 24-16 38-38 46C28 86 12 72 12 48V20Z" fill="${c}"/><path d="M50 18 76 28v20c0 17-11 27-26 33V18Z" fill="${d}" opacity=".35"/>`],
  crown: ['Taji', (c, d) => `<path d="M10 74 16 28l18 22L50 18l16 32 18-22 6 46Z" fill="${c}"/><rect x="10" y="78" width="80" height="11" rx="2" fill="${c}"/><circle cx="50" cy="60" r="6" fill="${d}"/>`],
  medal: ['Medali', (c, d) => `<path d="M28 4h15l10 32H39ZM72 4H57L47 36h14Z" fill="${c}"/><circle cx="50" cy="63" r="30" fill="${c}"/>${star(50, 64, 17, 7, d)}`],
  tree: ['Mti', (c, d) => `<circle cx="50" cy="34" r="26" fill="${c}"/><circle cx="30" cy="50" r="19" fill="${c}"/><circle cx="70" cy="50" r="19" fill="${c}"/><rect x="44" y="54" width="12" height="40" rx="2" fill="${c}"/>`],
  leaf: ['Jani', (c, d) => `<path d="M16 84C16 42 46 14 88 12c0 42-28 72-72 72Z" fill="${c}"/><path d="M16 84 66 34" stroke="${d}" stroke-width="4"/>`],
  wheat: ['Ngano / mazao', (c, d) => wheat(c)],
  sun: ['Jua', (c, d) => `<circle cx="50" cy="50" r="21" fill="${c}"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="47" y="3" width="6" height="16" rx="3" fill="${c}" transform="rotate(${i * 30} 50 50)"/>`).join('')],
  mountain: ['Mlima', (c, d) => `<path d="M4 86 38 28l17 26 13-16 28 48Z" fill="${c}"/><path d="M38 28 29 44l9-4 8 5Z" fill="${d}"/><circle cx="78" cy="22" r="9" fill="${c}"/>`],
  drop: ['Tone la maji', (c, d) => `<path d="M50 6c14 22 30 38 30 56a30 30 0 0 1-60 0c0-18 16-34 30-56Z" fill="${c}"/><path d="M34 62c0 9 6 15 14 17" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/>`],
  flame: ['Moto', (c, d) => `<path d="M50 4c22 24 34 40 34 58a34 34 0 0 1-68 0c0-12 6-22 14-30 0 12 4 18 10 20-2-20 2-34 10-48Z" fill="${c}"/><path d="M50 52c10 10 14 16 14 24a14 14 0 0 1-28 0c0-8 6-14 14-24Z" fill="${d}"/>`],
  heart: ['Moyo', (c, d) => `<path d="M50 88C20 66 6 50 6 32 6 18 18 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 12 0 24 10 24 24 0 18-14 34-44 56Z" fill="${c}"/>`],
  plus: ['Afya (msalaba mwekundu)', (c, d) => `<rect x="35" y="8" width="30" height="84" rx="7" fill="${c}"/><rect x="8" y="35" width="84" height="30" rx="7" fill="${c}"/>`],
  person: ['Mtu', (c, d) => `<circle cx="50" cy="26" r="17" fill="${c}"/><path d="M16 94c0-36 68-36 68 0Z" fill="${c}"/>`],
  family: ['Familia / jamii', (c, d) => `<circle cx="28" cy="30" r="12" fill="${c}"/><path d="M6 86c0-30 44-30 44 0Z" fill="${c}"/><circle cx="72" cy="30" r="12" fill="${c}"/><path d="M50 86c0-30 44-30 44 0Z" fill="${c}"/><circle cx="50" cy="50" r="9" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M32 96c0-24 36-24 36 0Z" fill="${c}" stroke="${d}" stroke-width="3"/>`],
  cross: ['Msalaba', (c, d) => `<rect x="42" y="4" width="16" height="92" rx="2" fill="${c}"/><rect x="18" y="24" width="64" height="16" rx="2" fill="${c}"/>`],
  church: ['Kanisa', (c, d) => `<path d="M50 3v18M42 10h16" stroke="${c}" stroke-width="5"/><path d="M50 24 74 46v46H26V46Z" fill="${c}"/><rect x="8" y="58" width="18" height="34" fill="${c}"/><rect x="74" y="58" width="18" height="34" fill="${c}"/><path d="M42 92V72a8 8 0 0 1 16 0v20Z" fill="${d}"/>`],
  mosque: ['Msikiti', (c, d) => `<path d="M20 60c0-20 14-30 30-36 16 6 30 16 30 36Z" fill="${c}"/><rect x="20" y="60" width="60" height="32" fill="${c}"/><rect x="5" y="38" width="9" height="54" fill="${c}"/><rect x="86" y="38" width="9" height="54" fill="${c}"/><path d="M50 4a9 9 0 1 0 7 14 7 7 0 1 1-7-14Z" fill="${c}"/><path d="M42 92V78a8 8 0 0 1 16 0v14Z" fill="${d}"/>`],
  bird: ['Njiwa (amani)', (c, d) => `<path d="M8 50c14-2 26 2 34 10 4-20 20-36 48-40-8 10-12 22-14 34 6 0 10 2 16 6-10 2-18 8-24 16-14 14-38 12-52-4 8 0 14-2 18-6-10-2-20-8-26-16Z" fill="${c}"/><circle cx="80" cy="45" r="2.6" fill="${d}"/>`],
  house: ['Nyumba', (c, d) => `<path d="M50 10 92 46H80v44H20V46H8Z" fill="${c}"/><rect x="42" y="62" width="16" height="28" fill="${d}"/>`],
  chart: ['Chati (biashara)', (c, d) => `<rect x="10" y="58" width="16" height="32" rx="2" fill="${c}"/><rect x="32" y="44" width="16" height="46" rx="2" fill="${c}"/><rect x="54" y="30" width="16" height="60" rx="2" fill="${c}"/><rect x="76" y="16" width="16" height="74" rx="2" fill="${c}"/><path d="M8 42 32 26l18 8 32-24" stroke="${c}" stroke-width="5" fill="none"/>`],
  cart: ['Toroli (duka)', (c, d) => `<path d="M6 14h14l10 46h50l8-32H25" stroke="${c}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="78" r="8" fill="${c}"/><circle cx="72" cy="78" r="8" fill="${c}"/>`],
  coin: ['Sarafu (fedha)', (c, d) => `<circle cx="50" cy="50" r="44" fill="${c}"/><circle cx="50" cy="50" r="35" fill="none" stroke="${d}" stroke-width="3"/><text x="50" y="59" font-size="25" font-family="Arial Black,Arial" font-weight="900" text-anchor="middle" fill="${d}">TSh</text>`],
  key: ['Ufunguo', (c, d) => `<circle cx="30" cy="50" r="18" fill="none" stroke="${c}" stroke-width="10"/><path d="M47 50h45M82 50v16M68 50v12" stroke="${c}" stroke-width="10"/>`],
  truck: ['Gari (usafiri)', (c, d) => `<rect x="4" y="28" width="56" height="40" rx="3" fill="${c}"/><path d="M60 40h20l14 15v13H60Z" fill="${c}"/><circle cx="24" cy="74" r="10" fill="${c}" stroke="${d}" stroke-width="4"/><circle cx="76" cy="74" r="10" fill="${c}" stroke="${d}" stroke-width="4"/>`],
  bolt: ['Radi (nishati)', (c, d) => `<path d="M58 4 18 58h26l-8 38 42-56H52Z" fill="${c}"/>`],
  gear: ['Gia (ufundi)', (c, d) => `<path d="${gearPath()}" fill="${c}"/><circle cx="50" cy="50" r="14" fill="${d}"/>`],
  laptop: ['Kompyuta', (c, d) => `<rect x="16" y="16" width="68" height="48" rx="4" fill="${c}"/><rect x="22" y="22" width="56" height="36" fill="${d}"/><path d="M6 70h88l-7 12H13Z" fill="${c}"/>`],
  mic: ['Kipaza sauti (redio)', (c, d) => `<rect x="36" y="6" width="28" height="50" rx="14" fill="${c}"/><path d="M24 42c0 34 52 34 52 0" stroke="${c}" stroke-width="6" fill="none"/><path d="M50 74v16M34 92h32" stroke="${c}" stroke-width="6"/>`],
  camera: ['Kamera', (c, d) => `<rect x="6" y="28" width="88" height="58" rx="10" fill="${c}"/><rect x="34" y="16" width="32" height="16" rx="4" fill="${c}"/><circle cx="50" cy="57" r="19" fill="${d}"/><circle cx="50" cy="57" r="11" fill="${c}"/>`],
  music: ['Muziki', (c, d) => `<path d="M38 76V22l44-10v54" stroke="${c}" stroke-width="7" fill="none"/><ellipse cx="29" cy="77" rx="13" ry="10" fill="${c}"/><ellipse cx="73" cy="67" rx="13" ry="10" fill="${c}"/>`],
  ball: ['Mpira (michezo)', (c, d) => `<circle cx="50" cy="50" r="44" fill="${c}"/><polygon points="${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return (50 + 15 * Math.cos(a)).toFixed(1) + ',' + (50 + 15 * Math.sin(a)).toFixed(1); }).join(' ')}" fill="${d}"/>${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return `<path d="M${(50 + 15 * Math.cos(a)).toFixed(1)} ${(50 + 15 * Math.sin(a)).toFixed(1)}L${(50 + 38 * Math.cos(a)).toFixed(1)} ${(50 + 38 * Math.sin(a)).toFixed(1)}" stroke="${d}" stroke-width="4"/>`; }).join('')}`],
  cup: ['Kikombe (mgahawa)', (c, d) => `<path d="M16 36h54v24c0 16-12 28-27 28S16 76 16 60Z" fill="${c}"/><path d="M70 42h6c9 0 9 20 0 20h-6" stroke="${c}" stroke-width="6" fill="none"/><path d="M32 8c-6 8 6 12 0 22M48 8c-6 8 6 12 0 22" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`],
  fish: ['Samaki', (c, d) => `<path d="M6 50c18-24 48-28 72-10l16-12v44L78 60C54 78 24 74 6 50Z" fill="${c}"/><circle cx="25" cy="46" r="4.5" fill="${d}"/>`],
  paw: ['Unyayo (wanyama)', (c, d) => `<ellipse cx="50" cy="66" rx="22" ry="19" fill="${c}"/><ellipse cx="22" cy="44" rx="9" ry="12" fill="${c}"/><ellipse cx="78" cy="44" rx="9" ry="12" fill="${c}"/><ellipse cx="38" cy="22" rx="9" ry="12" fill="${c}"/><ellipse cx="62" cy="22" rx="9" ry="12" fill="${c}"/>`],
  check: ['Alama ya vema', (c, d) => `<circle cx="50" cy="50" r="44" fill="${c}"/><path d="M27 52l15 15 31-33" stroke="${d}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`]
};
const CATS = {
  all: ['Zote', Object.keys(IC)], shule: ['Shule / Elimu', ['cap', 'book', 'torch', 'pen', 'pencil', 'bulb', 'globe', 'atom', 'star', 'medal', 'shield', 'tree']],
  biashara: ['Biashara / Duka', ['chart', 'cart', 'coin', 'key', 'truck', 'bolt', 'star', 'crown', 'check', 'gear']], dini: ['Dini / Kwaya', ['cross', 'church', 'mosque', 'bird', 'heart', 'flame', 'star', 'music']],
  kilimo: ['Kilimo / Mazingira', ['wheat', 'leaf', 'tree', 'sun', 'drop', 'mountain', 'paw']], afya: ['Afya / Jamii', ['plus', 'heart', 'drop', 'person', 'family', 'check', 'house']],
  tekno: ['Teknolojia / Ufundi', ['laptop', 'bolt', 'gear', 'atom', 'bulb', 'globe', 'key']], michezo: ['Michezo / Klabu', ['ball', 'medal', 'star', 'flame', 'bolt', 'crown', 'shield']],
  media: ['Media / Sanaa', ['mic', 'camera', 'music', 'globe', 'star', 'bulb']], chakula: ['Chakula / Mgahawa', ['cup', 'fish', 'wheat', 'flame', 'heart', 'house']]
};
const PALS = [['#0b3d6e', '#d4a017', '#0b1f45', '#ffffff', 'Navy na dhahabu'], ['#14532d', '#facc15', '#0f2a18', '#ffffff', 'Kijani na njano'], ['#1eb53a', '#00a3dd', '#111111', '#ffffff', 'Bendera'], ['#7f1d1d', '#f59e0b', '#3b0a0a', '#ffffff', 'Maroon'], ['#1e3a8a', '#38bdf8', '#0f172a', '#ffffff', 'Bluu ya bahari'],
  ['#4c1d95', '#f472b6', '#1e1036', '#ffffff', 'Zambarau'], ['#0f766e', '#fbbf24', '#062e2b', '#ffffff', 'Teal'], ['#111827', '#ef4444', '#111827', '#ffffff', 'Nyeusi na nyekundu'], ['#be123c', '#1f2937', '#1f2937', '#ffffff', 'Waridi'], ['#ea580c', '#1e293b', '#1e293b', '#ffffff', 'Chungwa'],
  ['#065f46', '#a3e635', '#052e22', '#ffffff', 'Msitu'], ['#1d4ed8', '#f97316', '#0f172a', '#ffffff', 'Bluu na chungwa'], ['#334155', '#22d3ee', '#0f172a', '#ffffff', 'Kijivu cha kisasa'], ['#831843', '#fde68a', '#3f0a20', '#ffffff', 'Divai'], ['#0c4a6e', '#e11d48', '#082f49', '#ffffff', 'Bahari na waridi'],
  ['#78350f', '#fcd34d', '#3a1a06', '#ffffff', 'Kahawa'], ['#000000', '#c9a24a', '#000000', '#ffffff', 'Nyeusi na dhahabu'], ['#0b1f45', '#1e6fd9', '#0b1f45', '#ffffff', 'MASSAI']];
const FONTS = [['Arial Black', '"Arial Black",Arial,sans-serif'], ['Impact', 'Impact,"Arial Narrow",sans-serif'], ['Georgia', 'Georgia,serif'], ['Times', '"Times New Roman",Times,serif'], ['Trebuchet', '"Trebuchet MS",sans-serif'], ['Verdana', 'Verdana,sans-serif'], ['Tahoma', 'Tahoma,sans-serif'], ['Palatino', '"Palatino Linotype",Palatino,serif'], ['Garamond', 'Garamond,serif'], ['Courier', '"Courier New",monospace'], ['Brush Script', '"Brush Script MT",cursive'], ['Comic', '"Comic Sans MS",cursive'], ['Arial', 'Arial,Helvetica,sans-serif']];
const LAYS = [['crest', 'Muhuri wa duara'], ['shield', 'Ngao na utepe'], ['horiz', 'Mlalo (alama + jina)'], ['stack', 'Wima'], ['badge', 'Beji na utepe'], ['emblem', 'Shada la majani'], ['hex', 'Pembe sita'], ['mono', 'Herufi (monogram)'], ['diamond', 'Almasi'], ['app', 'Alama ya app'], ['word', 'Jina tu (wordmark)'], ['line', 'Mistari (minimal)']];

/* ---------- vipimo vya maandishi ---------- */
let MC = null;
function fit(t, f, w, max, wt = 800, ls = 0) { t = String(t || ''); if (!t) return max; MC = MC || document.createElement('canvas').getContext('2d'); MC.font = `${wt} 100px ${f}`; const m = MC.measureText(t).width || 1; return Math.max(6, Math.min(max, (w - ls * t.length) * 100 / m)); }
const tx = (t, x, y, sz, f, fill, o = {}) => `<text x="${x}" y="${y}" font-family='${f}' font-size="${(+sz).toFixed(1)}" font-weight="${o.w || 800}" fill="${fill}" text-anchor="${o.a || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''} dominant-baseline="${o.b || 'middle'}"${o.st ? ' ' + o.st : ''}>${o.raw || XE(t)}</text>`;
function arcT(id, t, cx, cy, r, top, sz, f, fill, ls = 0, wt = 800) {
  const d = top ? `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}`;
  return `<path id="${id}" d="${d}" fill="none"/><text font-family='${f}' font-size="${sz.toFixed(1)}" font-weight="${wt}" fill="${fill}" letter-spacing="${ls}" text-anchor="middle"><textPath href="#${id}" xlink:href="#${id}" startOffset="50%">${XE(t)}</textPath></text>`;
}
const UPN = B => B.upper === 0 ? String(B.name || '') : String(B.name || '').toUpperCase();
const INIT = B => (B.init || String(B.name || '').split(/\s+/).filter(w => w && !/^(ya|wa|la|na|of|the|and|&)$/i.test(w)).map(w => w[0]).join('').slice(0, 3) || 'M').toUpperCase();

/* ---------- kuweka alama ---------- */
function icon(B, P, cx, cy, s, c, d, defs) {
  s *= (B.isz || 1);
  if (B.icon === 'img' && B.img) { let f = ''; if (P.v !== 'c') { const id = gid(); defs.push(`<filter id="${id}"><feColorMatrix type="matrix" values="0 0 0 0 ${P.v === 'w' ? 1 : 0} 0 0 0 0 ${P.v === 'w' ? 1 : 0} 0 0 0 0 ${P.v === 'w' ? 1 : 0} 0 0 0 1 0"/></filter>`); f = ` filter="url(#${id})"`; } return `<image href="${B.img}" xlink:href="${B.img}" x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet"${f}/>`; }
  if (B.icon === 'init' || !IC[B.icon]) { const t = INIT(B), z = fit(t, B.font, s * .92, s * .8, 900); return tx(t, cx, cy + z * .04, z, B.font, c, { w: 900 }); }
  return `<g transform="translate(${(cx - s / 2).toFixed(1)} ${(cy - s / 2).toFixed(1)}) scale(${(s / 100).toFixed(4)})">${IC[B.icon][1](c, d)}</g>`;
}
function ribbon(x, y, w, h, col, tail) { const t = h * .55, sd = shade(tail || col, -.3); return `<path d="M${x - t} ${y + h * .25}H${x + t}V${y + h * 1.25}H${x - t}L${x - t * .45} ${y + h * .75}Z" fill="${sd}"/><path d="M${x + w + t} ${y + h * .25}H${x + w - t}V${y + h * 1.25}H${x + w + t}L${x + w + t * .45} ${y + h * .75}Z" fill="${sd}"/><path d="M${x} ${y + h}L${x + t} ${y + h * 1.25}V${y + h}Z M${x + w} ${y + h}L${x + w - t} ${y + h * 1.25}V${y + h}Z" fill="${shade(sd, -.3)}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`; }
const hexPts = (cx, cy, r) => [0, 1, 2, 3, 4, 5].map(i => { const a = (-90 + 60 * i) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ');

/* ---------- miundo (layouts) ---------- */
const L = {
  crest(B, P, D) { const n = UPN(B), id = gid(), f = B.font, f2 = B.font2 || f; let s = `<circle cx="250" cy="250" r="244" fill="${P.a}"/><circle cx="250" cy="250" r="234" fill="none" stroke="${P.b}" stroke-width="4"/><circle cx="250" cy="250" r="168" fill="${P.p}"/><circle cx="250" cy="250" r="160" fill="none" stroke="${P.a}" stroke-width="3"/>`;
    const zn = fit(n, f, 201 * 2.3, 40, 800, 1.5); s += arcT(id + 'a', n, 250, 250, 201 - zn * .36, 1, zn, f, P.p, 1.5);
    if (B.slogan) { const zs = fit(B.slogan, f2, 201 * 1.95, 25, 700, .5); s += arcT(id + 'b', B.slogan, 250, 250, 201 + zs * .36, 0, zs, f2, P.b, .5, 700); }
    if (B.stars !== 0) s += star(49, 250, 15, 6.5, P.b) + star(451, 250, 15, 6.5, P.b);
    s += icon(B, P, 250, B.est ? 232 : 250, B.est ? 168 : 200, P.a, P.p, D); if (B.est) s += tx(B.est, 250, 352, 23, f2, P.t, { w: 700, ls: 2 }); return [500, 500, s]; },
  shield(B, P, D) { const sh = 'M250 18 L466 78 V250 C466 396 372 490 250 560 C128 490 34 396 34 250 V78Z', f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<path d="${sh}" fill="${P.a}"/><path d="${sh}" fill="none" stroke="${P.b}" stroke-width="7" transform="translate(250 290) scale(.9) translate(-250 -290)"/>`;
    s += icon(B, P, 250, 200, 180, P.p, P.a, D); if (B.est) s += tx(B.est, 250, 92, 21, f2, P.b, { w: 700, ls: 2 });
    s += ribbon(40, 316, 420, 82, P.b, P.b) + tx(n, 250, 359, fit(n, f, 390, 44, 800), f, P.rt);
    if (B.slogan) s += tx(B.slogan, 250, 452, fit(B.slogan, f2, 250, 25, 700), f2, P.p, { w: 700 }); return [500, 580, s]; },
  horiz(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B), sub = B.slogan || B.est; let s = `<rect x="24" y="24" width="252" height="252" rx="56" fill="${P.a}"/>` + icon(B, P, 150, 150, 180, P.p, P.a, D);
    const zn = fit(n, f, 670, 92, 800); s += tx(n, 308, sub ? 132 : 150, zn, f, P.t, { a: 'start' }); if (sub) s += tx(sub, 310, 132 + zn * .5 + 32, fit(sub, f2, 670, 38, 600), f2, P.b, { a: 'start', w: 600 }); return [1000, 300, s]; },
  stack(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<circle cx="300" cy="180" r="172" fill="none" stroke="${P.b}" stroke-width="6"/><circle cx="300" cy="180" r="160" fill="${P.a}"/>` + icon(B, P, 300, 180, 200, P.p, P.a, D);
    s += tx(n, 300, 410, fit(n, f, 570, 64, 800), f, P.t); if (B.slogan) s += tx(B.slogan, 300, 465, fit(B.slogan, f2, 540, 30, 600), f2, P.b, { w: 600 }); if (B.est) s += tx(B.est, 300, 510, 22, f2, P.t, { w: 700, ls: 2 }); return [600, 540, s]; },
  badge(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<circle cx="300" cy="300" r="290" fill="${P.a}"/><circle cx="300" cy="300" r="262" fill="none" stroke="${P.p}" stroke-width="4"/>` + icon(B, P, 300, 175, 175, P.p, P.a, D);
    s += ribbon(40, 282, 520, 106, P.b, P.b) + tx(n, 300, 337, fit(n, f, 490, 54, 800), f, P.rt);
    if (B.slogan) s += tx(B.slogan, 300, 452, fit(B.slogan, f2, 400, 28, 700), f2, P.p, { w: 700 }); if (B.est) s += tx(B.est, 300, 505, 22, f2, P.b, { w: 700, ls: 2 }); return [600, 600, s]; },
  emblem(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<path d="M${(300 + 212 * Math.cos(100 * Math.PI / 180)).toFixed(1)} ${(275 + 212 * Math.sin(100 * Math.PI / 180)).toFixed(1)}A212 212 0 0 1 ${(300 + 212 * Math.cos(245 * Math.PI / 180)).toFixed(1)} ${(275 + 212 * Math.sin(245 * Math.PI / 180)).toFixed(1)}" fill="none" stroke="${P.b}" stroke-width="4" transform="translate(0 0)"/><path d="M${(300 - 212 * Math.cos(100 * Math.PI / 180)).toFixed(1)} ${(275 + 212 * Math.sin(100 * Math.PI / 180)).toFixed(1)}A212 212 0 0 0 ${(300 - 212 * Math.cos(245 * Math.PI / 180)).toFixed(1)} ${(275 + 212 * Math.sin(245 * Math.PI / 180)).toFixed(1)}" fill="none" stroke="${P.b}" stroke-width="4"/>`;
    for (let i = 0; i < 11; i++) { const td = 104 + i * 13.5, th = td * Math.PI / 180, x = 300 + 214 * Math.cos(th), y = 275 + 214 * Math.sin(th), a = td + 90 + 28; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="27" ry="10.5" fill="${P.b}" transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(600 - x).toFixed(1)}" cy="${y.toFixed(1)}" rx="27" ry="10.5" fill="${P.b}" transform="rotate(${(180 - a).toFixed(1)} ${(600 - x).toFixed(1)} ${y.toFixed(1)})"/>`; }
    s += `<circle cx="300" cy="275" r="168" fill="${P.a}"/><circle cx="300" cy="275" r="154" fill="none" stroke="${P.p}" stroke-width="3"/>` + icon(B, P, 300, B.est ? 258 : 275, 195, P.p, P.a, D); if (B.est) s += tx(B.est, 300, 385, 21, f2, P.p, { w: 700, ls: 2 });
    s += ribbon(80, 486, 440, 80, P.a, P.a) + tx(n, 300, 527, fit(n, f, 410, 44, 800), f, P.p); if (B.slogan) s += tx(B.slogan, 300, 612, fit(B.slogan, f2, 520, 26, 700), f2, P.t, { w: 700 }); return [600, 640, s]; },
  hex(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<polygon points="${hexPts(280, 255, 245)}" fill="${P.a}"/><polygon points="${hexPts(280, 255, 218)}" fill="none" stroke="${P.b}" stroke-width="6"/>` + icon(B, P, 280, 255, 230, P.p, P.a, D);
    s += tx(n, 280, 568, fit(n, f, 530, 58, 800), f, P.t); if (B.slogan) s += tx(B.slogan, 280, 622, fit(B.slogan, f2, 500, 28, 600), f2, P.b, { w: 600 }); return [560, 660, s]; },
  mono(B, P, D) { const f = B.font, f2 = B.font2 || f, t = INIT(B); let s = `<circle cx="250" cy="250" r="240" fill="${P.a}"/><circle cx="250" cy="250" r="216" fill="none" stroke="${P.b}" stroke-width="6"/>`;
    s += tx(t, 250, B.est ? 238 : 256, fit(t, f, 320, 230, 900), f, P.p, { w: 900 }); if (B.est) s += tx(B.est, 250, 380, 24, f2, P.b, { w: 700, ls: 3 }); return [500, 500, s]; },
  diamond(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B), t = INIT(B); let s = `<polygon points="280,16 514,250 280,484 46,250" fill="${P.a}"/><polygon points="280,48 482,250 280,452 78,250" fill="none" stroke="${P.b}" stroke-width="6"/>`;
    s += (B.icon === 'init' || !B.icon ? tx(t, 280, 256, fit(t, f, 250, 180, 900), f, P.p, { w: 900 }) : icon(B, P, 280, 250, 200, P.p, P.a, D)) + tx(n, 280, 568, fit(n, f, 530, 56, 800), f, P.t); if (B.slogan) s += tx(B.slogan, 280, 622, fit(B.slogan, f2, 500, 26, 600), f2, P.b, { w: 600 }); return [560, 660, s]; },
  app(B, P, D) { const id = gid(); D.push(`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.a}"/><stop offset="1" stop-color="${P.v === 'c' ? shade(P.a, -.45) : P.a}"/></linearGradient>`); return [500, 500, `<rect width="500" height="500" rx="112" fill="url(#${id})"/>` + icon(B, P, 250, 250, 300, P.p, P.a, D)]; },
  word(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B), z = fit(n, f, 940, 150, 900); let s = tx('', 500, 140, z, f, P.t, { w: 900, raw: `<tspan fill="${P.a}">${XE(n.slice(0, 1))}</tspan>${XE(n.slice(1))}` });
    s += `<rect x="420" y="${140 + z * .5 + 8}" width="160" height="10" rx="5" fill="${P.b}"/>`; if (B.slogan) s += tx(B.slogan, 500, 140 + z * .5 + 52, fit(B.slogan, f2, 900, 34, 600, 3), f2, P.a, { w: 600, ls: 3 }); return [1000, 300, s]; },
  line(B, P, D) { const f = B.font, f2 = B.font2 || f, n = UPN(B); let s = `<circle cx="300" cy="215" r="178" fill="none" stroke="${P.a}" stroke-width="10"/><circle cx="300" cy="215" r="160" fill="none" stroke="${P.b}" stroke-width="3"/>` + icon(B, P, 300, 215, 200, P.a, P.p, D);
    s += tx(n, 300, 470, fit(n, f, 560, 54, 700, 6), f, P.t, { w: 700, ls: 6 }); if (B.slogan) { const z = fit(B.slogan, f2, 300, 26, 600); s += `<path d="M50 530H140M460 530H550" stroke="${P.b}" stroke-width="3"/>` + tx(B.slogan, 300, 531, z, f2, P.b, { w: 600 }); } return [600, 580, s]; }
};
function pal(B, v) { const a = B.c1 || '#0b3d6e', b = B.c2 || '#d4a017', t = B.c3 || '#0b1f45', p = B.c4 || '#ffffff';
  if (v === 'k') return { v, a: '#111111', b: '#111111', t: '#111111', p: '#ffffff', rt: '#ffffff' };
  if (v === 'w') return { v, a: '#ffffff', b: '#ffffff', t: '#ffffff', p: a, rt: a };
  return { v: 'c', a, b, t, p, rt: a }; }
/* logo: {w,h,svg} — o: {v:'c'|'w'|'k', lay, bg} */
function logo(B, o = {}) { const P = pal(B, o.v || 'c'), D = [], lay = L[o.lay || B.layout] ? (o.lay || B.layout) : 'crest'; const [w, h, s] = L[lay](B, P, D);
  const bg = o.bg ? `<rect width="${w}" height="${h}" fill="${o.bg === true ? P.p : o.bg}"/>` : ''; return { w, h, inner: (D.length ? `<defs>${D.join('')}</defs>` : '') + bg + s }; }
const svgDoc = (L0, pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${-pad} ${-pad} ${L0.w + pad * 2} ${L0.h + pad * 2}" width="${L0.w + pad * 2}" height="${L0.h + pad * 2}">${L0.inner}</svg>`;
const nest = (L0, x, y, w, h, al = 'xMidYMid') => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${L0.w} ${L0.h}" preserveAspectRatio="${al} meet">${L0.inner}</svg>`;
const wrap = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;

/* ---------- kupakua ---------- */
function svgToCanvas(svg, W, H, bg) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, W, H); } x.drawImage(im, 0, 0, W, H); res(c); }; im.onerror = () => rej(new Error('picha')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
async function svgBlob(svg, W, type = 'image/png', bg) { const m = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/), r = m ? +m[4] / +m[3] : 1, H = Math.round(W * r); const c = await svgToCanvas(svg, W, H, bg || (type === 'image/jpeg' ? '#ffffff' : null)); return new Promise(res => c.toBlob(res, type, .93)); }
/* ZIP (store) */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }; })();
async function zipBlob(files) { const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  for (const f of files) { const data = f.data instanceof Blob ? new Uint8Array(await f.data.arrayBuffer()) : typeof f.data === 'string' ? enc.encode(f.data) : f.data, nm = enc.encode(f.name), crc = CRC(data);
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true);
    parts.push(h.buffer, nm, data); const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true); cen.push(c.buffer, nm); off += 30 + nm.length + data.length; }
  const cs = cen.reduce((a, b) => a + b.byteLength, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, e.buffer], { type: 'application/zip' }); }
