const SHELL='hafez-shell-v3', AUDIO='hafez-audio-v1';
const SHELL_FILES=['index.html','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(SHELL);
    const base=self.registration.scope;
    await c.addAll(SHELL_FILES.map(f=>base+f)).catch(()=>{});
    self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const ks=await caches.keys();
    await Promise.all(ks.filter(k=>k!==SHELL&&k!==AUDIO).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(SHELL);
      const key=new URL('index.html',self.registration.scope).href;
      try{
        const res=await fetch(req);
        if(res&&res.ok){c.put(key,res.clone()).catch(()=>{})}
        return res;
      }catch(err){
        const hit=await c.match(key);
        return hit||new Response('',{status:503,statusText:'offline'});
      }
    })());
    return;
  }
  if(/verses\.quran\.com$|verses\.quran\.com\//.test(new URL(req.url).host+new URL(req.url).pathname)){
    e.respondWith((async()=>{
      const c=await caches.open(AUDIO);
      const hit=await c.match(req);
      if(hit)return hit;
      const res=await fetch(req);
      if(res&&(res.ok||res.type==='opaque'))c.put(req,res.clone()).catch(()=>{});
      return res;
    })());
  }
});
