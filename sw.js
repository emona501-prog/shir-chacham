const C="shir-chacham-cache";
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    fetch(r,{cache:"no-store"}).then(function(res){
      if(res&&res.ok){const cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});}
      return res;
    }).catch(function(){return caches.match(r,{ignoreSearch:true});})
  );
});
