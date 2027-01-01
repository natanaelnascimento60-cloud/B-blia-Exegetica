/* Bíblia Teológica — service worker (guarda o app para abrir offline)
   O app se atualiza sozinho: ao abrir com internet, baixa a versão nova e ela aparece na abertura seguinte.
   Se quiser forçar a troca de todos os aparelhos, mude o número da versão abaixo. */
const V='bt-v39',FONTS='bt-fonts',SHELL=['./','index.html','credos.json','orig_HEBS.txt','orig_HEBA.txt','orig_NA28G.txt','orig_TRG.txt','orig_F35G.txt','orig_SEFER.txt','orig_BOLSNT.txt','orig_F35PT.txt','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
 await Promise.all(SHELL.map(async u=>{try{const r=await fetch(new Request(u,{cache:'reload'}));if(r.ok)await c.put(u,r)}catch(x){}}));   /* um arquivo ausente não impede a instalação */
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(u.pathname.includes('/assets/'))return;            /* arquivos de dados: o próprio app guarda (IndexedDB) */
  if((u.pathname.includes('/intros/')||u.pathname.includes('/comentarios/'))){e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const k=x.clone();caches.open(V).then(c=>c.put(r,k))}return x}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||new Response('',{status:504}))));return}   /* introduções: sempre a versão mais nova; offline usa a guardada */
  e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(r,{ignoreSearch:true});
   const net=fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x}).catch(()=>null);
   if(hit){e.waitUntil(net);return hit}                 /* abre na hora e atualiza em segundo plano */
   return (await net)||(await c.match('index.html'))||Response.error()})())}
 else if(/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.open(FONTS).then(async c=>{const h=await c.match(r);const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>h);return h||n}))}});
