const C='cadence-v1',HOME=new URL('./',location).href;
self.oninstall=(e)=>{self.skipWaiting();e.waitUntil(caches.open(C).then((c)=>c.add(new Request(HOME,{cache:'no-cache'}))))};
self.onactivate=(e)=>e.waitUntil(clients.claim());
self.onfetch=(e)=>{const r=e.request,h=new URL(r.url).hostname;
  if(r.method!=='GET')return;
  if(r.mode==='navigate'){const net=fetch(r.url,{cache:'no-cache'}).then(async(res)=>{if(res.ok)await (await caches.open(C)).put(HOME,res.clone());return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith(caches.match(HOME).then((hit)=>hit?Promise.race([net.then((res)=>res.ok?res:hit,()=>hit),new Promise((ok)=>setTimeout(ok,3000,hit))]):net));}
  else if(h==='fonts.googleapis.com'||h==='fonts.gstatic.com')e.respondWith(caches.match(r).then((hit)=>hit||fetch(r).then(async(res)=>{if(res.status<400)await (await caches.open(C)).put(r,res.clone());return res})));
};
