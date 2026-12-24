// Réseau d'abord ; tout est gardé pour s'ouvrir hors ligne.
const C='speak-v19',F=['./','index.html','contenu.js','son/liste.js','manifest.webmanifest','police.woff2','icon-voix-192.png','icon-voix-180.png','icon-voix-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Voix : gardées dès la première écoute, jamais redemandées.
  if(e.request.url.endsWith('.mp3'))return e.respondWith(caches.open('speak-son').then(c=>c.match(e.request.url).then(r=>r||fetch(e.request.url).then(r=>{if(r.ok)c.put(e.request.url,r.clone());return r}))));
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.url,k))}return r}).catch(()=>caches.match(e.request.url).then(r=>r||caches.match('./'))));
});
