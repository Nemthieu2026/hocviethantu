const CACHE='hvht-1.3.0';
const FILES=['./','index.html','hsk.json','extra.json','strokes.json','qr.jpg','hanzi-writer.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','origin.json','audio/index.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res})).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error()));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(CACHE+'-fonts').then(c=>c.match(e.request).then(r=>{const f=fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}).catch(()=>r);return r||f})));
  }
});
