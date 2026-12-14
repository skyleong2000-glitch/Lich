// Lich service worker: bewaart de app op het toestel zodat hij offline werkt.
const CACHE='lich-63654ab59c';
const FILES=['./',"BricolageGrotesque-latin-1.woff2","BricolageGrotesque-latin-ext-0.woff2","Inter-latin-3.woff2","Inter-latin-ext-2.woff2","apple-touch-icon.png","chart.umd.min.js","fonts.css","game.js","icon-192.png","icon-512.png","icon.png","icons.js","index.html","manifest.webmanifest","maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))));
});
