const C='eis-player-v10',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/barlow-condensed-latin-700-normal.woff2','./fonts/barlow-condensed-latin-600-normal.woff2','./fonts/barlow-condensed-latin-500-normal.woff2','./fonts/barlow-latin-600-normal.woff2','./fonts/barlow-latin-400-normal.woff2','./fonts/barlow-latin-500-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    let m=await c.match(e.request,{ignoreSearch:true});
    if(!m&&e.request.mode==='navigate')m=await c.match('./index.html')||await c.match('./');
    const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>null);
    if(m){e.waitUntil(net);return m}
    const r=await net;return r||new Response('Offline. Bitte einmal mit Internet öffnen.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
  })())});
