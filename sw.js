const CACHE='interview-os-v4';
const ROOT=new URL('./',self.location.href).pathname;
const FILES=['./','./index.html','./style.css?v=4','./app.js?v=4','./vault.js?v=4','./manifest.webmanifest','./icon-192.png','./icon-512.png','./investment-lab.html','./investment-lab.css?v=4','./investment-lab.js?v=4'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('interview-os-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(ROOT))return;
// The encrypted story library is fetched with no-store and independently cached by the app.
if(u.pathname===ROOT+'vault.json')return;e.respondWith((async()=>{try{let r=await fetch(e.request);if(r.ok){let c=await caches.open(CACHE);await c.put(e.request,r.clone());}return r;}catch(err){return await caches.match(e.request)|| (e.request.mode==='navigate'?await caches.match('./index.html'):Response.error());}})());});
