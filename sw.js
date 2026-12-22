const CACHE='turno-assets-v11',ASSETS=['./','./index.html','./style.css?v=11','./app.js?v=11','./manifest.webmanifest','./icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('turno-assets-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(res.ok&&res.headers.get('content-type')?.includes('text/html')){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}return res}).catch(()=>caches.match('./index.html')));return}
 event.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
});
