const SHELL='hafez-shell-v2', AUDIO='hafez-audio-v1';
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(SHELL);
    const base=new URL('./',self.registration.scope).href;
    await c.addAll([base, base+'index.html', base+'manifest.webmanifest', base+'icon.svg']).catch(()=>{});
    self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(req.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(SHELL);
      const hit=await c.match(new URL('index.html',self.registration.scope).href);
      return hit||fetch(req);
    })());
    return;
  }
  if(/verses\.quran\.com$|verses\.quran\.com\//.test(u.host+u.pathname)){
    e.respondWith((async()=>{
      const c=await caches.open(AUDIO);
      const hit=await c.match(req);
      if(hit)return hit;
      const res=await fetch(req);
      if(res && (res.ok || res.type==='opaque')) c.put(req,res.clone()).catch(()=>{});
      return res;
    })());
  }
});
