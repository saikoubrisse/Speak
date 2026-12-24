// Réseau d'abord ; tout est gardé pour s'ouvrir hors ligne.
const C='speak-v12',F=['./','index.html','contenu.js','manifest.webmanifest','icon-voix-192.png','icon-voix-180.png','icon-voix-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.url,k))}return r}).catch(()=>caches.match(e.request.url).then(r=>r||caches.match('./'))));
});
