// Lich service worker: bewaart de app op het toestel zodat hij offline werkt.
const CACHE='lich-23de519013';
const FILES=['./',"fonts/BricolageGrotesque-latin-1.woff2","fonts/BricolageGrotesque-latin-ext-0.woff2","fonts/Inter-latin-3.woff2","fonts/Inter-latin-ext-2.woff2","fonts/fonts.css","game.js","icon.png","icons.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","vendor/chart.umd.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))));
});
