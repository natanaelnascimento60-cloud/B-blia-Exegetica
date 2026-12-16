/* Bíblia Teológica — service worker (guarda o app para abrir offline)
   Para publicar uma atualização, mude o número da versão abaixo. */
const V='bt-v1',FONTS='bt-fonts',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(u.pathname.includes('/assets/'))return;            /* arquivos de dados: o próprio app guarda (IndexedDB) */
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(k=>k.put(r,y))}return x}).catch(()=>caches.match('index.html'))))}
 else if(/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.open(FONTS).then(async c=>{const h=await c.match(r);const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>h);return h||n}))}});
