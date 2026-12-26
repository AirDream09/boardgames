// Netz zuerst, ohne Internet die gespeicherte Fassung
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('spiele').then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();caches.open('spiele').then(c=>c.put(r,k))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})))});
