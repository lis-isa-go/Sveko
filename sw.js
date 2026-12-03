// Sveko Studio · Navegaciones con actualización preferente y soporte offline.
const CACHE='sveko-studio-a1-v26-2026-12-03-separate-a1-a2-photo-albums';
const STATIC=['./','./index.html','./manifest.webmanifest','./icon.svg','./a2.js','./a1-articles.js','./gap-bank.js','./grammar-bank.js','./grammar-engine.js','./order-bank.js','./order-engine.js','./cloze-engine.js','./audio-engine.js','./verb-bank.js','./verb-engine.js','./milestone-engine.js'];
self.addEventListener('install', event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(STATIC.map(async path=>{
   const request=new Request(path,{cache:'reload'});
   try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone())}catch(e){}
  }));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('sveko-studio-')&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  try{
   // Evita reutilizar HTML antiguo del navegador cuando GitHub publica una versión nueva.
   const request=event.request.mode==='navigate'?new Request(event.request,{cache:'no-store'}):event.request;
   const response=await fetch(request);
   if(response.ok&&response.type==='basic'){
    const copy=response.clone();
    caches.open(CACHE).then(c=>c.put(event.request,copy)).catch(()=>{});
   }
   return response;
  }catch(e){
   return await caches.match(event.request) ||
    (event.request.mode==='navigate'?await caches.match('./index.html'):Response.error());
  }
 })());
});
