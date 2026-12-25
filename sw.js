/* MASSAI HUB service worker — inashughulikia ukurasa mkuu tu; kila mfumo una sw.js yake */
const C = 'massai-hub-v2';
const CORE = ['/', '/index.html', '/manifest.webmanifest', '/icons/hub-192.png', '/icons/hub-512.png', '/icons/hub-maskable-512.png', '/icons/apple-touch-icon.png', '/icons/favicon-64.png', '/massai-pro.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('massai-hub-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const p = u.pathname, mine = p === '/' || p === '/index.html' || CORE.includes(p) || /^\/[a-z0-9-]+\/icons?[-\/]?.*\.(png|svg)$|^\/[a-z0-9-]+\/icon\.svg$/.test(p);
  if (!mine) return;                                   /* mifumo mingine: haiguswi */
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(p === '/index.html' ? '/' : e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('/'))));
});
