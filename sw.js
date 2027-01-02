// Sveko Studio · Navegaciones con actualización preferente y soporte offline.
const CACHE='sveko-studio-v277-ps2-local';
const STATIC=['./','./index.html','./manifest.webmanifest','./icon.svg','./a2.js?v=268','./b1.js?v=272','./a1-articles.js','./gap-bank.js','./grammar-bank.js?v=64','./grammar-engine.js?v=270','./order-bank.js','./order-engine.js?v=270','./cloze-engine.js?v=270','./audio-engine.js?v=245','./verb-bank.js?v=64','./verb-engine.js?v=274','./milestone-engine.js?v=276','./korsord.js?v=266','./grammar-library-bank.js?v=224','./grammar-library.js?v=232','./grammar-visual.js?v=232','./books.js?v=276','./ps2-reader.js?v=277','./vendor/pdfjs/pdf.min.mjs','./vendor/pdfjs/pdf.worker.min.mjs','./spraktips.js?v=171','./vocabulary-requests.js?v=276','./b1-course.js?v=269','./b1-course.css?v=264'];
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
   const request=new Request(event.request,{cache:'no-store'});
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
