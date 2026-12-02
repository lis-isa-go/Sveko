// Sveko Studio: red preferente y copia para uso sin conexión.
const CACHE = 'sveko-studio-a1-v2-2026-12-02';
const STATIC = ['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(STATIC)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k.startsWith('sveko-studio-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(resp => {
    if(resp.ok && resp.type === 'basic') { const copy=resp.clone(); caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{}); }
    return resp;
  }).catch(()=>caches.match(event.request).then(r=>r || (event.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
