// Internet primeiro, para receber versões novas; sem internet, a última cópia guardada.
const NOME='galaxia-1', ARQ=['./','n1818.webp','icone.png','app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); e.waitUntil(caches.open(NOME).then(k=>k.put(e.request,c))); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./')))); });
