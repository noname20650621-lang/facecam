const C='facecam-v1';
const LIBS=['https://cdn.tailwindcss.com','https://unpkg.com/lucide@latest','https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.add('./');
  await Promise.all(LIBS.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))));
}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const save=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
  // your page: newest when online; libraries and fonts: saved copy first
  e.respondWith(r.mode==='navigate'
    ?fetch(r).then(save).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||caches.match('./'))
    :caches.match(r).then(hit=>hit||fetch(r).then(save)));
});
