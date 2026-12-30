const V="v1",F="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const SHELL=["./","index.html","basra.json","manifest.webmanifest","icon-192.png","icon-512.png",F+"app-compat.js",F+"auth-compat.js",F+"firestore-compat.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* network first so updates arrive; cache when offline. Map tiles and Firebase traffic are left alone. */
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!(u.origin===location.origin||/(^|\.)(gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname)))return;
e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(V).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
