/* ============================================================================
   MASSAI MAHUDHURIO — seva ya vituo (Cloudflare Worker + D1)
   Mmiliki wa programu: EDWIN BROWN MASSAI (c) 2026

   KAZI: kila KITUO (shule/taasisi) kina data zake: madarasa, wanafunzi, walimu/wafanyakazi,
   mahudhurio ya kila siku na mipangilio. Msimamizi wa kituo anawasajili watu wake (simu + PIN);
   walimu wanajaza mahudhurio kwenye simu zao, Mkuu anaona dashibodi papo hapo.
   Mmiliki (Edwin) anatoa MISIMBO YA UANZISHAJI ili mtu aweze kufungua kituo chake.

   MIPANGILIO (Cloudflare → Workers → massai-mahudhurio → Settings → Bindings):
     - D1 database binding :  DB      (database mpya, mf. "massai-mahudhurio-db")
   Meza zinajitengeneza zenyewe. Nenosiri la mmiliki la mwanzo: "Denisia" (libadilishe kwenye paneli).
   Ukisahau nenosiri la mmiliki: D1 → Console:  DELETE FROM meta WHERE k='opw';

   NJIA:
     GET  /                                   hali ya seva
     POST /own/login   {pw}                   mmiliki → tok
     POST /own/pw      {tok,old,new}
     POST /own/codes   {tok, n?, days?, note?} tengeneza misimbo ya uanzishaji / orodha
     POST /own/centers {tok, toggle?, id?}    orodha ya vituo / zima-washa
     POST /center/new  {code,name,pw}         fungua kituo kipya → {c, tok}
     POST /center/pw   {tok,old,new}          badili nenosiri la msimamizi wa kituo
     POST /login       {c,pw} | {c,phone,pin} → {tok, role, uid, name}
     POST /sync        {tok, since, puts:[{k,v,m}]} → {now, rows:[{k,v,ts}], rej:[k]}
   ============================================================================ */
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, CORS) });
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');
const rid = (n, abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789') => [...crypto.getRandomValues(new Uint8Array(n))].map(x => abc[x % abc.length]).join('');
const phone = p => { let d = String(p || '').replace(/\D/g, ''); if (/^0\d{9}$/.test(d)) d = '255' + d.slice(1); else if (/^[67]\d{8}$/.test(d)) d = '255' + d; return d; };
const DAY = 86400000;
let READY = false;
async function init(db) {
  if (READY) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)'),
    db.prepare('CREATE TABLE IF NOT EXISTS centers (id TEXT PRIMARY KEY, name TEXT, apw TEXT, active INTEGER DEFAULT 1, code TEXT, at INTEGER, last INTEGER)'),
    db.prepare('CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, note TEXT, days INTEGER DEFAULT 0, used TEXT, at INTEGER)'),
    db.prepare('CREATE TABLE IF NOT EXISTS toks (tok TEXT PRIMARY KEY, c TEXT, uid TEXT, role TEXT, exp INTEGER)'),
    db.prepare('CREATE TABLE IF NOT EXISTS kv (c TEXT NOT NULL, k TEXT NOT NULL, v TEXT, ts INTEGER, PRIMARY KEY (c,k))'),
    db.prepare('CREATE INDEX IF NOT EXISTS kv_ts ON kv(c,ts)')
  ]);
  READY = true;
}
async function tokOf(db, tok) { if (!tok) return null; const t = await db.prepare('SELECT * FROM toks WHERE tok=?1').bind(tok).first(); if (!t || t.exp < Date.now()) return null; return t; }
async function newTok(db, c, uid, role, days) { const tok = rid(32, 'abcdefghijkmnpqrstuvwxyz23456789'); await db.prepare('INSERT INTO toks (tok,c,uid,role,exp) VALUES (?1,?2,?3,?4,?5)').bind(tok, c, uid, role, Date.now() + days * DAY).run(); return tok; }
async function ownerOk(db, pw) { const r = await db.prepare("SELECT v FROM meta WHERE k='opw'").first(); return r ? r.v === await hex('OWN|' + pw) : pw === 'Denisia'; }
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url), p = u.pathname.replace(/\/+$/, '') || '/', db = env.DB;
    if (p === '/') return J({ ok: 1, app: 'MASSAI MAHUDHURIO', v: 1, db: db ? 'D1' : 'HAKUNA — weka D1 binding DB', by: 'Edwin Brown Massai' });
    if (!db) return J({ ok: 0, err: 'Seva haijawekewa D1 (binding DB).' }, 500);
    if (req.method !== 'POST') return J({ ok: 0, err: 'Tumia POST.' }, 405);
    await init(db);
    let b; try { const t = await req.text(); if (t.length > 4e6) return J({ ok: 0, err: 'Ujumbe ni mkubwa mno.' }, 413); b = JSON.parse(t || '{}'); } catch (e) { return J({ ok: 0, err: 'JSON si sahihi.' }, 400); }
    const now = Date.now();
    /* ---------------- MMILIKI ---------------- */
    if (p === '/own/login') { if (!(await ownerOk(db, String(b.pw || '')))) return J({ ok: 0, err: 'Nenosiri la mmiliki si sahihi.' }, 403); return J({ ok: 1, tok: await newTok(db, '*', 'OWNER', 'owner', 7) }); }
    if (p.startsWith('/own/')) {
      const t = await tokOf(db, b.tok); if (!t || t.role !== 'owner') return J({ ok: 0, err: 'Ingia kama mmiliki.' }, 403);
      if (p === '/own/pw') { if (!(await ownerOk(db, String(b.old || '')))) return J({ ok: 0, err: 'Nenosiri la sasa si sahihi.' }, 403); if (!b.new) return J({ ok: 0, err: 'Nenosiri jipya?' }, 400); await db.prepare("INSERT OR REPLACE INTO meta (k,v) VALUES ('opw',?1)").bind(await hex('OWN|' + b.new)).run(); return J({ ok: 1 }); }
      if (p === '/own/codes') {
        const n = Math.min(50, Math.max(0, +b.n || 0)), out = [];
        for (let i = 0; i < n; i++) { const code = rid(4) + '-' + rid(4); await db.prepare('INSERT INTO codes (code,note,days,at) VALUES (?1,?2,?3,?4)').bind(code, String(b.note || '').slice(0, 120), +b.days || 0, now).run(); out.push(code); }
        if (b.del) await db.prepare('DELETE FROM codes WHERE code=?1 AND used IS NULL').bind(b.del).run();
        const L = await db.prepare('SELECT * FROM codes ORDER BY at DESC LIMIT 300').all(); return J({ ok: 1, made: out, codes: L.results || [] });
      }
      if (p === '/own/centers') {
        if (b.id && b.toggle !== undefined) await db.prepare('UPDATE centers SET active=?2 WHERE id=?1').bind(b.id, b.toggle ? 1 : 0).run();
        if (b.id && b.resetpw) { const np = rid(6); await db.prepare('UPDATE centers SET apw=?2 WHERE id=?1').bind(b.id, await hex('C|' + b.id + '|' + np)).run(); return J({ ok: 1, newpw: np }); }
        if (b.create && b.name) { const c = rid(6), pw = b.pw || rid(6); await db.prepare('INSERT INTO centers (id,name,apw,active,code,at) VALUES (?1,?2,?3,1,?4,?5)').bind(c, String(b.name).slice(0, 120), await hex('C|' + c + '|' + pw), 'OWNER', now).run(); return J({ ok: 1, c, pw }); }
        const L = await db.prepare("SELECT c.id,c.name,c.active,c.code,c.at,c.last,(SELECT COUNT(*) FROM kv WHERE kv.c=c.id AND kv.k LIKE 's:%') AS stu,(SELECT COUNT(*) FROM kv WHERE kv.c=c.id AND kv.k LIKE 'u:%') AS usr FROM centers c ORDER BY c.at DESC").all();
        return J({ ok: 1, centers: L.results || [] });
      }
      return J({ ok: 0, err: 'Njia haipo.' }, 404);
    }
    /* ---------------- KITUO ---------------- */
    if (p === '/center/new') {
      const code = String(b.code || '').trim().toUpperCase(), name = String(b.name || '').trim(), pw = String(b.pw || '');
      if (!code || !name || !pw) return J({ ok: 0, err: 'Jaza msimbo wa uanzishaji, jina la kituo na nenosiri.' }, 400);
      const r = await db.prepare('SELECT * FROM codes WHERE code=?1').bind(code).first();
      if (!r) return J({ ok: 0, err: 'Msimbo wa uanzishaji si sahihi. Wasiliana na Edwin Brown Massai (+255 762 083 408).' }, 403);
      if (r.used) return J({ ok: 0, err: 'Msimbo huu umeshatumika.' }, 403);
      const c = rid(6); await db.batch([db.prepare('INSERT INTO centers (id,name,apw,active,code,at) VALUES (?1,?2,?3,1,?4,?5)').bind(c, name.slice(0, 120), await hex('C|' + c + '|' + pw), code, now), db.prepare('UPDATE codes SET used=?2 WHERE code=?1').bind(code, c)]);
      return J({ ok: 1, c, name, tok: await newTok(db, c, 'ADMIN', 'admin', 120) });
    }
    if (p === '/login') {
      const c = String(b.c || '').trim().toUpperCase(), ce = await db.prepare('SELECT * FROM centers WHERE id=?1').bind(c).first();
      if (!ce) return J({ ok: 0, err: 'Namba ya kituo haipo.' }, 404); if (!ce.active) return J({ ok: 0, err: 'Kituo hiki kimesimamishwa. Wasiliana na mmiliki wa programu.' }, 403);
      if (b.pw != null && !b.phone) { if (ce.apw !== await hex('C|' + c + '|' + b.pw)) return J({ ok: 0, err: 'Nenosiri la msimamizi si sahihi.' }, 403); return J({ ok: 1, c, cname: ce.name, role: 'admin', uid: 'ADMIN', name: 'MSIMAMIZI', tok: await newTok(db, c, 'ADMIN', 'admin', 120) }); }
      const ph = phone(b.phone); if (!ph || !b.pin) return J({ ok: 0, err: 'Andika namba ya simu na PIN.' }, 400);
      const L = await db.prepare("SELECT k,v FROM kv WHERE c=?1 AND k LIKE 'u:%'").bind(c).all();
      for (const r of L.results || []) { let o; try { o = JSON.parse(r.v); } catch (e) { continue; } if (!o || o._del || phone(o.phone) !== ph) continue; const uid = r.k.slice(2);
        if (!o.ph || o.ph !== await hex('P|' + c + '|' + uid + '|' + b.pin)) return J({ ok: 0, err: 'PIN si sahihi (au bado hujawekewa PIN na msimamizi).' }, 403);
        if (o.active === 0) return J({ ok: 0, err: 'Akaunti yako imesimamishwa na msimamizi.' }, 403);
        const role = o.role === 'admin' ? 'admin' : 'teacher'; return J({ ok: 1, c, cname: ce.name, role, uid, name: o.name, tok: await newTok(db, c, uid, role, 120) }); }
      return J({ ok: 0, err: 'Namba hii ya simu haijasajiliwa kwenye kituo hiki.' }, 404);
    }
    const t = await tokOf(db, b.tok); if (!t || t.c === '*') return J({ ok: 0, auth: 0, err: 'Muda wa kuingia umekwisha. Ingia tena.' }, 401);
    const ce = await db.prepare('SELECT * FROM centers WHERE id=?1').bind(t.c).first(); if (!ce || !ce.active) return J({ ok: 0, auth: 0, err: 'Kituo kimesimamishwa.' }, 403);
    if (p === '/center/pw') { if (t.role !== 'admin') return J({ ok: 0, err: 'Msimamizi tu.' }, 403); if (ce.apw !== await hex('C|' + t.c + '|' + (b.old || ''))) return J({ ok: 0, err: 'Nenosiri la sasa si sahihi.' }, 403); if (!b.new) return J({ ok: 0 }, 400); await db.prepare('UPDATE centers SET apw=?2 WHERE id=?1').bind(t.c, await hex('C|' + t.c + '|' + b.new)).run(); return J({ ok: 1 }); }
    if (p === '/center/pin') { // msimamizi anaweka PIN ya mtumiaji
      if (t.role !== 'admin') return J({ ok: 0, err: 'Msimamizi tu.' }, 403); const uid = String(b.uid || ''), pin = String(b.pin || ''); if (!/^[A-Za-z0-9_-]{2,40}$/.test(uid) || pin.length < 4) return J({ ok: 0, err: 'PIN iwe tarakimu 4 au zaidi.' }, 400);
      const r = await db.prepare('SELECT v FROM kv WHERE c=?1 AND k=?2').bind(t.c, 'u:' + uid).first(); if (!r) return J({ ok: 0, err: 'Sawazisha (sync) kwanza kisha weka PIN.' }, 404);
      await db.prepare('UPDATE kv SET v=json_set(v,\'$.ph\',?3), ts=?4 WHERE c=?1 AND k=?2').bind(t.c, 'u:' + uid, await hex('P|' + t.c + '|' + uid + '|' + pin), now).run(); return J({ ok: 1 });
    }
    if (p === '/sync') {
      const puts = Array.isArray(b.puts) ? b.puts.slice(0, 3000) : [], rej = [], Q = [];
      let me = null, cls = new Set(), all = false, gate = false;
      if (t.role !== 'admin') { const r = await db.prepare('SELECT v FROM kv WHERE c=?1 AND k=?2').bind(t.c, 'u:' + t.uid).first(); try { me = JSON.parse(r.v); } catch (e) { } if (!me || me._del || me.active === 0) return J({ ok: 0, auth: 0, err: 'Akaunti haipo au imesimamishwa.' }, 403); (me.classes || []).forEach(x => cls.add(x)); all = cls.has('*'); gate = !!me.gate; }
      for (const x of puts) {
        const k = String(x.k || ''); if (!/^[a-z]+(:[A-Za-z0-9_:\-]+)?$/.test(k) || k.length > 120) { rej.push(k); continue; }
        let v = x.v; if (v === undefined) { rej.push(k); continue; } const s = JSON.stringify(v); if (s.length > 200000) { rej.push(k); continue; }
        if (t.role !== 'admin') { // ruhusa za mwalimu
          let ok = false; const pre = k.split(':')[0];
          if (pre === 'a') { const c = k.split(':')[1]; ok = all || gate || cls.has(c); }
          else if (pre === 't') ok = v && typeof v === 'object' && Object.keys(v).every(id => id === t.uid);
          else if (pre === 's') ok = v && typeof v === 'object' && (all || cls.has(v.cls));
          if (!ok) { rej.push(k); continue; }
        }
        if (k.startsWith('u:') && v && typeof v === 'object') delete v.ph; // PIN inawekwa kwa /center/pin tu
        const vs = JSON.stringify(v);
        if (x.m) Q.push(db.prepare('INSERT INTO kv (c,k,v,ts) VALUES (?1,?2,?3,?4) ON CONFLICT(c,k) DO UPDATE SET v=json_patch(COALESCE(kv.v,\'{}\'),excluded.v), ts=excluded.ts').bind(t.c, k, vs, now));
        else if (k.startsWith('u:')) Q.push(db.prepare('INSERT INTO kv (c,k,v,ts) VALUES (?1,?2,?3,?4) ON CONFLICT(c,k) DO UPDATE SET v=CASE WHEN json_extract(kv.v,\'$.ph\') IS NOT NULL THEN json_set(excluded.v,\'$.ph\',json_extract(kv.v,\'$.ph\')) ELSE excluded.v END, ts=excluded.ts').bind(t.c, k, vs, now));
        else Q.push(db.prepare('INSERT INTO kv (c,k,v,ts) VALUES (?1,?2,?3,?4) ON CONFLICT(c,k) DO UPDATE SET v=excluded.v, ts=excluded.ts').bind(t.c, k, vs, now));
      }
      for (let i = 0; i < Q.length; i += 80) await db.batch(Q.slice(i, i + 80));
      if (Q.length || !ce.last || now - ce.last > 3600000) await db.prepare('UPDATE centers SET last=?2 WHERE id=?1').bind(t.c, now).run();
      const since = +b.since || 0, sk = String(b.sk || ''), R = await db.prepare("SELECT k, CASE WHEN k LIKE 'u:%' THEN json_set(json_remove(v,'$.ph'),'$.pin',CASE WHEN json_extract(v,'$.ph') IS NULL THEN 0 ELSE 1 END) ELSE v END AS v, ts FROM kv WHERE c=?1 AND (ts>?2 OR (ts=?2 AND k>?3)) ORDER BY ts,k LIMIT 3000").bind(t.c, since, sk).all();
      const rows = (R.results || []).map(r => { let v = null; try { v = JSON.parse(r.v); } catch (e) { } return { k: r.k, v, ts: r.ts }; });
      const more = rows.length >= 3000, lr = rows[rows.length - 1];
      return J({ ok: 1, now, more: more ? 1 : 0, nts: more ? lr.ts : 0, nk: more ? lr.k : '', rows, rej, cname: ce.name, role: t.role, uid: t.uid });
    }
    return J({ ok: 0, err: 'Njia haipo.' }, 404);
  }
};
