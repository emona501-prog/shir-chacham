const C="shir-chacham-cache";
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  const r=e.request,u=new URL(r.url);
  if(r.method!=="POST"||u.origin!==location.origin||!/tamlul\.html$/.test(u.pathname))return;
  e.respondWith((async function(){
    try{
      const fd=await r.formData(),c=await caches.open("tamlul-inbox");let i=0;
      for(const f of fd.getAll("audio")){if(f&&f.size){await c.put("/__inbox/"+Date.now()+"_"+(i++),new Response(f,{headers:{"content-type":f.type||"audio/ogg","x-name":encodeURIComponent(f.name||"הקלטה.ogg")}}));}}
    }catch(err){}
    return Response.redirect("tamlul.html?shared=1",303);
  })());
});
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
