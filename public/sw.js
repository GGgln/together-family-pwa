const CACHE="together-v2";
const SCOPE=new URL(self.registration.scope).pathname.replace(/\/$/,"");
const path=value=>`${SCOPE}${value}`||value;
const CORE=[path("/"),path("/manifest.webmanifest"),path("/icons/icon-192.png"),path("/icons/icon-512.png")];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))));self.clients.claim()});
self.addEventListener("fetch",event=>{if(event.request.method!=="GET")return;if(event.request.mode==="navigate")event.respondWith(fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(path("/"),copy));return response}).catch(()=>caches.match(path("/"))));else event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response})))});
