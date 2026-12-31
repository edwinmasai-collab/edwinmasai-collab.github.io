/* ============================================================================
   MASSAI CBT — seva ya matokeo ya papo hapo (Cloudflare Worker + D1)
   Mmiliki: EDWIN BROWN MASSAI (c) 2026

   KAZI YAKE: mwanafunzi akimaliza mtihani, msimbo wake wa matokeo (MCBT:...) unatumwa hapa
   moja kwa moja; mwalimu anavuta matokeo ya mtihani wake kwa ufunguo wa siri (tk) ulio
   kwenye kifaa chake tu. Wanafunzi hawana ufunguo huo, hivyo hawawezi kuona matokeo ya wengine.

   MIPANGILIO (Cloudflare → Workers → massai-cbt → Settings → Bindings):
     - D1 database binding :  DB      (database yoyote mpya, mf. "massai-cbt-db")
   Meza zinajitengeneza zenyewe mara ya kwanza.

   NJIA (endpoints):
     GET  /                      → hali ya seva
     POST /reg   {exam,tkh,title,close}      → mwalimu anasajili mtihani (tkh = sha256('CBTK|'+tk))
     POST /sub   {exam,key,code,name}        → mwanafunzi anatuma matokeo
     GET  /res?exam=..&k=..&since=..         → mwalimu anavuta matokeo (k = tk)
     GET  /info?exam=..                      → idadi ya waliowasilisha + hali (wazi/umefungwa)
     POST /close {exam,k,close}              → mwalimu anafunga/fungua mtihani (close = ms, 0 = wazi)
   ============================================================================ */
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, CORS) });
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');
const okId = s => typeof s === 'string' && /^[A-Za-z0-9_-]{3,60}$/.test(s);
let READY = false;
async function init(db) {
  if (READY) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS ex (id TEXT PRIMARY KEY, tkh TEXT NOT NULL, title TEXT, close INTEGER DEFAULT 0, at INTEGER)'),
    db.prepare('CREATE TABLE IF NOT EXISTS rs (n INTEGER PRIMARY KEY AUTOINCREMENT, exam TEXT NOT NULL, k TEXT NOT NULL, name TEXT, code TEXT NOT NULL, at INTEGER, UNIQUE(exam,k))'),
    db.prepare('CREATE INDEX IF NOT EXISTS rs_exam ON rs(exam,n)')
  ]);
  READY = true;
}
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url), p = u.pathname.replace(/\/+$/, '') || '/', db = env.DB;
    if (p === '/') return J({ ok: 1, app: 'MASSAI CBT', v: 1, db: db ? 'D1' : 'HAKUNA — weka D1 binding DB', by: 'Edwin Brown Massai' });
    if (!db) return J({ ok: 0, err: 'Seva haijawekewa D1 (binding DB).' }, 500);
    await init(db);
    let b = {}; if (req.method === 'POST') { try { const t = await req.text(); if (t.length > 300000) return J({ ok: 0, err: 'Ujumbe ni mkubwa mno.' }, 413); b = JSON.parse(t || '{}'); } catch (e) { return J({ ok: 0, err: 'JSON si sahihi.' }, 400); } }
    const now = Date.now();
    if (p === '/reg' && req.method === 'POST') {
      if (!okId(b.exam) || !/^[0-9a-f]{64}$/.test(b.tkh || '')) return J({ ok: 0, err: 'Taarifa hazijakamilika.' }, 400);
      const r = await db.prepare('SELECT tkh FROM ex WHERE id=?1').bind(b.exam).first();
      if (r && r.tkh !== b.tkh) return J({ ok: 0, err: 'Mtihani huu umeshasajiliwa na mwalimu mwingine.' }, 403);
      if (r) await db.prepare('UPDATE ex SET title=?2, close=?3 WHERE id=?1').bind(b.exam, String(b.title || '').slice(0, 200), +b.close || 0).run();
      else await db.prepare('INSERT INTO ex (id,tkh,title,close,at) VALUES (?1,?2,?3,?4,?5)').bind(b.exam, b.tkh, String(b.title || '').slice(0, 200), +b.close || 0, now).run();
      return J({ ok: 1 });
    }
    if (p === '/sub' && req.method === 'POST') {
      if (!okId(b.exam) || typeof b.key !== 'string' || b.key.length > 300 || typeof b.code !== 'string' || !/^MCBT:[zp][A-Za-z0-9_-]+\.[0-9a-f]{6}$/.test(b.code)) return J({ ok: 0, err: 'Matokeo si sahihi.' }, 400);
      const e = await db.prepare('SELECT close FROM ex WHERE id=?1').bind(b.exam).first();
      if (e && e.close && now > e.close + 10 * 60000) return J({ ok: 0, closed: 1, err: 'Mtihani umeshafungwa na mwalimu.' }, 403);
      const c = await db.prepare('SELECT COUNT(*) AS n FROM rs WHERE exam=?1').bind(b.exam).first();
      if (c && c.n > 5000) return J({ ok: 0, err: 'Mtihani huu umefikia kikomo cha matokeo.' }, 429);
      await db.prepare('INSERT OR IGNORE INTO rs (exam,k,name,code,at) VALUES (?1,?2,?3,?4,?5)').bind(b.exam, b.key, String(b.name || '').slice(0, 120), b.code, now).run();
      return J({ ok: 1 });
    }
    if (p === '/res') {
      const exam = u.searchParams.get('exam'), k = u.searchParams.get('k') || '', since = +u.searchParams.get('since') || 0;
      if (!okId(exam) || !k) return J({ ok: 0, err: 'Taarifa hazijakamilika.' }, 400);
      const e = await db.prepare('SELECT tkh FROM ex WHERE id=?1').bind(exam).first();
      if (!e) return J({ ok: 0, reg: 0, err: 'Mtihani haujasajiliwa kwenye seva bado.' }, 404);
      if (e.tkh !== await hex('CBTK|' + k)) return J({ ok: 0, err: 'Huna ruhusa ya kuona matokeo haya.' }, 403);
      const R = await db.prepare('SELECT n,name,code,at FROM rs WHERE exam=?1 AND n>?2 ORDER BY n LIMIT 1000').bind(exam, since).all();
      return J({ ok: 1, rows: R.results || [] });
    }
    if (p === '/info') {
      const exam = u.searchParams.get('exam'); if (!okId(exam)) return J({ ok: 0 }, 400);
      const e = await db.prepare('SELECT close FROM ex WHERE id=?1').bind(exam).first(), c = await db.prepare('SELECT COUNT(*) AS n FROM rs WHERE exam=?1').bind(exam).first();
      return J({ ok: 1, reg: e ? 1 : 0, close: e ? e.close : 0, n: c ? c.n : 0 });
    }
    if (p === '/close' && req.method === 'POST') {
      if (!okId(b.exam) || !b.k) return J({ ok: 0 }, 400);
      const e = await db.prepare('SELECT tkh FROM ex WHERE id=?1').bind(b.exam).first();
      if (!e || e.tkh !== await hex('CBTK|' + b.k)) return J({ ok: 0, err: 'Huna ruhusa.' }, 403);
      await db.prepare('UPDATE ex SET close=?2 WHERE id=?1').bind(b.exam, +b.close || 0).run(); return J({ ok: 1 });
    }
    return J({ ok: 0, err: 'Njia haipo.' }, 404);
  }
};
