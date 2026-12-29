const CACHE='mudeon-shell-v0.1.0';
const SHELL=['./','./index.html','./style.css','./app.js','./model.js','./render.js','./manifest.webmanifest','./assets/MaruBuri-Regular.woff2','./assets/MaruBuri-Bold.woff2','./assets/icon-192.png','./assets/icon-512.png','./assets/FONT-LICENSE.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mudeon-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(e.request);if(cached)return cached;try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return (await c.match('./index.html'));throw err}})())});
