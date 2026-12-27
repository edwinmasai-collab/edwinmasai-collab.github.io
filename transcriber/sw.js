/* MASSAI HUB service worker: transcriber */
const C='hub-transcriber-202612270911',PFX='hub-transcriber-',F=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-64.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PFX)&&x!==C&&x!==PFX+'lib').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 /* maktaba ya transformers.js kutoka CDN: hifadhi ili ifanye kazi bila internet */
 if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.open(PFX+'lib').then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}))));return}
 if(u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))))});
